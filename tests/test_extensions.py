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
from server.extensions import bridge, builder, diagnostics, runtime, world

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

    async def create(self, ws, *, public=True):
        await ws.send_json(["room_create", "测试", "dream", public])
        return (await self.last("room_created", ws))[1]

    async def join(self, ws, rid):
        await ws.send_json(["join", "测试", 1, rid])
        replies = await self.read_until(ws, "gas_state")
        events = [reply[0] for reply in replies]
        self.assertNotIn("df_init", events)
        info = replies[events.index("room_info")]
        self.assertEqual(info[1:6], [rid, "dream", "造梦师", 10, "测试"])
        self.assertEqual(info[6:], replies[events.index("room_members")][2:4])
        init = replies[events.index("ext_init")]
        self.assertEqual(init[1], rid)
        self.assertEqual(len(init), 5, "service configuration must stay on the server")
        self.assertIs(type(init[4]), bool)
        self.assertEqual(init[2]["instance"], self.hub.rooms[rid].runtime.instance)
        return init[2]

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
        model = patch.dict(os.environ, WORLD_AGENT_KEY_FILE=str(Path(tmp.name) / "unconfigured"),
                           WORLD_AGENT_KEY="", WORLD_AGENT_URL="", WORLD_AGENT_MODEL="")
        model.start()
        self.addCleanup(model.stop)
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

    async def test_round_inputs_and_player_custody(self):
        peers = [self.host]
        for _ in range(9):
            peer = await self.connect(same_browser=True)
            await self.join(peer,self.rid)
            peers.append(peer)
        script = json.loads((Path(__file__).parents[1]/"docs/verification/rounds.json").read_text())
        await asyncio.to_thread(builder.validate, script)  # Cold map compilation can exceed the WS test timeout.
        view = await self.publish({"script":script})
        self.assertEqual(view["scene"]["activity"]["round"],1)
        await self.tick()
        members = self.hub._room_players(self.rid)
        ids = [p.id for p in members]
        def game():
            return self.rt.active.state.scene

        async def hold(ws, key, seconds):
            for _ in range(seconds*5+1):
                await self.send("ext_interact",dict(round=1,id=key),ws)
                await ws.send_json(["ping",1])
                await self.last("pong",ws)
                await self.tick()
                await asyncio.sleep(.2)
            await self.send("ext_interact",dict(round=1,id=None),ws)
            await self.tick()

        x,z = game().defs.sites["中轴路"]
        for ws in peers[:3]:
            await self.move(ws,(x,.12,z))
        self.assertEqual(game().session.items["能量核心"].holder,ids[0])
        lives = self.room.mode_state["dream_health"]
        lives[ids[0]].hp = 1
        for pid in ids[:2]:
            lives[pid].protected_until = 0
        await self.tick()
        self.assertEqual(lives[ids[0]].hp,0)
        self.assertEqual(lives[ids[0]].revive_at,0)
        self.assertEqual(game().session.items["能量核心"].state,"loose")
        await self.move(peers[1],(x+30,.12,z))
        await hold(peers[2],"拾取核心",1)
        self.assertEqual(game().session.items["能量核心"].holder,ids[2])
        await hold(peers[2],"中轴路部署",3)
        self.assertEqual(lives[ids[0]].hp,0)
        self.assertEqual(game().session.items["能量核心"].state,"placed")
        self.assertEqual(set(self.rt.active.state.timers),{"触发"})
        await self.move(peers[2],(x+30,.12,z))
        await self.move(peers[1],(x,.12,z))
        await hold(peers[1],"解除部署",5)
        await self.tick()
        self.assertEqual(game().session.number,2)
        self.assertEqual(lives[ids[0]].hp,100)
        self.assertEqual(self.rt.active.state.vars["防守分"],1)
        self.assertEqual(game().session.items["能量核心"].holder,ids[0])
        await self.send("ext_interact",dict(round=1,id="中轴路部署"))
        await self.tick()
        self.assertFalse(game().session.holds)
        await peers[-1].send_json(["ping",1])
        messages = await self.read_until(peers[-1],"pong")
        states = [msg[2] for msg in messages if msg[0]=="ext_state"]
        self.assertEqual(states[-1]["vars"]["防守分"],1)
        self.assertEqual(states[-1]["scene"]["activity"]["round"],2)

    async def test_entity_ten_seats_late_join_and_replay(self):
        attack = dict(range=15, damage=25, cooldown=1)
        script = dict(sdk="2", title="夺旗", vars={}, rules=[
            dict(when="room.start", actions=[
                dict(type="faction.create", id="甲", color="#112233", capacity=5, attack=attack),
                dict(type="faction.create", id="乙", color="#bb0022", capacity=5, attack=attack),
                dict(type="entity.define", id="旗帜", faction="乙", hp=25, limit=1),
                dict(type="entity.spawn", id="旗帜", at="西门")]),
            dict(when="entity.destroyed", entity="旗帜", actions=[dict(type="finish", text="夺旗成功")])])
        first = await self.publish({"script": script})
        self.assertEqual(len(first["scene"]["units"]), 1)
        for _ in range(9):
            other = await self.connect(same_browser=True)
            init = await self.join(other, self.rid)
            self.assertEqual(len(init["scene"]["teams"]), len(self.hub._room_players(self.rid)))
        self.rt.active.state.scene.next_frame = 0
        await self.tick()
        frame = await self.last("ext_entities", other)
        self.assertEqual(frame[1:4], [self.rid, self.rt.instance, self.rt.revision])
        self.assertEqual(sorted(frame[4]["teams"].values()), sorted(["甲"]*5+["乙"]*5))
        self.assertEqual(self.hub.rooms[0].extension_npcs, [])
        self.room.mode_state["dream_health"][self.room.owner_id].protected_until = 0
        _, _, x, z, *_ = first["scene"]["units"][0]
        await self.move(self.host, (x, .12, z))
        await self.tick()
        final = (await self.last("ext_state"))[2]
        self.assertTrue(final["finished"])
        self.assertEqual(final["scene"]["units"], [])
        self.assertEqual(final["objective"], "夺旗成功")
        self.assertEqual((await self.last("ext_state", other))[2]["scene"], final["scene"])
        self.rt.next_change = 0
        await self.send("ext_replay")
        await self.tick()
        new = (await self.last("ext_state"))[2]
        self.assertFalse(new["finished"])
        self.assertEqual(new["scene"]["units"], first["scene"]["units"])
        self.assertNotEqual(new["scene"]["run"], first["scene"]["run"])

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

    async def test_pig_walk_chat_old_floating_model_and_late_join(self):
        from server.extensions import characters, logic
        old = characters.walking_pig("target", "摆件1")
        old["rules"][0]["actions"][0].update(motion="float")
        await self.move(self.host, (-94, .12, -174))
        # An unsupported hit must not leave a publishable draft.
        bad = dict(label="天空", point=[-94, 45, -182], npc=None, terrain=None)
        await self.send("ext_chat", dict(text="生成一只走来走去的小猪", target=bad))
        self.assertIn("平地", (await self.last("ext_error"))[2])
        self.assertIsNone(self.rt.draft)
        self.rt.next_model = 0
        hit = dict(bad, point=list(logic.FOUNTAIN))
        await self.send("ext_chat", dict(text="生成一只走来走去的小猪", target=hit))
        await self.last("ext_preview")
        original = await self.publish(dict(script=old))
        self.assertNotIn("walk", original["props"][0])
        self.rt.next_model = self.rt.next_change = 0
        await self.send("ext_chat", dict(text="让小猪走来走去，不要漂浮"))
        preview = await self.last("ext_preview")
        await self.send("ext_publish", preview[3])
        await self.tick()
        pig = (await self.last("ext_state"))[2]["props"][0]
        self.assertEqual((pig["id"], pig["walk"]["x"]), ("摆件1", logic.FOUNTAIN[0]))
        self.rt.active.state.props["摆件1"]["_start"] -= 3
        peer = await self.connect()
        late = (await self.join(peer, self.rid))["props"][0]
        self.assertEqual(late["walk"]["x"], pig["walk"]["x"])
        self.assertGreater(late["x"], pig["x"] + 2.9)

    async def test_building_flight_actor_enters_between_preview_and_switch(self):
        point = self.spaces[0]["center"]
        outside = world.get_spaces("29", 1)[0]["center"]
        await self.move(self.host, outside)
        await self.send("ext_preview", dict(template="takeoff", building="27"))
        token = (await self.last("ext_preview"))[3]
        await self.move(self.host, point)
        await self.send("ext_publish", token)
        await self.tick()
        self.assertIn("离开", (await self.last("ext_error"))[2])
        self.assertFalse(self.rt.active)
        await self.move(self.host, outside)
        self.rt.next_change = 0
        await self.send("ext_publish", token)
        await self.tick()
        state = (await self.last("ext_state"))[2]
        self.assertEqual(state["buildingFlight"]["building"], "27")
        self.rt.active.state.flight_started["27"] -= 20
        peer = await self.connect()
        late = await self.join(peer, self.rid)
        self.assertGreaterEqual(late["buildingFlight"]["elapsedMs"], 20000)
        await self.move(peer, [point[0], 0, point[2]])
        self.rt.next_change = 0
        await self.send("ext_disable")
        await self.tick()
        self.assertIn("原址", (await self.last("ext_error"))[2])
        await self.move(peer, outside)
        recalled = await self.publish(dict(template="recall"))
        self.assertNotIn("buildingFlight", recalled)
        self.assertNotIn("buildingFlight", (await self.last("ext_state", peer))[2])
        self.rt.next_change = 0
        await self.send("ext_disable")
        await self.tick()
        disabled = (await self.last("ext_state"))[2]
        self.assertEqual(disabled["version"], 0)
        self.rt.next_change = 0
        await self.send("ext_publish", token)
        self.assertIn("过期", (await self.last("ext_error"))[2])
        fresh = await self.publish(dict(template="takeoff", building="27"))
        self.assertEqual(fresh["instance"], late["instance"])
        self.assertGreater(fresh["revision"], disabled["revision"])
        self.assertLess(fresh["buildingFlight"]["elapsedMs"], 16000)

    async def test_batch_launch_late_join_and_same_browser_other_room(self):
        other = await self.connect(same_browser=True)
        second = await self.create(other)
        await self.join(other, second)
        batch = await self.publish(dict(template="takeoff", buildings=["28", "17"]))
        self.assertEqual([a["building"] for a in batch["buildingFlights"]], ["28", "17"])
        self.assertNotIn("buildingFlight", batch)
        for key in self.rt.active.state.flight_started:
            self.rt.active.state.flight_started[key] -= 20
        peer = await self.connect()
        late = await self.join(peer, self.rid)
        self.assertTrue(all(a["elapsedMs"] >= 20000 for a in late["buildingFlights"]))
        more = await self.publish(dict(template="takeoff", buildings=["27"]))
        flights = more["buildingFlights"]
        self.assertEqual([a["building"] for a in flights], ["28", "17", "27"])
        self.assertGreaterEqual(flights[1]["elapsedMs"], 20000)
        self.assertLess(flights[2]["elapsedMs"], 16000)
        partial = await self.publish(dict(template="recall", buildings=["28"]))
        self.assertEqual([a["building"] for a in partial["buildingFlights"]], ["17", "27"])
        self.assertNotIn("buildingFlights", self.hub.rooms[second].runtime.snapshot())
        self.assertNotIn("buildingFlights", await self.publish(dict(template="recall")))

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
        listing = (await self.rooms())[self.rid]
        self.assertEqual((listing["modeId"], listing["modeName"]), ("dream", "造梦师"))
        self.assertTrue(listing["aiRoom"])
        for command, reply in [(["room_create", "", "dream", True], "room_error"),
                               (["room_join", self.rid], "room_error"),
                               (["join", "test", 1, self.rid], "error")]:
            await guest.send_json(command)
            self.assertEqual((await self.last(reply, guest))[1], "admin_required")
        ordinary = await test_rooms.RoomTests.create(self, guest)
        await test_rooms.RoomTests.join(self, guest, ordinary)
        self.assertIsNone(self.hub.rooms[ordinary].runtime)
        await self.send("ext_preview", dict(request(), model=True), guest)
        self.assertIn("房主", (await self.last("ext_error", guest))[2])

    async def test_dream_owner_cannot_edit_other_rooms(self):
        other = await self.connect()
        for command in (["room_create", "", "defense", True, "classic", "zhyz", "ai"],
                        ["room_create", "", "dream", True, "classic", "zhyz", "escape"]):
            await other.send_json(command)
            self.assertEqual(await other.receive_json(timeout=2), ["room_error", "invalid_mode"])
        second = await self.create(other, public=False)
        await self.join(other, second)
        rt = self.hub.rooms[second].runtime
        self.assertNotEqual(rt.instance, self.rt.instance)
        await self.send("ext_preview", request(), other)
        self.assertEqual((await self.last("ext_error", other))[1], second)
        self.assertIsNone(self.rt.draft)
        self.assertIsNone(rt.draft)
        peer = await self.connect()
        await peer.send_json(["room_join", second])
        self.assertEqual(await peer.receive_json(timeout=2), ["room_error", "private"])
        await peer.send_json(["join", "同学", 2, second])
        self.assertEqual(await peer.receive_json(timeout=2), ["error", "private"])

    async def test_admin_in_defense_has_no_edit_access(self):
        # The active dream must not consume the last defense room slot.
        self.hub.admin_config["defenseMaxRooms"] = 1
        other = await self.connect()
        ordinary = await test_rooms.RoomTests.create(self, other)
        await test_rooms.RoomTests.join(self, other, ordinary)
        self.assertIsNone(self.hub.rooms[ordinary].runtime)
        await self.send("ext_preview", request(), other)
        self.assertIn("房主", (await self.last("ext_error", other))[2])
        self.assertIsNone(self.rt.draft)

    async def test_dream_runs_without_defense_waves(self):
        await self.host.send_json(["df_start"])
        await self.send("ext_preview", request())
        replies = await self.read_until(self.host, "ext_preview")
        self.assertFalse(any(e[0] == "df_state" for e in replies))
        await self.send("ext_publish", replies[-1][3])
        loop = asyncio.create_task(self.hub.mode_loop())
        try:
            self.assertEqual((await self.last("ext_state"))[2]["version"], 1)
            point = self.spaces[0]["center"]
            await self.host.send_json(["move", *(round(v*50) for v in point), 0, 0])
            self.assertEqual((await self.last("ext_state"))[2]["visited"], [1])
        finally:
            loop.cancel()
            await asyncio.gather(loop, return_exceptions=True)
        self.assertFalse(self.room.zombies)
        self.assertNotIn("phase", self.room.mode_state)
        self.assertEqual(len(self.room.extension_npcs), 5)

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
        self.assertNotIn("phase", self.room.mode_state)
        self.assertEqual(self.room.mode_id, "dream")
        await self.tick()
        self.assertEqual(len(self.room.extension_npcs), 5)

    async def test_model_generation_does_not_block_movement(self):
        ready, release = asyncio.Event(), asyncio.Event()

        async def model(req):
            payload = await req.json()
            self.assertIn("厚德楼", payload["messages"][1]["content"])
            ready.set()
            await release.wait()
            action = dict(type="npc.spawn", group="同学", building="27", floor=1, count=5)
            draft = dict(sdk="2", title="探索", vars={}, rules=[
                dict(when="building.enter", building="27", floor=1, actions=[action,
                     dict(type="quest.start", building="27", floor=1, count=2, countEntry=True, text="探索")])])
            content = json.dumps(dict(answer="确认发布后生效", suggestions=[], script=draft))
            return web.json_response(dict(choices=[dict(message=dict(content=content))]))

        api = web.Application()
        api.router.add_post("/chat", model)
        async with TestServer(api) as server:
            with patch.dict(os.environ, WORLD_AGENT_MODEL="test", WORLD_AGENT_URL=str(server.make_url("/chat")), WORLD_AGENT_KEY=""):
                await self.send("ext_preview", dict(request(), model=True))
                await asyncio.wait_for(ready.wait(), 2)
                await self.move(self.host, self.spaces[0]["center"])
                release.set()
                self.assertEqual((await self.last("ext_preview"))[4]["count"], 5)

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

    @staticmethod
    def ramp_reply(width=4):
        action = dict(type="terrain.create", id="云梯", shape="ramp", origin="target",
                      direction="forward", length=12, width=width, rise=4, material="glass")
        script = dict(sdk="2", title="通往星空", vars={}, rules=[dict(when="room.start", actions=[action])])
        return dict(answer=f"云梯宽 {width} 米。", suggestions=["在尽头加一座浮岛"], script=script)

    async def chat(self, text, target=None, event="ext_preview"):
        self.rt.next_model = 0
        value = {"text": text}
        if target is not None:
            value["target"] = target
        await self.send("ext_chat", value)
        return await self.last(event)

    @staticmethod
    def prop_reply(origin="fountain", height=5):
        action = dict(type="object.create", id="私有编号", kind="poop", origin=origin, height=height, bubbles=True)
        script = dict(sdk="2", title="私有标题", vars={}, rules=[dict(when="room.start", actions=[action])])
        return dict(answer="私有回复", suggestions=[], script=script)

    @staticmethod
    def debug_events(log):
        return [json.loads(record.getMessage().removeprefix("dream_debug ")) for record in log.records
                if record.getMessage().startswith("dream_debug ")]

    async def publish_guard_draft(self, draft):
        self.rt.next_change = 0
        await self.send("ext_publish", draft[3])
        await self.tick()
        state = (await self.last("ext_state"))[2]
        self.assertEqual(state.get("spawned"), 1, state)
        guard, = state["npcLocations"]
        self.assertEqual(guard["id"], self.room.extension_npcs[0]["id"])
        self.assertEqual([guard[k] for k in "xyz"], [self.room.extension_npcs[0][k] for k in "xyz"])
        return guard

    async def test_guard_template_owner_only_publish_roster_and_proximity_voice(self):
        peer = await self.connect()
        await self.join(peer, self.rid)
        await self.send("ext_preview", {"template": "guard"}, peer)
        self.assertIn("房主", (await self.last("ext_error", peer))[2])
        self.assertIsNone(self.rt.draft)
        await self.send("ext_preview", {"template": "guard"})
        draft = await self.last("ext_preview")
        spawn, near = draft[5]["rules"]
        action, = spawn["actions"]
        self.assertEqual((spawn["when"], action["origin"], near["when"]), ("room.start", "canteen2", "npc.near"))
        self.assertEqual(near["group"], action["group"])
        self.assertTrue(action["appearance"]["parts"])
        await self.send("ext_publish", draft[3], peer)
        events = await self.read_until(peer, "ext_error")
        self.assertIn("房主", events[-1][2])
        self.assertNotIn("ext_preview", [event[0] for event in events])
        self.assertIsNone(self.rt.active)
        self.assertFalse(self.room.extension_npcs)
        guard = await self.publish_guard_draft(draft)
        self.assertEqual(guard["appearance"], action["appearance"])
        self.assertEqual(tuple(guard[k] for k in "xyz"), tuple(world.CANTEEN2))
        self.assertEqual(guard["place"], "二饭堂门廊")
        events = await self.read_until(peer, "ext_state")
        self.assertEqual(events[-1][2]["npcLocations"], [guard])
        roster = next(event[1] for event in events if event[0] == "list")
        self.assertIn(guard["id"], [item[0] for item in roster])
        self.assertNotIn("欢迎", json.dumps(events[-1], ensure_ascii=False))
        x, y, z = world.CANTEEN2
        await self.move(peer, [x, y, z + 2])
        spoken = await self.last("ext_state")
        self.assertEqual(spoken[4], near["actions"])
        self.assertIn("欢迎", spoken[4][0]["text"])
        self.assertEqual(await self.last("ext_state", peer), spoken)
        late = await self.connect()
        joined = await self.join(late, self.rid)
        self.assertEqual(joined["npcLocations"], [guard])
        self.assertNotIn("欢迎", json.dumps(joined, ensure_ascii=False))
        # Staying within range does not repeat the line. A fresh approach does.
        await self.move(peer, [x, y, z + 1])
        await self.host.send_json(["ping", 17])
        self.assertNotIn("ext_state", [e[0] for e in await self.read_until(self.host, "pong")])
        await self.move(peer, [x, y, z + 8])
        await self.move(peer, [x, y, z + 2])
        self.assertEqual((await self.last("ext_state"))[4], spoken[4])

    async def test_guard_render_report_counts_actor_and_rejects_invalid_counts(self):
        await self.publish({"template": "guard"})
        valid = dict(props=0, terrain=0, actors=1, status="saved")
        with self.assertLogs("campus", level="INFO") as log:
            for invalid in (-1, 31, True, "1"):
                await self.send("ext_render", dict(valid, actors=invalid))
            await self.send("ext_render", valid)
            await self.send("ext_render", dict(valid, actors=0))
            await self.tick()
        report, = [e for e in self.debug_events(log) if e["stage"] == "render"]
        self.assertEqual(report["actual"]["actors"], 1)
        self.assertEqual(report["rendered"]["actors"], 1)
        self.assertTrue(report["match"])

    @staticmethod
    def guard_reply(origin, appearance=None):
        actor = dict(type="npc.spawn", group="岗亭", name="保安", count=1, origin=origin)
        if appearance is not None:
            actor["appearance"] = appearance
        script = dict(sdk="2", title="门岗", vars={}, rules=[
            dict(when="room.start", actions=[actor]),
            dict(when="npc.near", group="岗亭", distance=3, actions=[
                dict(type="voice.say", name="保安", voice="male", text="欢迎来到校园！")])])
        return dict(answer="确认后，靠近保安就能收到欢迎词。", suggestions=[], script=script)

    async def test_guard_here_uses_pose_at_request_even_when_owner_walks_before_preview(self):
        start = [10, 1, 20]
        await self.move(self.host, start)
        started, finish = asyncio.Event(), asyncio.Event()
        contexts = []

        async def model(config, messages):
            contexts.append(json.loads(messages[1]["content"]))
            started.set()
            await finish.wait()
            return self.guard_reply("here")

        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", side_effect=model):
            await self.send("ext_chat", dict(text="在我面前放一位保安，靠近时说欢迎词"))
            try:
                await asyncio.wait_for(started.wait(), 2)
                await self.move(self.host, [35, 2, 45])
            finally:
                finish.set()
            draft = await self.last("ext_preview")
            await self.move(self.host, [55, 2, 65])
            actor = await self.publish_guard_draft(draft)
        self.assertEqual([actor[k] for k in "xyz"], [10, 1, 24])
        self.assertTrue(contexts[0]["scene"]["canPlaceHere"])
        self.assertEqual(len(contexts), 1)

    async def test_guard_wand_repair_edit_and_explicit_move_with_mock_deepseek(self):
        await self.move(self.host, [0, 0, 0])
        target = dict(label="二饭堂门廊", point=[12.5, 1, 8.25], npc=None, terrain=None)
        second = dict(target, point=[-15, 1, 12])
        custom = dict(height=1.85, parts=self.sculpture("uniform", "制服", "box")["parts"])
        wrong = self.guard_reply("target")
        wrong["script"]["rules"][0] = dict(when="building.enter", building="27", floor=1, actions=[
            dict(type="npc.spawn", group="岗亭", name="保安", building="27", floor=1, count=1)])
        corrected = self.guard_reply("target")
        updated = self.guard_reply("target", custom)
        replies, requests = iter([wrong, corrected, updated, updated]), []

        async def model(req):
            payload = await req.json()
            requests.append(payload)
            message = dict(content=json.dumps(next(replies), ensure_ascii=False))
            return web.json_response(dict(choices=[dict(message=message, finish_reason="stop")]))

        api = web.Application()
        api.router.add_post("/chat/completions", model)
        async with TestServer(api) as server:
            url = str(server.make_url("/chat/completions"))
            with patch.object(bridge.provider, "DEEPSEEK_URL", url), patch.dict(
                    os.environ, WORLD_AGENT_URL=url, WORLD_AGENT_MODEL="deepseek-flash"):
                draft = await self.chat("二饭堂门廊这里放一位保安，靠近他说欢迎词", target)
                self.assertEqual(len(requests), 2)
                self.assertIn("target", requests[1]["messages"][-1]["content"])
                first = await self.publish_guard_draft(draft)
                self.assertEqual([first[k] for k in "xyz"], target["point"])
                self.assertEqual(first["origin"], "target")
                hit = dict(target, npc=first["id"], point=[12.5, 2.4, 8.25])
                changed = await self.chat("给保安换件制服，位置不变", hit)
                self.assertTrue(changed[4]["preserve"])
                edited = await self.publish_guard_draft(changed)
                self.assertEqual(edited["appearance"], custom)
                self.assertEqual(edited["id"], first["id"])
                self.assertEqual([edited[k] for k in "xyz"], target["point"])
                moved = await self.publish_guard_draft(await self.chat("把保安挪到这里", second))
                self.assertEqual([moved[k] for k in "xyz"], second["point"])
                self.assertEqual(moved["appearance"], custom)
        self.assertEqual(len(requests), 4)
        scenes = [json.loads(p["messages"][1]["content"])["scene"] for p in requests]
        self.assertEqual(scenes[2]["target"]["group"], "岗亭")
        for payload, scene in zip(requests, scenes):
            self.assertEqual(payload["model"], "deepseek-flash")
            self.assertNotIn("npcLocations", scene["live"])
            self.assertNotIn("point", scene["target"])
            self.assertNotIn("8.25", json.dumps(scene))

    async def test_dream_diagnostics_repair_preview_and_release_without_user_text(self):
        # A named landmark needs no player pose. A later failed request must not
        # associate the earlier draft with the wrong turn at publication.
        with self.assertLogs("campus", level="INFO") as log, \
                patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", side_effect=[
                    self.prop_reply(height=40), self.prop_reply(), RuntimeError("私有异常")]):
            draft = await self.chat("私有请求")
            await self.chat("再试一次", event="ext_error")
            await self.send("ext_publish", draft[3])
            await self.tick()
            state = (await self.last("ext_state"))[2]
            self.assertEqual(len(state["props"]), 1)
            for command in ("ext_disable", "ext_rollback"):
                self.rt.next_change = 0
                await self.send(command)
                await self.tick()
                await self.last("ext_state")
        events = self.debug_events(log)
        self.assertEqual([e["stage"] for e in events], [
            "start", "request", "received", "repair", "repaired", "preview",
            "start", "request", "failed", "publish", "disable", "rollback"])
        for event in events:
            self.assertEqual((event["room"], event["instance"]), (self.rid, self.rt.instance))
        preview = events[5]
        self.assertEqual(preview["actions"], ["object.create"])
        self.assertTrue(preview["repair"])
        self.assertGreaterEqual(preview["elapsed_ms"], 0)
        self.assertEqual(preview["expected"], dict(props=1, terrain=0, npcs=0, objects=[dict(height=5, bubbles=True)]))
        self.assertEqual(events[8]["failure"], "internal")
        self.assertEqual([(e["revision"], e["version"], e["turn"], e["actual"]["props"]) for e in events[-3:]],
                         [(1, 1, 1, 1), (2, 0, 3, 0), (3, 1, 4, 1)])
        decoded = json.dumps(events, ensure_ascii=False)
        for secret in ("私有", "再试一次", draft[3], "-182", "0.175", "point", "origin"):
            self.assertNotIn(secret, decoded)
        self.assertNotIn("私有异常", str(log.output))

    async def test_render_report_is_owner_only_silent_bounded_and_once_per_revision(self):
        peer = await self.connect()
        await self.join(peer, self.rid)
        saved = dict(props=1, terrain=0, status="saved")
        await self.publish(dict(script=self.prop_reply()["script"]))
        with self.assertLogs("campus", level="INFO") as log:
            await self.send("ext_render", saved, peer)
            await peer.send_json(["ping", 1])
            self.assertNotIn("ext_error", [e[0] for e in await self.read_until(peer, "pong")])
            await self.host.send_json(["ext_render"])
            for instance, revision in [("other", 1), (self.rt.instance, 0), (self.rt.instance, True)]:
                await self.host.send_json(["ext_render", instance, revision, saved])
            for change in [dict(props=True), dict(props=9), dict(props=-1), dict(terrain=1.0),
                           dict(terrain=13), dict(terrain=-1), dict(status=[]), dict(status="私有"), dict(extra=1)]:
                await self.send("ext_render", dict(saved, **change))
            await self.send("ext_render", dict(props=0, terrain=0, status="render_failed"))
            await self.send("ext_render", saved)
            await self.host.send_json(["ping", 1])
            self.assertNotIn("ext_error", [e[0] for e in await self.read_until(self.host, "pong")])
            self.rt.next_change = 0
            await self.send("ext_disable")
            await self.tick()
            await self.last("ext_state")
            await self.send("ext_render", dict(props=0, terrain=0, status="off"))
            await self.tick()
        reports = [e for e in self.debug_events(log) if e["stage"] == "render"]
        self.assertEqual([(r["revision"], r["status"], r["match"]) for r in reports],
                         [(1, "render_failed", False), (2, "off", True)])
        self.assertEqual(reports[0]["actual"], dict(props=1, terrain=0))
        self.assertEqual(reports[0]["rendered"], dict(props=0, terrain=0))

    async def test_wand_prop_selection_rejects_invalid_hits_and_preserves_original_target(self):
        await self.move(self.host, [0, 0, 0])
        target = dict(label="广场", point=[4, 1, 2], npc=None, terrain=None)
        hit = dict(target, object="私有编号", point=[5, 4, 2])
        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", side_effect=[
                    self.prop_reply("target"), self.prop_reply("target", 6)]) as model:
            first = await self.chat("创建一个装饰物", target)
            await self.send("ext_publish", first[3])
            await self.tick()
            await self.last("ext_state")
            for invalid in (dict(object=None), dict(object="不存在"), dict(npc=1), dict(terrain="平台"),
                            dict(point=[8, 1, 2]), dict(point=[4, .89, 2]), dict(point=[4, 6.11, 2])):
                with self.subTest(invalid=invalid):
                    await self.chat("调整高度", dict(hit, **invalid), "ext_error")
            self.assertEqual(model.await_count, 1)
            draft = await self.chat("改成六米", hit)
            scene = json.loads(model.await_args.args[1][1]["content"])["scene"]
            self.assertEqual((scene["target"]["object"], scene["target"]["kind"]), ("私有编号", "poop"))
            self.assertNotIn("props", scene["live"])
            self.assertNotIn("point", scene["target"])
            self.rt.next_change = 0
            await self.send("ext_publish", draft[3])
            await self.tick()
            item = (await self.last("ext_state"))[2]["props"][0]
            self.assertEqual([item[k] for k in "xyz"], target["point"])
            self.assertEqual(item["height"], 6)

    @staticmethod
    def sculpture(key, name, shape, *, origin="target"):
        part = dict(shape=shape, at=[0, 1, 0], size=[2, 2, 2], color="#97CCFF", finish="glow")
        return dict(type="object.create", kind="model", id=key, name=name, origin=origin, height=3, parts=[part])

    async def test_two_wand_placements_shape_reload_rollback_and_late_join(self):
        await self.move(self.host, [0, 0, 0])
        a = dict(label="广场", point=[6, 1, 8], npc=None, terrain=None)
        b = dict(label="草地", point=[-12, 0, 3], npc=None, terrain=None)
        moon = self.sculpture("摆件1", "月亮", "sphere")
        gate = self.sculpture("摆件2", "星门", "torus")
        crystal = self.sculpture("摆件1", "水晶", "diamond")

        def response(*actions):
            script = dict(sdk="2", title="星空", vars={}, rules=[dict(when="room.start", actions=list(actions))])
            return dict(answer="请预览造型。", suggestions=[], script=script, show=[a["id"] for a in actions])

        async def create(text, target, preserve):
            draft = await self.chat(text, target)
            self.assertIs(draft[4]["preserve"], preserve)
            self.rt.next_change = 0
            await self.send("ext_publish", draft[3])
            await self.tick()
            return (await self.last("ext_state"))[2]

        replies = [response(moon), response(dict(moon, parts="keep"), gate),
                   response(crystal, dict(gate, parts="keep"))]
        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", side_effect=replies) as model:
            first = await create("在这里做一轮月亮", a, False)
            second = await create("在这里再加一座星门", b, False)
            original, other = second["props"]
            self.assertEqual(original, first["props"][0])
            self.assertEqual([[o[k] for k in "xyz"] for o in second["props"]], [a["point"], b["point"]])
            self.assertEqual(other["id"], gate["id"])
            hit = dict(a, object=moon["id"], point=[6, 2, 8])
            updated = await create("把月亮变成水晶", hit, True)
            self.assertEqual(model.await_count, 3)
            self.assertEqual(updated["props"], [dict(original, name="水晶", parts=crystal["parts"]), other])

        peer = await self.connect()
        self.assertEqual(await self.join(peer, self.rid), updated)
        self.rt.next_change = 0
        await self.send("ext_rollback")
        await self.tick()
        restored = (await self.last("ext_state"))[2]
        self.assertEqual((restored["revision"], restored["version"]), (4, 2))
        self.assertEqual(restored["props"], second["props"])
        self.assertEqual((await self.last("ext_state", peer))[2], restored)

    async def test_large_multi_model_preview_can_be_exported_and_reimported(self):
        actions = []
        for i in range(8):
            obj = self.sculpture(f"摆件{i}", f"灯柱{i}", "cylinder", origin="fountain")
            obj["offset"] = [i * 3, 0, 0]
            obj["parts"] = [dict(obj["parts"][0], at=[0, j, 0], size=[1, 1, 1]) for j in range(24)]
            actions.append(obj)
        script = dict(sdk="2", title="灯阵", vars={}, rules=[dict(when="room.start", actions=actions)])

        async def upload(value):
            # Match the browser's compact UTF-8 JSON rather than ASCII-escaped test defaults.
            frame = ["ext_preview", self.rt.instance, self.rt.revision, dict(script=value)]
            raw = json.dumps(frame, ensure_ascii=False, separators=(",", ":"))
            self.assertTrue(8 * 1024 < len(raw.encode()) < 48 * 1024)
            self.rt.next_preview = 0
            await self.host.send_str(raw)
            return await self.last("ext_preview")

        exported = await upload(script)
        await self.send("ext_clear")
        await self.last("ext_cleared")
        imported = await upload(exported[5])
        self.assertNotEqual(imported[3], exported[3])
        self.assertEqual(imported[5], script)
        await self.send("ext_publish", imported[3])
        await self.tick()
        props = (await self.last("ext_state"))[2]["props"]
        self.assertEqual([p["parts"] for p in props], [a["parts"] for a in actions])
        self.assertEqual([p["name"] for p in props], [a["name"] for a in actions])

    async def test_manual_script_over_48_kib_is_rejected_without_closing_socket(self):
        action = dict(type="ui.broadcast", text="灯" * 75)
        rule = dict(when="room.start", actions=[action] * 8)
        script = dict(sdk="2", title="舞台", vars={}, rules=[rule] * 24)
        builder.validate(script)  # In bounds for the DSL itself. The UTF-8 import budget is stricter.
        compact = json.dumps(script, ensure_ascii=False, separators=(",", ":"))
        self.assertLess(len(compact), 48 * 1024)
        self.assertGreater(len(compact.encode()), 48 * 1024)
        with self.assertRaisesRegex(ValueError, "48 KiB"):
            await builder.preview(dict(script=script), None)
        frame = ["ext_preview", self.rt.instance, self.rt.revision, dict(script=script)]
        raw = json.dumps(frame, ensure_ascii=False, separators=(",", ":"))
        self.assertLess(len(raw.encode()), 52 * 1024)
        await self.host.send_str(raw)
        self.assertIn("48 KiB", (await self.last("ext_error"))[2])
        self.assertIsNone(self.rt.draft)
        await self.host.send_json(["ping", 42])
        self.assertEqual(await self.last("pong"), ["pong", 42])

    async def test_proximity_voice_is_transient_and_not_replayed_to_late_joiners(self):
        peer = await self.connect()
        await self.join(peer, self.rid)
        await self.move(self.host, [0, 0, 0])
        obj = self.sculpture("摆件1", "月亮", "sphere", origin="here")
        line = dict(type="voice.say", name="月亮", voice="young", text="沿着月光走吧。")
        near = dict(when="object.near", object=obj["id"], distance=3)
        script = dict(sdk="2", title="月下", vars={"来访": 0}, rules=[
            dict(when="room.start", actions=[obj]),
            dict(near, actions=[line]),
            dict(near, repeat=True, actions=[dict(type="add", var="来访", value=1),
                                            dict(type="ui.broadcast", text="来访{来访}次")])])
        initial = await self.publish(dict(script=script))
        announcement = await self.last("ext_state", peer)
        self.assertEqual(announcement[2], initial)
        self.assertNotIn(line["text"], json.dumps(announcement, ensure_ascii=False))
        center = [initial["props"][0][k] for k in "xyz"]
        await self.move(self.host, center)
        event = await self.last("ext_state")
        self.assertEqual(event, ["ext_state", self.rid, dict(initial, vars={"来访": 1}), ["来访1次"], [line]])
        self.assertEqual(await self.last("ext_state", peer), event)

        late = await self.connect()
        await late.send_json(["join", "同学", 2, self.rid])
        joined = await self.read_until(late, "gas_state")
        self.assertEqual(next(e[2] for e in joined if e[0] == "ext_init"), event[2])
        self.assertNotIn(line["text"], json.dumps(joined, ensure_ascii=False))
        # Stay inside, exit, then re-enter. The counter advances, but the line is spent.
        await self.move(self.host, center)
        await self.move(self.host, [0, 0, 0])
        await self.move(self.host, center)
        for ws in (self.host, peer, late):
            again = await self.last("ext_state", ws)
            self.assertEqual(again[2]["vars"], {"来访": 2})
            self.assertEqual(again[3], ["来访2次"])
            self.assertIn(again[4:], ([], [[]]))

    async def test_world_memory_is_private_recalled_and_versioned(self):
        peer = await self.connect()
        await self.join(peer, self.rid)
        await self.move(self.host, [0,0,0])
        target = dict(label="广场", point=[2,0,0], npc=None, terrain=None)
        note = "保持童话氛围，角色不用武器"
        await self.send("ext_memory", dict(brief=note), peer)
        self.assertIn("房主", (await self.last("ext_error", peer))[2])
        await self.send("ext_memory", dict(brief=note))
        reply = await self.last("ext_memory")
        self.assertEqual(reply[2:4], [self.rt.instance, 0])
        self.assertEqual(reply[4], dict(brief=note, origin=None, edits=[]))
        await self.send("ext_memory",dict(brief="x"*481))
        await self.last("ext_error")
        self.assertEqual(self.rt.brief,note)
        contexts = []

        async def model(config,messages):
            ctx = json.loads(messages[1]["content"])
            contexts.append(ctx)
            if ctx["request"].startswith("问"):
                return dict(answer="可以继续聊",suggestions=[],script=None)
            return self.ramp_reply(4 if not ctx["current"] else 8)

        with patch.object(bridge.provider, "configured", return_value=object()), \
             patch.object(bridge.provider, "complete", side_effect=model):
            wish = "给萤火虫留一条归途，在这里建玻璃坡"
            first = await self.chat(wish,target)
            self.assertEqual(contexts[-1]["worldMemory"]["brief"],note)
            self.assertNotIn(note,str(first))
            await self.send("ext_publish",first[3])
            await self.tick()
            published = await self.last("ext_state")
            self.assertNotIn(note,str(published))
            self.assertNotIn(wish,str(published))
            self.assertEqual(await self.last("ext_state",peer),published)
            for i in range(8):
                await self.chat(f"问候 {i}",event="ext_reply")
            edit = await self.chat("把之前的坡加宽至八米")
            ctx = contexts[-1]
            self.assertEqual(len(ctx["history"]),12)
            self.assertNotIn(wish,str(ctx["history"]))
            self.assertEqual(ctx["worldMemory"]["origin"]["request"],wish)
            self.assertEqual(ctx["current"],first[5])
            self.assertEqual(self.rt.active.journal.edits,())
            await self.send("ext_memory")
            draft = (await self.last("ext_memory"))[4]
            self.assertIn("4→8", draft["edits"][0]["changes"])
            self.rt.next_change = 0
            await self.send("ext_publish",edit[3])
            await self.tick()
            await self.last("ext_state")
            self.assertEqual(len(self.rt.active.journal.edits),1)
            self.rt.next_change = 0
            await self.send("ext_rollback")
            await self.tick()
            await self.last("ext_state")
            await self.chat("问最初的愿望是什么",event="ext_reply")
            ctx = contexts[-1]
            self.assertEqual(ctx["worldMemory"]["origin"]["request"],wish)
            self.assertEqual(ctx["worldMemory"]["edits"],[])
            self.assertEqual(ctx["history"],[])
            self.assertEqual(ctx["current"],first[5])
            await self.send("ext_clear")
            await self.last("ext_cleared")
            await self.send("ext_memory")
            self.assertEqual((await self.last("ext_memory"))[4],dict(brief=note,origin=None,edits=[]))
            await self.send("ext_memory",dict(forget=True))
            await self.last("ext_memory")
            await self.chat("问刚才",event="ext_reply")
            self.assertNotIn("worldMemory",contexts[-1])
            self.assertEqual(contexts[-1]["current"],first[5])

    async def test_memory_erasure_and_failed_proposal_do_not_mutate_drafts(self):
        await self.move(self.host, [0,0,0])
        target = dict(label="广场", point=[2,0,0], npc=None, terrain=None)
        with patch.object(bridge.provider, "configured", return_value=object()), \
             patch.object(bridge.provider, "complete",side_effect=[
                 self.ramp_reply(),self.ramp_reply(99),self.ramp_reply(99)]):
            first = await self.chat("造一条玻璃坡",target)
            remembered = self.rt.journal()
            await self.chat("改成九十九米宽",event="ext_error")
            self.assertIs(self.rt.journal(), remembered)
            self.assertIsNotNone(remembered.origin)
            await self.send("ext_memory",dict(forget=True))
            await self.last("ext_memory")
            self.assertIsNone(self.rt.journal().origin)
            self.assertFalse(self.rt.dialogue)
            self.assertEqual(self.rt.draft[1],first[3])
            await self.send("ext_publish",first[3])
            await self.tick()
            await self.last("ext_state")
            self.assertIsNone(self.rt.journal().origin)

    async def test_wand_chat_draft_followup_publish_and_clear(self):
        """Use the actual model HTTP adapter with local DeepSeek-compatible responses."""
        peer = await self.connect()
        await self.join(peer, self.rid)
        await self.move(self.host, [10, 1, 20])
        target = dict(label="校园广场", point=[13, 1, 24], npc=None, terrain=None)
        requests = []
        first, second = self.ramp_reply(), self.ramp_reply(6)
        question = dict(answer="要换成冰面吗？", suggestions=["先加宽"], script=None)
        replies = iter([first, question, second, question])

        async def model(req):
            requests.append(await req.json())
            answer = dict(content=json.dumps(next(replies), ensure_ascii=False))
            return web.json_response(dict(choices=[dict(message=answer, finish_reason="stop")]))

        api = web.Application()
        api.router.add_post("/chat/completions", model)
        async with TestServer(api) as server:
            url = str(server.make_url("/chat/completions"))
            with patch.object(bridge.provider, "DEEPSEEK_URL", url), patch.dict(
                    os.environ, WORLD_AGENT_URL=url, WORLD_AGENT_MODEL="deepseek-flash"):
                draft = await self.chat("从这里建一座玻璃斜坡", target)
                self.assertEqual(draft[5], first["script"])
                self.assertEqual(draft[4]["answer"], first["answer"])
                self.assertIn("terrain.create", draft[4]["permissions"])
                self.assertEqual(requests[0]["model"], "deepseek-flash")
                self.assertEqual(requests[0]["response_format"], {"type": "json_object"})
                self.assertEqual(requests[0]["thinking"], {"type": "disabled"})
                scene = json.loads(requests[0]["messages"][1]["content"])["scene"]
                self.assertEqual(scene["target"]["label"], target["label"])
                self.assertEqual(scene["target"]["distance"], 5)
                self.assertNotIn("point", scene["target"])
                self.assertNotIn("instance", scene["live"])
                self.assertFalse(scene["editingDraft"])
                await self.move(self.host, [15, 2, 26])
                answer = await self.chat("还能改成冰面吗？", event="ext_reply")
                self.assertEqual(answer[3:5], [question["answer"], question["suggestions"]])
                self.assertEqual(self.rt.draft[1], draft[3])
                revised = await self.chat("先把坡道加宽到六米")
                context = json.loads(requests[2]["messages"][1]["content"])
                self.assertEqual(context["current"], first["script"])
                self.assertTrue(context["scene"]["editingDraft"])
                self.assertEqual(context["history"][-1], dict(role="assistant", content=question["answer"]))
                self.assertIsNone(self.rt.active)
                self.assertNotEqual(revised[3], draft[3])
                await self.send("ext_publish", draft[3])
                await self.last("ext_error")
                await self.send("ext_publish", revised[3])
                await self.tick()
                live = (await self.last("ext_state"))[2]
                ramp, = live["terrain"]
                self.assertEqual([ramp[k] for k in "xyz"], target["point"])
                self.assertAlmostEqual(ramp["dx"], .6)
                self.assertAlmostEqual(ramp["dz"], .8)
                self.assertEqual((ramp["rise"], ramp["width"]), (4, 6))
                events = await self.read_until(peer, "ext_state")
                self.assertEqual(events[-1][2], live)
                self.assertFalse(any(e[0] in ("ext_reply", "ext_preview") for e in events))

                await self.send("ext_clear")
                await self.last("ext_cleared")
                self.assertFalse(self.rt.dialogue)
                self.assertIs(type(live.pop("voiceEnabled")), bool)  # Per-connection capability.
                self.assertEqual(self.rt.snapshot(), live)
                await self.chat("脚下是什么？", dict(target, terrain="云梯"), event="ext_reply")
                after = json.loads(requests[3]["messages"][1]["content"])
                self.assertFalse(after["history"])
                self.assertEqual(after["current"], second["script"])
                self.assertEqual(after["scene"]["target"]["platform"], "云梯")
                self.assertNotIn("terrain", after["scene"]["live"])

    async def test_diagnostic_chain_is_private_redacted_and_failure_only(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(diagnostics, "DIRECTORY", Path(tmp)), \
                patch.object(bridge.provider, "configured", return_value=bridge.provider.Provider("", "mock")):
            self.hub.dream_diagnostics = diagnostics.enabled("test")
            self.assertTrue(self.hub.dream_diagnostics)
            peer = await self.connect()
            self.assertTrue((await self.join(peer, self.rid))["dreamDiagnostics"])
            await self.move(self.host, [0, 0, 0])
            with patch.object(bridge.provider, "complete", return_value=self.ramp_reply()):
                draft = await self.chat("从这里建坡", dict(label="广场", point=[2, 0, 0], npc=None, terrain=None))
            self.assertEqual(list(Path(tmp).iterdir()), [])
            outputs = iter(['{"answer":', '{"answer":"继续", "answer":"重复"}'])

            async def invalid(*args):
                bridge.provider._observe(status=200, response_bytes=200)
                raw = dict(choices=[dict(finish_reason="stop", message=dict(
                    content=next(outputs), reasoning_content="never-save-this"))])
                return bridge.provider._parse_response(json.dumps(raw).encode())

            with self.assertLogs(bridge.LOG, level="INFO") as log, \
                    patch.object(bridge.provider, "complete", side_effect=invalid):
                err = await self.chat("把斜坡加高，联系 alice@example.com", event="ext_error")
            self.assertIn("诊断号", err[2])
            self.assertEqual(self.rt.draft[1], draft[3])
            self.assertEqual(len(self.rt.dialogue), 2)
            self.assertNotIn("把斜坡加高", str(log.output))
            self.assertNotIn("example.com", str(log.output))
            event = self.debug_events(log)[-1]
            self.assertEqual(event["category"], "output_duplicate")
            self.assertIn(event["report"], err[2])
            path, = Path(tmp).glob("failure-*.json")
            self.assertEqual(path.stat().st_mode & 0o777, 0o600)
            raw = path.read_text()
            self.assertNotIn("example.com", raw)
            self.assertNotIn("never-save-this", raw)
            self.assertNotIn(draft[3], raw)
            saved = json.loads(raw)
            self.assertIn("把斜坡加高", saved["request"])
            self.assertEqual(saved["room"], self.rid)
            self.assertEqual(saved["current"], draft[5])
            self.assertEqual(saved["history"][0]["content"], "从这里建坡")
            self.assertEqual([a["stage"] for a in saved["attempts"]], ["request", "regenerate"])
            self.assertEqual([a["error"] for a in saved["attempts"]], ["output_json", "output_duplicate"])
            self.assertEqual(saved["attempts"][0]["content"], '{"answer":')
            self.assertEqual(saved["attempts"][1]["status"], 200)
            await peer.send_json(["ping", 42])
            self.assertFalse(any(e[0].startswith("ext_") for e in await self.read_until(peer, "pong")))

    async def test_private_chat_progress_clarification_and_repair(self):
        peer = await self.connect()
        await self.join(peer, self.rid)
        await self.move(self.host, [0, 0, 0])
        target = dict(label="广场", point=[2, 0, 0], npc=None, terrain=None)
        first, revised = self.ramp_reply(), self.ramp_reply(6)
        # Even a valid script sent alongside a question must not overwrite the draft.
        question = dict(answer="要改成多宽？", suggestions=["五米", "六米"], clarify=True,
                        script=self.ramp_reply(5)["script"])
        replies = [first, question, self.ramp_reply(33), revised]
        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", side_effect=replies) as model:
            draft = await self.chat("从这里建坡", target)
            self.rt.next_model = 0
            await self.send("ext_chat", dict(text="改一下宽度", target=target))
            events = await self.read_until(self.host, "ext_reply")
            self.assertEqual([e[0] for e in events], ["ext_progress", "ext_progress", "ext_reply"])
            self.assertEqual(events[0][:4], ["ext_progress", self.rid, 0, "request"])
            context = events[0][4]
            self.assertEqual((context["source"], context["history"], context["players"]), ("draft", 2, 2))
            self.assertEqual(context["target"]["label"], target["label"])
            self.assertNotIn("point", context["target"])
            self.assertEqual(events[1], ["ext_progress", self.rid, 0, "received", None, dict(instance=self.rt.instance)])
            self.assertEqual(events[2], ["ext_reply", self.rid, 0, question["answer"], question["suggestions"], True,
                                         dict(instance=self.rt.instance)])
            self.assertEqual(self.rt.draft[1], draft[3])

            self.rt.next_model = 0
            await self.send("ext_chat", dict(text="第二个"))
            events = await self.read_until(self.host, "ext_preview")
            self.assertEqual([e[3] for e in events if e[0] == "ext_progress"],
                             ["request", "received", "repair", "repaired"])
            self.assertEqual(model.await_count, 4)
            followup = json.loads(model.await_args_list[2].args[1][1]["content"])
            self.assertEqual(followup["current"], first["script"])
            self.assertEqual(followup["history"][-1], dict(role="assistant", content=question["answer"],
                                                            suggestions=question["suggestions"]))
            self.assertNotEqual(events[-1][3], draft[3])
            self.assertEqual(events[-1][5], revised["script"])
            self.assertIsNone(self.rt.active)
            await peer.send_json(["ping", 42])
            events = await self.read_until(peer, "pong")
            self.assertFalse(any(e[0] in ("ext_progress", "ext_reply", "ext_preview") for e in events))

    async def test_wand_rejects_stale_targets_and_wrong_rooms_before_model(self):
        peer, other = await self.connect(), await self.connect()
        await self.join(peer, self.rid)
        second = await self.create(other)
        await self.join(other, second)
        target = dict(label="草坪", point=[0, 0, 4], npc=None, terrain=None)
        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete") as model:
            for ws in (peer, other):
                await self.send("ext_chat", dict(text="生成斜坡", target=target), ws)
                await self.last("ext_error", ws)
            await self.chat("建斜坡", target, "ext_error")  # No player pose yet.
            await self.move(self.host, [0, 0, 0])
            for invalid in (dict(terrain="已移除"), dict(npc=61000), dict(point=[0, 0, 161]),
                            dict(point=[0, False, 0]), dict(point=[0, 0])):
                with self.subTest(invalid=invalid):
                    await self.chat("建斜坡", dict(target, **invalid), "ext_error")
            model.assert_not_awaited()
            self.assertFalse(self.rt.dialogue)
            self.assertIsNone(self.rt.draft)
            self.assertIsNone(self.hub.rooms[second].runtime.draft)

    async def test_same_admin_two_tabs_interleaved_dream_conversations(self):
        second = await self.connect(same_browser=True)
        rid = await self.create(second)
        await self.join(second, rid)
        room = self.hub.rooms[rid]
        rt = room.runtime
        self.assertEqual(room.owner_guest, self.room.owner_guest)
        self.assertNotEqual(room.owner_id, self.room.owner_id)
        self.assertNotEqual(rt.instance, self.rt.instance)
        started, release = asyncio.Event(), asyncio.Event()
        contexts = {}

        async def model(config, messages):
            request = json.loads(messages[1]["content"])
            text = request["request"]
            contexts[text] = request
            if text == "甲房造一座桥":
                started.set()
                await release.wait()
            return dict(answer="只在本房生效", suggestions=[], script=None)

        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", side_effect=model):
            await self.send("ext_chat", dict(text="甲房造一座桥"))
            try:
                await asyncio.wait_for(started.wait(), 2)
                await second.send_json(["ext_chat", rt.instance, 0, dict(text="乙房讨论天气")])
                frames = await self.read_until(second, "ext_reply")
                self.assertTrue(all(e[1] == rid and e[-1] == dict(instance=rt.instance) for e in frames))
                self.assertFalse(self.rt.dialogue)
                self.assertEqual(len(rt.dialogue), 2)
            finally:
                release.set()
            frames = await self.read_until(self.host, "ext_reply")
            self.assertTrue(all(e[1] == self.rid and e[-1] == dict(instance=self.rt.instance) for e in frames))
            rt.next_model = self.rt.next_model = 0
            await self.send("ext_chat", dict(text="甲房继续"))
            await second.send_json(["ext_chat", rt.instance, 0, dict(text="乙房继续")])
            await self.last("ext_reply")
            await self.last("ext_reply", second)
            for label, original in (("甲", "甲房造一座桥"), ("乙", "乙房讨论天气")):
                self.assertEqual(contexts[original]["history"], [])
                follow = contexts[label+"房继续"]
                self.assertEqual([v["content"] for v in follow["history"]], [original, "只在本房生效"])
                self.assertIsNone(follow["current"])
        await self.send("ext_preview", dict(template="takeoff", building="28"))
        proposal = await self.last("ext_preview")
        await second.send_json(["ext_preview", rt.instance, 0, dict(template="takeoff", building="17")])
        other = await self.last("ext_preview", second)
        self.assertEqual(other[-1], dict(instance=rt.instance))
        await second.send_json(["ext_publish", rt.instance, 0, proposal[3]])
        self.assertIn("过期", (await self.last("ext_error", second))[2])
        await self.send("ext_clear")
        self.assertEqual((await self.last("ext_cleared"))[-1], dict(instance=self.rt.instance))
        self.assertIsNone(self.rt.draft)
        self.assertFalse(self.rt.dialogue)
        self.assertEqual(len(rt.dialogue), 4)
        self.assertEqual(rt.draft[1], other[3])
        self.assertEqual(rt.draft[2].flying, "17")

    async def test_move_same_socket_while_model_is_generating(self):
        started, release = asyncio.Event(), asyncio.Event()

        async def delayed(config, messages):
            started.set()
            await release.wait()
            return dict(answer="上个梦境的回复", suggestions=[], script=None)

        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", side_effect=delayed):
            await self.send("ext_chat", dict(text="先聊一下剧情"))
            try:
                await asyncio.wait_for(started.wait(), 2)
                await self.host.send_json(["leave"])
                await self.host.send_json(["ping", 1])
                await self.last("pong")
                self.assertFalse(self.rt.dialogue)
                # The second join reuses the login and socket, not the runtime.
                player = next(p for p in self.hub.clients.values() if not p.joined)
                player.last_room_create -= 3
                await self.host.send_json(["room_create", "测试", "dream", True])
                created = await self.host.receive_json(timeout=2)
                self.assertEqual(created[0], "room_created", created[:2])
                rid = created[1]
                with patch.object(bridge.provider, "configured", return_value=None):
                    await self.join(self.host, rid)
                rt = self.hub.rooms[rid].runtime
                await self.host.send_json(["ext_preview", rt.instance, 0, dict(template="takeoff", building="28")])
                draft = await self.last("ext_preview")
            finally:
                release.set()
                await self.drain()
            await self.host.send_json(["ping", 2])
            events = await self.read_until(self.host, "pong")
            self.assertFalse(any(e[0].startswith("ext_") for e in events))
            self.assertFalse(rt.dialogue or self.rt.dialogue)
            self.assertEqual(rt.draft[1], draft[3])
            self.assertIsNone(self.rt.draft)

    async def test_clear_during_generation_discards_pending_reply_and_draft(self):
        await self.move(self.host, [0, 0, 0])
        started, release = asyncio.Event(), asyncio.Event()

        async def slow_model(config, messages):
            started.set()
            await release.wait()
            return self.ramp_reply(6)

        target = dict(label="桥头", point=[1, 0, 0], npc=None, terrain=None)
        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", return_value=self.ramp_reply()) as model:
            draft = await self.chat("建坡", target)
            model.side_effect = slow_model
            self.rt.next_model = 0
            await self.send("ext_chat", dict(text="再宽一点"))
            try:
                await asyncio.wait_for(started.wait(), 2)
                await self.send("ext_publish", draft[3])
                self.assertIn("等待", (await self.last("ext_error"))[2])
                await self.send("ext_clear")
                await self.last("ext_cleared")
            finally:
                release.set()
                await self.drain()
            await self.send("ext_publish", draft[3])
            events = await self.read_until(self.host, "ext_error")
            self.assertEqual([e[0] for e in events], ["ext_error"])
            self.assertFalse(self.rt.dialogue)
            self.assertFalse(self.rt.busy)
            self.assertIsNone(self.rt.draft)
            self.assertIsNone(self.rt.active)

    async def test_failed_chat_repair_preserves_live_game_and_valid_draft(self):
        await self.move(self.host, [0, 0, 0])
        live = await self.publish(request())
        target = dict(label="广场", point=[2, 0, 0], npc=None, terrain=None)
        bad = self.ramp_reply(33)
        with patch.object(bridge.provider, "configured", return_value=object()), \
                patch.object(bridge.provider, "complete", side_effect=[self.ramp_reply(), bad, bad]) as model:
            draft = await self.chat("从这里建坡", target)
            history = list(self.rt.dialogue)
            await self.chat("让它宽到三十三米", event="ext_error")
            self.assertEqual(model.await_count, 3)
            self.assertEqual(list(self.rt.dialogue), history)
            self.assertEqual(self.rt.draft[1], draft[3])
            self.assertIs(type(live.pop("voiceEnabled")), bool)
            self.assertEqual(self.rt.snapshot(), live)

    @staticmethod
    def scene_request(*actions):
        return dict(script=dict(sdk="2", title="摆件", vars={},
                                rules=[dict(when="room.start", actions=list(actions))]))

    async def test_existing_here_prop_does_not_pin_new_terrain(self):
        prop = self.sculpture("月亮", "月亮", "sphere", origin="here")
        deck = dict(type="terrain.create", id="桥", shape="bridge", material="stone",
                    origin="here", direction="forward", length=10, width=3, rise=0)
        await self.move(self.host, [0, 0, 0])
        first = await self.publish(self.scene_request(prop))
        await self.move(self.host, [80, 0, 0])
        added = await self.publish(self.scene_request(prop, deck))
        self.assertEqual(added["props"], first["props"])
        self.assertEqual(added["terrain"][0]["x"], 80)
        await self.move(self.host, [120, 0, 0])
        edited = await self.publish(self.scene_request(prop, dict(deck, width=6)))
        self.assertEqual(edited["terrain"][0]["x"], 80)
        self.assertEqual(edited["terrain"][0]["width"], 6)

    async def test_restored_draft_id_preflights_at_live_position(self):
        prop = self.sculpture("月亮", "月亮", "sphere", origin="here")
        await self.move(self.host, [0, 625, 0])
        await self.publish(self.scene_request(prop))
        await self.move(self.host, [80, 0, 0])
        before = self.rt.snapshot()
        for obj in (dict(prop, id="太阳"), dict(prop, height=40)):
            self.rt.next_preview = 0
            await self.send("ext_preview", self.scene_request(obj))
            draft = await self.last("ext_preview")
        self.assertTrue(draft[4]["preserve"])
        self.rt.next_change = 0
        await self.send("ext_publish", draft[3])
        self.assertIn("超出", (await self.last("ext_error"))[2])
        self.assertIsNone(self.rt.change)
        self.assertEqual(self.rt.snapshot(), before)
        self.assertEqual(self.rt.draft[1], draft[3])

    async def test_failed_switch_and_recovery_keep_last_good_history(self):
        prop = self.sculpture("月亮", "月亮", "sphere", origin="here")
        await self.move(self.host, [0, 0, 0])
        first = await self.publish(self.scene_request(prop))
        await self.publish(self.scene_request(dict(prop, height=6)))
        before = self.rt.snapshot()
        saved = self.rt.history[-1]
        self.rt.next_change = 0
        await self.send("ext_rollback")
        with patch.object(bridge.logic, "refresh_props", side_effect=ValueError("refresh")):
            await self.tick()
        self.assertIn("切换失败", (await self.last("ext_error"))[2])
        self.assertEqual(self.rt.snapshot(), before)
        self.assertIs(self.rt.history[-1], saved)
        self.assertEqual(list(saved.state.props.values()), first["props"])
        with patch.object(self.rt, "tick", side_effect=RuntimeError("runtime")), \
                patch.object(self.rt, "_locate", side_effect=ValueError("restore")):
            await self.tick()
        disabled = await self.last("ext_state")
        self.assertEqual(disabled[2]["version"], 0)
        self.assertIs(self.rt.history[-1], saved)
        self.rt.next_change = 0
        await self.send("ext_rollback")
        await self.tick()
        self.assertEqual((await self.last("ext_state"))[2]["props"], first["props"])
