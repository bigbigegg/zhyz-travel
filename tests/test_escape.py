"""Survival rules use real defense and websocket handlers with an in-memory hub."""

import json
import random
import unittest
from unittest.mock import AsyncMock

from server import app, defense as df, escape
if __package__:
    from .test_defense import setup, put
else:
    from test_defense import setup, put


class EscapeTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        rng_state = random.getstate()
        self.addCleanup(random.setstate, rng_state)
        random.seed(17)
        self.hub, self.room, self.player = setup(56831)
        self.mode = self.hub.modes["defense"]
        self.room.escape = True
        await self.join(self.player)
        self.s = self.room.mode_state

    async def join(self, p):
        self.hub.clients[p.ws] = p
        await self.mode.on_join(self.hub, self.room, p)
        put(p, df.field(self.room.mode_state).home)

    async def cmd(self, *args):
        return await self.mode.handle_command(self.hub, self.room, self.player, args)

    async def tick(self, dt=.1):
        await self.mode.tick(self.hub, self.room, self.s["clock"] + 10, dt)

    async def test_init_and_supply(self):
        self.hub._send_text = AsyncMock()
        await self.join(self.player)
        cmd, cfg, state, *_ = json.loads(self.hub._send_text.await_args_list[0].args[1])
        self.assertEqual(cmd, "df_init")
        self.assertTrue(cfg["escape"])
        self.assertEqual((cfg["posts"], cfg["barriers"], cfg["rifts"]), ([], [], []))
        self.assertEqual((state["alive"], state["eliminated"], state["routes"]), (1, [], []))
        self.assertTrue(df.at_shop(self.player, self.s))
        put(self.player, df.field(self.s).depot)
        stats = self.player.mode_stats
        gun = stats["gun"]
        stats["reserve"][gun] = 0
        await self.cmd("df_resupply")
        self.assertEqual(stats["reserve"][gun], df.RESERVE[gun])
        await self.cmd("df_build", 1, list(df.field(self.s).home), 0)
        await self.cmd("df_mount", 0)
        self.assertFalse(self.s["towers"])
        self.assertFalse(self.s["mounts"])

    async def test_five_minutes_then_rally(self):
        teammate = app.Player(object(), 2, name="buddy", room_id=self.room.id, joined=True)
        await self.join(teammate)
        await self.cmd("df_start")
        await self.tick(df.COUNTDOWN_SECONDS)
        self.assertEqual(self.s["wait"], 300)
        await escape.health(self.hub, self.room, [self.player], [["hit", 64001, self.player.id, 100]])
        self.assertEqual(df.status(self.room)["eliminated"], [self.player.id])
        await self.tick(299.9)
        self.assertEqual((self.s["phase"], self.s["wait"]), ("fight", .1))
        await self.tick()
        self.assertEqual((self.s["phase"], df.status(self.room)["alive"]), ("break", 2))
        self.assertEqual(self.player.hp, 100)
        self.assertFalse(self.room.zombies)
        await self.tick(df.BREAK_SECONDS)
        self.assertEqual((self.s["phase"], self.s["wait"], self.s["wave"]), ("fight", 300, 2))

    async def test_wipe_and_reconnect(self):
        df.start_wave(self.s, 1)
        await escape.health(self.hub, self.room, [self.player], [["hit", 64001, self.player.id, 100]])
        await self.hub.handle_live_message(self.player, '["hp",100]')
        self.assertEqual(self.player.hp, 0)
        df.store_kit(self.room, self.player)
        self.hub.clients.clear()
        await self.tick()
        self.assertEqual(self.s["wait"], 300)
        self.player = app.Player(object(), 3, name="return", room_id=self.room.id, joined=True,
                                 guest=self.player.guest)
        await self.join(self.player)
        self.assertEqual(self.player.hp, 0)
        self.assertEqual(self.player.mode_stats["deaths"], 1)
        await self.tick()
        self.assertEqual(self.s["phase"], "lost")
        await self.cmd("df_reset")
        self.assertEqual(self.room.mode_state["phase"], "ready")
        self.assertEqual(self.player.hp, 100)

    async def test_block_then_delayed_regeneration(self):
        df.start_wave(self.s, 1)
        pos = self.player.position()
        self.player.mode_stats["guard_end"] = 20
        self.player.yaw = 0
        attacks = [["hit", 64001, self.player.id, 11, "感染者", (pos[0], pos[1], pos[2] + 1)],
                   ["hit", 64002, self.player.id, 11, "感染者", (pos[0], pos[1], pos[2] - 1)]]
        await df.send_attacks(self.hub, self.room, 10, {self.player.id: (self.player, pos)}, attacks, [])
        await escape.health(self.hub, self.room, [self.player], attacks)
        self.assertEqual(self.player.hp, 89)
        self.s["spawn"] = 10
        await self.tick(4.9)
        self.assertEqual(self.player.hp, 89)
        await self.tick()
        self.assertEqual(self.player.hp, 91)

    async def test_bridge_pursuit(self):
        df.start_wave(self.s, 1)
        put(self.player, (-106, 4.07, 183))
        await self.tick()
        mob = self.room.zombies[0]
        mob.update(type="infected", x=-106, y=.12, ground=.12, z=183, speed=1)
        self.s["spawn"] = 100
        for _ in range(300):
            await self.tick()
            if self.player.hp < 100:
                break
        self.assertLess(self.player.hp, 100)
        self.assertGreater(mob["y"], 2.85)

    async def test_spawn_chase_and_jump_at_each_home(self):
        for campus, arena in df.FIELDS.items():
            with self.subTest(campus=campus):
                self.room.campus = campus
                df.fresh(self.room)
                self.s = self.room.mode_state
                await self.join(self.player)
                df.start_wave(self.s, 1)
                types = set()
                jumped = False
                for _ in range(300):
                    await self.tick()
                    jumped |= any(z["leap"] for z in self.room.zombies)
                    types.update(z["type"] for z in self.room.zombies)
                    self.assertLessEqual(len(self.room.zombies), 19)
                    if self.s["phase"] == "lost":
                        break
                self.assertGreater(len(types), 1)
                self.assertTrue(jumped)
                self.assertLess(self.player.hp, 100)
                self.assertEqual(self.s["hp"], 100)
