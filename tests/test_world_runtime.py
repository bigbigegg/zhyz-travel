"""Simulation, occupied-room clock and bounded socket writer regressions."""
import asyncio
from copy import deepcopy
from types import SimpleNamespace
import unittest
from unittest.mock import patch

from server.extensions import bridge, builder, encounters, logic, runtime, world, worldspec


class WorldRuntimeTests(unittest.TestCase):
    def setUp(self):
        self.now = 1000.
        clock = patch("server.extensions.runtime.time.monotonic", side_effect=lambda: self.now)
        clock.start()
        self.addCleanup(clock.stop)
        self.doc = worldspec.outbreak()
        self.plan, self.report = builder.validate(self.doc)
        self.spaces = world.get_spaces("27", 1)
        self.rt = runtime.RoomRuntime()
        self.rt.activate(self.plan, [])
        self.rt.tick()

    def enter(self, zone, pid=1):
        self.rt.enqueue("player.move", pid, self.spaces[zone-1]["center"])
        return self.rt.tick()

    def test_real_simulation_and_expiry_without_input(self):
        self.assertEqual(self.report["spawnedEnemies"], 5)
        self.assertEqual(self.report["visited"], 3)
        self.assertEqual(self.report["questStatus"], "complete")
        self.assertEqual(self.rt.snapshot()["questStatus"], "inactive")
        for info in world.BUILDINGS.values():
            for spaces in info["floors"].values():
                pose = encounters.approach(spaces)
                if pose:
                    self.assertIsNone(world.locate(spaces, pose[:3]))
                    self.assertTrue(encounters.geometry.supports(pose[:3], 1.8))
        self.enter(1)
        self.now += 60
        self.rt.tick()
        self.assertEqual(self.rt.snapshot()["enemies"], 10)
        self.now += 50
        self.rt.tick()
        self.assertEqual(self.rt.snapshot()["enemies"], 5)

    def test_empty_room_freezes_entities_and_phase(self):
        self.enter(1)
        self.now += 10
        self.rt.enqueue("player.leave", 1)
        self.rt.pause()
        self.now += 300
        self.assertIsNone(self.rt.tick())
        self.assertEqual(self.rt.snapshot()["timers"], {"wave": 50})
        self.rt.resume()
        self.rt.resume()
        self.enter(1)
        self.assertEqual(self.rt.snapshot()["enemies"], 5)
        self.now += 50
        self.rt.tick()
        self.assertEqual(self.rt.snapshot()["waves"], 2)
        self.assertEqual(self.rt.snapshot()["visited"], [1])

    def test_reentry_deadline_completion_and_replay(self):
        self.enter(1)
        self.enter(1, 2)
        self.enter(2)
        self.now += 60
        self.enter(3)
        view = self.rt.snapshot()
        self.assertEqual((view["questStatus"], view["waves"], view["enemies"]), ("complete", 1, 0))
        self.assertFalse(view["timers"])
        self.rt.replay([])
        self.rt.tick()
        self.assertEqual(self.rt.snapshot()["visited"], [])
        self.enter(4)
        with self.assertRaises(ValueError):
            self.rt.replay([])
        self.rt.rollback([])
        self.rt.tick()
        self.assertEqual(self.rt.snapshot()["visited"], [1, 2, 3])
        self.assertEqual(self.rt.snapshot()["enemies"], 0)

    def test_late_clock_coalesces_then_skips_full_batch(self):
        fast = builder.validate(worldspec.change_interval(self.doc, 10))[0]
        self.enter(1)
        self.rt.activate(fast, [])
        self.now += 35
        self.rt.tick()
        self.assertEqual(self.rt.snapshot()["waves"], 2)
        self.assertEqual(self.rt.snapshot()["timers"], {"wave": 5})
        self.now += 5
        self.assertIn("跳过", self.rt.tick()[0])
        self.assertEqual(self.rt.snapshot()["vars"], {"waves": 2})
        self.rt.rollback([])
        self.assertEqual(self.rt.snapshot()["timers"], {"wave": 60})
        self.assertEqual(self.rt.snapshot()["enemies"], 10)

    def test_unavailable_batch_does_not_fabricate_success(self):
        with patch.object(encounters, "spawn", return_value=False):
            self.assertIn("跳过", self.enter(1)[0])
        self.assertEqual(self.rt.snapshot()["vars"], {"waves": 0})
        self.now += 60
        self.rt.tick()
        self.assertEqual(self.rt.snapshot()["vars"], {"waves": 1})

    def test_count_entry_disabled_only_suppresses_first_entry(self):
        doc = deepcopy(self.doc)
        doc["modules"]["outbreak"]["quests"]["inspect"]["countEntry"] = False
        self.rt.activate(builder.validate(doc)[0], [])
        self.enter(1)
        self.assertFalse(self.rt.snapshot()["visited"])
        self.enter(2)
        self.enter(1)
        self.assertEqual(self.rt.snapshot()["visited"], [1, 2])

    def test_conflicts_and_budget(self):
        script = deepcopy(self.plan.script)
        for bad in (dict(type="timer.start", timer="wave", seconds=3),
                    dict(type="timer.interval", timer="wave", seconds=3),
                    dict(type="wave.clear", group="missing")):
            invalid = deepcopy(script)
            invalid["rules"][0]["actions"].append(bad)
            with self.assertRaises(ValueError):
                logic.compile_script(invalid)
        duplicate = dict(when="room.start", id="finish", actions=[dict(type="choices", options=[])])
        with self.assertRaises(ValueError):
            logic.compile_script(dict(script, rules=[duplicate, *script["rules"]]))
        small = logic.compile_script(dict(script, maxActionsPerTick=2))
        with self.assertRaises(ValueError):
            logic.simulate(small)


class FrameQueueTests(unittest.IsolatedAsyncioTestCase):
    async def test_slow_player_only_gets_latest_eligible_packet(self):
        sent = []
        allow = asyncio.Event()

        async def write(ws, payload):
            sent.append(payload)
            await allow.wait()

        p = SimpleNamespace(joined=True, ws=object(), room_id=1, admin_session_key=None,
                            dream_frame=None, sending_dream_frame=False)
        room = SimpleNamespace(runtime=runtime.RoomRuntime())
        hub = SimpleNamespace(rooms={1: room}, clients={p.ws: p}, _ai_access=lambda k: True, _send_bytes=write)
        bridge.queue_moves(hub, room, p, b"first")
        await asyncio.sleep(0)
        for n in range(20):
            bridge.queue_moves(hub, room, p, bytes([n]))
        self.assertEqual(len(hub.extension_tasks), 1)
        allow.set()
        await asyncio.gather(*hub.extension_tasks)
        self.assertEqual(sent, [b"first", bytes([19])])
        for invalidate in (lambda: setattr(room.runtime, "revision", 2), lambda: setattr(p, "room_id", 3)):
            bridge.queue_moves(hub, room, p, b"stale")
            invalidate()
            await asyncio.gather(*hub.extension_tasks)
        self.assertEqual(len(sent), 2)
        self.assertFalse(p.sending_dream_frame)
