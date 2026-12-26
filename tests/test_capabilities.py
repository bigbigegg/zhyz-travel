"""Model signatures must track the SDK, including mutually exclusive action forms."""
import json
import unittest

from server.extensions import builder, capabilities, encounters, logic


def compile_action(action):
    return logic.compile_script({"sdk": "2", "title": "测试", "vars": {},
                                 "rules": [{"when": "room.start", "actions": [action]}]})


class CapabilityTests(unittest.TestCase):
    def setUp(self):
        self.catalog = capabilities.catalog()
        self.variants = self.catalog["variants"]

    def test_compact_json_without_map_payload(self):
        raw = json.dumps(self.catalog, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
        self.assertEqual(json.loads(raw), self.catalog)
        self.assertLessEqual(len(raw.encode()), 4096)
        for key in ("map", "smallRooms", "flightBuildings", "scene.target"):
            self.assertIn(key, raw)
        for key in ("center", "pivot", "roots", "CANTEEN2", "FOUNTAIN", "api_key"):
            self.assertNotIn(key, raw)
        self.catalog["actions"].clear()
        self.assertEqual(set(capabilities.catalog()["actions"]), set(logic.ACTIONS))

    def test_signatures_and_limits(self):
        self.assertEqual(self.catalog["sdk"], "2")
        self.assertEqual(set(self.catalog["actions"]), set(logic.ACTIONS))
        for kind, signature in self.catalog["actions"].items():
            fields = signature.split()
            self.assertEqual(tuple(k for k in fields if not k.endswith("?")), logic.ACTIONS[kind])
            self.assertEqual(tuple(k[:-1] for k in fields if k.endswith("?")), logic.OPTIONAL.get(kind, ()))
        self.assertEqual(set(self.catalog["events"]), set(logic.EVENTS))
        for kind in logic.REGIONS:
            self.assertEqual(self.catalog["events"][kind], "building floor zone?")
        for kind, args in (("timer", "timer"), ("player.choice", "choice"),
                           ("object.near", "object distance"), ("npc.near", "group distance")):
            self.assertEqual(self.catalog["events"][kind], args)
        self.assertEqual(set(self.catalog["ops"]), set(logic.OPS))
        self.assertIn("var op value", self.catalog["if"])
        self.assertIn("quest=inactive|active|complete", self.catalog["if"])
        limits = self.catalog["limits"]
        self.assertEqual(limits["scriptBytes"], builder.MAX_SCRIPT_BYTES)
        self.assertEqual(limits["terrainIds"], logic.MAX_PLATFORMS)
        self.assertEqual(limits["objectIds"], logic.MAX_PROPS)
        self.assertEqual(limits["expandedPartsIncludingNPCs"], logic.MAX_MODEL_PARTS)
        self.assertIn(str(logic.MAX_NPCS), limits["npc"])
        self.assertIn(str(encounters.MAX_ALIVE), limits["wave"])

    def test_placement_and_model_variants_match_compiler(self):
        npc = dict(type="npc.spawn", group="A", count=1)
        for origin in ("here", "target", "fountain", "canteen2"):
            self.assertIn(origin, self.variants["npc.spawn"])
            compile_action(dict(npc, origin=origin))
        with self.assertRaises(ValueError):
            compile_action(dict(npc, origin="here", building="27", floor=1))
        obj = dict(type="object.create", id="A", height=1, origin="here")
        self.assertIn("+bubbles color?", self.variants["kind=poop"])
        compile_action(dict(obj, kind="poop", bubbles=True, color="#123ABC"))
        with self.assertRaises(ValueError):
            compile_action(dict(obj, kind="poop"))
        self.assertIn("+parts yaw? motion? bubbles?", self.variants["kind=model"])
        for shape in self.variants["shape"].split("|"):
            part = dict(shape=shape, color="#ABCDEF", at=[0, 0, 0], size=[1, 1, 1])
            for motion in self.variants["motion"].split("；")[0].split("|"):
                compile_action(dict(obj, kind="model", parts=[part], motion=motion))
        self.assertIn("#RRGGBB", self.catalog["limits"]["text"])
        for direction in logic.DIRECTIONS:
            self.assertIn(direction, self.variants["terrain.create"])

    def test_weather_variants(self):
        self.assertIn("particle?", self.catalog["actions"]["atmosphere"])
        for shape in ("heart", "star", "diamond", "petal", "circle", "polygon"):
            self.assertIn(shape, self.variants["particle"])
        self.assertIn("points", self.variants["particle"])
        self.assertIn("3..16", self.variants["particle"])
        self.assertIn("-1..1", self.variants["particle"])
        particle = dict(shape="heart", color="#123456", size=.5)
        action = dict(type="atmosphere", weather="stars", light="night", particle=particle)
        compile_action(action)
        with self.assertRaises(ValueError):
            compile_action(dict(action, weather="rain"))
