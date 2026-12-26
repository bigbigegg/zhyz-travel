"""Authorize a specific draft audition or already-triggered room line."""
import asyncio
import json
import re
import time

from aiohttp import web

from . import bridge, logic, speech


def _reject(status):
    return web.json_response({"ok": False}, status=status, headers={"Cache-Control": "no-store"})


def _unique(pairs):
    value = dict(pairs)
    if len(value) != len(pairs):
        raise ValueError
    return value


def _parse(body):
    data = json.loads(body.decode("utf-8"), object_pairs_hook=_unique)
    if (type(data) is not dict or data.keys() != {"name", "voice", "text", "preview"}
            or type(data["preview"]) is not bool):
        raise ValueError
    line = data["name"], data["voice"], data["text"]
    if not all(type(field) is str for field in line):
        raise ValueError
    return line, data["preview"]


def _authorize(hub, request, rid, line, preview):
    # Called with hub.lock held, both before and after the slow provider request.
    room = hub.rooms.get(rid)
    guest, key = hub._defense_guest(request), hub._admin_session_key(request)
    if not room or not room.runtime or not guest or not hub._ai_access(key):
        raise web.HTTPForbidden()
    player = next((p for p in hub._room_players(rid)
                   if p.guest == guest and p.admin_session_key == key and p.joined
                   and not p.ws.closed and hub.clients.get(p.ws) is p
                   and (not preview or bridge.owner(hub, p, room))), None)
    if player is None:
        raise web.HTTPForbidden()
    rt = room.runtime
    if rt.instance != request.match_info["instance"] or str(rt.revision) != request.match_info["revision"]:
        raise web.HTTPConflict()
    if preview:
        draft = rt.draft
        if not draft or rt.change or draft[0] != player.id:
            raise web.HTTPConflict()
        plan = draft[2]
        if not isinstance(plan, logic.Plan) or not any(
                a["type"] == "voice.say" and (a["name"], a["voice"], a["text"]) == line
                for a in plan.actions.values()):
            raise web.HTTPForbidden()
        return room, rt, player, draft
    if not rt.active or line not in rt.spoken:
        raise web.HTTPForbidden()
    return room, rt, player, rt.active


def _admit(rt, guest):
    now, who = time.monotonic(), hash(guest)
    requests = rt.voice_requests
    while requests and requests[0][0] <= now - 60:
        requests.popleft()
    if len(requests) >= 60 or sum(identity == who for _, identity in requests) >= 20:
        return False
    requests.append((now, who))
    return True


async def serve(hub, request):
    _, error = hub._admin_guard(request)
    if error is not None:
        return error
    room = request.match_info["room"]
    if request.headers.get("X-Dream-Voice") != "1" or not re.fullmatch(r"[0-9]{6}", room):
        return _reject(403)
    if request.content_type != "application/json" or "Content-Encoding" in request.headers:
        return _reject(415)
    if not request.content_length or request.content_length > 2048:
        return _reject(413)
    try:
        line, preview = _parse(await asyncio.wait_for(request.read(), timeout=5))
    except (ValueError, RecursionError, asyncio.TimeoutError):
        return _reject(400)

    rid = int(room)
    try:
        async with hub.lock:
            grant = _authorize(hub, request, rid, line, preview)
            _, rt, player, _ = grant
            if not _admit(rt, player.guest):
                return _reject(429)
            local = player.local_client and bridge.local_client(request)
        started = time.monotonic()
        try:
            wav = await speech.audio(line[1], line[2], local_client=local)
        except Exception:
            # A provider exception may contain private dialogue or a signed link.
            bridge._debug(grant[0], "voice", status="failed", preview=preview,
                          elapsed_ms=round((time.monotonic() - started) * 1000))
            return _reject(503)
        async with hub.lock:
            current = _authorize(hub, request, rid, line, preview)
            if any(before is not after for before, after in zip(grant, current)):
                return _reject(409)
    except web.HTTPException as exc:
        return _reject(exc.status)
    bridge._debug(grant[0], "voice", status="ready", preview=preview,
                  elapsed_ms=round((time.monotonic() - started) * 1000))
    return web.Response(body=wav, content_type="audio/wav",
                        headers={"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"})
