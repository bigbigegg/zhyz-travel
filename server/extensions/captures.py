"""Private owner-supplied dream views. Export locally with
python -m server.extensions.captures ROOM [--revision N] [--instance ID]
"""
import argparse
import asyncio
import logging
import re
import sqlite3
import struct
import tempfile
import time
from contextlib import closing
from pathlib import Path

from aiohttp import BodyPartReader, web
from aiohttp.http_exceptions import BadHttpMessage

from . import bridge

DATABASE = Path(__file__).resolve().parents[1] / "extensions.sqlite3.captures"
FIELDS = ("b0", "b1", "b2", "a0", "a1", "a2")
MAX_IMAGE = 140 * 1024
MAX_BODY = len(FIELDS) * MAX_IMAGE + 16 * 1024
MAX_PAIRS = 128
TTL = 7 * 86400


def _jpeg(data):
    """Check the JPEG frame dimensions, not the caller's filename or MIME alone.

    Read marker lengths up to the first scan. No pixel decoding in the game process.
    """
    if not data.startswith(b"\xff\xd8") or not data.endswith(b"\xff\xd9"):
        return False
    i, frame = 2, False
    while i + 4 < len(data) - 2:
        if data[i] != 0xff:
            return False
        marker = data[i + 1]
        length = int.from_bytes(data[i + 2:i + 4], "big")
        end = i + 2 + length
        if length < 2 or end >= len(data) - 2:
            return False
        if marker in (0xc0, 0xc1, 0xc2):  # baseline, extended or progressive SOF
            if frame or length < 11 or length != 8 + 3 * data[i + 9]:
                return False
            if struct.unpack_from(">BHH", data, i + 4) != (8, 300, 480):  # precision, height, width
                return False
            frame = True
        elif marker == 0xda:  # start of scan
            return frame and length >= 8 and length == 6 + 2 * data[i + 4]
        elif marker not in (0xc4, 0xdb, 0xdd, 0xfe) and not 0xe0 <= marker <= 0xef:
            return False
        i = end
    return False


async def _images(request):
    images = {}
    async for part in await request.multipart():
        if (not isinstance(part, BodyPartReader) or part.name not in FIELDS or part.name in images
                or part.headers.get("Content-Type") != "image/jpeg"
                or "Content-Encoding" in part.headers or "Content-Transfer-Encoding" in part.headers):
            raise ValueError
        data = bytearray()
        while chunk := await part.read_chunk():
            data.extend(chunk)
            if len(data) >= MAX_IMAGE:
                raise ValueError
        if not _jpeg(data):
            raise ValueError
        images[part.name] = bytes(data)
    if len(images) != len(FIELDS):
        raise ValueError
    return tuple(images[name] for name in FIELDS)


def _prune(db):
    db.execute("PRAGMA secure_delete=ON")
    db.execute("DELETE FROM captures WHERE created < ?", (time.time() - TTL,))
    db.execute("""DELETE FROM captures WHERE rowid IN
                  (SELECT rowid FROM captures ORDER BY created DESC, rowid DESC LIMIT -1 OFFSET ?)""",
               (MAX_PAIRS,))


def _cleanup():
    if DATABASE.is_file():
        with closing(sqlite3.connect(DATABASE)) as db, db:
            _prune(db)


async def cleanup():
    """May run at startup or on a housekeeping timer, even without new uploads."""
    try:
        await asyncio.to_thread(_cleanup)
    except (OSError, sqlite3.Error):
        logging.getLogger("campus").exception("Could not prune dream views")


def _save(room, instance, revision, images):
    DATABASE.touch(mode=0o600, exist_ok=True)
    with closing(sqlite3.connect(DATABASE)) as db, db:
        db.execute("""CREATE TABLE IF NOT EXISTS captures (
            room INTEGER, instance TEXT, revision INTEGER, created REAL,
            b0 BLOB, b1 BLOB, b2 BLOB, a0 BLOB, a1 BLOB, a2 BLOB,
            PRIMARY KEY (room, instance, revision))""")
        db.execute("INSERT OR IGNORE INTO captures VALUES (?,?,?,?,?,?,?,?,?,?)",
                   (room, instance, revision, time.time(), *images))
        _prune(db)


def _authorized(hub, request, rid):
    room = hub.rooms.get(rid)
    if not room or not room.runtime:
        return False
    rt = room.runtime
    if (rt.instance != request.match_info["instance"] or str(rt.revision) != request.match_info["revision"]
            or rt.revision <= 0):
        return False
    guest, key = hub._defense_guest(request), hub._admin_session_key(request)
    return bool(guest and guest == room.owner_guest and any(
        p.admin_session_key == key and bridge.owner(hub, p, room) for p in hub._room_players(rid)))


async def upload(hub, request):
    """Authenticate both before receiving frames and after the potentially slow upload."""
    _, error = hub._admin_guard(request)
    if error is not None:
        return error
    rid = request.match_info["room"]
    if request.headers.get("X-Dream-Capture") != "1" or not re.fullmatch(r"[0-9]{6}", rid):
        return web.json_response({"ok": False}, status=403)
    rid = int(rid)
    async with hub.lock:
        if not _authorized(hub, request, rid):
            return web.json_response({"ok": False}, status=403)
    if request.content_length is None or request.content_length > MAX_BODY:
        return web.json_response({"ok": False}, status=413)
    if request.content_type != "multipart/form-data" or "Content-Encoding" in request.headers:
        return web.json_response({"ok": False}, status=415)
    try:
        images = await asyncio.wait_for(_images(request), timeout=15)
    except (ValueError, KeyError, AssertionError, BadHttpMessage, asyncio.TimeoutError):
        return web.json_response({"ok": False}, status=400)
    async with hub.lock:
        if not _authorized(hub, request, rid):
            return web.json_response({"ok": False}, status=403)
    try:
        await asyncio.to_thread(_save, rid, request.match_info["instance"], int(request.match_info["revision"]), images)
    except (OSError, sqlite3.Error):
        logging.getLogger("campus").exception("Could not store dream views")
        return web.json_response({"ok": False}, status=503)
    return web.json_response({"ok": True})


def export(room, *, revision=None, instance=None):
    """Export the latest matching six views to a new private temporary directory."""
    if not DATABASE.is_file():
        return None
    with closing(sqlite3.connect(DATABASE)) as db, db:
        _prune(db)
        row = db.execute("""SELECT room, revision, b0,b1,b2,a0,a1,a2 FROM captures
                            WHERE room=? AND (? IS NULL OR revision=?) AND (? IS NULL OR instance=?)
                            ORDER BY created DESC, rowid DESC LIMIT 1""",
                         (room, revision, revision, instance, instance)).fetchone()
    if not row:
        return None
    directory = Path(tempfile.mkdtemp(prefix=f"dream-{row[0]}-r{row[1]}-"))
    for name, data in zip(FIELDS, row[2:]):
        phase = "before" if name.startswith("b") else "after"
        (directory / f"{phase}-{name[1]}.jpg").write_bytes(data)
    return directory


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="导出最近一组造梦前后对照图至私有临时目录")
    parser.add_argument("room", type=int)
    parser.add_argument("--revision", type=int)
    parser.add_argument("--instance")
    args = parser.parse_args()
    output = export(args.room, revision=args.revision, instance=args.instance)
    if not output:
        parser.error("没有匹配的未过期对照图")
    print(output)
