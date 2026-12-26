"""Check the editor context offline, with no model or credentials."""
import json
import unittest

from server.extensions import builder, runtime, world


class EditorMessagesTests(unittest.TestCase):
    def test_real_floor_limits_and_example(self):
        context = json.loads(builder.messages("探索", "27", 1, None)[1]["content"])
        self.assertIsNone(context["current"])
        self.assertEqual(runtime.compile_script(context["example"]).location, ("27", 1))
        for key, info in context["map"].items():
            for level, (size, limit, kinds) in info["floors"].items():
                spaces = world.get_spaces(key, int(level))
                self.assertEqual(size, len(spaces))
                self.assertEqual(limit, min(runtime.MAX_NPCS, len(world.spawn_points(spaces))))
                self.assertEqual(kinds if isinstance(kinds, list) else [kinds] * size,
                                 ["教室" if s["kind"] == "classroom" else "办公室" for s in spaces])
        self.assertEqual(world.catalog()["27"]["floors"]["1"], 5)

    def test_published_rules_and_selection_are_separate(self):
        script = builder.exploration("27", 1, 7, 3)
        script["rules"][0].update(when="zone.enter", zone=2)
        plan = runtime.compile_script(script)
        request = '增加一个 NPC，通知改成“集合”'
        messages = builder.messages(request, "29", 3, plan)
        self.assertEqual([m["role"] for m in messages], ["system", "user"])
        self.assertNotIn(request, messages[0]["content"])
        context = json.loads(messages[1]["content"])
        self.assertEqual(context["current"], script)
        self.assertEqual(context["request"], request)
        self.assertEqual(context["selected"], {"building": "29", "floor": 3})
        self.assertEqual(set(context), {"map", "current", "selected", "request", "example"})
