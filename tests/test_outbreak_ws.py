"""Publish, play, patch and roll back a real indoor outbreak over isolated WebSockets."""
import json
import time
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from aiohttp import WSMsgType

from server import app
from server.extensions import bridge, combat, runtime, worldspec

if __package__:
    from . import test_extensions
else:
    import test_extensions


class OutbreakSocketTests(unittest.IsolatedAsyncioTestCase):
    # Reuse the HTTP login, temporary admin config and SQLite archive, without
    # inheriting every SDK 1 / SDK 2 socket test.
    fixture = test_extensions.ExtensionSocketTests
    connect = fixture.connect
    create = fixture.create
    join = fixture.join
    drain = fixture.drain
    read_until = fixture.read_until
    last = fixture.last
    tick = fixture.tick
    send = fixture.send
    move = fixture.move

    async def asyncSetUp(self):
        self.now = 1000.
        clock = SimpleNamespace(monotonic=lambda: self.now, thread_time=time.thread_time, time=time.time)
        for module in (runtime, bridge):
            replacement = patch.object(module, "time", clock)
            replacement.start()
            self.addCleanup(replacement.stop)
        await self.fixture.asyncSetUp(self)

    async def frames(self, ws=None):
        """Use the server's pong as a barrier, retaining binary position frames."""
        ws = ws or self.host
        await ws.send_json(["ping", 17])
        packets = []
        events = []
        while True:
            frame = await ws.receive(timeout=2)
            if frame.type == WSMsgType.BINARY:
                packets.append(list(app.MOVE_STRUCT.iter_unpack(frame.data)))
                continue
            self.assertEqual(frame.type, WSMsgType.TEXT)
            event = json.loads(frame.data)
            if event == ["pong", 17]:
                return events, packets
            self.assertNotEqual(event[0], "ext_error", event)
            events.append(event)

    def event(self, events, name):
        matches = [e for e in events if e[0] == name]
        self.assertTrue(matches, f"Missing {name} among {[e[0] for e in events]}")
        return matches[-1]

    async def publish(self, request):
        await self.send("ext_preview", request)
        draft = await self.last("ext_preview")
        self.assertEqual(draft[4]["compiled"]["sdk"], "2")
        self.assertEqual(draft[5]["format"], "dream.world/v1")
        await self.send("ext_publish", draft[3])
        await self.tick()
        events, _ = await self.frames()
        return self.event(events, "ext_state")[2]

    async def advance(self, now):
        self.now = now
        async with self.hub.lock:
            await bridge.tick(self.hub, self.room)

    async def test_template_to_patch_to_completion(self):
        other = await self.connect()
        second = await self.create(other)
        await self.join(other, second)
        initial = await self.publish({"template": "outbreak"})
        self.assertEqual((initial["version"], initial["questStatus"], initial["enemies"]), (1, "inactive", 0))

        self.now = 1001.
        await self.move(self.host, self.spaces[0]["center"])
        events, packets = await self.frames()
        state = self.event(events, "ext_state")[2]
        self.assertEqual((state["visited"], state["goal"], state["vars"]), ([1], 3, {"waves": 1}))
        roster = self.event(events, "list")[1]
        enemy_ids = {e[0] for e in roster if e[5] == "zombie"}
        self.assertEqual(len(enemy_ids), 5)
        self.assertEqual({p[0] for p in packets[-1]}, enemy_ids)
        for n in range(1, 36):
            await self.advance(1001 + n / 10)
        moved, later = await self.frames()
        self.assertNotEqual(packets[-1], later[-1])
        self.assertEqual(self.event(moved, "ext_health"), ["ext_health", self.rid, 95, 0, 5])
        self.assertFalse(any(e[0] == "zombie_attack" for e in moved))

        await self.send("ext_inventory")
        inventory = await self.last("ext_inventory")
        self.assertEqual(inventory[1:4], [self.rid, self.rt.instance, self.rt.revision])
        self.assertEqual(inventory[4], worldspec.outbreak())
        self.assertEqual(inventory[5], worldspec.compile_world(inventory[4]))
        peer = await self.connect()
        init = await self.join(peer, self.rid)
        self.assertEqual((init["visited"], init["enemies"]), ([1], 5))
        await self.send("ext_inventory", ws=peer)
        self.assertFalse(any(e[0] == "ext_inventory" for e in (await self.frames(peer))[0]))

        # 20s into 60s means exactly 20s remain after shortening the period to 30s.
        self.now = 1021.
        patch_path = Path(__file__).resolve().parents[1] / "schemas/dream/interval-30.patch.json"
        change = json.loads(patch_path.read_text(encoding="utf8"))
        updated = await self.publish({"script": change})
        self.assertEqual((updated["version"], updated["visited"], updated["timers"]), (2, [1], {"wave": 20}))
        self.assertEqual({m["id"] for m in self.room.zombies}, enemy_ids)
        await self.advance(1040.9)
        self.assertEqual(len(self.room.zombies), 5)
        await self.advance(1041.)
        events, _ = await self.frames()
        wave2 = self.event(events, "ext_state")[2]
        self.assertEqual((wave2["vars"], wave2["enemies"]), ({"waves": 2}, 10))
        self.assertTrue(enemy_ids < {m["id"] for m in self.room.zombies})

        self.now = 1046.
        await self.send("ext_rollback")
        await self.tick()
        events, _ = await self.frames()
        restored = self.event(events, "ext_state")[2]
        self.assertEqual((restored["version"], restored["visited"], restored["timers"]), (1, [1], {"wave": 50}))
        self.assertEqual((restored["vars"], restored["enemies"]), ({"waves": 2}, 10))

        await self.move(peer, self.spaces[1]["center"])
        await self.move(self.host, self.spaces[2]["center"])
        events, _ = await self.frames()
        done = self.event(events, "ext_state")[2]
        self.assertEqual((done["questStatus"], done["visited"], done["timers"]), ("complete", [1, 2, 3], {}))
        self.assertEqual(self.event(events, "ext_health")[2:], [None, 0, 0])
        self.assertFalse(any(e[5] == "zombie" for e in self.event(events, "list")[1]))
        await self.advance(1200.)
        self.assertFalse(self.room.zombies)
        await self.send("ext_disable")
        await self.tick()
        events, _ = await self.frames()
        self.assertEqual(self.event(events, "ext_state")[2]["version"], 0)
        self.assertFalse(combat.active(self.room))
        self.assertEqual(await self.frames(other), ([], []))
        self.assertFalse(self.hub.rooms[second].zombies)
        self.assertIsNone(self.hub.rooms[second].runtime.active)

    async def test_rain_template_replay_and_restore_completed_run(self):
        await self.send("ext_preview", {"template": "rain-night"})
        draft = await self.last("ext_preview")
        self.assertEqual(draft[5]["title"], "雨夜突围")
        await self.send("ext_publish", draft[3])
        await self.tick()
        await self.frames()
        for index in range(3):
            self.now += 1
            await self.move(self.host, self.spaces[index]["center"])
            events, _ = await self.frames()
            state = self.event(events, "ext_state")
            if not index:
                self.assertEqual(state[2]["weather"], "rain")
                self.assertEqual(state[4][0]["voice"], "elder")
        self.assertEqual(state[2]["weather"], "fireflies")
        self.now += 1
        await self.send("ext_replay")
        await self.tick()
        replay = self.event((await self.frames())[0], "ext_state")[2]
        self.assertEqual((replay["visited"], replay["enemies"], replay["weather"]), ([3], 5, "rain"))
        self.now += 1
        await self.send("ext_rollback")
        await self.tick()
        restored = self.event((await self.frames())[0], "ext_state")[2]
        self.assertEqual((restored["visited"], restored["enemies"], restored["weather"]),
                         ([1, 2, 3], 0, "fireflies"))

    async def test_down_and_revive_do_not_fabricate_exploration(self):
        await self.publish({"template": "outbreak"})
        self.now = 1001.
        await self.move(self.host, self.spaces[0]["center"])
        first = self.room.zombies[0]
        self.now = 1002.
        await self.move(self.host, (first["x"], first["y"], first["z"]))
        for hit in range(1, 20):
            await self.advance(1002 + hit*2)
        events, _ = await self.frames()
        self.assertEqual(self.event(events, "ext_health")[2:], [0, 3, 5])
        player = self.hub._room_players(self.rid)[0]
        self.assertFalse(combat.alive(self.room, player))

        await self.host.send_json(["hp", 100])
        self.now = 1041.
        pos = self.spaces[1]["center"]
        await self.move(self.host, pos)
        self.assertFalse(combat.alive(self.room, player))
        self.assertEqual(self.rt.snapshot()["visited"], [1])
        await self.advance(1043.)
        self.assertTrue(combat.alive(self.room, player))
        await self.move(self.host, (pos[0]+.1, pos[1], pos[2]))
        self.assertEqual(self.rt.snapshot()["visited"], [1])
        await self.move(self.host, self.spaces[2]["center"])
        self.assertEqual(self.rt.snapshot()["visited"], [1, 3])
