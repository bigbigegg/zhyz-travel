"""Exercise building selection against the campus catalog without external services."""
import json
import unittest
from unittest.mock import patch

from server.extensions import builder, conversation, flight, provider, world


class FlightChatTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.catalog = builder.flight_catalog()
        self.library = next(key for key, name in self.catalog.items() if name == "图书馆")
        self.hit = dict(target=dict(building=self.library, label="厚德楼①"))

    async def ask(self, text, *, scene=None, current=None, history=(), config=None):
        return await conversation.respond(config, text, history, current, scene or {}, builder.validate,
                                          with_intent=True)

    def history(self, text, answer, options):
        return [dict(role="user", content=text), dict(role="assistant", content=answer, suggestions=options)]

    async def test_catalog_includes_independent_buildings_but_no_geometry_or_fake_floors(self):
        payload = json.loads(conversation._messages("让图书馆起飞", [], None, dict(target=dict(building="27")))[1]["content"])
        self.assertEqual(payload["flightBuildings"], {k: b["name"] for k, b in flight.BLOCKS.items()})
        self.assertEqual(payload["flightTarget"], self.library)
        self.assertNotIn(self.library, payload["map"])
        self.assertNotIn(self.library, world.BUILDINGS)
        for key, name in self.catalog.items():
            with self.subTest(key=key, name=name):
                _, _, script, clarify = await self.ask(f"让{name}飞起来", scene=self.hit)
                self.assertFalse(clarify)
                self.assertEqual(flight.selected(script), key)
                _, _, recall, _ = await self.ask(f"召回{name}", current=script)
                self.assertIsNotNone(recall)
                self.assertIsNone(flight.selected(recall))

    async def test_library_standalone_basic_editor_and_wand(self):
        wrong = dict(target=dict(building="27", label="厚德楼①"))
        for text, scene in [("图书馆起飞", wrong), ("让图书馆飞起来", {}),
                            ("让它起飞", self.hit), ("把整座图书馆变成机器人飞走", wrong)]:
            answer, _, script, _ = await self.ask(text, scene=scene)
            self.assertIn("图书馆", answer)
            self.assertEqual(flight.selected(script), self.library)
        plan, _ = await builder.preview(dict(text="图书馆起飞", building=self.library, floor=1, model=False), None)
        self.assertEqual(plan.flying, self.library)
        self.assertEqual((await builder.preview(dict(template="takeoff", building=self.library), None))[0].flying,
                         self.library)

    async def test_unknown_buildings_stale_labels_and_invalid_wings_do_not_guess(self):
        for text, scene in [("让它起飞", dict(target=dict(label="图书馆"))),
                            ("让厚德楼③起飞", self.hit), ("让未来科技馆起飞", self.hit),
                            ("让厚德楼二层起飞", self.hit), ("让创美泉起飞", self.hit),
                            ("让图书馆和厚德楼②一起飞", self.hit)]:
            with self.subTest(text=text):
                _, choices, doc, clarify = await self.ask(text, scene=scene)
                self.assertIsNone(doc)
                self.assertTrue(clarify)
                self.assertTrue(set(choices) <= set(self.catalog.values()))

    async def test_mixed_case_keys_remain_exact_in_target_and_suggestions(self):
        for key in ("eastGate", "lectureN", "lectureS"):
            _, _, script, _ = await self.ask("让它起飞", scene=dict(target=dict(building=key)))
            self.assertEqual(flight.selected(script), key)
        for name, key in (("南阶梯教室", "lectureS"), ("东门", "eastGate"), ("第二食堂", "3467367")):
            self.assertEqual(flight.selected((await self.ask(name+"起飞", scene=self.hit))[2]), key)
        _, choices, doc, clarify = await self.ask("让阶梯教室起飞", scene=self.hit)
        self.assertTrue(clarify)
        self.assertIsNone(doc)
        self.assertCountEqual(choices, ["北阶梯教室", "南阶梯教室"])
        self.assertIsNone(conversation.flight_response("让保安飞走", None, self.hit, local=True))

    async def test_numbered_wings_and_followup(self):
        original = "立德楼起飞"
        question, options, doc, clarify = await self.ask(original, scene=self.hit)
        self.assertTrue(clarify)
        self.assertIsNone(doc)
        self.assertEqual(options, ["立德楼①", "立德楼②", "立德楼③"])
        history = self.history(original, question, options)
        for choice in ("第三个", "立德楼③", "立德楼第3栋起飞"):
            _, _, picked, _ = await self.ask(choice, history=history, scene=self.hit)
            self.assertEqual(flight.name(flight.selected(picked)), "立德楼③")

    async def test_switch_requires_confirmation_and_keeps_other_rules(self):
        current = flight.demo("27")
        rain = dict(type="atmosphere", light="night", weather="rain")
        current["rules"][0]["actions"].append(rain)
        question, options, script, clarify = await self.ask("图书馆起飞", current=current)
        self.assertIsNone(script)
        self.assertTrue(clarify)
        self.assertIn("召回厚德楼①", options[0])
        history = self.history("图书馆起飞", question, options)
        self.assertIsNone((await self.ask("第二个", current=current, history=history))[2])
        _, _, switched, _ = await self.ask("第一个", current=current, history=history)
        self.assertEqual(flight.selected(switched), self.library)
        self.assertEqual(switched["rules"][0]["actions"][1], rain)
        self.assertEqual(flight.selected(current), "27")
        self.assertIsNone((await self.ask("召回厚德楼①", current=switched))[2])

    async def test_model_must_agree_with_requested_building_in_both_reply_and_script(self):
        expected = flight.demo(self.library)
        valid = dict(answer="确认后图书馆将起飞。", suggestions=[], script=expected)
        with patch.object(provider, "complete") as model:
            for wrong in (dict(valid, script=flight.demo("29")), dict(valid, answer="确认后厚德楼②将起飞。"),
                          dict(valid, script=None, answer="图书馆没有室内楼层，不支持起飞。")):
                model.reset_mock()
                model.side_effect = [wrong, valid]
                result = await self.ask("让它起飞", config=object(), scene=self.hit)
                self.assertEqual(result[2], expected)
                self.assertEqual(model.await_count, 2)
            model.side_effect = [dict(valid, script=flight.demo("27"))] * 2
            with self.assertRaisesRegex(ValueError, "building.transform"):
                await self.ask("图书馆起飞", config=object(), scene=self.hit)
