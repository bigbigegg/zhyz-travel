"""Only this adapter sees sockets, players and the authoritative room."""
import asyncio
import json
import logging
import math
import re
import secrets
import sqlite3
import time
from contextlib import closing
from pathlib import Path

from . import builder, logic, provider, world
from .runtime import clean_text, fields

LOG = logging.getLogger("campus")
DATABASE = Path(__file__).resolve().parents[1] / "extensions.sqlite3"
RENDER_STATUSES = ("saved", "upload_failed", "capture_failed", "render_failed", "off")


def _debug(room, stage, *, turn=None, **metrics):
    """Only internal stage names, validated enums and numeric summaries may enter this log."""
    rt = room.runtime
    if room.mode_id != "dream" or not rt or not LOG.isEnabledFor(logging.INFO):
        return
    event = dict(room=room.id, instance=rt.instance, revision=rt.revision,
                 version=rt.active.version if rt.active else 0,
                 turn=rt.turn if turn is None else turn, stage=stage, **metrics)
    LOG.info("dream_debug %s", json.dumps(event, separators=(",", ":")))


def _expected(plan):
    # Count declared creations once per slot, including those gated by future events.
    # No IDs, titles, locations, variable names or free text leave this function.
    terrain, props = set(), {}
    if isinstance(plan, logic.Plan):
        for action in plan.actions.values():
            if action["type"] == "terrain.create":
                terrain.add(action["id"])
            elif action["type"] == "object.create":
                props[action["id"]] = dict(height=action["height"], bubbles=action["bubbles"])
    return dict(npcs=plan.count, terrain=len(terrain), props=len(props), objects=list(props.values()))


def _counts(rt):
    state = rt.active.state if rt.active else None
    return dict(props=len(getattr(state, "props", ())), terrain=len(getattr(state, "terrain", ())))


def _render_report(room, data):
    rt = room.runtime
    if (len(data) != 4 or data[1] != rt.instance or type(data[2]) is not int
            or data[2] != rt.revision or rt.render_revision == rt.revision):
        return
    value = data[3]
    if (type(value) is not dict or value.keys() != {"props", "terrain", "status"}
            or type(value["props"]) is not int or not 0 <= value["props"] <= logic.MAX_PROPS
            or type(value["terrain"]) is not int or not 0 <= value["terrain"] <= logic.MAX_PLATFORMS
            or value["status"] not in RENDER_STATUSES):
        return
    rt.render_revision = rt.revision
    actual, rendered = _counts(rt), dict(props=value["props"], terrain=value["terrain"])
    _debug(room, "render", turn=rt.release_turn, status=value["status"],
           rendered=rendered, actual=actual, match=rendered == actual)


def local_client(request):
    # Do not expose an automatically discovered personal API key through
    # a reverse proxy or a WebSocket opened from an unrelated web page.
    if request.remote not in ("127.0.0.1", "::1") or any(
            h in request.headers for h in ("Forwarded", "X-Forwarded-For", "X-Real-IP")):
        return False
    host = request.host.lower()
    origin = request.headers.get("Origin")
    if not re.fullmatch(r"(?:localhost|127\.0\.0\.1|\[::1\])(?::[0-9]+)?", host):
        return False
    return not origin or origin.lower() == f"{request.scheme}://{host}"


def record(instance, revision, rid, action, snapshot, script):
    with closing(sqlite3.connect(DATABASE)) as db, db:
        db.execute("""CREATE TABLE IF NOT EXISTS releases (
            instance TEXT, revision INTEGER, room INTEGER, created INTEGER,
            action TEXT, snapshot TEXT, script TEXT, PRIMARY KEY(instance, revision))""")
        db.execute("INSERT INTO releases VALUES(?,?,?,?,?,?,?)",
                   (instance, revision, rid, int(time.time()), action, snapshot, script))
        db.execute("DELETE FROM releases WHERE created < ?", (int(time.time()) - 30*86400,))


async def archive(*args):
    try:
        await asyncio.to_thread(record, *args)
    except Exception:
        LOG.exception("Extension release archive failed")


def background(hub, coro):
    if not hasattr(hub, "extension_tasks"):
        hub.extension_tasks = set()
    task = asyncio.create_task(coro)
    hub.extension_tasks.add(task)
    task.add_done_callback(hub.extension_tasks.discard)


def owner(hub, player, room):
    return (player.joined and not player.ws.closed and hub.clients.get(player.ws) is player
            and room and hub.rooms.get(player.room_id) is room and room.runtime
            and hub._ai_access(player.admin_session_key)
            and room.owner_id == player.id and room.owner_guest == player.guest)


async def reply(hub, player, kind, *values):
    await hub._send_text(player.ws, json.dumps([kind, player.room_id, *values], ensure_ascii=False))


async def joined(hub, room, player):
    rt = room.runtime
    rt.enqueue("player.enter", player.id)
    config = provider.configured(player.local_client)
    await reply(hub, player, "ext_init", rt.snapshot(), world.catalog(), bool(config),
                config.model if config else "")


def wand_target(value, player, rt):
    optional = ("object",) if isinstance(value, dict) and "object" in value else ()
    fields(value, "point", "label", "npc", "terrain", *optional)
    point, pos = value["point"], player.position()
    if (not pos or type(point) is not list or len(point) != 3
            or any(type(v) not in (float, int) or not -6400 <= v <= 6400 for v in point)
            or not -655 <= point[1] <= 655 or math.dist(point, pos) > 160):
        raise ValueError("请在附近重新指一个位置")
    selected = sum(value.get(k) is not None for k in ("npc", "terrain", "object"))
    if selected > 1 or (value["npc"] is not None and type(value["npc"]) is not int):
        raise ValueError("请只选择一个目标")
    info = dict(label=clean_text(value["label"], 60), space=world.describe_position(point),
                distance=round(math.dist(point, pos), 1))
    live = rt.active
    if "object" in value:
        key = clean_text(value["object"], 24)
        item = getattr(live.state, "props", {}).get(key) if live else None
        if (not item or math.hypot(point[0] - item["x"], point[2] - item["z"]) > item["height"] * .75 + .1
                or not -.1 <= point[1] - item["y"] <= item["height"] + .1):
            raise ValueError("选中的物体已改变，请重新指向")
        info.update(object=key, kind=item["kind"])
    if value["terrain"] is not None:
        key = clean_text(value["terrain"], 24)
        platform = getattr(live.state, "terrain", {}).get(key) if live else None
        if not platform:
            raise ValueError("选中的地形已改变，请重新指向")
        # Match the rendered slope, including its 22 cm lip, grass and island base.
        x, z = point[0] - platform["x"], point[2] - platform["z"]
        along = x * platform["dx"] + z * platform["dz"]
        across = z * platform["dx"] - x * platform["dz"]
        height = point[1] - platform["y"] - along * platform["rise"] / platform["length"]
        depth = min(6, min(platform["width"], platform["length"]) * .47) if platform["shape"] == "island" else 0
        if (not -.05 <= along <= platform["length"] + .05 or abs(across) > platform["width"] / 2 + .05
                or not -depth - .27 <= height <= .24):
            raise ValueError("选中的地形已改变，请重新指向")
        info.update(platform=key)
    if value["npc"] is not None:
        entity = next((e for e in rt.entities() if e["id"] == value["npc"]), None)
        if not entity or math.dist(point, [entity[k] for k in "xyz"]) > 4:
            raise ValueError("选中的角色已改变，请重新指向")
        info.update(npc=entity["name"])
        for group, index in getattr(live.state, "groups", {}).items():
            start = logic.FIRST_ID + live.plan.offsets[group]
            if start <= entity["id"] < start + live.plan.actions[index]["count"]:
                info.update(group=group)
    dx, dz = point[0]-pos[0], point[2]-pos[2]
    yaw = math.atan2(dx, dz) if math.hypot(dx, dz) > .02 else player.yaw / 1000
    return info, (*point, yaw)


async def prepare(hub, player, room, revision, request, chat=False, *, epoch):
    rt = room.runtime
    started = time.monotonic()
    phase = "input"
    repaired = False
    current = rt.active.plan if rt.active else None
    draft = rt.draft if rt.draft and rt.draft[0] == player.id else None
    base = draft[2] if chat and draft else current
    answer, suggestions = "", []
    target = draft[3] if draft else getattr(rt.active.state, "target", None) if rt.active else None
    plan = None

    def valid():
        return (owner(hub, player, room) and rt.editor_epoch == epoch
                and rt.revision == revision and not rt.change)

    def trace(stage, **metrics):
        _debug(room, stage, elapsed_ms=round((time.monotonic() - started) * 1000),
               repair=repaired, **metrics)

    try:
        if not valid():
            return
        rt.turn += 1
        if chat:
            source = "chat"
        elif isinstance(request, dict) and request.get("model") is True:
            source = "model"
        else:
            source = "script" if isinstance(request, dict) and "script" in request else "template"
        trace("start", source=source)
        if chat:
            from . import conversation
            pointed = isinstance(request, dict) and "target" in request
            fields(request, "text", "target") if pointed else fields(request, "text")
            text = clean_text(request["text"], 1000)
            config = provider.configured(player.local_client)
            if not config:
                phase = "configuration"
                raise ValueError("当前连接未启用模型服务")
            scene = dict(here=world.describe_position(player.position()), players=len(hub._room_players(room.id)),
                         phase=room.mode_state.get("phase"), wave=room.mode_state.get("wave"),
                         editingDraft=bool(draft))
            scene["live"] = {k: v for k, v in rt.snapshot().items()
                             if k not in ("entry", "entries", "instance", "choiceId", "terrain", "props")}
            if pointed:
                phase = "target"
                scene["target"], hit = wand_target(request["target"], player, rt)
                # Selecting an existing creation identifies the object to edit, not a new origin.
                editing = bool({"platform", "npc", "object"} & scene["target"].keys())
                if target is None or (hit[:3] != target[:3] and not editing):
                    target = hit
            history = list(rt.dialogue)

            async def progress(stage):
                nonlocal phase, repaired
                # Only send the owner a summary of the context used for this turn.
                if valid():
                    phase = "provider" if stage in ("request", "repair") else "validation"
                    repaired = repaired or stage == "repair"
                    trace(stage)
                    context = None
                    if stage == "request":
                        context = dict(history=min(len(history), 12), players=scene["players"],
                                       here=scene["here"], target=scene.get("target"),
                                       source="draft" if draft else "live" if current else "new")
                    await reply(hub, player, "ext_progress", revision, stage, context)

            answer, suggestions, script, clarify = await conversation.respond(
                config, text, history, base.script if base else None, scene, builder.validate,
                with_intent=True, progress=progress)
            if script is not None:
                plan, report = builder.validate(script)
        else:
            phase = "provider" if source == "model" else "validation"
            plan, report = await builder.preview(request, current, local_client=player.local_client)
        if plan is not None:
            if not isinstance(plan, logic.Plan) or not plan.uses_target:
                target = None
            elif target is None:
                phase = "target"
                raise ValueError("请用魔法棒先指向放置点")
        async with hub.lock:
            if valid():
                if chat:
                    response = dict(role="assistant", content=answer)
                    if clarify:
                        response["suggestions"] = suggestions
                    rt.dialogue.extend([dict(role="user", content=text), response])
                    if script is None:
                        trace("clarify" if clarify else "reply")
                        return await reply(hub, player, "ext_reply", revision, answer, suggestions,
                                           *([True] if clarify else []))
                token = secrets.token_hex(12)
                rt.draft = (player.id, token, plan, target)
                rt.draft_turn = rt.turn
                summary = plan.summary()
                summary.update(preserve=rt.compatible(plan, target), answer=answer, suggestions=suggestions)
                trace("preview", actions=summary["permissions"], expected=_expected(plan), preserve=summary["preserve"])
                await reply(hub, player, "ext_preview", revision, token, summary, plan.script, report)
            else:
                trace("discarded")
    except Exception as exc:
        # Exception messages may include model responses, user text or connection details.
        trace("failed", failure=phase if isinstance(exc, ValueError) else "internal")
        if valid():
            await reply(hub, player, "ext_error", str(exc) if isinstance(exc, ValueError) else "预览失败")
    finally:
        rt.busy = False


async def command(hub, player, data):
    # All control messages carry the room incarnation and revision the editor saw.
    async with hub.lock:
        room = hub.rooms.get(player.room_id)
        if data[0] == "ext_render":
            if owner(hub, player, room):
                _render_report(room, data)
            return
        if data[0] == "ext_choice":
            if (room and room.runtime and player.joined and hub._ai_access(player.admin_session_key)
                    and len(data) == 4 and type(data[2]) is int
                    and data[1:3] == [room.runtime.instance, room.runtime.revision]):
                room.runtime.choose(player.id, data[3])
            return
        if not owner(hub, player, room):
            return await reply(hub, player, "ext_error", "仅已登录的 AI 玩法房主可以编辑")
        rt = room.runtime
        if (len(data) != 4 or data[1] != rt.instance or type(data[2]) is not int
                or data[2] != rt.revision or rt.change):
            return await reply(hub, player, "ext_error", "版本已变化，请重新预览")
        cmd, _, revision, value = data
        if cmd == "ext_clear" and value is None:
            rt.clear_editor()
            return await reply(hub, player, "ext_cleared", revision)
        if cmd in ("ext_preview", "ext_chat"):
            model = cmd == "ext_chat" or isinstance(value, dict) and value.get("model") is True
            now = time.monotonic()
            if rt.busy or now < (rt.next_model if model else rt.next_preview):
                return await reply(hub, player, "ext_error", "请稍后再预览")
            rt.busy = True
            if model:
                rt.next_model = now + (1 if cmd == "ext_chat" else 5)
            else:
                rt.next_preview = now + .4
            background(hub, prepare(hub, player, room, revision, value, cmd == "ext_chat", epoch=rt.editor_epoch))
            return
        if rt.busy:
            return await reply(hub, player, "ext_error", "请等待当前创作完成")
        if time.monotonic() < rt.next_change:
            return await reply(hub, player, "ext_error", "请稍后再操作")
        anchor = target = None
        if cmd == "ext_publish" and rt.draft and rt.draft[:2] == (player.id, value):
            plan, target = rt.draft[2:]
            if isinstance(plan, logic.Plan) and (plan.here_ids or plan.uses_target):
                pos = player.position()
                if pos is None:
                    _debug(room, "failed", turn=rt.draft_turn, failure="anchor")
                    return await reply(hub, player, "ext_error", "请先进入校园，确定你的起点")
                anchor = (*pos, player.yaw / 1000)
                # Editing a bridge from its far end must not teleport the entire bridge.
                if rt.active and isinstance(rt.active.plan, logic.Plan) and plan.here_ids & rt.active.plan.here_ids:
                    anchor = rt.active.state.anchor
                try:
                    logic.simulate(plan, anchor=anchor, target=target)
                except ValueError as exc:
                    _debug(room, "failed", turn=rt.draft_turn, failure="simulation")
                    return await reply(hub, player, "ext_error", str(exc))
        elif ((cmd == "ext_disable" and rt.active) or (cmd == "ext_rollback" and rt.history)) and value is None:
            plan = None
        else:
            return await reply(hub, player, "ext_error", "操作无效或预览已过期")
        rt.change = (player, cmd, plan, anchor, target)
        rt.next_change = time.monotonic() + .5


async def tick(hub, room):
    rt = room.runtime
    if not rt.change and not rt.active:
        return
    members = hub._room_players(room.id)
    action = None
    if rt.change:
        player, cmd, plan, anchor, target = rt.change
        rt.change = None
        if owner(hub, player, room):
            action = cmd
            if cmd == "ext_publish":
                rt.release_turn = rt.draft_turn
                rt.activate(plan, members, anchor, target)
            else:
                rt.turn += 1
                rt.release_turn = rt.turn
                if cmd == "ext_disable":
                    rt.disable()
                else:
                    rt.rollback(members)
    try:
        messages = rt.tick()
    except Exception:
        _debug(room, "failed", turn=rt.release_turn, failure="runtime")
        action = "auto_rollback"
        if rt.history:
            rt.rollback(members, recover=True)
            messages = ["扩展异常，已恢复上一版本"]
        else:
            rt.disable()
            rt.history.clear()
            messages = ["扩展异常，已停用"]
    if not action and messages is None:
        return
    snapshot = rt.snapshot()
    if action:
        background(hub, archive(rt.instance, rt.revision, room.id, action,
                                json.dumps(snapshot, ensure_ascii=False),
                                json.dumps(rt.active.plan.script if rt.active else None, ensure_ascii=False)))
    entities = rt.entities()
    if action:
        _debug(room, action.removeprefix("ext_"), turn=rt.release_turn,
               actual=dict(_counts(rt), npcs=len(entities)))
    changed = room.extension_npcs != entities
    if changed:
        room.extension_npcs = entities
        await hub.broadcast_roster(room.id)
        packet = hub._npc_move_packet_locked(entities)
        if packet:
            for member in members:
                await hub._send_bytes(member.ws, packet)
    for member in members:
        await reply(hub, member, "ext_state", snapshot, messages or [])
