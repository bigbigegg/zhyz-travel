"""Verify the published WorldSpec examples without a server or model."""
from copy import deepcopy
from pathlib import Path
import unittest

from server.extensions import worldspec


def example(name):
    path = Path(__file__).resolve().parents[1] / "schemas/dream" / name
    return worldspec.loads(path.read_text(encoding="utf-8"))


class WorldSpecTests(unittest.TestCase):
    def setUp(self):
        self.doc = example("outbreak.world.json")
        self.m = self.doc["modules"]["outbreak"]
        self.patch = example("interval-30.patch.json")

    def test_example_compiles_to_ordered_sdk2(self):
        self.assertEqual(worldspec.outbreak(), self.doc)
        script = worldspec.compile_world(self.doc)
        self.assertEqual(script["vars"], {"waves": 0})
        self.assertEqual(script["maxActionsPerTick"], 16)
        finish, arrival, reinforce = script["rules"]
        self.assertEqual([r["id"] for r in script["rules"]], ["finish", "arrival", "reinforce"])
        self.assertEqual([a["type"] for a in finish["actions"]], ["timer.cancel", "wave.clear", "ui.broadcast"])
        quest, spawn, timer = arrival["actions"]
        self.assertEqual((quest["type"], quest["count"], quest["countEntry"]), ("quest.start", 3, True))
        self.assertEqual(spawn, dict(type="wave.spawn", building="27", floor=1, group="infected", count=5,
                                     maxAlive=10, name="感染者", speedMps=1.5, cooldownSeconds=2, damage=5,
                                     lifetimeSeconds=110, counter="waves"))
        self.assertEqual(timer, dict(type="timer.interval", timer="wave", seconds=60))
        self.assertEqual(reinforce, {"id": "reinforce", "when": "timer", "timer": "wave", "repeat": True,
                                     "if": [{"quest": "active"}], "actions": [spawn]})
        self.m["rules"] = dict(reversed(list(self.m["rules"].items())))
        self.assertEqual(worldspec.compile_world(self.doc), script)

    def test_interval_patch_preserves_every_other_field(self):
        after = worldspec.apply_patch(self.doc, self.patch)
        self.assertEqual(after, worldspec.change_interval(self.doc, 30))
        expected = deepcopy(self.doc)
        expected["version"] = 2
        expected["modules"]["outbreak"]["schedulers"]["wave"]["seconds"] = 30
        self.assertEqual(after, expected)
        self.assertEqual(self.doc, example("outbreak.world.json"))
        self.patch["operations"][0]["value"]["seconds"] = 99
        self.assertEqual(after, expected)
        with self.assertRaises(ValueError):
            worldspec.apply_patch(after, self.patch)

    def test_patch_is_atomic_and_limited_to_typed_definitions(self):
        op = self.patch["operations"][0]
        invalid = [dict(op, module="other"), dict(op, op="create"), dict(op, section="metadata"),
                   dict(op, id="missing"), dict(op, path="/version"), dict(op, value={"seconds": 30}),
                   dict(op="delete", module="outbreak", section="entities", id="infected")]
        for bad in invalid:
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                worldspec.apply_patch(self.doc, dict(self.patch, operations=[op, bad]))
        with self.assertRaises(ValueError):
            worldspec.apply_patch(self.doc, dict(self.patch, worldId="wrong"))
        self.assertEqual(self.doc, example("outbreak.world.json"))
        create = dict(op="create", module="outbreak", section="events", id="extra", value=dict(type="room.start"))
        delete = {k: v for k, v in dict(create, op="delete").items() if k != "value"}
        self.assertEqual(worldspec.apply_patch(self.doc, dict(self.patch, operations=[create, delete])),
                         dict(self.doc, version=2))

    def test_closed_input_and_limits(self):
        for text in ('{"a":{"id":1,"id":2}}', '{"v":1e999}', 'NaN', "[" * 20 + "]" * 20,
                     '["' + "楼" * 17000 + '"]', '[0' + ',0' * 5000 + ']'):
            with self.assertRaises(ValueError):
                worldspec.loads(text)
        for args in [dict(seconds=601), dict(seconds=0), dict(seconds=True), dict(goal=6),
                     dict(building="99"), dict(building=27), dict(count=11), dict(count=1.0)]:
            with self.subTest(args=args), self.assertRaises(ValueError):
                worldspec.outbreak(**args)
        for seconds in (1, 600):
            script = worldspec.compile_world(worldspec.outbreak("29", 2, 4, seconds, 6))
            self.assertEqual(script["rules"][1]["actions"][2]["seconds"], seconds)

    def test_schema_reference_map_permission_and_budget_errors(self):
        for path, value in [
            ("metadata.mapRevision", "0"*40), ("metadata.campus", "wrong"), ("format", "dream.world/v2"),
            ("permissions.request", []), ("permissions.request", self.doc["permissions"]["request"] + ["environment.set"]),
            ("resourceLimits.maxRules", 2), ("resourceLimits.maxActionsPerTick", 1), ("resourceLimits.maxActiveEnemies", 9),
            ("modules.outbreak.actions.spawn.call", "unknown"), ("modules.outbreak.behaviors.guard.speedMps", float("nan")),
            ("modules.outbreak.actions.spawn.entity", "outbreak.entities.missing"),
            ("modules.outbreak.actions.spawn.entity", "outbreak.quests.inspect"),
            ("modules.outbreak.rules.arrival.actions", ["outbreak.actions.start"]),
            ("modules.outbreak.rules.arrival.event", "outbreak.events.pulse"),
            ("modules.outbreak.rules.finish.actions", ["outbreak.actions.start"]),
            ("modules.outbreak.actions.spawn.count", False), ("modules.outbreak.dependsOn", ["outbreak"]),
            ("modules.outbreak.rules.arrival.conditions", ["outbreak.conditions.running"] * 2),
            ("modules.outbreak.actions.notify.type", "unknown"), ("modules.outbreak.entities.infected.maxAlive", 4),
            ("modules.outbreak.actions.spawn.overflow", "overwrite"), ("modules.outbreak.enabled", 1)
        ]:
            candidate = deepcopy(self.doc)
            obj = candidate
            *keys, field = path.split(".")
            for key in keys:
                obj = obj[key]
            obj[field] = value
            with self.subTest(path=path), self.assertRaises(ValueError):
                worldspec.compile_world(candidate)

    def test_toggle_removes_all_effects(self):
        toggle = dict(op="toggle", module="outbreak", enabled=False)
        after = worldspec.apply_patch(self.doc, dict(self.patch, operations=[toggle]))
        script = worldspec.compile_world(after)
        self.assertEqual(script["vars"], {})
        self.assertEqual(script["rules"][0]["when"], "room.start")
        self.assertEqual([a["type"] for a in script["rules"][0]["actions"]], ["ui.broadcast"])

    def test_cross_module_visibility_names_and_reachability(self):
        other = {k: {} for k, v in self.m.items() if type(v) is dict and k != "template"}
        other.update(enabled=True, version="1.0.0", dependsOn=["outbreak"],
                     events=dict(door=dict(type="zone.enter", zone=2, space="outbreak.spatial.first_floor")),
                     conditions=dict(zero=dict(type="integer.compare", state="other.states.waves", op="==", value=0)),
                     states=deepcopy(self.m["states"]),
                     actions=dict(plus=dict(type="integer.add", state="other.states.waves", delta=1)),
                     rules=dict(arrival=dict(event="other.events.door", conditions=["other.conditions.zero"],
                                             actions=["other.actions.plus"], fire="once", priority=15)))
        self.doc["modules"]["other"] = other
        self.doc["resourceLimits"].update(maxRules=4, maxVariables=2)
        script = worldspec.compile_world(self.doc)
        _, arrival, door, _ = script["rules"]
        self.assertNotEqual(door["id"], arrival["id"])
        self.assertEqual(door["zone"], 2)
        self.assertEqual(door["actions"][0]["var"], door["if"][0]["var"])
        self.assertNotEqual(door["actions"][0]["var"], arrival["actions"][1]["counter"])
        self.m["enabled"] = False
        with self.assertRaises(ValueError):
            worldspec.compile_world(self.doc)
        self.m["enabled"] = True
        other["dependsOn"] = []
        with self.assertRaises(ValueError):
            worldspec.compile_world(self.doc)
