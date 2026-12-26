"""Local HTTP uploads; no production sessions, captures, model or database."""
import asyncio
import base64
import sqlite3
import tempfile
import time
import unittest
from contextlib import closing
from pathlib import Path
from unittest.mock import patch

from aiohttp import FormData, web
from aiohttp.test_utils import TestClient, TestServer, make_mocked_request

from server import app
from server.extensions import captures, runtime

# Solid black 480x300 JPEG. The repeated zero bytes are the compressed raster.
JPEG = base64.b64decode(
    "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwg"
    "JC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIy"
    "MjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAEsAeADASIAAhEBAxEB/8QAFQABAQAA"
    "AAAAAAAAAAAAAAAAAAj/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAA"
    "AAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AJ/A"
) + bytes(854) + b"\x7f\xff\xd9"


def form(names=captures.FIELDS, image=JPEG):
    data = FormData()
    for name in names:
        # A JPEG comment distinguishes views even when fields arrive in reverse order.
        content = image[:2] + b"\xff\xfe\x00\x04" + name.encode() + image[2:]
        data.add_field(name, content, filename=name + ".jpg", content_type="image/jpeg")
    return data


class CaptureTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        for patcher in (patch.object(captures, "DATABASE", self.root / "test.sqlite3"),
                        patch.object(app, "_server_env", return_value="test")):
            patcher.start()
            self.addCleanup(patcher.stop)
        hub = self.hub = object.__new__(app.CampusHub)
        hub.lock = asyncio.Lock()
        hub.admin_cookie = "test_admin"
        hub.admin_config = dict(username="demo", sessions={})
        for cookie in ("peer", "owner"):
            req = make_mocked_request("POST", "/", headers={"Cookie": "test_admin=" + cookie})
            key = hub._admin_session_key(req)
            hub.admin_config["sessions"][key] = time.time() + 600
        room = self.room = app.Room(123456, "demo", "dream", owner_id=1)
        room.runtime = runtime.RoomRuntime()
        room.runtime.revision = 3
        room.owner_guest = "a" * 48
        hub.rooms = {room.id: room}
        ws = web.WebSocketResponse()
        self.player = app.Player(ws=ws, id=1, room_id=room.id, joined=True,
                                 guest=room.owner_guest, admin_session_key=key)
        hub.clients = {ws: self.player}

        async def upload(request):
            return await captures.upload(hub, request)

        api = web.Application()
        api.router.add_post("/{room}/{instance}/{revision}", upload)
        self.client = TestClient(TestServer(api))
        await self.client.start_server()
        self.addAsyncCleanup(self.client.close)
        self.url = f"/{room.id}/{room.runtime.instance}/3"

    async def post(self, status, *, data=None, url=None, token="owner", guest="a"*48, header="1"):
        response = await self.client.post(url or self.url, data=form() if data is None else data,
                                          headers={"X-Dream-Capture": header},
                                          cookies={"test_admin": token, "campus_guest_test": guest})
        self.assertEqual(response.status, status)
        self.assertEqual((await response.json())["ok"], status == 200)

    async def test_private_atomic_upload_and_export(self):
        await self.post(200, data=form(reversed(captures.FIELDS)))
        await self.post(200)
        self.assertEqual((await self.client.get(self.url)).status, 405)
        self.assertEqual(captures.DATABASE.stat().st_mode & 0o077, 0)
        with closing(sqlite3.connect(captures.DATABASE)) as db:
            self.assertEqual(db.execute("SELECT count(*) FROM captures").fetchone(), (1,))
        self.assertIsNone(captures.export(123456, revision=2))
        self.assertIsNone(captures.export(123456, instance="other"))
        self.assertIsNone(captures.export(654321))
        with patch.object(tempfile, "tempdir", str(self.root)):
            directory = captures.export(123456)
        self.assertEqual(len(list(directory.iterdir())), 6)
        for name in captures.FIELDS:
            phase = "before" if name[0] == "b" else "after"
            self.assertEqual((directory / f"{phase}-{name[1]}.jpg").read_bytes()[6:8], name.encode())

    async def test_auth_and_room_version(self):
        await self.post(401, token="unknown")
        await self.post(403, token="peer")
        await self.post(403, guest="b"*48)
        await self.post(403, header="")
        for old in [self.url[:-1]+"2", "/123456/old/3", self.url.replace("123456", "654321")]:
            await self.post(403, url=old)
        self.room.owner_id = 2
        await self.post(403)
        self.room.owner_id = 1
        self.player.joined = False
        await self.post(403)
        self.player.joined = True
        self.hub.admin_config["mustChangePassword"] = True
        await self.post(403)
        self.assertFalse(captures.DATABASE.exists())

    async def test_recheck_after_body_read(self):
        original = captures._images

        async def stale(request):
            result = await original(request)
            self.room.runtime.revision += 1
            return result

        with patch.object(captures, "_images", stale):
            await self.post(403)
        self.assertFalse(captures.DATABASE.exists())

    async def test_strict_frames_and_body_limits(self):
        await self.post(415, data=b"wrong type")
        await self.post(413, data=bytes(captures.MAX_BODY + 1))
        await self.post(400, data=form(captures.FIELDS[:5]))
        await self.post(400, data=form((*captures.FIELDS, "b0")))
        await self.post(400, data=form((*captures.FIELDS, "xx")))
        for image in (JPEG[:-1], JPEG.replace(b"\x01\x2c\x01\xe0", b"\x01\x2c\x01\xdf"),
                      JPEG[:2] + b"\xff\xc0\x00\x00" + JPEG[2:], JPEG + bytes(captures.MAX_IMAGE)):
            await self.post(400, data=form(image=image))
        self.assertFalse(captures.DATABASE.exists())

    async def test_retention_on_write_and_idle_cleanup(self):
        await captures.cleanup()
        self.assertFalse(captures.DATABASE.exists())
        with patch.object(captures, "MAX_PAIRS", 2):
            for rev in range(3):
                captures._save(123456, "demo", rev, (JPEG,)*6)
        with closing(sqlite3.connect(captures.DATABASE)) as db, db:
            self.assertEqual(db.execute("SELECT revision FROM captures ORDER BY revision").fetchall(), [(1,), (2,)])
            db.execute("UPDATE captures SET created=0 WHERE revision=1")
        await captures.cleanup()
        with closing(sqlite3.connect(captures.DATABASE)) as db:
            self.assertEqual(db.execute("SELECT revision FROM captures").fetchall(), [(2,)])
