"""Custom flight geometry comes from model output, never a name-based template."""
import json
import unittest
from copy import deepcopy
from unittest.mock import patch

from server.extensions import bridge, builder, conversation, flight, provider


def design(name, scale):
    return dict(name=name, parts=[
        dict(shape="box", at=[0, 0, 0], size=[1, 1, scale], color="#368572", finish="metal"),
        dict(shape="sphere", at=[0, 0, scale/2], size=[.9, .7, 1], color="#54898E")])


def launch(look=None, *other):
    doc = flight.demo(("28", *other))
    if look:
        doc["rules"][0]["actions"][0]["appearance"] = look
    return doc


def response(script):
    return dict(answer="确认后图书馆会按你的设计起飞。", suggestions=[], script=script)


class FlightDesignTests(unittest.IsolatedAsyncioTestCase):
    async def ask(self, request, *, current=None, scene=None, history=(), online=True):
        return await conversation.respond(object() if online else None, request, history, current,
                                          scene or {}, builder.validate, with_intent=True)

    async def test_custom_shapes_reach_model_and_preserve_its_geometry(self):
        for request, name, scale in [
                ("把这栋建筑变成鳄鱼机器人起飞", "鳄鱼机器人", 5),
                ("把这栋建筑变成鳄鱼机器人起飞", "鳄鱼机器人", 3.5),
                ("让图书馆变成有两对折叠翼的飞船飞走", "折翼飞船", 2),
                ("我要图书馆以飞碟形态起飞", "飞碟", 1.2),
                ("图书馆变成钟楼一样的机甲再起飞", "机械时钟", 2.5)]:
            look = design(name, scale)
            with self.subTest(request=request), patch.object(provider, "complete", return_value=response(launch(look))) as model:
                _, _, draft, clarify = await self.ask(request, scene=dict(target=dict(building="28", label="体育馆")))
                self.assertFalse(clarify)
                model.assert_awaited_once()
                prompt, payload = model.await_args.args[1]
                data = json.loads(payload["content"])
                self.assertTrue(data["flightAppearanceRequired"])
                self.assertEqual(data["flightTarget"], "28")
                self.assertEqual(data["request"], request)
                self.assertIn("appearance", prompt["content"])
                self.assertNotIn("鳄鱼", prompt["content"])
                self.assertEqual(builder.validate(draft)[0].flight_appearances, {"28": look})

    async def test_repair_rejects_default_or_title_only_and_clarifies_after_two_attempts(self):
        request = "让图书馆变成水母机器人起飞"
        default = response(dict(launch(), title="水母机器人"))
        valid = response(launch(design("水母机器人", 3)))
        with patch.object(provider, "complete", side_effect=[default, valid]) as model:
            result = await self.ask(request)
            self.assertEqual(result[2], valid["script"])
            self.assertIn("appearance.parts", model.await_args.args[1][-1]["content"])
        for malformed in (default, response(None), response(launch(dict(name="水母", parts=[]))),
                          provider.OutputError("输出错误")):
            with patch.object(provider, "complete", side_effect=[default, malformed]) as model:
                answer, choices, draft, clarify = await self.ask(request)
                self.assertTrue(clarify)
                self.assertIsNone(draft)
                self.assertEqual(model.await_count, 2)
                history = [dict(role="user", content=request),
                           dict(role="assistant", content=answer, suggestions=choices)]
            with patch.object(provider, "complete", return_value=valid):
                self.assertEqual((await self.ask(choices[0], history=history))[2], valid["script"])

    async def test_named_pointer_and_unambiguous_redesign_use_in_place_update(self):
        current = launch(design("旧款", 1))
        current["rules"][0]["actions"].append(dict(type="atmosphere", light="sunset", weather="snow"))
        original = deepcopy(current)
        look = design("风筝", 4.5)
        update = dict(format="dream.compose/v1", ops=[dict(op="update", rule=0, action=0,
                                                          set=dict(appearance=look))])
        for request, scene in [("把已经起飞的图书馆换成风筝", {}),
                               ("那栋楼换个造型", {}), ("把它改成风筝机甲", {}),
                               ("把这栋楼换成风筝造型", dict(target=dict(building="28")))]:
            with self.subTest(request=request), patch.object(provider, "complete", return_value=response(update)) as model:
                _, _, draft, _ = await self.ask(request, current=current, scene=scene)
                model.assert_awaited_once()
                data = json.loads(model.await_args.args[1][1]["content"])
                self.assertEqual(data["flightRedesignTargets"], ["28"])
                self.assertEqual(builder.validate(draft)[0].flight_appearances["28"], look)
                self.assertEqual(draft["rules"][0]["actions"][1], current["rules"][0]["actions"][1])
                self.assertEqual(current, original)

    def test_other_buildings_and_existing_looks_are_protected(self):
        current = launch(design("旧款", 1), "17")
        def parse(request, script, scene=None):
            return conversation._parse(response(script), builder.validate, text=request, current=current, scene=scene)
        renamed = launch(design("改名而已", 1), "17")
        edited = launch(design("飞舟", 3), "17")
        with self.assertRaisesRegex(ValueError, "appearance.parts"):
            parse("图书馆换成飞舟", renamed)
        with self.assertRaises(ValueError):
            parse("改成下雨", edited)
        with self.assertRaises(ValueError):
            parse("把它换成飞舟", edited)
        with self.assertRaises(ValueError):
            parse("把图书馆换成飞舟", launch(design("飞舟", 3)))
        with self.assertRaises(ValueError):
            parse("让图书馆和体育馆都变成飞舟起飞", edited)
        self.assertEqual(parse("把它换成飞舟", edited, dict(target=dict(building="28")))[2], edited)
        with self.assertRaises(ValueError):
            parse("把它换成飞舟", edited, dict(target=dict(object="雕像")))

    async def test_no_offline_substitution_or_retries_for_transport_errors(self):
        with patch.object(provider, "complete") as model:
            answer, _, script, _ = await self.ask("把图书馆变成飞船起飞", online=False)
            self.assertIsNone(script)
            self.assertIn("模型服务", answer)
            self.assertEqual(flight.selected((await self.ask("图书馆变成机器人起飞", online=False))[2]), "28")
            model.assert_not_awaited()
            model.side_effect = [response(launch()), provider.ModelError("服务不可用")]
            with self.assertRaises(provider.ModelError):
                await self.ask("图书馆变成飞船起飞")
            self.assertEqual(model.await_count, 2)

    def test_identify_a_unique_flying_subject_by_its_own_display_name(self):
        current = launch(design("青色蝴蝶机", 2), "17")
        self.assertEqual(conversation._flight_request("把蝴蝶改成金色", current, {}), ("launch", ("28",)))
        changed = launch(design("金色蝴蝶机", 3), "17")
        before, after = [builder.validate(doc)[0] for doc in (current, changed)]
        self.assertEqual(bridge._preview_changes(before, after)["changedModels"], [0])
        self.assertEqual(bridge._preview_changes(after, after)["changedModels"], [])
