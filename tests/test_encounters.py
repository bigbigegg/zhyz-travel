"""SDK 2 encounter tests on campus geometry, independent of networking and the model."""
import math
import unittest
from types import SimpleNamespace
from unittest.mock import patch

from server import app, defense_geometry as geometry, horde
from server.extensions import encounters, world


def wave(**overrides):
    return dict(dict(type="wave.spawn", group="一组", building="27", floor=1, count=5, name="感染者",
                     maxAlive=10, lifetimeSeconds=110, damage=5, cooldownSeconds=2, speedMps=1.5,
                     counter="波次"), **overrides)


def player(pid, pos, hp=100):
    return SimpleNamespace(id=pid, hp=hp, position=lambda: pos)


class EncounterTests(unittest.TestCase):
    def setUp(self):
        self.spaces = world.get_spaces("27", 1)
        self.center = self.spaces[0]["center"]
        self.state = SimpleNamespace(enemies={}, positions={1: self.center}, serial=0)

    def test_two_waves_on_actual_floor_with_roster_and_motion_packet(self):
        self.assertEqual(len(self.spaces), 5)
        for now in (0, 60):
            self.assertTrue(encounters.spawn(self.state, wave(), now))
        mobs = list(self.state.enemies.values())
        self.assertEqual(len(mobs), 10)
        self.assertEqual({m["zone"] for m in mobs[:5]}, {1, 2, 3, 4, 5})
        for i, mob in enumerate(mobs):
            pos = horde.position(mob)
            self.assertEqual(mob["type"], "normal")
            self.assertGreaterEqual(math.dist(pos, self.center), 1.9)
            self.assertTrue(geometry.supports(pos, 1.8))
            self.assertEqual(world.locate(self.spaces, pos), mob["zone"])
            self.assertTrue(all(math.dist(pos, horde.position(m)) >= 1.2 for m in mobs[:i]))
        packet = app.CampusHub._npc_move_packet_locked(None, mobs)
        self.assertEqual([row[0] for row in app.MOVE_STRUCT.iter_unpack(packet)], list(self.state.enemies))
        self.assertFalse(encounters.spawn(self.state, wave(group="二组", count=1), 61))
        self.assertFalse(encounters.expire(self.state, 109.9))
        self.assertTrue(encounters.expire(self.state, 110))
        self.assertEqual(list(self.state.enemies.values()), mobs[5:])
        self.assertTrue(encounters.spawn(self.state, wave(), 120))

    def test_no_partial_spawn_with_one_short_or_full_group(self):
        self.assertTrue(encounters.spawn(self.state, wave(maxAlive=6), 0))
        saved = self.state.enemies.copy()
        self.assertFalse(encounters.spawn(self.state, wave(maxAlive=6, count=2), 1))
        points = world.spawn_points(self.spaces)
        self.state.positions = dict(enumerate(points[1:]))
        self.assertFalse(encounters.spawn(self.state, wave(), 1))
        self.assertEqual(self.state.serial, 5)
        self.assertEqual(self.state.enemies, saved)
        self.state.positions = {}
        self.assertTrue(encounters.spawn(self.state, wave(group="二组"), 2))
        encounters.clear(self.state, "二组")
        self.assertEqual(self.state.enemies, saved)

    def test_ids_wrap_without_reusing_survivors_or_wide_marker(self):
        self.assertTrue(encounters.spawn(self.state, wave(count=1), 0))
        self.state.serial = 1533
        self.assertTrue(encounters.spawn(self.state, wave(count=3), 1))
        self.assertEqual(len(self.state.enemies), 4)
        self.assertTrue(all(64000 <= k < 65535 for k in self.state.enemies))

    def test_chase_stays_in_zone_and_hits_only_live_occupant(self):
        self.assertTrue(encounters.spawn(self.state, wave(), 0))
        players = [player(1, self.center), player(2, self.spaces[1]["center"], 0),
                   player(3, world.get_spaces("27", 2)[0]["center"]), player(4, None)]
        mobs = list(self.state.enemies.values())
        old = list(map(horde.position, mobs))
        for tick in range(1, 81):
            before = horde.position(mobs[0])
            attacks = encounters.advance(self.state, players, tick/10, .1)
            after = horde.position(mobs[0])
            self.assertLessEqual(math.dist(before, after), .15001)
            self.assertTrue(geometry.supports(after, 1.8))
            self.assertEqual(world.locate(self.spaces, after), 1)
            if attacks:
                break
        self.assertEqual(attacks, [(1, 5)])
        self.assertEqual(players[0].hp, 100)
        self.assertEqual(old[1:], list(map(horde.position, mobs[1:])))
        self.assertLessEqual(math.dist(after, self.center), encounters.CONTACT)
        self.assertEqual(encounters.advance(self.state, players[1:], tick/10 + 4, .1), [])

    def test_target_specific_group_cooldown_survives_expiry_and_pause(self):
        self.assertTrue(encounters.spawn(self.state, wave(count=1, lifetimeSeconds=2), 0))
        self.assertTrue(encounters.spawn(self.state, wave(count=1), .1))
        mobs = list(self.state.enemies.values())
        for mob in mobs:
            mob.update(zip(("x", "y", "z"), self.center))
        visitor = player(1, self.center)
        self.assertEqual(encounters.advance(self.state, [visitor], .5, .1), [])
        self.assertEqual(encounters.advance(self.state, [visitor], 1.2, .1), [(1, 5)])
        self.assertTrue(encounters.expire(self.state, 2))
        encounters.shift(self.state, 50)
        self.assertEqual(encounters.advance(self.state, [visitor], 53.1, .1), [])
        self.assertEqual(encounters.advance(self.state, [player(8, self.center)], 53.1, .1), [(8, 5)])
        self.assertEqual(encounters.advance(self.state, [visitor], 53.3, .1), [(1, 5)])
        self.assertEqual(encounters.advance(self.state, [visitor], 161, .1), [])
        self.assertFalse(encounters.expire(self.state, 160))
        self.assertTrue(encounters.expire(self.state, 161))

    def test_no_contact_across_wall_or_after_teleport(self):
        self.assertTrue(encounters.spawn(self.state, wave(count=1), 0))
        mob = next(iter(self.state.enemies.values()))
        old = horde.position(mob)
        with patch.object(geometry, "visible", return_value=False):
            self.assertEqual(encounters.advance(self.state, [player(1, old)], 5, .1), [])
        outside = self.spaces[0]["entry"]
        self.assertIsNone(world.locate(self.spaces, outside))
        self.assertEqual(encounters.advance(self.state, [player(1, outside)], 7, .1), [])
        self.assertEqual(horde.position(mob), old)

    def test_blocked_movement_caps_path_search_once_per_room_tick(self):
        self.state.positions = {i: s["center"] for i, s in enumerate(self.spaces)}
        self.assertTrue(encounters.spawn(self.state, wave(), 0))
        players = [player(i, pos) for i, pos in self.state.positions.items()]
        mobs = list(self.state.enemies.values())
        original = list(map(horde.position, mobs))
        with (patch.object(geometry, "supports", return_value=False),
              patch.object(horde, "plan", wraps=horde.plan) as search):
            self.assertEqual(encounters.advance(self.state, players, 1, 1), [])
            self.assertEqual(search.call_count, 1)
            self.assertEqual(list(map(horde.position, mobs)), original)

    def test_detour_round_obstacle_then_contact(self):
        self.assertTrue(encounters.spawn(self.state, wave(count=1), 0))
        mob = next(iter(self.state.enemies.values()))
        x, y, z = self.center
        mob.update(x=x, y=y, z=z-3)
        visitor = player(1, (x, y, z+3))

        def support(point, height):
            return not (abs(point[0]-x) < .8 and abs(point[2]-z) < .8)

        with patch.object(geometry, "supports", side_effect=support):
            for tick in range(100):
                hits = encounters.advance(self.state, [visitor], tick/10, .1)
                self.assertTrue(support(horde.position(mob), 1.8))
                if hits:
                    break
        self.assertEqual(hits, [(1, 5)])
