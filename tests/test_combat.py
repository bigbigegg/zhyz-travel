"""Dream combat with the real roster, snapshot, and motion packet adapters."""
import json
import unittest
from types import SimpleNamespace
from unittest.mock import Mock

from server import app
from server.extensions import combat, encounters, world


class Socket:
    closed = False

    def __init__(self):
        self.messages = []
        self.packets = []

    async def send_str(self, payload):
        self.messages.append(json.loads(payload))

    async def send_bytes(self, payload):
        self.packets.append(payload)

    def events(self, kind):
        return [msg for msg in self.messages if msg[0] == kind]


class CombatTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.room = app.Room(120010, "造梦", "dream")
        self.hub = object.__new__(app.CampusHub)
        self.hub.clients = {}
        self.hub.rooms = {self.room.id: self.room}
        self.p = self.player(1)
        self.other = self.player(2, 120011)
        self.state = SimpleNamespace(enemies={}, serial=0, positions={}, finished=False, quest_status="inactive")
        self.wave = dict(type="wave.spawn", group="class", building="27", floor=1, count=1,
                         name="感染者", maxAlive=10, lifetimeSeconds=110, damage=20,
                         cooldownSeconds=1, speedMps=1.5)
        plan = SimpleNamespace(max_enemies=10)
        release = SimpleNamespace(state=self.state, plan=plan)
        self.rt = self.room.runtime = SimpleNamespace(active=release, enqueue=Mock(), resume_player=Mock())

    def player(self, pid, rid=None):
        x, y, z = (round(v * 50) for v in world.get_spaces("27", 1)[0]["center"])
        p = app.Player(Socket(), pid, name=f"玩家{pid}", joined=True, x=x, y=y, z=z,
                       room_id=rid or self.room.id)
        self.hub.clients[p.ws] = p
        return p

    async def tick(self, now):
        await combat.tick(self.hub, self.room, self.rt, now, .1)

    async def test_independent_health_countdown_death_and_revive_protection(self):
        self.p.hp = 0  # Stale pre-extension HP must not grant immunity.
        self.assertTrue(encounters.spawn(self.state, self.wave, 0))
        await self.tick(0)
        self.assertTrue(combat.active(self.room))
        self.assertEqual(self.p.ws.events("ext_health"), [["ext_health", self.room.id, 100, 0, 0]])
        for now in range(1, 6):
            await self.tick(now)
        self.assertEqual(self.p.ws.events("ext_health")[-1], ["ext_health", self.room.id, 0, 3, 20])
        self.assertFalse(combat.alive(self.room, self.p))
        self.rt.enqueue.assert_called_once_with("player.death", 1)
        await self.tick(6)
        await self.tick(6.4)
        await self.tick(7)
        await self.tick(8)
        self.assertTrue(combat.alive(self.room, self.p))
        self.assertEqual([event[3] for event in self.p.ws.events("ext_health")[-4:]], [3, 2, 1, 0])
        self.rt.resume_player.assert_called_once_with(self.p)
        self.rt.enqueue.assert_called_once_with("player.death", 1)
        await self.tick(10.99)
        self.assertEqual(self.p.ws.events("ext_health")[-1][2:], [100, 0, 0])
        await self.tick(11)
        self.assertEqual(self.p.ws.events("ext_health")[-1][2:], [80, 0, 20])
        self.assertEqual(self.p.hp, 0)
        self.assertFalse(self.p.ws.events("zombie_attack"))
        self.assertFalse(self.other.ws.messages)
        self.assertFalse(self.other.ws.packets)

    async def test_emit_only_changes_late_join_and_expiry(self):
        self.state.positions = {1: self.p.position()}
        self.assertTrue(encounters.spawn(self.state, self.wave, 0))
        await self.tick(0)
        self.assertEqual(len(self.p.ws.packets), 1)
        row = self.p.ws.events("list")[-1][1][-1]
        self.assertEqual(row[5:], ["zombie", "normal", 100, 100])
        self.assertIsNot(self.room.zombies[0], self.state.enemies[row[0]])
        await self.tick(.1)
        self.assertEqual(len(self.p.ws.packets), 1)
        await self.tick(1)
        self.assertEqual(len(self.p.ws.events("list")), 1)
        self.assertEqual(len(self.p.ws.packets), 2)
        late = self.player(3)
        await self.hub.send_snapshots(late)
        self.assertEqual(late.ws.packets[-1], self.p.ws.packets[-1])
        await self.tick(1.1)
        self.assertEqual(late.ws.events("ext_health"), [["ext_health", self.room.id, 100, 0, 0]])
        encounters.expire(self.state, 110)
        await self.tick(110)
        self.assertEqual(self.room.zombies, [])
        self.assertTrue(combat.active(self.room))  # Next wave may still be scheduled.
        self.assertFalse(any(e[5] == "zombie" for e in late.ws.events("list")[-1][1]))

    async def test_deferred_positions_keep_immediate_roster_health_and_snapshot(self):
        async def deferred(now):
            return await combat.tick(self.hub, self.room, self.rt, now, .1, defer_moves=True)

        self.state.positions = {1: self.p.position()}
        self.assertTrue(encounters.spawn(self.state, self.wave, 0))
        first = await deferred(0)
        self.assertIsInstance(first, bytes)
        self.assertEqual(first, self.hub._npc_move_packet_locked(self.room.zombies))
        self.assertEqual(self.p.ws.events("list")[-1][1][-1][5], "zombie")
        self.assertEqual(self.p.ws.events("ext_health")[-1][2:], [100, 0, 0])
        self.assertIsNone(await deferred(.1))
        moved = await deferred(1)
        self.assertIsInstance(moved, bytes)
        self.assertNotEqual(first, moved)
        self.assertEqual(len(self.p.ws.events("list")), 1)
        late = self.player(3)
        await self.hub.send_snapshots(late)
        self.assertEqual(late.ws.packets[-1], moved)
        self.assertIsNone(await deferred(110))
        self.assertFalse(self.room.zombies)
        self.assertEqual(len(self.p.ws.events("list")), 2)
        self.assertFalse(self.p.ws.packets)
        self.assertFalse(self.other.ws.packets)
        self.assertFalse(self.other.ws.messages)

    async def test_compatible_edit_then_disable_preserves_saved_snapshot(self):
        self.assertTrue(encounters.spawn(self.state, self.wave, 0))
        await self.tick(0)
        await self.tick(1)
        self.rt.active = SimpleNamespace(state=self.state, plan=self.rt.active.plan)
        await self.tick(2)
        self.assertEqual(self.p.ws.events("ext_health")[-1][2:], [60, 0, 20])
        self.rt.active = None
        await self.tick(3)
        await self.tick(4)
        self.assertFalse(combat.active(self.room))
        self.assertEqual(len(self.state.enemies), 1)
        self.assertFalse(self.room.zombies)
        self.assertEqual(self.p.ws.events("ext_health")[-1][2:], [None, 0, 0])
        self.assertEqual(len(self.p.ws.events("ext_health")), 4)

    async def test_leave_and_finish_clear_only_the_correct_players(self):
        mate = self.player(3)
        self.assertTrue(encounters.spawn(self.state, self.wave, 0))
        await self.tick(0)
        await self.tick(1)
        self.assertEqual(mate.ws.events("ext_health")[-1][2:], [100, 0, 0])
        self.p.joined = False
        await combat.leave(self.room, self.p)
        self.assertEqual(self.p.ws.events("ext_health")[-1][2:], [None, 0, 0])
        self.assertTrue(combat.active(self.room))
        self.state.finished = True
        await self.tick(2)
        self.assertFalse(combat.active(self.room))
        self.assertEqual(mate.ws.events("ext_health")[-1][2:], [None, 0, 0])
        self.assertFalse(self.room.zombies)
        self.assertFalse(self.other.ws.messages)

    async def test_unrelated_rules_and_modes_are_untouched(self):
        self.rt.active.plan.max_enemies = 0
        await self.tick(0)
        self.assertFalse(combat.active(self.room))
        self.assertFalse(self.p.ws.messages)
        ordinary = app.Room(1, "僵尸", "jiangshi")
        ordinary.zombies.append({"id": 64000})
        await combat.tick(self.hub, ordinary, self.rt, 0, .1)
        await combat.reset(self.hub, ordinary)
        self.assertEqual(ordinary.zombies, [{"id": 64000}])
