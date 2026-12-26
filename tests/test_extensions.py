"""Exercise the DSL and real WebSocket adapter without touching live rooms or archives."""
import asyncio
import json
import os
from pathlib import Path
import sqlite3
import tempfile
import unittest
from unittest.mock import patch

from aiohttp import ClientSession, CookieJar, web
from aiohttp.test_utils import TestServer
from server import app, defense_geometry
from server.extensions import bridge, builder, runtime, world

if __package__:
    from . import test_rooms
else:
    import test_rooms


def request(text="当玩家进入厚德楼①，生成 5 个 NPC，并自动创建一个探索任务。"):
    return dict(text=text, building="27", floor=1, model=False)


class RuntimeTests(unittest.TestCase):
    def test_map_export_and_spawn_points(self):
        for key, data in world.catalog().items():
            for floor, size in data["floors"].items():
                spaces = world.get_spaces(key, int(floor))
                plan = runtime.compile_script(builder.exploration(key, int(floor), 5, size))
                self.assertEqual(runtime.simulate(plan), dict(spawned=True, visited=size))
                for i, space in enumerate(spaces, 1):
                    for point in space["points"]:
                        self.assertTrue(defense_geometry.supports(point, 1.8))
                        self.assertEqual(world.locate(spaces, point), i)

    def test_local_edits(self):
        old = runtime.compile_script(builder.local("进入后生成五名幸存者，探索两个房间", "27", 1, None))
        self.assertEqual((old.count, old.goal), (5, 2))
        new = runtime.compile_script(builder.local("再增加三个NPC", "27", 1, old))
        self.assertEqual((new.count, new.goal), (8, 2))
        for text, location in [("进入一楼生成5名NPC", ("27", 1)),
                               ("进入教学楼二楼探索", ("27", 2)),
                               ("进入格致楼②三层探索", ("67", 3))]:
            with self.subTest(text=text):
                self.assertEqual(runtime.compile_script(builder.local(text, "27", 4, None)).location, location)
        for text in ("给我金币", "进入实验楼探索", "创建钥匙", "生成一百个NPC"):
            with self.subTest(text=text), self.assertRaises(ValueError):
                runtime.compile_script(builder.local(text, "27", 1, None))

    def test_strict_fields_limits_and_unknown_events(self):
        for action in ({"type": "filesystem"}, {"type": "npc.spawn", "count": 31},
                       {"type": "npc.spawn", "count": True}, {"type": "npc.spawn", "count": -1},
                       {"type": "npc.remove", "room": 0}, {"type": "quest.create", "title": "a", "count": 6},
                       {"type": "ui.broadcast", "text": "a"*81}):
            script = builder.exploration("27", 1, 5, 3)
            script["rules"][0]["actions"] = [action]
            with self.assertRaises(ValueError):
                runtime.compile_script(script)
        script["rules"][0]["when"] = "any"
        with self.assertRaises(ValueError):
            runtime.compile_script(script)

    def test_zone_filter_and_one_shot(self):
        script = builder.exploration("27", 1, 5, 3)
        script["rules"] = [dict(when="zone.enter", zone=2, actions=[
            {"type": "ui.broadcast", "text": "找到了"}])]
        rt = runtime.RoomRuntime()
        rt.activate(runtime.compile_script(script), [])
        for index, expected in [(0, []), (1, ["找到了"]), (2, None), (1, None)]:
            rt.enqueue("player.move", 1, world.get_spaces("27", 1)[index]["center"])
            self.assertEqual(rt.tick(), expected)
        script["rules"][0]["zone"] = 6
        with self.assertRaises(ValueError):
            runtime.compile_script(script)

    def test_event_chain_and_explicit_removal(self):
        script = builder.exploration("27", 1, 5, 3)
        script["rules"] = [
            dict(when="player.enter", actions=[{"type": "npc.spawn", "count": 1}]),
            dict(when="npc.spawn", actions=[{"type": "ui.broadcast", "text": "欢迎"}]),
            dict(when="zone.leave", actions=[{"type": "npc.remove"}])]
        rt = runtime.RoomRuntime()
        rt.activate(runtime.compile_script(script), [])
        self.assertEqual(rt.tick(), ["欢迎"])
        self.assertEqual(len(rt.entities()), 1)
        rt.enqueue("player.move", 1, world.get_spaces("27", 1)[0]["center"])
        rt.tick()
        rt.enqueue("player.move", 1, [0, 0, 0])
        rt.tick()
        self.assertFalse(rt.entities())

    def test_quest_guidance_follows_zone_trigger(self):
        script = builder.exploration("27", 1, 5, 3)
        script["rules"] = [
            dict(when="zone.enter", zone=4, actions=[{"type": "npc.spawn", "count": 2}]),
            dict(when="npc.spawn", actions=[{"type": "quest.create", "count": 2, "title": "探索"}])]
        plan = runtime.compile_script(script)
        self.assertEqual(plan.summary()["trigger"], "zone.enter")
        self.assertEqual(plan.summary()["targetZone"], 4)


class ExtensionSocketTests(unittest.IsolatedAsyncioTestCase):
    read_until = test_rooms.RoomTests.read_until
    rooms = test_rooms.RoomTests.rooms
    join = test_rooms.RoomTests.join

    async def connect(self, *, same_browser=False):
        client = self.client if same_browser else ClientSession(cookie_jar=CookieJar(unsafe=True))
        if not same_browser:
            self.addAsyncCleanup(client.close)
        url = lambda path: path if same_browser else self.client.make_url(path)
        if not (await (await client.get(url("/api/admin/status"))).json())["loggedIn"]:
            login = await client.post(url("/api/admin/login"), json={"username": "test", "password": "test-only"})
            self.assertEqual(login.status, 200)
        ws = await client.ws_connect(url("/campus/ws"))
        self.addAsyncCleanup(ws.close)
        await self.read_until(ws, "self")
        return ws

    async def create(self, ws):
        await ws.send_json(["room_create", "测试", "defense", True, "classic", "zhyz", "ai"])
        return (await self.last("room_created", ws))[1]

    async def asyncSetUp(self):
        await test_rooms.RoomTests.asyncSetUp(self)
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        admin = patch.object(app, "ADMIN_FILE", Path(tmp.name) / "admin.json")
        admin.start()
        self.addCleanup(admin.stop)
        self.hub.admin_config.update(salt="01234567", passwordHash=app._hash_admin_password("test-only", "01234567"))
        archive = patch.object(bridge, "DATABASE", Path(tmp.name)/"versions.sqlite3")
        archive.start()
        self.addCleanup(archive.stop)
        self.host = await self.connect(same_browser=True)
        self.rid = await self.create(self.host)
        await self.join(self.host, self.rid)
        self.room = self.hub.rooms[self.rid]
        self.rt = self.room.runtime
        self.spaces = world.get_spaces("27", 1)
        self.addAsyncCleanup(self.drain)

    async def drain(self):
        if getattr(self.hub, "extension_tasks", None):
            await asyncio.gather(*self.hub.extension_tasks)

    async def send(self, cmd, arg=None, ws=None):
        await (ws or self.host).send_json([cmd, self.rt.instance, self.rt.revision, arg])

    async def last(self, event, ws=None):
        return (await self.read_until(ws or self.host, event))[-1]

    async def tick(self):
        await self.host.send_json(["ping", 0])
        await self.last("pong")
        async with self.hub.lock:
            await bridge.tick(self.hub, self.room)

    async def publish(self, data):
        self.rt.next_preview = self.rt.next_change = 0
        await self.send("ext_preview", data)
        draft = await self.last("ext_preview")
        await self.send("ext_publish", draft[3])
        await self.tick()
        return (await self.last("ext_state"))[2]

    async def move(self, ws, pos):
        await ws.send_json(["move", *(round(v*50) for v in pos), 0, 0])
        await ws.send_json(["ping", 1])
        await self.last("pong", ws)
        async with self.hub.lock:
            await bridge.tick(self.hub, self.room)

    async def test_room_scope_and_late_join(self):
        other, peer = await self.connect(), await self.connect()
        second = await self.create(other)
        await self.join(other, second)
        state = await self.publish(request())
        self.assertFalse(state["started"])
        await self.move(self.host, world.get_spaces("27", 2)[0]["center"])
        self.assertFalse(self.room.extension_npcs)
        await self.move(self.host, self.spaces[0]["center"])
        events = await self.read_until(self.host, "ext_state")
        self.assertEqual(events[-1][2]["visited"], [1])
        self.assertEqual(len(next(e[1] for e in events if e[0] == "list")), 6)
        listing = (await self.rooms())[self.rid]
        self.assertEqual((listing["online"], listing["npcCount"]), (1, 5))
        self.assertFalse(self.hub.rooms[second].extension_npcs)
        await other.send_json(["ping", 42])
        self.assertEqual(await other.receive_json(), ["pong", 42])
        await peer.send_json(["join", "同学", 2, self.rid])
        events = await self.read_until(peer, "gas_state")
        self.assertEqual(next(e[2] for e in events if e[0] == "ext_init")["visited"], [1])
        self.assertEqual(len(next(e[1] for e in events if e[0] == "list")), 7)
        await self.move(peer, self.spaces[0]["center"])
        await self.move(peer, self.spaces[1]["center"])
        self.assertEqual((await self.last("ext_state", peer))[2]["visited"], [1, 2])
        await self.move(self.host, self.spaces[2]["center"])
        update = await self.last("ext_state", peer)
        self.assertEqual(update[2]["visited"], [1, 2, 3])
        self.assertIn("完成", update[3][0])
        self.assertEqual(len(self.room.extension_npcs), 5)

    async def test_hot_reload_rollback_disable_and_archive(self):
        await self.publish(request())
        await self.move(self.host, self.spaces[0]["center"])
        actor = self.hub._room_players(self.rid)[0]
        kit = actor.mode_stats
        old_pos, old_entities = actor.position(), self.room.extension_npcs
        updated = await self.publish(request("把NPC数量改成8个"))
        self.assertEqual((updated["version"], updated["visited"]), (2, [1]))
        self.assertEqual(len(self.room.extension_npcs), 8)
        self.assertEqual(old_entities, self.room.extension_npcs[:5])
        await self.move(self.host, self.spaces[1]["center"])
        await self.last("ext_state")
        await self.move(self.host, old_pos)
        for cmd, version, count in [("ext_rollback", 1, 5), ("ext_disable", 0, 0), ("ext_rollback", 1, 5)]:
            self.rt.next_change = 0
            await self.send(cmd)
            await self.tick()
            state = (await self.last("ext_state"))[2]
            self.assertEqual((state["version"], len(self.room.extension_npcs)), (version, count))
            if version:
                self.assertEqual(state["visited"], [1, 2])
            self.assertIs(actor.mode_stats, kit)
            self.assertEqual(actor.position(), old_pos)
        await self.drain()
        with sqlite3.connect(bridge.DATABASE) as db:
            self.assertEqual(db.execute("SELECT count(*) FROM releases").fetchone()[0], 5)

    async def test_reject_non_owner_stale_preview_and_invalid_script(self):
        peer = await self.connect()
        await self.join(peer, self.rid)
        await self.send("ext_preview", request(), peer)
        self.assertIn("房主", (await self.last("ext_error", peer))[2])
        await self.send("ext_preview", {"script": {"sdk": "1", "code": "invalid"}})
        await self.last("ext_error")
        await self.publish(request())
        await self.host.send_json(["ext_disable", self.rt.instance, 0, None])
        await self.last("ext_error")
        self.assertTrue(self.rt.active)

    async def test_owner_reconnect_and_handoff(self):
        await self.publish(request())
        await self.move(self.host, self.spaces[0]["center"])
        first = self.hub._room_players(self.rid)[0]
        await self.host.close()
        await asyncio.sleep(0)
        # Browser identity belongs to the cookie jar, never the numeric socket id.
        self.assertNotIn(first.id, self.rt.inside)
        self.assertTrue(self.rt.active)
        self.client.session.cookie_jar.clear()
        self.host = await self.connect(same_browser=True)
        await self.join(self.host, self.rid)
        self.room.owner_deadline = 0
        async with self.hub.lock:
            await self.hub._defense_members_locked(self.room)
        member = self.hub._room_players(self.rid)[0]
        self.assertEqual(self.room.owner_id, member.id)
        self.assertNotEqual(first.id, member.id)
        self.assertEqual(self.rt.snapshot()["visited"], [1])
        await self.publish(request("生成6个NPC"))
        self.assertEqual(len(self.room.extension_npcs), 6)
        await self.host.close()
        self.host = await self.connect(same_browser=True)
        await self.host.send_json(["join", "房主", 1, self.rid])
        events = await self.read_until(self.host, "gas_state")
        self.assertEqual(next(e[2] for e in events if e[0] == "ext_init")["visited"], [1])
        self.assertEqual(self.room.owner_guest, self.hub._room_players(self.rid)[0].guest)

    async def test_leave_before_tick_cancels_publication(self):
        await self.send("ext_preview", request())
        draft = await self.last("ext_preview")
        await self.send("ext_publish", draft[3])
        await self.host.send_json(["leave"])
        await self.tick()
        self.assertIsNone(self.rt.active)
        self.assertIsNone(self.rt.draft)
        self.assertIsNone(self.rt.change)

    async def test_ai_admission_and_normal_rooms(self):
        guest = await test_rooms.RoomTests.connect(self)
        await guest.send_json(["room_list"])
        self.assertNotIn(self.rid, [r["id"] for r in (await self.last("room_list", guest))[1]])
        async with ClientSession() as client:
            public = await (await client.get(self.client.make_url("/api/rooms"))).json()
        self.assertFalse(public["canCreateAI"])
        self.assertNotIn(self.rid, [r["id"] for r in public["rooms"]])
        self.assertTrue((await self.rooms())[self.rid]["aiRoom"])
        for command, reply in [(["room_create", "", "defense", True, "classic", "zhyz", "ai"], "room_error"),
                               (["room_join", self.rid], "room_error"),
                               (["join", "test", 1, self.rid], "error")]:
            await guest.send_json(command)
            self.assertEqual((await self.last(reply, guest))[1], "admin_required")
        ordinary = await test_rooms.RoomTests.create(self, guest)
        await self.join(guest, ordinary)
        self.assertIsNone(self.hub.rooms[ordinary].runtime)
        await self.send("ext_preview", dict(request(), model=True), guest)
        self.assertIn("房主", (await self.last("ext_error", guest))[2])

    async def test_logout_cancels_queued_publish_and_removes_member(self):
        await self.send("ext_preview", request())
        await self.send("ext_publish", (await self.last("ext_preview"))[3])
        await self.host.send_json(["ping", 0])
        await self.last("pong")
        self.assertTrue(self.rt.change)
        self.assertEqual((await self.client.post("/api/admin/logout")).status, 200)
        async with self.hub.lock:
            await bridge.tick(self.hub, self.room)
        self.assertIsNone(self.rt.active)
        await self.host.send_json(["ping", 0])
        self.assertEqual((await self.last("room_kicked"))[2], "admin_required")
        self.assertFalse(self.hub._room_players(self.rid))

    async def test_ai_requires_password_change_and_unexpired_session(self):
        self.hub.admin_config["mustChangePassword"] = True
        self.assertNotIn(self.rid, await self.rooms())
        self.hub.admin_config["mustChangePassword"] = False
        self.hub.admin_config["sessions"] = dict.fromkeys(self.hub.admin_config["sessions"], 1)
        async with self.hub.lock:
            player = self.hub._room_players(self.rid)[0]
            self.assertFalse(await self.hub._check_ai_member_locked(player))
        self.assertEqual((await self.last("room_kicked"))[2], "admin_required")

    async def test_fault_rolls_back_only_extension(self):
        await self.publish(request())
        await self.publish(request("生成8个NPC"))
        with patch.object(runtime, "dispatch", side_effect=RuntimeError("fault")), self.assertLogs("campus"):
            await self.move(self.host, self.spaces[0]["center"])
        self.assertEqual(self.rt.active.version, 1)
        self.assertEqual(self.room.mode_state["phase"], "ready")
        await self.tick()
        self.assertEqual(len(self.room.extension_npcs), 5)

    async def test_model_generation_does_not_block_movement(self):
        ready, release = asyncio.Event(), asyncio.Event()

        async def model(req):
            payload = await req.json()
            self.assertIn("厚德楼", payload["messages"][1]["content"])
            ready.set()
            await release.wait()
            content = json.dumps(builder.exploration("27", 1, 7, 2))
            return web.json_response(dict(choices=[dict(message=dict(content=content))]))

        api = web.Application()
        api.router.add_post("/chat", model)
        async with TestServer(api) as server:
            with patch.dict(os.environ, WORLD_AGENT_MODEL="test", WORLD_AGENT_URL=str(server.make_url("/chat")), WORLD_AGENT_KEY=""):
                await self.send("ext_preview", dict(request(), model=True))
                await asyncio.wait_for(ready.wait(), 2)
                await self.move(self.host, self.spaces[0]["center"])
                release.set()
                self.assertEqual((await self.last("ext_preview"))[4]["count"], 7)

    async def test_model_failure_keeps_game_and_allows_local_preview(self):
        await self.publish(request())
        self.rt.next_preview = 0
        with patch.dict(os.environ, WORLD_AGENT_URL="https://example.org/chat", WORLD_AGENT_MODEL="test"), \
                patch.object(builder.provider, "complete", side_effect=ValueError("模型请求频繁")) as complete:
            await self.send("ext_preview", dict(request(), model=True))
            self.assertIn("请求频繁", (await self.last("ext_error"))[2])
            self.assertEqual(self.rt.active.version, 1)
            await self.send("ext_preview", dict(request(), model=True))
            self.assertIn("稍后", (await self.last("ext_error"))[2])
            await self.send("ext_preview", request("改成6个NPC"))
            self.assertEqual((await self.last("ext_preview"))[4]["count"], 6)
            complete.assert_awaited_once()
