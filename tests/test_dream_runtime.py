"""Drive SDK 2 proximity through RoomRuntime's real movement and release queues."""
import unittest

from server.extensions import logic, runtime

TARGET = (6, 2, 4, 0)
CENTER = TARGET[:3]
OUTSIDE = (11, 2, 4)
PART = dict(shape="torus", color="#aceeff", at=[0, 0, 0], size=[1, 1, .2])
GATE = dict(type="object.create", id="星门", kind="model", height=3, origin="target", parts=[PART])
UPDATED = dict(GATE, height=6, motion="spin", parts=[dict(PART, shape="diamond", finish="glow")])
ADD = dict(type="add", var="星", value=1)
COUNT = dict(type="ui.broadcast", text="星{星}")


class Player:
    def __init__(self, pid, pos, hp=100):
        self.id, self.pos, self.hp = pid, pos, hp

    def position(self):
        return self.pos


def near(*actions, key="星门", distance=2, repeat=False):
    return dict(when="object.near", object=key, distance=distance, repeat=repeat, actions=list(actions))


def plan(*rules, gate=GATE):
    return logic.compile_script(dict(sdk="2", title="星门", vars={"星": 0},
                                     rules=[dict(when="room.start", actions=[gate]), *rules]))


class DreamRuntimeTests(unittest.TestCase):
    def setUp(self):
        self.rt = runtime.RoomRuntime()
        self.a, self.b = Player(1, OUTSIDE), Player(2, OUTSIDE)
        self.crossing = near(ADD, COUNT, repeat=True)

    def start(self, *players, rules=None):
        self.rt.activate(plan(*(rules or [self.crossing])), players, target=TARGET)
        self.assertEqual(self.rt.tick(), [])
        self.assertEqual(self.rt.snapshot()["vars"]["星"], 0)

    def move(self, player, pos):
        player.pos = pos
        self.rt.enqueue("player.move", player.id, pos)

    def test_simultaneous_crossings_coalesce_but_reentry_is_per_player(self):
        self.start(self.a, self.b)
        self.move(self.a, (8, 2, 4))  # Exactly on the radius.
        self.move(self.b, CENTER)
        self.assertEqual(self.rt.tick(), ["星1"])
        self.move(self.a, CENTER)
        self.move(self.b, CENTER)
        self.assertIsNone(self.rt.tick())
        self.move(self.a, (6, 4.1, 4))  # Same XZ, outside vertically.
        self.assertIsNone(self.rt.tick())
        self.move(self.a, CENTER)
        self.assertEqual(self.rt.tick(), ["星2"])
        self.rt.enqueue("player.enter", 3)
        self.assertIsNone(self.rt.tick())
        self.move(Player(3, None), CENTER)
        self.assertEqual(self.rt.tick(), ["星3"])

    def test_one_shot_is_room_wide_and_thresholds_are_independent(self):
        self.start(self.a, rules=[near(ADD, COUNT, distance=4), self.crossing])
        self.move(self.a, (9, 2, 4))
        self.assertEqual(self.rt.tick(), ["星1"])
        self.move(self.a, CENTER)
        self.assertEqual(self.rt.tick(), ["星2"])
        self.rt.enqueue("player.enter", self.b.id)
        self.move(self.b, (9, 2, 4))
        self.assertIsNone(self.rt.tick())
        self.move(self.b, CENTER)
        self.assertEqual(self.rt.tick(), ["星3"])

    def test_creation_under_stationary_players_defers_a_single_trigger(self):
        self.a.pos = self.b.pos = CENTER
        self.start(self.a, self.b)
        self.assertEqual(self.rt.tick(), ["星1"])
        for _ in range(3):
            self.assertIsNone(self.rt.tick())
        self.move(self.a, CENTER)
        self.assertIsNone(self.rt.tick())

    def test_missing_pose_and_dead_players_do_not_trigger(self):
        self.a.pos = None
        self.b.pos, self.b.hp = CENTER, 0
        self.start(self.a, self.b)
        for _ in range(4):
            self.assertIsNone(self.rt.tick())
        self.assertFalse(self.rt.positions)
        self.move(self.a, CENTER)
        self.assertEqual(self.rt.tick(), ["星1"])

    def test_death_and_departure_drop_pending_moves_and_membership(self):
        self.start(self.a)
        self.move(self.a, CENTER)
        self.assertEqual(self.rt.tick(), ["星1"])
        for n, event in enumerate(("player.death", "player.leave"), 2):
            with self.subTest(event=event):
                self.move(self.a, CENTER)
                self.rt.enqueue(event, self.a.id)
                self.assertIsNone(self.rt.tick())
                for bucket in (self.rt.positions, self.rt.nearby, self.rt.moves):
                    self.assertNotIn(self.a.id, bucket)
                self.rt.enqueue("player.enter", self.a.id)
                self.move(self.a, CENTER)
                self.assertEqual(self.rt.tick(), [f"星{n}"])

    def test_appearance_reload_and_manual_rollback_preserve_latest_progress(self):
        self.a.pos = CENTER
        self.start(self.a)
        self.assertEqual(self.rt.tick(), ["星1"])
        first = self.rt.snapshot()
        self.rt.activate(plan(self.crossing, gate=UPDATED), [self.a], target=TARGET)
        self.assertEqual(self.rt.tick(), [])
        updated = self.rt.snapshot()
        self.assertEqual(updated["vars"], first["vars"])
        self.assertEqual(updated["props"][0]["parts"], UPDATED["parts"])
        self.assertEqual(updated["props"][0]["motion"], "spin")
        self.move(self.a, CENTER)
        self.assertIsNone(self.rt.tick())
        self.move(self.a, OUTSIDE)
        self.assertIsNone(self.rt.tick())
        self.move(self.a, CENTER)
        self.assertEqual(self.rt.tick(), ["星2"])
        self.rt.rollback([self.a])
        self.assertEqual(self.rt.tick(), [])
        restored = self.rt.snapshot()
        self.assertEqual(restored["vars"], {"星": 2})
        self.assertEqual(restored["props"], first["props"])
        self.assertEqual(restored["version"], first["version"])
        self.assertGreater(restored["revision"], updated["revision"])
        self.move(self.a, CENTER)
        self.assertIsNone(self.rt.tick())

    def test_fault_rollback_restores_prior_progress_without_replaying_entry(self):
        self.a.pos = CENTER
        self.start(self.a)
        self.assertEqual(self.rt.tick(), ["星1"])
        self.rt.activate(plan(self.crossing, gate=UPDATED), [self.a], target=TARGET)
        self.rt.tick()
        self.move(self.a, OUTSIDE)
        self.rt.tick()
        self.move(self.a, CENTER)
        self.assertEqual(self.rt.tick(), ["星2"])
        self.rt.rollback([self.a], recover=True)
        self.assertEqual(self.rt.tick(), [])
        self.move(self.a, CENTER)
        self.assertIsNone(self.rt.tick())
        self.assertEqual(self.rt.snapshot()["vars"], {"星": 1})

    def test_choice_swaps_objects_and_detects_stationary_player_next_tick(self):
        prompt = dict(type="choices", options=[dict(id="开门", text="打开星门")])
        swap = dict(when="player.choice", choice="开门", actions=[
            dict(type="object.remove", id="星门"), dict(UPDATED, id="星核")])
        self.start(self.a, rules=[near(prompt), swap, near(ADD, COUNT, key="星核")])
        self.move(self.a, CENTER)
        self.assertEqual(self.rt.tick(), [])
        menu = self.rt.snapshot()
        self.assertEqual(menu["options"], prompt["options"])
        self.rt.choose(self.a.id, dict(id=menu["choiceId"] - 1, option="开门"))
        self.assertIsNone(self.rt.tick())
        self.rt.choose(self.a.id, dict(id=menu["choiceId"], option="开门"))
        self.assertEqual(self.rt.tick(), [])
        after = self.rt.snapshot()
        self.assertFalse(after["options"])
        self.assertEqual([p["id"] for p in after["props"]], ["星核"])
        self.assertEqual(self.rt.tick(), ["星1"])
        self.assertIsNone(self.rt.tick())
        self.rt.disable()
        self.assertFalse(self.rt.positions or self.rt.nearby)
        self.assertNotIn("props", self.rt.snapshot())
