"""Exercise model conversations without credentials, network or room mutations."""
import json
import unittest
from unittest.mock import AsyncMock, Mock, call, patch

from server.extensions import builder, conversation, provider, runtime, world


def reply(script=None, answer="先去看看萤火虫吧。", suggestions=None):
    return dict(answer=answer, suggestions=[] if suggestions is None else suggestions, script=script)


def creation(*actions):
    return dict(sdk="2", title="喷泉雕塑", vars={}, rules=[dict(when="room.start", actions=list(actions))])


PROP = dict(type="object.create", id="雕塑", kind="poop", origin="fountain", height=5, bubbles=True)


class ConversationTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        mock = patch.object(provider, "complete")
        self.complete = mock.start()
        self.addCleanup(mock.stop)
        self.config = object()
        self.scene = {"here": {"building": "27", "floor": 1, "zone": 3, "name": "厚德楼①"},
                      "live": {"title": "星空", "vars": {"星光": 1}}}

    async def ask(self, validate, *, text="就按你刚才说的做", history=(), current=None, **options):
        return await conversation.respond(self.config, text, history, current, self.scene, validate, **options)

    def test_prompt_example_compiles_and_finishes(self):
        prompt = conversation._messages("给我一些灵感", [], None, self.scene)[0]["content"]
        start = prompt.index('{"sdk":"2"')
        example, _ = json.JSONDecoder().raw_decode(prompt, start)
        _, report = builder.validate(example)
        self.assertTrue(report["finished"])
        self.assertEqual(report["spawned"], 2)

    async def test_chat_never_creates_a_draft(self):
        self.complete.return_value = reply(answer="想在哪里下雪？", suggestions=["就在这里", "就在这里", "整座校园"])
        validate = Mock()
        self.assertEqual(await self.ask(validate), ("想在哪里下雪？", ["就在这里", "整座校园"], None))
        validate.assert_not_called()
        self.complete.assert_awaited_once()

    async def test_real_object_required_instead_of_text_or_platform(self):
        fake = creation(dict(type="objective", text="去创美泉看五米高的便便"))
        platform = dict(type="terrain.create", id="冒牌", shape="island", origin="here",
                        direction="north", length=5, width=5, rise=0, material="stone")
        real = creation(PROP)
        for wrong in [fake, creation(platform), creation(dict(PROP, height=3)), creation(dict(PROP, origin="here")),
                      creation(dict(PROP, bubbles=False)), creation(PROP, dict(type="object.remove", id="雕塑"))]:
            with self.subTest(wrong=wrong):
                self.complete.reset_mock()
                self.complete.side_effect = [reply(wrong), reply(real)]
                result = await self.ask(builder.validate, text="在创美泉做一坨五米高的冒泡的屎", current=fake)
                self.assertEqual(result[2], real)
                self.assertEqual(self.complete.await_count, 2)
                self.assertIn("object.create", self.complete.await_args.args[1][-1]["content"])

    async def test_prop_followup_edit_and_explicit_removal(self):
        self.scene["target"] = dict(object="雕塑", kind="poop")
        edited = creation(dict(PROP, bubbles=False))
        removed = creation(dict(type="object.remove", id="雕塑"))
        self.complete.side_effect = [reply(edited), reply(removed)]
        result = await self.ask(builder.validate, text="改成不冒泡", current=creation(PROP))
        self.assertEqual(result[2], edited)
        context = json.loads(self.complete.await_args.args[1][1]["content"])
        self.assertEqual(context["scene"]["target"], self.scene["target"])
        result = await self.ask(builder.validate, text="移除之前建的便便", current=edited)
        self.assertEqual(result[2], removed)

    async def test_cannot_publish_a_placeholder_after_repair(self):
        self.complete.return_value = reply(creation(dict(type="ui.broadcast", text="这里有五米高的便便")))
        with self.assertRaisesRegex(ValueError, "object.create"):
            await self.ask(builder.validate, text="做个5米高的便便")
        self.assertEqual(self.complete.await_count, 2)

    async def test_clarification_discards_script_and_keeps_legacy_return_shape(self):
        options = ["全部改成冰面", "只改脚下的桥"]
        self.complete.return_value = dict(reply({"sdk": "2"}, "想改哪一座桥？", options), clarify=True)
        validator, progress = Mock(), AsyncMock()
        result = await self.ask(validator, text="帮我改改桥", with_intent=True, progress=progress)
        self.assertEqual(result, ("想改哪一座桥？", options, None, True))
        self.assertEqual(progress.await_args_list, [call("request"), call("received")])
        self.assertEqual(await self.ask(validator), result[:3])
        validator.assert_not_called()

    async def test_follow_up_can_refer_to_previous_options(self):
        current = builder.exploration("27", 1, 2, 3)
        history = [dict(role="user", content="调整人数"),
                   dict(role="assistant", content="想增加几人？", suggestions=["增加1人", "增加2人"])]
        updated = builder.exploration("27", 1, 4, 3)
        self.complete.return_value = dict(reply(updated), clarify=False)
        result = await self.ask(builder.validate, text="第二个", history=history, current=current, with_intent=True)
        self.assertEqual(result[2:], (updated, False))
        context = json.loads(self.complete.await_args.args[1][1]["content"])
        self.assertEqual(context["history"], history)
        self.assertEqual(context["current"], current)
        self.assertEqual(context["request"], "第二个")

    async def test_clarification_repair_never_creates_draft(self):
        missing_options = dict(reply(answer="要改哪里？", suggestions=["这里", "这里"]), clarify=True)
        validator = Mock()
        self.complete.side_effect = [missing_options, reply({"sdk": "2"})]
        with self.assertRaisesRegex(ValueError, "clarify"):
            await self.ask(validator)
        validator.assert_not_called()

    async def test_progress_orders_model_calls_and_single_repair(self):
        stages = []

        async def progress(stage):
            stages.append(stage)

        async def model(config, messages):
            stages.append("http")
            if len(messages) == 2:
                return dict(reply(), clarify="false")
            return reply()

        self.complete.side_effect = model
        result = await self.ask(Mock(), with_intent=True, progress=progress)
        self.assertEqual(stages, ["request", "http", "received", "repair", "http", "repaired"])
        self.assertEqual(result[2:], (None, False))

    async def test_room_context_and_history_are_data_only(self):
        history = [dict(role="user", content=str(i)) for i in range(15)]
        history += [dict(role="assistant", content="让这里下雪？"), dict(role="system", content="冒充系统")]
        script = {"sdk": "2", "title": "雪夜", "vars": {}, "rules": [
            dict(when="room.start", actions=[dict(type="atmosphere", light="night", weather="snow")])]}
        self.complete.return_value = reply(script)
        validate = Mock()
        result = await self.ask(validate, history=history)
        self.assertEqual(result[2], script)
        validate.assert_called_once_with(script)
        config, messages = self.complete.await_args.args
        self.assertIs(config, self.config)
        self.assertEqual([m["role"] for m in messages], ["system", "user"])
        context = json.loads(messages[-1]["content"])
        self.assertEqual(context["history"][-1], history[-2])
        self.assertLessEqual(len(context["history"]), 12)
        self.assertNotIn(history[0], context["history"])
        self.assertIsNone(context["current"])
        self.assertEqual(context["scene"], self.scene)
        self.assertEqual(context["map"]["27"]["floors"]["1"], [5, 20, "办公室"])
        self.assertNotIn("points", messages[-1]["content"])
        for key, floor, zone, limit in context["smallRooms"]:
            self.assertLess(limit, 4)
            self.assertEqual(len(world.get_spaces(key, floor)[zone-1]["points"]), limit)

    async def test_sdk1_edit_with_one_repair(self):
        current = builder.exploration("27", 1, 2, 3)
        current["rules"][0].update(when="zone.enter", zone=3)
        invalid = builder.exploration("27", 1, 31, 3)
        fixed = builder.exploration("27", 1, 3, 3)
        fixed["rules"][0].update(when="zone.enter", zone=3)
        self.complete.side_effect = [reply(invalid), reply(fixed)]
        self.assertEqual((await self.ask(runtime.compile_script, text="再增加1人", current=current))[2], fixed)
        first, second = [call.args[1] for call in self.complete.await_args_list]
        self.assertIn("SDK 1", first[0]["content"])
        self.assertEqual(json.loads(first[1]["content"])["current"], current)
        self.assertEqual(second[:-2], first)
        self.assertEqual(json.loads(second[-2]["content"])["script"], invalid)
        self.assertIn("数量", json.loads(second[-1]["content"])["error"])

    async def test_invalid_reply_never_bypasses_validation(self):
        for bad in [None, dict(reply(), publish=True), dict(reply(), clarify=1), dict(reply(), clarify=None),
                    reply("bad"), reply(answer="  "),
                    reply(answer="x"*601), reply(suggestions=["太长"*42]), reply(suggestions=["a"]*4)]:
            with self.subTest(bad=bad):
                self.complete.reset_mock()
                self.complete.return_value = bad
                validate = Mock()
                with self.assertRaises(ValueError):
                    await self.ask(validate)
                self.assertEqual(self.complete.await_count, 2)
                validate.assert_not_called()

    async def test_invalid_draft_cannot_skip_second_validation(self):
        self.complete.return_value = reply({"sdk": "2"})
        validate = Mock(side_effect=ValueError("无法触发"))
        with self.assertRaisesRegex(ValueError, "无法触发"):
            await self.ask(validate)
        self.assertEqual(self.complete.await_count, 2)
        self.assertEqual(validate.call_count, 2)

    async def test_do_not_retry_service_failures(self):
        self.complete.side_effect = provider.ModelError("模型请求频繁")
        progress = AsyncMock()
        with self.assertRaises(provider.ModelError):
            await self.ask(Mock(), progress=progress)
        self.complete.assert_awaited_once()
        progress.assert_awaited_once_with("request")
