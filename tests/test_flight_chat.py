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
                            ("让这两栋建筑都起飞", self.hit), ("让它和体育馆一起起飞", {}),
                            ("让图书馆和未来科技馆一起飞", self.hit)]:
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

    async def test_simultaneous_takeoff_and_append_preserve_existing_actions(self):
        current = flight.demo("27")
        rain = dict(type="atmosphere", light="night", weather="rain")
        current["rules"][0]["actions"].append(rain)
        with patch.object(provider, "complete") as model:
            for request in ("图书馆起飞", "再让图书馆也起飞", "让厚德楼①和图书馆同时起飞"):
                _, _, script, clarify = await self.ask(request, current=current)
                self.assertFalse(clarify)
                self.assertEqual(flight.selected_all(script), ("27", self.library))
                self.assertEqual(script["rules"][0], current["rules"][0])
            self.assertIsNone((await self.ask("图书馆起飞", current=script))[2])
            _, _, switched, _ = await self.ask("召回厚德楼①，再让图书馆起飞", current=current)
            self.assertEqual(flight.selected(switched), self.library)
            self.assertIn(rain, switched["rules"][0]["actions"])
            self.assertEqual(flight.selected(current), "27")
            self.assertIsNone((await self.ask("召回厚德楼①", current=switched))[2])
            model.assert_not_awaited()

    async def test_multiple_wings_and_independent_buildings(self):
        with patch.object(provider, "complete") as model:
            for request in ("两栋厚德楼起飞", "让厚德楼两栋同时起飞", "厚德楼①和厚德楼②一起飞",
                            "让厚德楼①、②都变成机器人飞走", "厚德楼1号和2号同时起飞", "厚德楼都飞起来"):
                with self.subTest(request=request):
                    _, _, script, clarify = await self.ask(request, scene=self.hit)
                    self.assertFalse(clarify)
                    self.assertEqual(flight.selected_all(script), ("27", "29"))
            _, _, script, _ = await self.ask("让图书馆和厚德楼②一起飞")
            self.assertEqual(flight.selected_all(script), (self.library, "29"))
            _, _, script, _ = await self.ask("让厚德楼①和二饭堂一起飞")
            self.assertEqual(flight.selected_all(script), ("27", "3467367"))
            _, _, script, _ = await self.ask("让厚德楼①和六角亭一起飞")
            self.assertEqual(flight.selected_all(script), ("27", "pavilion"))
            _, _, script, _ = await self.ask("让东门、南阶梯教室和图书馆同时起飞")
            self.assertEqual(flight.selected_all(script), ("eastGate", "lectureS", self.library))
            _, _, script, _ = await self.ask("让它和体育馆一起起飞", scene=self.hit)
            self.assertCountEqual(flight.selected_all(script), ("17", self.library))
            model.assert_not_awaited()

    async def test_future_recall_describes_duration_not_a_second_command(self):
        current = flight.demo("27")
        for request, targets in (("让图书馆变成机器人起飞，保持空地直到我让它回来", (self.library,)),
                                 ("图书馆和体育馆起飞，直到我召回它们之前原址保持空地", (self.library, "17"))):
            with self.subTest(request=request):
                _, _, script, clarify = await self.ask(request)
                self.assertFalse(clarify)
                self.assertEqual(flight.selected_all(script), targets)
                _, _, script, _ = await self.ask(request, current=current, scene=self.hit)
                self.assertEqual(flight.selected_all(script), ("27", *targets))
        self.assertIsNone(conversation.flight_response("让图书馆起飞，然后召回它", current, self.hit, local=True))

    async def test_ambiguous_followups_preserve_previous_targets(self):
        request = "让图书馆和厚德楼一起飞"
        question, options, script, clarify = await self.ask(request, scene=self.hit)
        self.assertTrue(clarify)
        self.assertIsNone(script)
        self.assertEqual(options, ["厚德楼①", "厚德楼②"])
        history = self.history(request, question, options)
        for reply in ("第二个", "厚德楼②", "厚德楼第2栋起飞"):
            self.assertEqual(flight.selected_all((await self.ask(reply, history=history))[2]), (self.library, "29"))
        self.assertEqual(flight.selected_all((await self.ask("两栋都要", history=history))[2]),
                         (self.library, "27", "29"))
        request = "厚德楼和立德楼同时起飞"
        question, options, _, _ = await self.ask(request)
        history = self.history(request, question, options)
        question, options, draft, clarify = await self.ask("第二个", history=history)
        self.assertTrue(clarify)
        self.assertIsNone(draft)
        history += self.history("第二个", question, options)
        self.assertEqual(flight.selected_all((await self.ask("第三个", history=history))[2]), ("29", "40"))

    async def test_full_catalog_partial_and_total_recall(self):
        with patch.object(provider, "complete") as model:
            _, _, script, _ = await self.ask("让校园所有建筑同时变成机器人起飞")
            self.assertCountEqual(flight.selected_all(script), self.catalog.keys())
            self.assertTrue(all(len(rule["actions"]) <= 8 for rule in script["rules"]))
            _, _, remaining, _ = await self.ask("只召回图书馆和两栋厚德楼", current=script)
            self.assertCountEqual(flight.selected_all(remaining), self.catalog.keys() - {self.library, "27", "29"})
            _, _, again, _ = await self.ask("让全部建筑同时起飞", current=remaining)
            self.assertCountEqual(flight.selected_all(again), self.catalog.keys())
            for request in ("全部召回", "把所有起飞的建筑都召回", "让所有楼都飞回来"):
                _, _, back, _ = await self.ask(request, current=again)
                self.assertIsNotNone(back)
                self.assertEqual(flight.selected_all(back), ())
            model.assert_not_awaited()

    async def test_recall_ambiguous_and_pointer(self):
        current = flight.demo(("27", self.library, "29"))
        question, options, script, clarify = await self.ask("召回", current=current)
        self.assertIsNone(script)
        self.assertTrue(clarify)
        history = self.history("召回", question, options)
        self.assertEqual(flight.selected_all((await self.ask("第二个", current=current, history=history))[2]),
                         ("27", "29"))
        self.assertEqual(flight.selected_all((await self.ask("让它回来", current=current, scene=self.hit))[2]),
                         ("27", "29"))
        question, options, _, clarify = await self.ask("召回厚德楼", current=current)
        self.assertTrue(clarify)
        self.assertEqual(options[:2], ["厚德楼①", "厚德楼②"])
        history = self.history("召回厚德楼", question, options)
        self.assertEqual(flight.selected_all((await self.ask("第二个", current=current, history=history))[2]),
                         ("27", self.library))
        self.assertIsNone((await self.ask("召回体育馆和图书馆", current=current))[2])

    async def test_mixed_edits_cannot_drop_existing_or_requested_flights(self):
        current = flight.demo(("27", "29"))
        request = "让图书馆和体育馆起飞，顺便下雨"
        context = json.loads(conversation._messages(request, [], current, {})[1]["content"])
        self.assertEqual(context["flightTargets"], [self.library, "17"])
        for wrong in (("27", self.library, "17"), ("27", "29", self.library), ("27", "29", self.library, "17", "38")):
            reply = dict(answer="确认后图书馆和体育馆会起飞。", suggestions=[], script=flight.demo(wrong))
            with self.assertRaisesRegex(ValueError, "building.transform"):
                conversation._parse(reply, builder.validate, text=request, current=current)
        reply = dict(answer="确认后会下雨。", suggestions=[], script=flight.demo("27"))
        with self.assertRaisesRegex(ValueError, "擅自"):
            conversation._parse(reply, builder.validate, text="下雨", current=current)
        for text in ("不要让两栋厚德楼起飞", "全部建筑能起飞吗？", "怎么全部召回？", "别让它们都回来"):
            self.assertIsNone(conversation.flight_response(text, current, self.hit, local=True))

    async def test_online_batch_and_partial_recall_use_model_and_capabilities(self):
        batch = flight.demo(("28", "17"))
        partial = flight.recall(batch, "28")
        with patch.object(provider, "complete") as model:
            model.side_effect = [dict(answer="请核对图书馆和体育馆。", suggestions=[], script=batch),
                                 dict(answer="只召回图书馆。", suggestions=[], script=partial)]
            _, _, draft, _ = await self.ask("图书馆和体育馆一起起飞", config=object())
            self.assertEqual(draft, batch)
            _, _, result, _ = await self.ask("只召回图书馆", current=draft, config=object())
            self.assertEqual(result, partial)
            self.assertEqual(model.await_count, 2)
            context = json.loads(model.await_args_list[0].args[1][1]["content"])
            self.assertEqual(context["flightTargets"], ["28", "17"])
            self.assertIn("building.transform", context["capabilities"]["actions"])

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
