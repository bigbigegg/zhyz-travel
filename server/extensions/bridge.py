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

from . import builder, combat, diagnostics, flight, logic, memory, provider, speech, walking, world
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
                item = dict(height=action["height"], bubbles=action.get("bubbles", False))
                if action["kind"] == "model":
                    item.update(kind="model", parts=sum(p.get("radial", 1) for p in action["parts"]),
                                motion=action.get("motion", "none"))
                props[action["id"]] = item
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
    if (type(value) is not dict or value.keys() - {"actors"} != {"props", "terrain", "status"}
            or type(value.get("actors", 0)) is not int or not 0 <= value.get("actors", 0) <= logic.MAX_NPCS
            or type(value["props"]) is not int or not 0 <= value["props"] <= logic.MAX_PROPS
            or type(value["terrain"]) is not int or not 0 <= value["terrain"] <= logic.MAX_PLATFORMS
            or value["status"] not in RENDER_STATUSES):
        return
    rt.render_revision = rt.revision
    actual, rendered = _counts(rt), dict(props=value["props"], terrain=value["terrain"])
    models = 0
    if rt.active and isinstance(rt.active.plan, logic.Plan):
        cast = (rt.active.plan.actions[k] for k in rt.active.state.groups.values())
        models = sum(a["count"] for a in cast if "appearance" in a)
    if models or "actors" in value:
        actual["actors"] = models
        rendered["actors"] = value.get("actors", 0)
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


async def reply(hub, player, kind, *values, instance=None):
    # A tab can switch rooms without replacing its socket. Tag every private
    # editor response so a delayed frame cannot complete another room's turn.
    packet = [kind, player.room_id, *values]
    if kind in ("ext_preview", "ext_reply", "ext_progress", "ext_error", "ext_cleared"):
        rt = getattr(hub.rooms.get(player.room_id), "runtime", None)
        if rt:
            packet.append(dict(instance=instance or rt.instance))
    await hub._send_text(player.ws, json.dumps(packet, ensure_ascii=False))


async def joined(hub, room, player):
    rt = room.runtime
    rt.resume()
    rt.enqueue("player.enter", player.id)
    game = getattr(rt.active.state, "scene", None) if rt.active else None
    if game and not rt.active.state.finished:
        game.assign(hub._room_players(room.id))
    config = provider.configured(player.local_client)
    initial = dict(rt.snapshot(), voiceEnabled=speech.configured(player.local_client))
    if config and getattr(hub, "dream_diagnostics", False):
        initial["dreamDiagnostics"] = True
    await reply(hub, player, "ext_init", initial, world.catalog(), bool(config))


def wand_target(value, player, rt):
    optional = tuple(k for k in ("object", "building") if isinstance(value, dict) and k in value)
    fields(value, "point", "label", "npc", "terrain", *optional)
    point, pos = value["point"], player.position()
    if (not pos or type(point) is not list or len(point) != 3
            or any(type(v) not in (float, int) or not -6400 <= v <= 6400 for v in point)
            or not -655 <= point[1] <= 655 or math.dist(point, pos) > 160):
        raise ValueError("请在附近重新指一个位置")
    selected = sum(value.get(k) is not None for k in ("npc", "terrain", "object", "building"))
    if selected > 1 or (value["npc"] is not None and type(value["npc"]) is not int):
        raise ValueError("请只选择一个目标")
    info = dict(label=clean_text(value["label"], 60), space=world.describe_position(point),
                distance=round(math.dist(point, pos), 1))
    live = rt.active
    if "building" in value:
        building = value["building"]
        if (type(building) is not str or building not in flight.BOUNDS
                or not flight.contains(building, point, margin=.1)
                or live and building in getattr(live.plan, "flights", ())):
            raise ValueError("建筑与当前位置不符或已起飞，请重新指向建筑主体")
        info.update(building=building, label=flight.name(building))
    if "object" in value:
        key = clean_text(value["object"], 24)
        item = getattr(live.state, "props", {}).get(key) if live else None
        radius = 2 if item and item["kind"] == "model" else .75
        rise = 1.15 if item and item.get("motion") in ("float", "floatSpin") else 1
        if not item:
            raise ValueError("选中的物体已改变，请重新指向")
        x, y, z = walking.position(item, time.monotonic())
        slack = .45 if "_path" in item else .1
        if (math.hypot(point[0] - x, point[2] - z) > item["height"] * radius + slack
                or not -.1 <= point[1] - y <= item["height"] * rise + .1):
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
        if not entity:
            raise ValueError("选中的角色已改变，请重新指向")
        radius, height = 2, 3
        info.update(npc=entity["name"])
        for group, index in getattr(live.state, "groups", {}).items():
            start = logic.FIRST_ID + live.plan.offsets[group]
            if start <= entity["id"] < start + live.plan.actions[index]["count"]:
                info.update(group=group)
                if appearance := live.plan.actions[index].get("appearance"):
                    height = appearance["height"]
                    radius = 2 * height
        if (math.hypot(point[0]-entity["x"], point[2]-entity["z"]) > radius + .1
                or not -.1 <= point[1]-entity["y"] <= height + .1):
            raise ValueError("选中的角色已改变，请重新指向")
    dx, dz = point[0]-pos[0], point[2]-pos[2]
    yaw = math.atan2(dx, dz) if math.hypot(dx, dz) > .02 else player.yaw / 1000
    return info, (*point, yaw)


def _placements(plan, previous, *, target=None, anchor=None, actor_pose=None, hit=None, move_group=None,
                move_props=()):
    """Bind each object once. Coordinates stay server-side, outside model-generated scripts."""
    placements = {}
    if isinstance(plan, logic.Plan):
        for action in plan.actions.values():
            if action["type"] == "npc.spawn" and action.get("origin") in ("here", "target"):
                key = "npc:" + action["group"], action["origin"]
                point = (hit or target) if key[1] == "target" else (actor_pose or anchor)
                if action["group"] != move_group:
                    point = previous.get(key, point)
            elif action["type"] == "object.create":
                key = action["id"], action["origin"]
                point = (hit or target) if key[1] == "target" else (actor_pose or anchor)
                if action["id"] not in move_props:
                    point = previous.get(key, point)
            else:
                continue
            if point is not None:
                placements[key] = point
    return placements


def _view_frame(actor_pose, plan, previous, target):
    """Viewer axes and authored placement deltas, without absolute player or map coordinates."""
    x, y, z, yaw = actor_pose
    forward = math.sin(yaw), math.cos(yaw)
    anchors = {}
    if isinstance(plan, logic.Plan):
        state = logic.State(anchor=actor_pose, target=target, placements=previous)
        for key, action in plan.unique_props.items():
            if action["origin"] == "target" and not (previous.get((key, "target")) or target):
                continue
            px, py, pz = logic._prop_position(state, action)
            anchors[key] = [round(px-x-8*forward[0], 4), round(py-y, 4), round(pz-z-8*forward[1], 4)]
    return dict(forwardXZ=forward, anchors=anchors)


def _preview_changes(before, after):
    """Compare the actual editing base, including an unpublished prior draft."""
    def collect(plan):
        result = {}
        if isinstance(plan, logic.Plan):
            for index, action in enumerate(plan.actions.values()):
                kind = action["type"]
                if kind == "building.transform" and "appearance" in action:
                    result.setdefault((kind, action["building"]), []).append((index, action))
                elif kind == "entity.define":
                    result.setdefault((kind, action["id"]), []).append((index, action))
                elif kind in ("object.create", "npc.spawn"):
                    key = action["id" if kind == "object.create" else "group"]
                    result.setdefault((kind, key), []).append((index, action))
        return result

    old, new = collect(before), collect(after)
    changes = dict(changedProps=[], changedGroups=[], changedModels=[])
    # New identities first. Match repeated appearances by value so an edit
    # to a later phase of the same object doesn't spotlight its older form.
    for kind, key in sorted(new, key=lambda pair: pair in old):
        remaining = [a for _, a in old.get((kind, key), ())]
        actions = new[kind, key]
        if remaining == [a for _, a in actions]:
            continue
        if kind in ("object.create", "npc.spawn"):
            changes["changedProps" if kind == "object.create" else "changedGroups"].append(key)
        for index, action in actions:
            if action in remaining:
                remaining.remove(action)
            else:
                changes["changedModels"].append(index)
    return changes


async def prepare(hub, player, room, revision, request, chat=False, *, epoch):
    rt = room.runtime
    started = time.monotonic()
    phase = "input"
    repaired = False
    diagnostic = None
    current = rt.active.plan if rt.active else None
    draft = rt.draft if rt.draft and rt.draft[0] == player.id else None
    editing_draft = chat or isinstance(request, dict) and (
        "script" in request or request.get("model") is True or request.get("template") in ("takeoff", "recall", "walk"))
    base = draft[2] if draft and editing_draft else current
    journal = rt.journal() if editing_draft else memory.Journal()
    replace_work = False
    answer, suggestions = "", []
    target = draft[3] if draft else getattr(rt.active.state, "target", None) if rt.active else None
    previous = draft[4] if draft else getattr(rt.active.state, "placements", {}) if rt.active else {}
    old_target = target
    actor_pose = hit = move_group = None
    move_props = set()
    plan = None

    def valid():
        return (owner(hub, player, room) and room.runtime is rt and rt.editor_epoch == epoch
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
            pos = player.position()
            actor_pose = (*pos, player.yaw / 1000) if pos is not None else None
            scene = dict(here=world.describe_position(pos), canPlaceHere=pos is not None,
                         players=len(hub._room_players(room.id)),
                         phase=room.mode_state.get("phase"), wave=room.mode_state.get("wave"),
                         editingDraft=bool(draft), voiceEnabled=speech.configured(player.local_client))
            private = {"entry", "entries", "approach", "instance", "choiceId", "terrain", "props", "npcLocations"}
            private.add("scene")  # Exclude player IDs, routes and positions from model input.
            live = rt.snapshot()
            scene["live"] = {k: v for k, v in live.items() if k not in private}
            if "scene" in live:
                if activity := live["scene"].get("activity"):
                    scene["live"]["activity"] = dict(
                        round=activity["round"], running=activity["running"],
                        items={k:v[0] for k,v in activity["items"].items()})
                scene["live"]["entities"] = [[unit[1], unit[5]] for unit in live["scene"]["units"]]
            # The editing source already contains the entire flight geometry.
            # Keep timing and visible names in live without tripling model input.
            if live.get("buildingFlights"):
                scene["live"]["buildingFlights"] = [
                    {k: v for k, v in f.items() if k != "appearance"} |
                    ({"name": f["appearance"]["name"]} if "appearance" in f else {})
                    for f in live["buildingFlights"]]
            if live.get("npcLocations"):
                scene["live"]["actors"] = [dict(name=n["name"], group=n["group"], place=n["place"])
                                           for n in live["npcLocations"]]
            if isinstance(current, logic.Plan) and current.near:
                scene["live"]["activatedNear"] = [
                    {key: r[key] for key in ("distance", "object", "group") if key in r}
                    for i, r in enumerate(current.script["rules"])
                    if r["when"] in ("object.near", "npc.near") and i in rt.active.state.fired]
            if pointed:
                phase = "target"
                scene["target"], hit = wand_target(request["target"], player, rt)
                if (previous and "object" not in scene["target"] and not any(
                        k[1] == "target" and v[:3] == hit[:3] for k, v in previous.items())):
                    scene["target"]["freshPoint"] = True
                # Selecting an existing creation identifies the object to edit, not a new origin.
                editing = bool({"platform", "npc", "object"} & scene["target"].keys())
                if target is None or (hit[:3] != target[:3] and not editing):
                    target = hit
            if actor_pose:
                scene["view"] = _view_frame(actor_pose, base, previous, target)
            history = list(rt.dialogue)
            replace_work = bool(conversation._replace_world(re.sub(r"\s+", "", text)))
            recalled = (memory.Journal() if replace_work else journal).recall(text, rt.brief) if config else None
            if config and room.mode_id == "dream" and getattr(hub, "dream_diagnostics", False):
                diagnostic = diagnostics.Report(
                    room=room.id, instance=rt.instance, revision=revision, turn=rt.turn,
                    model=getattr(config, "model", ""), request=text, history=history, scene=scene,
                    pose=actor_pose, hit=hit, current=builder.source(base))

            async def progress(stage):
                nonlocal phase, repaired
                # Only send the owner a summary of the context used for this turn.
                if diagnostic:
                    diagnostic.stage(stage)
                if valid():
                    phase = "provider" if stage in ("request", "repair", "regenerate") else "validation"
                    repaired = repaired or stage in ("repair", "regenerate")
                    trace(stage)
                    context = None
                    if stage == "request":
                        context = dict(history=min(len(history), 12), players=scene["players"],
                                       here=scene["here"], target=scene.get("target"),
                                       source="draft" if draft else "live" if current else "new")
                    if context is not None and recalled:
                        context["memory"] = len(recalled["edits"]) + int(bool(recalled["origin"]))
                        context["hasBrief"] = bool(rt.brief)
                    await reply(hub, player, "ext_progress", revision, stage, context)

            with provider.observe_output(diagnostic.observe if diagnostic else None):
                answer, suggestions, script, clarify = await conversation.respond(
                    config, text, history, builder.source(base), scene, builder.validate,
                    with_intent=True, progress=progress, diagnostic=diagnostic, memory=recalled)
            if script is not None:
                plan, report = builder.validate(script)
                if isinstance(plan, logic.Plan):
                    moving = conversation.moving_groups(text, builder.source(base), scene)
                    if len(moving) == 1:
                        move_group = next(iter(moving))
                    intent, selected, destination = conversation.prop_intent(text, builder.source(base), scene)
                    if intent in ("move", "replace") and destination:
                        move_props = selected
        else:
            phase = "provider" if source == "model" else "validation"
            plan, report = await builder.preview(request, base, local_client=player.local_client)
        if plan is not None:
            placements = _placements(plan, previous, target=target, actor_pose=actor_pose, hit=hit,
                                      move_group=move_group, move_props=move_props)
            if chat and isinstance(plan, logic.Plan) and any(
                    a["type"] == "object.create" and a["origin"] == "here" and (a["id"], "here") not in placements
                    for a in plan.actions.values()):
                raise ValueError("请先进入校园，确定你面前的放置位置")
            # Pointing elsewhere to add a sculpture must not drag an existing
            # walkway along with it. Terrain segments still share their own start.
            if old_target and isinstance(base, logic.Plan) and isinstance(plan, logic.Plan):
                old_decks = {a["id"] for a in base.actions.values()
                             if a["type"] == "terrain.create" and a["origin"] == "target"}
                same_deck = any(a["type"] == "terrain.create" and a["origin"] == "target"
                                and a["id"] in old_decks for a in plan.actions.values())
                if same_deck and (any(previous.get(k) != v for k, v in placements.items())
                                  or chat and not re.search(r"平台|地形|桥|坡|浮岛", text)):
                    target = old_target
            if not isinstance(plan, logic.Plan) or not plan.uses_target:
                target = None
            elif target is None:
                phase = "target"
                raise ValueError("请用魔法棒先指向放置点")
            # Detect blocked floors before replacing a usable draft. Publication
            # checks again with the definitive anchor for unbound "here" items.
            if isinstance(plan, logic.Plan) and any(a.get("motion") == "walk" for a in plan.actions.values()):
                pos = player.position()
                if plan.here_ids and pos is None:
                    raise ValueError("请先进入校园，选择小动物的散步地点")
                anchor = (*pos, player.yaw / 1000) if pos is not None else (0, 0, 0, 0)
                logic.prepare_walks(plan, logic.State(anchor=anchor, target=target, placements=placements))
        if plan is not None:
            if chat:
                if replace_work:
                    journal = memory.Journal()
                journal = journal.record(rt.turn, text, None if replace_work else base, plan,
                                         () if replace_work else history)
            elif isinstance(request, dict) and "script" in request and not (
                    getattr(plan, "world", None) and getattr(base, "world", None)
                    and plan.world["worldId"] == base.world["worldId"]):
                replace_work = True
                journal = memory.Journal()
            elif not editing_draft:
                replace_work = True
        async with hub.lock:
            if valid():
                if plan is not None and replace_work:
                    rt.dialogue.clear()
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
                rt.draft = (player.id, token, plan, target, placements)
                rt.draft_journal = journal
                rt.draft_turn = rt.turn
                summary = plan.summary()
                if isinstance(plan, logic.Plan):
                    summary.update(_preview_changes(base, plan))
                    if plan.definitions:
                        summary["routeMeters"] = {k: round(r.length) for k,r in plan.definitions.routes.items()}
                if getattr(plan, "world", None):
                    summary.update(compiled=plan.script)
                summary.update(preserve=rt.compatible(plan, target, placements), answer=answer, suggestions=suggestions)
                bindings = {k: v for k, v in placements.items() if not k[0].startswith("npc:") and k[1] in ("here", "target")}
                kept = [k for k, v in bindings.items() if previous.get(k) == v]
                if kept:
                    summary["keptOrigins"] = kept
                # Diagnostic counts only. Never include the hit, keys, or names.
                trace("preview", actions=summary["permissions"], expected=_expected(plan), preserve=summary["preserve"],
                      bindings=dict(new=sum(k not in previous for k in bindings),
                                    moved=sum(k in previous and previous[k] != v for k, v in bindings.items()),
                                    kept=len(kept)))
                await reply(hub, player, "ext_preview", revision, token, summary, builder.source(plan), report)
            else:
                trace("discarded")
    except Exception as exc:
        # Exception messages may include model responses, user text or connection details.
        failure = phase if isinstance(exc, ValueError) else "internal"
        report_id = await diagnostic.save(failure, exc) if diagnostic and valid() else None
        metrics = {"report": report_id} if report_id else {}
        if isinstance(exc, provider.ModelError):
            metrics["category"] = exc.code
        trace("failed", failure=failure, **metrics)
        if valid():
            message = str(exc) if isinstance(exc, ValueError) else "预览失败"
            if report_id:
                message += f"（诊断号 {report_id}）"
            await reply(hub, player, "ext_error", message)
    finally:
        rt.busy = False


async def command(hub, player, data):
    # All control messages carry the room incarnation and revision the editor saw.
    async with hub.lock:
        room = hub.rooms.get(player.room_id)
        if data[0] == "ext_inventory":
            if owner(hub, player, room):
                rt = room.runtime
                if (len(data) == 4 and type(data[2]) is int and data[1:] == [rt.instance, rt.revision, None]):
                    plan = rt.active.plan if rt.active else None
                    await reply(hub, player, "ext_inventory", rt.instance, rt.revision,
                                builder.source(plan), plan.script if getattr(plan, "world", None) else None)
            return
        if data[0] == "ext_render":
            if owner(hub, player, room):
                _render_report(room, data)
            return
        if data[0] == "ext_interact":
            if (room and room.runtime and player.joined and hub._ai_access(player.admin_session_key)
                    and len(data) == 4 and type(data[2]) is int
                    and data[1:3] == [room.runtime.instance, room.runtime.revision]
                    and combat.alive(room,player)):
                live = room.runtime.active
                game = getattr(live.state,"scene",None) if live and not live.state.finished else None
                if game and game.session:
                    game.session.input(game,player.id,player.position(),data[3],time.monotonic())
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
            source = data[1] if len(data) > 1 and type(data[1]) is str and re.fullmatch("[0-9a-f]{24}", data[1]) else None
            return await reply(hub, player, "ext_error", "版本已变化，请重新预览", instance=source)
        cmd, _, revision, value = data
        if cmd == "ext_memory":
            if rt.busy:
                return await reply(hub, player, "ext_error", "请等待当前创作完成")
            if type(value) is dict and value.keys() == {"brief"}:
                try:
                    rt.brief = memory.brief(value["brief"])
                except ValueError as exc:
                    return await reply(hub, player, "ext_error", str(exc))
            elif type(value) is dict and value.keys() == {"forget"} and value["forget"] is True:
                rt.forget()
            elif value is not None:
                return await reply(hub, player, "ext_error", "请检查世界记忆操作")
            view = rt.journal().view(rt.brief)
            return await reply(hub, player, "ext_memory", rt.instance, rt.revision, view)
        if cmd == "ext_clear" and value is None:
            rt.clear_editor()
            rt.forget(include_brief=False)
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
        anchor = target = placements = None
        if cmd == "ext_publish" and rt.draft and rt.draft[:2] == (player.id, value):
            plan, target, placements = rt.draft[2:]
            if isinstance(plan, logic.Plan):
                pos = player.position()
                if pos is None and (plan.here_ids or plan.uses_target):
                    _debug(room, "failed", turn=rt.draft_turn, failure="anchor")
                    return await reply(hub, player, "ext_error", "请先进入校园，确定你的起点")
                if rt.compatible(plan, target, placements):
                    # Preflight the exact locations refresh_props will reuse, even
                    # if an intermediate draft dropped and then restored an ID.
                    live = rt.active.state
                    anchor, target, placements = live.anchor, live.target, live.placements
                elif pos is not None:
                    anchor = (*pos, player.yaw / 1000)
                    placements = _placements(plan, placements, anchor=anchor, target=target)
                    # Props use independent placements. Only an existing terrain
                    # root can pin the shared terrain origin to its old position.
                    if (rt.active and isinstance(rt.active.plan, logic.Plan)
                            and plan.here_terrain_ids & rt.active.plan.here_terrain_ids):
                        anchor = rt.active.state.anchor
                try:
                    logic.simulate(plan, anchor=anchor, target=target, placements=placements)
                except ValueError as exc:
                    _debug(room, "failed", turn=rt.draft_turn, failure="simulation")
                    return await reply(hub, player, "ext_error", str(exc))
        elif (cmd == "ext_replay" and value is None and rt.active and not rt.draft
              and isinstance(rt.active.plan, logic.Plan)
              and (rt.active.state.finished or rt.active.state.quest_status == "complete")):
            plan = None
        elif ((cmd == "ext_disable" and rt.active) or (cmd == "ext_rollback" and rt.history)) and value is None:
            plan = None
        else:
            return await reply(hub, player, "ext_error", "操作无效或预览已过期")
        rt.change = (player, cmd, plan, anchor, target, placements)
        rt.next_change = time.monotonic() + .5


async def _drain_moves(hub, player):
    try:
        while player.dream_frame:
            room, revision, packet = player.dream_frame
            player.dream_frame = None
            if (player.joined and hub.clients.get(player.ws) is player and hub.rooms.get(player.room_id) is room
                    and room.runtime.revision == revision and hub._ai_access(player.admin_session_key)):
                for part in packet if isinstance(packet, tuple) else (packet,):
                    send = hub._send_text if isinstance(part, str) else hub._send_bytes
                    await send(player.ws, part)
    finally:
        player.sending_dream_frame = False


def queue_moves(hub, room, player, packet):
    # At most one in-flight write and one replaceable frame per connection.
    # A slow receiver must not hold the hub lock or stall the next room update.
    player.dream_frame = (room, room.runtime.revision, packet)
    if not player.sending_dream_frame:
        player.sending_dream_frame = True
        background(hub, _drain_moves(hub, player))


async def tick(hub, room, dt=.1, *, defer_moves=False):
    rt = room.runtime
    if not rt.change and not rt.active:
        return
    members = hub._room_players(room.id)
    action = None
    previous = rt.active
    if rt.change:
        player, cmd, plan, anchor, target, placements = rt.change
        rt.change = None
        if owner(hub, player, room):
            try:
                if cmd == "ext_publish":
                    rt.activate(plan, members, anchor, target, placements)
                elif cmd == "ext_replay":
                    rt.replay(members)
                elif cmd == "ext_disable":
                    rt.disable(members)
                else:
                    rt.rollback(members)
            except flight.Occupied as exc:
                await reply(hub, player, "ext_error", str(exc))
            except Exception:
                _debug(room, "failed", failure="switch")
                await reply(hub, player, "ext_error", "版本切换失败，已保留当前玩法")
            else:
                action = cmd
                if cmd != "ext_publish":
                    rt.turn += 1
                rt.release_turn = rt.draft_turn if cmd == "ext_publish" else rt.turn
    try:
        if action and combat.active(room) and (not rt.active or not previous or previous.run != rt.active.run):
            await combat.reset(hub, room)
        messages = rt.tick()
        packet = await combat.tick(hub, room, rt, time.monotonic(), dt, defer_moves=defer_moves)
        if packet:
            for member in members:
                queue_moves(hub, room, member, packet)
    except Exception:
        _debug(room, "failed", turn=rt.release_turn, failure="runtime")
        action = "auto_rollback"
        try:
            rt.rollback(members, recover=True)
            messages = ["扩展异常，已恢复上一版本"]
        except Exception:
            # No valid fallback, or it could not be restored. Retain all saved versions.
            rt.disable(members, discard_failed=True)
            messages = ["扩展异常，已暂停其他规则。请所有人离开建筑原址后再召回。" if rt.active else "扩展异常，已停用"]
        await combat.reset(hub, room)
    if not action and messages is None:
        return
    snapshot = rt.snapshot()
    if "enemies" in snapshot:
        _debug(room, "encounter", turn=rt.release_turn, alive=snapshot["enemies"],
               waves=snapshot["waves"], visited=len(snapshot.get("visited", ())),
               quest=snapshot.get("questStatus"), timers=len(snapshot["timers"]))
    if action:
        background(hub, archive(rt.instance, rt.revision, room.id, action,
                                json.dumps(snapshot, ensure_ascii=False),
                                json.dumps(builder.source(rt.active.plan) if rt.active else None, ensure_ascii=False)))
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
    # A line belongs to this tick only. Joins and release snapshots never replay it.
    extra = [rt.voices] if rt.voices else []
    if action == "auto_rollback":
        extra = [[], action]
    views = {}
    for member in members:
        if member.local_client not in views:
            views[member.local_client] = dict(snapshot, voiceEnabled=speech.configured(member.local_client))
        await reply(hub, member, "ext_state", views[member.local_client], messages or [], *extra)
