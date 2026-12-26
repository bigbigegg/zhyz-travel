"""Real campus placements and SDK 2 NPC lifecycle. No server, model or credentials."""
import math
import unittest
from types import SimpleNamespace

from server import defense_geometry
from server.extensions import builder, logic, runtime, world


PART = dict(shape="box", at=[0, 1, 0], size=[.5, 1, .3], color="#164377")
LOOK = dict(height=1.8, parts=[PART])
GUARD = dict(type="npc.spawn", group="gate", name="保安", origin="canteen2", count=1)
INDOOR = dict(type="npc.spawn", group="guides", building="27", floor=1, count=1)
PROP = dict(type="object.create", kind="model", id="gate", origin="here", height=2, parts=[PART])
VISIT = dict(type="add", var="visits", value=1)
GREET = dict(type="voice.say", voice="male", name="保安", text="欢迎！")
NEAR = dict(when="npc.near", group="gate", distance=4, actions=[VISIT, GREET])


def script(*actions, rules=()):
    return dict(sdk="2", title="门岗", vars={"visits": 0},
                rules=[dict(when="room.start", actions=list(actions)), *rules])


def plan(*actions, rules=()):
    return builder.validate(script(*actions, rules=rules))[0]


def position(item):
    return tuple(item[k] for k in "xyz")


def move(room, pos):
    room.enqueue("player.move", 1, pos)
    room.tick()
    return room.voices


class NPCPlacementTests(unittest.TestCase):
    def test_real_porch_and_approach_have_ground_headroom_and_line_of_sight(self):
        room = runtime.RoomRuntime()
        room.activate(plan(GUARD, rules=[NEAR]), [])
        room.tick()
        actor, = room.snapshot()["npcLocations"]
        point = position(actor)
        self.assertEqual(point, world.CANTEEN2)
        self.assertEqual(point, position(room.entities()[0]))
        self.assertEqual(actor["place"], "二饭堂门廊")
        approach = actor["approach"]
        self.assertEqual(tuple(approach), world.CANTEEN2_APPROACH)
        self.assertTrue(defense_geometry.supports(point, actor["appearance"]["height"]))
        self.assertTrue(defense_geometry.supports(approach[:3], 1.8))
        self.assertTrue(defense_geometry.visible(approach[:3], point, 1.6))
        self.assertAlmostEqual(approach[3], math.atan2(point[0]-approach[0], point[2]-approach[2]))
        self.assertGreater(math.dist(point, approach[:3]), NEAR["distance"])
        self.assertEqual(move(room, approach[:3]), [])
        self.assertEqual(move(room, point), [GREET])

    def test_other_floor_inside_radius_cannot_trigger_or_consume_greeting(self):
        room = runtime.RoomRuntime()
        room.activate(plan(dict(INDOOR, group="gate", zone=1), rules=[dict(NEAR, distance=8, repeat=True)]), [])
        room.tick()
        first = position(room.entities()[0])
        above = world.get_spaces("27", 2)[0]["points"][0]
        self.assertTrue(defense_geometry.supports(above, 1.8))
        self.assertLess(math.dist(first, above), 8)
        self.assertGreater(above[1] - first[1], 2.5)
        self.assertEqual(move(room, above), [])
        self.assertEqual(move(room, first), [GREET])
        x, y, z = first
        for offset in (2.51, -2.51):
            self.assertEqual(move(room, (x, y + offset, z)), [])
            self.assertEqual(move(room, (x, y + math.copysign(2.49, offset), z)), [GREET])
        self.assertEqual(room.snapshot()["vars"]["visits"], 3)
        # Decimal map heights can round a 2.5 m gap to 2.5000000000000004.
        for sign in (-1, 1):
            y = sign * 1.56
            room.activate(plan(dict(GUARD, origin="target"), rules=[NEAR]), [], target=(0, y, 0, 0))
            room.tick()
            self.assertEqual(move(room, (0, y + sign * 2.5001, 0)), [])
            self.assertEqual(move(room, (0, y + sign * 2.5, 0)), [GREET])

    def test_stationary_players_trigger_a_chain_on_successive_ticks(self):
        players = [SimpleNamespace(id=i, hp=100, position=lambda: world.CANTEEN2) for i in (1, 2)]
        teacher = dict(GUARD, name="老师", group="teacher")
        welcome = dict(GREET, name="老师")
        rules = [dict(NEAR, actions=[teacher]),
                 dict(NEAR, group="teacher", repeat=True, actions=[VISIT, welcome])]
        room = runtime.RoomRuntime()
        room.activate(plan(GUARD, rules=rules), players)
        room.tick()
        self.assertEqual(len(room.entities()), 1)
        room.tick()
        self.assertEqual(len(room.entities()), 2)
        self.assertEqual(room.voices, [])
        room.tick()
        self.assertEqual(room.voices, [welcome])
        self.assertIsNone(room.tick())
        self.assertEqual(room.snapshot()["vars"]["visits"], 1)
        move(room, logic.FOUNTAIN)
        self.assertEqual(move(room, world.CANTEEN2), [welcome])

    def test_repeat_cycle_between_npc_and_object_settles_until_reentry(self):
        swap = dict(NEAR, repeat=True, actions=[
            VISIT, dict(type="npc.remove", group="gate"), dict(PROP, origin="target")])
        back = dict(when="object.near", object="gate", distance=4, repeat=True,
                    actions=[VISIT, dict(type="object.remove", id="gate"), GUARD])
        player = SimpleNamespace(id=1, hp=100, position=lambda: world.CANTEEN2)
        room = runtime.RoomRuntime()
        room.activate(plan(GUARD, rules=[swap, back]), [player], target=(*world.CANTEEN2, 0.))
        for visits in (0, 1, 2):
            room.tick()
            self.assertEqual(room.snapshot()["vars"]["visits"], visits)
        x, y, z = world.CANTEEN2
        room.enqueue("player.move", 1, (x + .1, y, z))
        self.assertIsNone(room.tick())
        self.assertFalse(room.check_near)
        self.assertEqual(len(room.entities()), 1)
        move(room, world.CANTEEN2)
        self.assertEqual(room.snapshot()["vars"]["visits"], 2)
        move(room, logic.FOUNTAIN)
        move(room, world.CANTEEN2)
        self.assertEqual(room.snapshot()["vars"]["visits"], 3)
        room.tick()
        self.assertEqual(room.snapshot()["vars"]["visits"], 4)
        self.assertIsNone(room.tick())

    def test_recheck_does_not_suppress_another_players_actual_entry(self):
        players = [SimpleNamespace(id=1, hp=100, position=lambda: world.CANTEEN2),
                   SimpleNamespace(id=2, hp=100, position=lambda: logic.FOUNTAIN)]
        teacher = dict(GUARD, name="老师", group="teacher")
        room = runtime.RoomRuntime()
        room.activate(plan(GUARD, rules=[dict(NEAR, repeat=True, actions=[VISIT, teacher])]), players)
        room.tick()
        room.tick()
        self.assertEqual(room.snapshot()["vars"]["visits"], 1)
        room.enqueue("player.move", 2, world.CANTEEN2)
        room.tick()
        self.assertEqual(room.snapshot()["vars"]["visits"], 2)

    def test_indoor_zone_reservations_precede_distributed_groups_without_id_drift(self):
        spaces = world.get_spaces("27", 1)
        reserved = dict(INDOOR, group="desk", count=4, zone=1)
        roaming = dict(INDOOR, count=6)
        room = runtime.RoomRuntime()
        room.activate(plan(roaming, reserved), [])
        room.tick()
        actors = room.snapshot()["npcLocations"]
        roster = {item["id"]: position(item) for item in room.entities()}
        self.assertEqual(len(set(roster.values())), 10)
        self.assertEqual({a["id"]: position(a) for a in actors}, roster)
        self.assertEqual({a["id"] for a in actors if a["group"] == "guides"},
                         set(range(logic.FIRST_ID, logic.FIRST_ID + 6)))
        for actor in actors:
            self.assertEqual(actor["zone"], world.locate(spaces, position(actor)))
            self.assertEqual(actor["zone"] == 1, actor["group"] == "desk")
            self.assertTrue(defense_geometry.supports(position(actor), 1.8))
            self.assertTrue(defense_geometry.supports(actor["approach"][:3], 1.8))
        with self.assertRaises(ValueError):
            plan(reserved, dict(INDOOR, zone=1))

    def test_appearance_reload_and_undo_keep_fired_rules_and_latest_quest_progress(self):
        quest = dict(type="quest.start", building="27", floor=1, count=3, text="探索三个办公室", countEntry=True)
        base = plan(GUARD, quest, rules=[NEAR])
        updated = plan(dict(GUARD, appearance=LOOK), quest, rules=[NEAR])
        spaces = world.get_spaces("27", 1)
        room = runtime.RoomRuntime()
        room.activate(base, [])
        room.tick()
        original, = room.snapshot()["npcLocations"]
        self.assertEqual(move(room, world.CANTEEN2), [GREET])
        move(room, spaces[0]["center"])
        fired = room.active.state.fired.copy()
        self.assertTrue(room.compatible(updated))
        room.activate(updated, [])
        room.tick()
        changed, = room.snapshot()["npcLocations"]
        self.assertEqual(changed, dict(original, appearance=LOOK))
        self.assertEqual(room.active.state.fired, fired)
        self.assertEqual(room.snapshot()["visited"], [1])
        changed["appearance"]["parts"][0]["at"][0] = 999
        self.assertEqual(room.snapshot()["npcLocations"][0]["appearance"]["parts"][0]["at"][0], 0)
        self.assertEqual(move(room, world.CANTEEN2), [])
        move(room, spaces[1]["center"])
        room.rollback([])
        room.tick()
        self.assertEqual(room.snapshot()["npcLocations"], [original])
        self.assertEqual(room.snapshot()["visited"], [1, 2])
        self.assertEqual(room.active.state.fired, fired)
        self.assertEqual(move(room, world.CANTEEN2), [])
        self.assertEqual(room.snapshot()["vars"]["visits"], 1)

    def test_moving_one_bound_actor_and_rolling_back_restores_its_saved_point(self):
        compiled = plan(dict(GUARD, origin="target"), rules=[NEAR])
        original, moved = (*world.CANTEEN2, 0.), (*logic.FOUNTAIN, 1.)
        key = ("npc:gate", "target")
        room = runtime.RoomRuntime()
        room.activate(compiled, [], target=original, placements={key: original})
        room.tick()
        self.assertEqual(move(room, original[:3]), [GREET])
        self.assertFalse(room.compatible(compiled, target=original, placements={key: moved}))
        room.activate(compiled, [], target=original, placements={key: moved})
        room.tick()
        self.assertEqual(position(room.entities()[0]), moved[:3])
        self.assertEqual(room.snapshot()["vars"]["visits"], 0)
        player = SimpleNamespace(id=1, hp=100, position=lambda: original[:3])
        room.rollback([player])
        room.tick()
        self.assertEqual(position(room.entities()[0]), original[:3])
        self.assertEqual(room.active.state.placements[key], original)
        self.assertEqual(move(room, original[:3]), [])
        self.assertEqual(room.snapshot()["vars"]["visits"], 1)

    def test_object_and_npc_near_share_no_namespace_and_need_a_reachable_source(self):
        spawn_actor = dict(when="object.near", object="gate", distance=3, actions=[GUARD])
        spawn_prop = dict(NEAR, actions=[PROP])
        with self.assertRaises(ValueError):
            plan(VISIT, rules=[spawn_actor, spawn_prop])
        with self.assertRaises(ValueError):
            plan(PROP, rules=[NEAR])
        with self.assertRaises(ValueError):
            plan(GUARD, rules=[spawn_actor])
        # An independent room.start source breaks the dependency cycle.
        room = runtime.RoomRuntime()
        room.activate(plan(PROP, rules=[spawn_actor, spawn_prop, NEAR]), [])
        room.tick()
        self.assertFalse(room.entities())
        self.assertEqual(move(room, position(room.snapshot()["props"][0])), [])
        self.assertEqual(position(room.entities()[0]), world.CANTEEN2)
        self.assertEqual(move(room, world.CANTEEN2), [GREET])

    def test_closed_spawn_appearance_and_near_fields(self):
        for extra in (dict(origin="campus"), dict(origin=None), dict(wing=2), dict(point=[0, 1, 2]),
                      dict(building="27", floor=1), dict(zone=1), dict(count=2), dict(count=True),
                      dict(appearance=[]), dict(appearance=dict(LOOK, yaw=0)), dict(appearance=dict(LOOK, parts=[])),
                      dict(appearance=dict(LOOK, parts=[dict(PART, url="file")])),
                      *(dict(appearance=dict(LOOK, height=h)) for h in (.49, 3.01, False, math.inf, math.nan))):
            with self.subTest(extra=extra), self.assertRaises(ValueError):
                plan(dict(GUARD, **extra))
        for extra in (dict(distance=0), dict(distance=31), dict(distance=True), dict(distance=1.5),
                      dict(group="missing"), dict(object="gate"), dict(zone=1), dict(origin="target")):
            with self.subTest(extra=extra), self.assertRaises(ValueError):
                plan(GUARD, rules=[dict(NEAR, **extra)])
        with self.assertRaises(ValueError):
            logic.simulate(plan(dict(GUARD, origin="target")), target=None)

    def test_geometry_budget_multiplies_per_instance_and_includes_default_costume(self):
        parts = [dict(PART, radial=16)] * 2
        actors = dict(INDOOR, count=5, appearance=dict(LOOK, parts=parts))
        prop = dict(PROP, parts=parts)
        plan(actors, prop)  # 5 × 32 + 32 = 192
        with self.assertRaisesRegex(ValueError, "192"):
            plan(actors, dict(prop, parts=parts + [PART]))
        with self.assertRaisesRegex(ValueError, "32"):
            plan(dict(actors, count=1, appearance=dict(LOOK, parts=parts + [PART])))
        guards = dict(INDOOR, name="保安", count=6)
        plan(guards)
        with self.assertRaisesRegex(ValueError, "192"):
            plan(guards, PROP)
