"""Movement, local pathfinding and vertical attack boundaries for both horde modes."""
import json
import math
import struct
import unittest
from unittest.mock import AsyncMock, patch

from server import app, defense as df, escape, horde, stairs
if __package__:
    from .test_defense import setup
else:
    from test_defense import setup


def infected(i, x, z, height=.12):
    return dict(id=i, type="infected", name="infected", x=x, y=height, ground=height,
                z=z, yaw=0, jump_start=0, speed=1, turn=1, check=100, leap_at=100,
                slow=0, leap=0, boss=False)


def clear(*args):
    return True


class HordeTests(unittest.IsolatedAsyncioTestCase):
    def test_invalid_stair_entrance_just_outside_map(self):
        nav = dict(minX=0, minZ=0, cell=1, rows=1, cols=1, walk=[True])
        self.assertIsNone(stairs.approach((.2,0,.2), (-.1,0,.2), nav))
        self.assertIsNotNone(stairs.approach((.2,0,.2), (.1,0,.2), nav))

    def test_detour_round_wall_without_cutting_through(self):
        def surface(x, z):
            return None if 2 <= x <= 4 and -3 <= z <= 3 else .12

        target = (7, .12, 0)
        mob = infected(1, 0, 0)
        state = {}
        max_z = 0
        for tick in range(100):
            escape.pursue(mob, df.ATRIUM, surface, {5: (None, target)}, None,
                          tick/10, .1, 1, state)
            self.assertIsNotNone(surface(mob["x"], mob["z"]))
            max_z = max(max_z, abs(mob["z"]))
            if math.dist(horde.position(mob), target) < 1.3:
                break
        self.assertGreater(max_z, 3)
        self.assertLess(math.dist(horde.position(mob), target), 1.3)

    def test_at_most_one_search_per_room_tick(self):
        state, target = {}, (12, .12, 0)
        with patch.object(horde, "plan", wraps=horde.plan) as search:
            for i in range(25):
                horde.steer(infected(i, 0, 0), target, lambda a, b: None, 1, state)
            self.assertEqual(search.call_count, 1)

    def test_column_grows_from_existing_enemies_and_collapses(self):
        state, players = {}, {7: (0, 4, 0)}
        mobs = [infected(i, .5*i, 0) for i in range(1, 5)]
        for tick in range(25):
            assigned = horde.towers(state, mobs, players, {}, tick/10, .1, clear)
            self.assertNotIn(7, assigned.values())
        for tick in range(25, 100):
            assigned = horde.towers(state, mobs, players, {}, tick/10, .1, clear)
        self.assertEqual(assigned, {1: None, 2: None, 3: None, 4: 7})
        self.assertAlmostEqual(mobs[-1]["y"], .12 + 3*horde.LAYER)
        self.assertEqual(len(mobs), 4)
        mobs[-1]["strike"] = (7, 11)
        mobs[0]["dead"] = True
        for tick in range(100, 110):
            self.assertNotIn(7, horde.towers(state, mobs, players, {}, tick/10, .1, clear).values())
        self.assertFalse(state["_columns"])
        for m in mobs[1:]:
            self.assertNotIn("strike", m)
            self.assertNotIn("_stack", m)
            self.assertAlmostEqual(m["y"], m["ground"])

    def test_ceiling_blocks_column_even_without_stair_assignment(self):
        players = {7: (-106, 4.07, 183)}
        mobs = [infected(i, -106, 183 + .2*i) for i in range(5)]
        state = {}
        for tick in range(60):
            assigned = horde.towers(state, mobs, players, {}, tick/10, .1, df.geometry.visible)
            self.assertEqual(assigned, {})

    def test_reachable_bridge_preferred_to_stacking(self):
        players = {7: (-106, 4.07, 183)}
        elevated = {7: stairs.nearest(players[7], df.geometry.visible)}
        mobs = [infected(i, -106, 183 + .2*i) for i in range(5)]
        state = {}
        self.assertIsNotNone(elevated[7])
        for tick in range(50):
            climbers = stairs.assign(mobs, elevated, app._NAV_GRID, tick/10, 55, limit=5)
            self.assertFalse(horde.towers(state, mobs, players, elevated, tick/10, .1, clear))
        self.assertEqual(len(climbers), 5)
        self.assertFalse(state["_perches"])

    async def test_height_field_stairs_do_not_start_a_column(self):
        hub, room, player = setup(135002)
        room.escape, room.campus = True, "scut"
        df.fresh(room)
        s = room.mode_state
        df.start_wave(s, 1)
        s["spawn"] = 100
        room.zombies[:] = [infected(i, -188, 65 + .25*i, 2.3) for i in range(4)]
        targets = {player.id: (player, (-188, 2.89, 63))}
        for tick in range(30):
            s["clock"] = tick/10
            escape.chase(hub.modes["defense"], room, targets, .1)
        self.assertFalse(s["_perches"])

    def test_displaced_support_or_player_departure_dissolves_stack(self):
        for leave in (False, True):
            state = {}
            players = {1: (0, 3, 0)}
            mobs = [infected(i, .25*i, 0) for i in range(3)]
            for tick in range(70):
                horde.towers(state, mobs, players, {}, tick/10, .1, clear)
            self.assertTrue(state["_columns"])
            if leave:
                players.clear()
            else:
                mobs[0]["x"] += 3
            self.assertNotIn(1, horde.towers(state, mobs, players, {}, 7, .1, clear).values())
            self.assertFalse(state["_columns"])


class MovementTests(unittest.IsolatedAsyncioTestCase):
    async def test_wide_player_positions_preserve_centimetres(self):
        hub, _, p = setup(101002)
        hub.broadcast_movement = AsyncMock()
        for x,z in ((-32768, 32767), (-32769, 0), (0, 32768), (-199900, 64100)):
            await hub.handle_live_message(p, json.dumps(["move", x, 50, z, 400, 1]))
            self.assertEqual(p.position(), [x/50, 1, z/50])
            if x==-32768:
                self.assertEqual(struct.unpack("<HhhhhB", p.movement_bytes()), (1,x,50,z,400,1))
            else:
                self.assertEqual(struct.unpack("<HHihihB", p.movement_bytes()), (65535,1,x,50,z,400,1))
        before = p.position()
        for x,y,z in ((320000,50,0),(-320001,50,0),(1,32768,0)):
            await hub.handle_live_message(p, json.dumps(["move",x,y,z,0,0]))
            self.assertEqual(p.position(), before)

    def test_mixed_npc_packet_retains_alignment(self):
        hub, _, _ = setup(101001)
        mobs = [infected(64001, 0, -3), infected(64002, -3998, 1282), infected(64003, 2, 3)]
        packet = hub._npc_move_packet_locked(mobs)
        self.assertEqual(len(packet), 39)
        self.assertEqual(struct.unpack_from("<HhhhhB", packet), (64001,0,6,-150,0,0))
        self.assertEqual(struct.unpack_from("<HHihihB", packet,11), (65535,64002,-199900,6,64100,0,0))
        self.assertEqual(struct.unpack_from("<HhhhhB", packet,28), (64003,100,6,150,0,0))
