"""Public roaming and jiangshi rooms share players only within one campus and mode."""
import asyncio
import json
import math
import random
import tempfile
import time
import unittest
from pathlib import Path
from unittest.mock import AsyncMock, Mock, patch

from server import app, defense


class CasualTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.addCleanup(random.setstate, random.getstate())
        random.seed(312)
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        fake = patch.object(app, "ROOM_STATE_FILE", Path(folder.name) / "rooms.json")
        fake.start()
        self.addCleanup(fake.stop)
        hub = self.hub = object.__new__(app.CampusHub)
        hub.clients, hub.rooms, hub.teams, hub.admin_config, hub.coin_scores = {}, {}, {}, {}, {}
        hub.modes = {m.id: m for m in (app.FreeMode(), app.JiangshiMode(), app.DefenseMode())}
        hub.lock = asyncio.Lock()
        hub._send_text = AsyncMock(return_value=True)
        hub._send_bytes = AsyncMock(return_value=True)
        hub.fun_listeners = set()
        hub._init_rooms()

    async def player(self, rid):
        ws = Mock(closed=False)
        p = app.Player(ws, len(self.hub.clients) + 1)
        self.hub.clients[ws] = p
        self.hub.fun_listeners.add(ws)
        await self.hub.handle_live_message(p, json.dumps(["join", f"同学{p.id}", 1, rid]))
        self.assertTrue(p.joined)
        self.assertEqual(p.room_id, rid)
        return p

    async def test_public_room_directory_and_counts(self):
        for i, campus in enumerate(defense.CAMPUSES):
            base = 100+2*i if i else 0
            for offset, mode in enumerate(("free", "jiangshi")):
                room = self.hub.rooms[base+offset]
                self.assertEqual((room.mode_id, room.campus, room.system), (mode, campus, True))
                self.assertFalse(room.npcs)
                await self.player(room.id)
        count = len(defense.CAMPUSES)
        self.assertEqual(self.hub._online_counts(), (count, count, 0))
        await self.player(app.rescue.ROOM)
        self.assertEqual(len(self.hub.rooms), 2*count + 1)
        self.assertTrue(all(r["online"] == 1 for r in self.hub._rooms_list_payload()))

    async def test_npc_movement_pause_and_damage(self):
        hub = self.hub
        hub._restore_campus_npcs()
        await self.player(0)
        for room in hub.rooms.values():
            if not room.walk or room.mode_id != "free":
                continue
            with self.subTest(campus=room.campus):
                self.assertTrue(all("_paused" in n for n in room.npcs))
                p = await self.player(room.id)
                self.assertTrue(all("_paused" not in n for n in room.npcs))
                n = room.npcs[0]
                starts = [(m["x"], m["z"]) for m in room.npcs]
                for m in room.npcs:
                    m["state_until"] = 0
                    m["personality"] = "stroller"
                    self.assertTrue(room.walk.walkable(m["x"],m["z"]))
                # A nearby destination on the local campus, never the original school's grid.
                for _ in range(40):
                    await hub._npc_tick_locked(room)
                    for m in room.npcs:
                        self.assertEqual(room.walk.surface(m["x"], m["z"]), m["y"])
                self.assertNotEqual(starts, [(m["x"], m["z"]) for m in room.npcs])
                hub._send_text.reset_mock()
                await hub._basketball_room_entities_locked(room,n["x"],n["y"],n["z"],set(),"同学")
                self.assertEqual(n["hp"], 90)
                await hub._apply_npc_damage_locked(room,n,90)
                self.assertTrue(n["dead"])
                n["revive_at"] = 0
                await hub._npc_tick_locked(room)
                self.assertEqual(n["hp"], 100)
                self.assertEqual(room.walk.surface(n["x"], n["z"]), n["y"])
                self.assertTrue(hub._send_text.await_count >= 3)
                for call in hub._send_text.await_args_list:
                    self.assertIs(call.args[0], p.ws)
                await hub.handle_live_message(p, '["leave"]')
                self.assertTrue(all("_paused" in mob for mob in room.npcs))

    def test_zh2z_terraces_bridge_and_landings(self):
        walk = self.hub.rooms[102].walk
        self.assertEqual(walk.spawn, (-8,.08,-22))
        self.assertEqual(walk.surface(*walk.spawn[::2]), .08)
        for start, end in [((25,-3),(53,-3)), ((-22,5.4),(-12,5.4)),
                           ((79,-27),(79,23)), ((71.3,71.9),(69.5,56))]:
            self.assertTrue(walk.step(*start, *end))
            self.assertTrue(walk.step(*end, *start))
        self.assertFalse(walk.step(-22, 2, -12, 2))
        self.assertIsNone(walk.surface(1.9,-.25))
        levels = {round(walk.height(25+i*.1,-3), 3) for i in range(221)}
        self.assertEqual(levels, {round(.08 + i*.175, 3) for i in range(21)})
        self.assertAlmostEqual(walk.height(39,73)-walk.height(69.5,56), 3)
        self.assertGreater(walk.height(69,110), walk.height(39,73))
        self.assertGreater(walk.height(36.9960468,58.075446), 7)
        for x,z in [(-48,-112), (49,-6), (-162,-20), (-48,-45), (39,73), (69,110), (-11,9)]:
            self.assertIsNotNone(walk.surface(x,z))

    async def test_wide_move_and_room_isolation(self):
        hub = self.hub
        a, b, c, d = [await self.player(r) for r in (108,108,109,106)]
        hub._send_bytes.reset_mock()
        await hub.handle_live_message(a, json.dumps(["move", -199900, 4, 64000, 0, 0]))
        self.assertEqual(a.position(), [-3998, .08, 1280])
        self.assertEqual(app.finite_point(a.position()), a.position())
        hub._send_bytes.assert_awaited_once_with(b.ws, a.movement_bytes())
        self.assertEqual(a.movement_bytes()[:2], b"\xff\xff")
        self.assertFalse(hub.is_near(a, c))
        self.assertFalse(hub.is_near(a, d))
        hub._send_text.reset_mock()
        await hub.handle_live_message(a, '["coin_collect",2]')
        self.assertEqual(json.loads(hub._send_text.await_args.args[1]), ["coin_error","disabled",2])
        hub.teams[1] = {"roomId": a.room_id, "name": "同学会"}
        self.assertIsNotNone(hub._team_by_name("同学会", b.room_id))
        self.assertIsNone(hub._team_by_name("同学会", c.room_id))
        self.assertIsNone(hub._team_by_name("同学会", d.room_id))

    async def test_spawn_pursue_and_hit_on_each_campus(self):
        hub = self.hub
        for room in hub.rooms.values():
            if room.mode_id != "jiangshi" or room.walk is None:
                continue
            with self.subTest(campus=room.campus):
                p = await self.player(room.id)
                pos = room.walk.spawn
                p.x, p.y, p.z = [round(n*50) for n in pos]
                now = time.monotonic()
                zombie = hub._spawn_zombie_locked(room, now)
                zombie["type"] = "normal"
                self.assertTrue(room.walk.walkable(zombie["x"],zombie["z"]))
                self.assertGreaterEqual(math.dist(pos, (zombie["x"],zombie["y"],zombie["z"])), 24.9)
                room.mode_state["next_spawn_at"] = now+100
                hub._send_text.reset_mock()
                for tick in range(250):
                    await hub._jiangshi_tick_locked(room, now+.1*tick, .1)
                    if zombie["last_attack_at"]:
                        break
                self.assertTrue(zombie["last_attack_at"])
                for call in hub._send_text.await_args_list:
                    self.assertIs(call.args[0], p.ws)

    async def test_persistent_kills_and_zombies_are_per_campus(self):
        hub = self.hub
        now = time.monotonic()
        for rid in (1,103,109):
            room = hub.rooms[rid]
            hub._spawn_zombie_locked(room, now)
            room.mode_state["kills"] = {"小明": rid}
        hub._save_room_state_locked()
        hub.rooms.clear()
        hub._init_rooms()
        for rid in (1,103,109):
            room = hub.rooms[rid]
            self.assertEqual(room.mode_state["kills"], {"小明":rid})
            self.assertEqual(len(room.zombies), 1)
        self.assertFalse(hub.rooms[105].zombies)

    async def test_delayed_blast_stays_in_original_room(self):
        hub = self.hub
        p, a, b = [await self.player(rid) for rid in (108,108,110)]
        for player in (p,a,b):
            player.x, player.y, player.z = 10, 0, 0
        p.room_id = 110
        hub._send_text.reset_mock()
        await hub._explode_later(p.id, [0,0,0], .05, 108)
        self.assertEqual([c.args[0] for c in hub._send_text.await_args_list], [a.ws])
