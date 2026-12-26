"""Only this adapter sees sockets, players and the authoritative room."""
import asyncio
import json
import logging
import re
import secrets
import sqlite3
import time
from contextlib import closing
from pathlib import Path

from . import builder, provider, world

LOG = logging.getLogger("campus")
DATABASE = Path(__file__).resolve().parents[1] / "extensions.sqlite3"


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


async def prepare(hub, player, room, revision, request):
    rt = room.runtime
    current = rt.active.plan if rt.active else None
    try:
        plan, report = await builder.preview(request, current, local_client=player.local_client)
        async with hub.lock:
            if owner(hub, player, room) and rt.revision == revision and not rt.change:
                token = secrets.token_hex(12)
                rt.draft = (player.id, token, plan)
                summary = plan.summary()
                summary["preserve"] = bool(current and current.compatible(plan))
                await reply(hub, player, "ext_preview", revision, token, summary, plan.script, report)
    except Exception as exc:
        if not isinstance(exc, ValueError):
            LOG.exception("Extension preview failed")
        if owner(hub, player, room):
            await reply(hub, player, "ext_error", str(exc) if isinstance(exc, ValueError) else "预览失败")
    finally:
        rt.busy = False


async def command(hub, player, data):
    # All control messages carry the room incarnation and revision the editor saw.
    async with hub.lock:
        room = hub.rooms.get(player.room_id)
        if not owner(hub, player, room):
            return await reply(hub, player, "ext_error", "仅已登录的 AI 玩法房主可以编辑")
        rt = room.runtime
        if (len(data) != 4 or data[1] != rt.instance or type(data[2]) is not int
                or data[2] != rt.revision or rt.change):
            return await reply(hub, player, "ext_error", "版本已变化，请重新预览")
        cmd, _, revision, value = data
        if cmd == "ext_preview":
            model = isinstance(value, dict) and value.get("model") is True
            now = time.monotonic()
            if rt.busy or now < (rt.next_model if model else rt.next_preview):
                return await reply(hub, player, "ext_error", "请稍后再预览")
            rt.busy = True
            rt.draft = None
            if model:
                rt.next_model = now + 5
            else:
                rt.next_preview = now + .4
            background(hub, prepare(hub, player, room, revision, value))
            return
        if time.monotonic() < rt.next_change:
            return await reply(hub, player, "ext_error", "请稍后再操作")
        if cmd == "ext_publish" and rt.draft and rt.draft[:2] == (player.id, value):
            plan = rt.draft[2]
        elif ((cmd == "ext_disable" and rt.active) or (cmd == "ext_rollback" and rt.history)) and value is None:
            plan = None
        else:
            return await reply(hub, player, "ext_error", "操作无效或预览已过期")
        rt.change = (player, cmd, plan)
        rt.next_change = time.monotonic() + .5


async def tick(hub, room):
    rt = room.runtime
    if not rt.change and not rt.active:
        return
    members = hub._room_players(room.id)
    action = None
    if rt.change:
        player, cmd, plan = rt.change
        rt.change = None
        if owner(hub, player, room):
            action = cmd
            if cmd == "ext_publish":
                rt.activate(plan, members)
            elif cmd == "ext_disable":
                rt.disable()
            else:
                rt.rollback(members)
    try:
        messages = rt.tick()
    except Exception:
        LOG.exception("Extension stopped in room %s", room.id)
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
