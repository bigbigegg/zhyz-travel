"""Model-authored particle and prop styles through the real SDK validator."""
import json
import unittest
from copy import deepcopy
from unittest.mock import patch

from server.extensions import builder, conversation, logic, provider


def script(*actions):
    return dict(sdk="2", title="造物实验", vars={}, rules=[dict(when="room.start", actions=list(actions))])


def response(draft):
    return dict(answer="确认发布后即可看到效果。", suggestions=[], script=draft,
                show=[a["id"] for a in draft["rules"][0]["actions"] if a["type"] == "object.create"])


class ChatStyleTests(unittest.IsolatedAsyncioTestCase):
    async def generate(self, text, draft, *, current=None, target=None):
        scene = dict(target=target) if target else {}
        with patch.object(provider, "complete", return_value=response(draft)) as complete:
            _, _, result = await conversation.respond(object(), text, [], current, scene, builder.validate)
            complete.assert_awaited_once()
            messages = complete.await_args.args[1]
            self.assertEqual(json.loads(messages[1]["content"])["request"], text)
            self.assertIn("particle", messages[0]["content"])
            self.assertEqual(result, draft)
        state = logic.State(target=(11, 2, 13, 0))
        logic.dispatch(logic.compile_script(result), state, [("room.start", None, None, None, None)], 0)
        return state

    async def test_particle_style_is_supplied_by_model_including_on_repeated_requests(self):
        for text, shape, color, size in [
                ("下一场爱心流星雨", "heart", "#DA73A6", 1.7),
                ("下一场爱心流星雨", "heart", "#E14971", 2.3),
                ("来一场银蓝色的五角星雨", "star", "#BCDDFF", .5),
                ("星雨换成翡翠色的菱形", "diamond", "#66CDAA", 1),
                ("把流星换成金色小圆点", "circle", "#FFC04B", .8),
                ("让晚霞里飘落淡紫色花瓣", "petal", "#CAB5EF", 3)]:
            with self.subTest(text=text, color=color):
                particle = dict(shape=shape, color=color, size=size)
                state = await self.generate(text, script(dict(type="atmosphere", light="sunset",
                                                             weather="stars", particle=particle)))
                self.assertEqual((state.light, state.weather, state.particle), ("sunset", "stars", particle))

    async def test_owner_can_get_custom_parts_or_a_colored_legacy_prop(self):
        for text in ("紫色的屎", "做一坨5米高的紫色的屎", "做一坨屎，做成紫色的", "做一坨紫色的五米高的屎"):
            for kind in ("model", "poop"):
                with self.subTest(text=text, kind=kind):
                    action = dict(type="object.create", id="装饰", name="紫色便便", kind=kind, height=5,
                                  origin="target", bubbles=False)
                    if kind == "model":
                        action["parts"] = [dict(shape="sphere", at=[0, 1, 0], size=[2, 1, 2], color="#8245C4")]
                    else:
                        action["color"] = "#7039BC"
                    state = await self.generate(text, script(action), target=dict(label="地面"))
                    prop = state.props["装饰"]
                    self.assertEqual((prop["kind"], prop["height"], prop["x"], prop["z"]), (kind, 5, 11, 13))
                    if kind == "model":
                        self.assertEqual(prop["parts"], action["parts"])
                    else:
                        self.assertEqual(prop["color"], action["color"])

    async def test_recolor_keeps_target_offset_and_other_actions(self):
        current = script(dict(type="atmosphere", weather="rain", light="night"),
                         dict(type="object.create", id="原件", kind="poop", origin="target",
                              offset=[1, 0, 2], height=4, bubbles=True))
        edited = deepcopy(current)
        edited["rules"][0]["actions"][1]["color"] = "#9863B4"
        for text in ("给刚才的屎改成紫色", "把它做成紫色"):
            state = await self.generate(text, edited, current=current, target=dict(object="原件", kind="poop"))
            prop = state.props["原件"]
            self.assertEqual((prop["x"], prop["z"], prop["bubbles"], prop["color"]), (12, 15, True, "#9863B4"))
            self.assertEqual(state.weather, "rain")
        self.assertNotIn("color", current["rules"][0]["actions"][1])

    async def test_invalid_provider_styles_require_valid_repair(self):
        shower = dict(type="atmosphere", weather="stars", light="dream",
                      particle=dict(shape="heart", color="#F86894", size=1.2))
        item = dict(type="object.create", kind="poop", id="装饰", origin="here", height=3,
                    bubbles=True, color="#8460A2")
        valid = script(shower, item)
        for invalid in (script(dict(shower, particle=dict(shape="heart")), item),
                        script(dict(shower, particle=dict(shower["particle"], size=4)), item),
                        script(shower, dict(item, color="violet"))):
            with patch.object(provider, "complete", side_effect=[response(invalid), response(valid)]) as complete:
                _, _, result = await conversation.respond(object(), "下一场爱心流星雨，再放一坨紫色的便便",
                                                          [], None, {}, builder.validate)
                self.assertEqual(complete.await_count, 2)
                self.assertEqual(result, valid)

    async def test_composed_actions_are_validated_as_one_ordinary_draft(self):
        current = script(dict(type="atmosphere", light="dream", weather="rain"),
                         dict(type="ui.broadcast", text="欢迎"))
        change = dict(op="update", rule=0, action=0,
                      set=dict(weather="stars", particle=dict(shape="heart", color="#DFCB76", size=2)))
        batch = dict(op="batch", when="room.start", action=dict(type="building.transform",
                     form="robot", motion="takeoff"), field="building", values=list(builder.flight_catalog()))
        draft = dict(format="dream.compose/v1", ops=[change, batch])
        reply = dict(answer="确认后全校建筑会一起升空。", suggestions=[], script=draft)
        with patch.object(provider, "complete", return_value=reply) as complete:
            result = await conversation.respond(object(), "让全校所有建筑同时起飞，再来一场金色爱心流星雨",
                                                [], current, {}, builder.validate)
            complete.assert_awaited_once()
            self.assertIn(draft["format"], complete.await_args.args[1][0]["content"])
        plan, _ = builder.validate(result[2])
        self.assertEqual(set(plan.flights), set(batch["values"]))
        self.assertEqual(plan.actions[0, 0]["particle"], change["set"]["particle"])
        self.assertEqual(plan.actions[0, 1], current["rules"][0]["actions"][1])
        self.assertEqual(current["rules"][0]["actions"][0]["weather"], "rain")
        with self.assertRaisesRegex(ValueError, "建筑"):
            conversation._parse(reply, builder.validate, text="只改天气", current=current, scene={})
        with self.assertRaises(ValueError):
            change["set"]["particle"]["size"] = 99
            conversation._parse(reply, builder.validate, text="让全校所有建筑同时起飞", current=current, scene={})

    async def test_old_floor_editor_can_modify_existing_sdk2_without_resetting_it(self):
        current = script(dict(type="atmosphere", light="dream", weather="rain"),
                         dict(type="ui.broadcast", text="欢迎"))
        edit = dict(format="dream.compose/v1", ops=[dict(op="update", rule=0, action=0,
                                                        set=dict(weather="snow"))])
        reply = dict(answer="确认后下雪。", suggestions=[], script=edit)
        with patch.object(provider, "configured", return_value=object()), \
                patch.object(provider, "complete", return_value=reply) as complete:
            plan, _ = await builder.preview(dict(model=True, text="改成下雪", building="27", floor=1),
                                            builder.validate(current)[0])
        context = json.loads(complete.await_args.args[1][1]["content"])
        self.assertEqual(context["current"], current)
        self.assertIn("object.create", context["capabilities"]["actions"])
        self.assertEqual(plan.actions[0, 0]["weather"], "snow")
        self.assertEqual(plan.actions[0, 1]["text"], "欢迎")
