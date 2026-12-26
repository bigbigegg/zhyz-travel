"""Exercise room-bound audio authorization over HTTP, with no real speech calls."""
import asyncio
import time
import unittest
from unittest.mock import patch

from aiohttp import web
from aiohttp.test_utils import TestClient, TestServer, make_mocked_request

from server import app
from server.extensions import logic, runtime, voice

LINE = dict(name="守灯人", voice="elder", text="灯亮了。", preview=False)
LATER = dict(LINE, text="再试一次。")
WAV = b"offline speech"


def script():
    rules = []
    for event, line in [("room.start", LINE), ("player.death", LATER)]:
        say = {k: v for k, v in line.items() if k != "preview"}
        rules.append(dict(when=event, actions=[dict(type="voice.say", **say)]))
    return logic.compile_script(dict(sdk="2", title="守灯人", vars={}, rules=rules))


class VoiceTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        env = patch.object(app, "_server_env", return_value="test")
        env.start()
        self.addCleanup(env.stop)
        mock = patch.object(voice.speech, "audio", return_value=WAV)
        self.audio = mock.start()
        self.addCleanup(mock.stop)
        self.hub = hub = object.__new__(app.CampusHub)
        hub.lock = asyncio.Lock()
        hub.admin_cookie = "test_admin"
        hub.admin_config = dict(username="demo", sessions={})
        self.room = room = app.Room(123456, "demo", "dream", owner_id=1)
        self.rt = room.runtime = runtime.RoomRuntime()
        hub.rooms, hub.clients = {room.id: room}, {}
        self.players = {}
        for pid, token in enumerate(["owner", "peer", "third", "fourth"], 1):
            req = make_mocked_request("POST", "/", headers={"Cookie": "test_admin=" + token})
            key = hub._admin_session_key(req)
            hub.admin_config["sessions"][key] = time.time() + 600
            ws = web.WebSocketResponse()
            self.players[token] = hub.clients[ws] = app.Player(
                ws=ws, id=pid, room_id=room.id, joined=True, guest=str(pid)*48,
                admin_session_key=key, local_client=True)
        room.owner_guest = self.players["owner"].guest

        async def serve(request):
            return await voice.serve(hub, request)

        api = web.Application()
        api.router.add_post("/{room}/{instance}/{revision}", serve)
        self.client = TestClient(TestServer(api))
        await self.client.start_server()
        self.addAsyncCleanup(self.client.close)
        self.plan = script()
        self.rt.activate(self.plan, [])
        self.rt.tick()
        self.url = f"/{room.id}/{self.rt.instance}/{self.rt.revision}"

    async def post(self, status, line=LINE, *, token="owner", guest=None, url=None, headers=None, data=None):
        if guest is None:
            guest = self.players.get(token, self.players["owner"]).guest
        cookies = {"test_admin": token, "campus_guest_test": guest}
        request = dict(headers={"X-Dream-Voice": "1", **(headers or {})}, cookies=cookies)
        if data is None:
            request["json"] = line
        else:
            request["data"] = data
        async with self.client.post(url or self.url, **request) as response:
            self.assertEqual(response.status, status)
            if status == 200:
                self.assertEqual(response.content_type, "audio/wav")
                self.assertEqual(response.headers["Cache-Control"], "no-store")
                self.assertEqual(await response.read(), WAV)
            else:
                body = await response.read()
                self.assertNotIn(WAV, body)
                self.assertNotIn(b"private detail", body)
                self.assertEqual(response.content_type, "application/json")

    async def test_only_exact_triggered_lines_with_matching_member_and_version(self):
        for line in [dict(LINE, name="陌生人"), dict(LINE, voice="young"), dict(LINE, text="任意句子"), LATER]:
            await self.post(403, line)
        await self.post(401, token="unknown")
        await self.post(403, token="peer", guest=self.room.owner_guest)
        await self.post(403, url=self.url.replace("123456", "12345"))
        await self.post(403, url=self.url.replace("123456", "987654"))
        await self.post(409, url="/123456/other/1")
        await self.post(409, url=self.url[:-1]+"0")
        self.audio.assert_not_awaited()
        await self.post(200, token="peer")
        self.audio.assert_awaited_once_with("elder", LINE["text"], local_client=True)
        self.rt.enqueue("player.death", 2)
        self.rt.tick()
        await self.post(200, LATER)
        self.rt.activate(self.plan, [])
        await self.post(409, LATER)
        await self.post(403, LATER, url=self.url[:-1]+"2")
        self.assertEqual(self.audio.await_count, 2)

    async def test_audition_only_by_owner_and_for_current_private_draft(self):
        self.rt = self.room.runtime = runtime.RoomRuntime()
        self.url = f"/123456/{self.rt.instance}/0"
        preview = dict(LATER, preview=True)
        await self.post(409, preview)
        self.rt.draft = (2, "draft", self.plan, None, {})
        await self.post(409, preview)
        await self.post(403, preview, token="peer")
        self.rt.draft = (1, "draft", self.plan, None, {})
        await self.post(403, preview, token="peer")
        await self.post(403, dict(preview, text="随意改写"))
        await self.post(403, LATER)
        await self.post(200, preview)
        self.rt.clear_editor()
        await self.post(409, preview)
        self.audio.assert_awaited_once()

    async def test_strict_json_headers_and_size(self):
        for data in ([], dict(LINE, preview=1), dict(LINE, voice=[]), dict(LINE, extra=True), {}):
            await self.post(400, data)
        headers = {"Content-Type": "application/json"}
        await self.post(400, data=b"not json", headers=headers)
        await self.post(400, data=b'{"name":"a","name":"b","voice":"elder","preview":false,"text":"hi"}',
                        headers=headers)
        await self.post(413, data=b"x"*2049, headers=headers)
        await self.post(413, data=b"", headers=headers)
        await self.post(403, headers={"X-Dream-Voice": "0"})
        await self.post(415, headers={"Content-Encoding": "identity"})
        await self.post(415, data=b"not JSON")
        self.audio.assert_not_awaited()

    async def test_provider_call_outside_lock_with_locality_and_failure_redaction(self):
        locks = []

        async def fail(*args, **kwargs):
            locks.append(self.hub.lock.locked())
            raise RuntimeError("private detail")

        self.audio.side_effect = fail
        await self.post(503, headers={"X-Forwarded-For": "127.0.0.1"})
        self.assertEqual(locks, [False])
        self.audio.assert_awaited_once_with("elder", LINE["text"], local_client=False)
        self.players["owner"].local_client = False
        self.audio.side_effect = None
        await self.post(200)
        self.assertFalse(self.audio.await_args.kwargs["local_client"])

    async def test_recheck_membership_credentials_revision_and_draft_after_synthesis(self):
        owner = self.players["owner"]
        self.rt.draft = (1, "old", self.plan, None, {})
        changes = [
            (self.rt, "draft", (1, "new", self.plan, None, {}), 409),
            (self.rt, "revision", 7, 409),
            (self.hub, "clients", {}, 403),
            (owner, "joined", False, 403),
            (self.hub, "rooms", {}, 403),
            (self.hub, "admin_config", {"sessions": {}}, 403),
        ]
        for obj, field, value, status in changes:
            with self.subTest(field=field):
                before = getattr(obj, field)

                async def change(*args, **kwargs):
                    setattr(obj, field, value)
                    return WAV

                self.audio.side_effect = change
                try:
                    await self.post(status, dict(LINE, preview=field == "draft"))
                finally:
                    setattr(obj, field, before)
        self.assertEqual(self.audio.await_count, len(changes))

    async def test_limits_per_visitor_and_room_expire(self):
        for token in ("owner", "peer", "third"):
            for _ in range(20):
                await self.post(200, token=token)
            await self.post(429, token=token)
        await self.post(429, token="fourth")
        self.assertEqual(self.audio.await_count, 60)
        requests = self.rt.voice_requests
        self.assertEqual(len(requests), 60)
        for index, (when, identity) in enumerate(requests):
            requests[index] = (when-61, identity)
        await self.post(200)
        self.assertEqual(len(requests), 1)
