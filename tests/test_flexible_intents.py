"""Allow valid SDK combinations without losing named targets, timing, or movement."""
import unittest
from unittest.mock import patch

from server.extensions import builder, conversation, provider


def start(*actions):
    return dict(sdk="2", title="校园", vars={}, rules=[dict(when="room.start", actions=list(actions))])


def after(seconds, action):
    doc = start(dict(type="timer.start", timer="稍后", seconds=seconds))
    doc["rules"].append(dict(when="timer", timer="稍后", actions=[action]))
    return doc


def model(name):
    return dict(type="object.create", id="造物", kind="model", name=name, height=1, origin="here",
                parts=[dict(shape="box", at=[0, 0, 0], size=[1, 2, 1], color="#D48E28")])


def reply(doc):
    return dict(answer="确认后生效。", suggestions=[], script=doc)


class FlexibleIntentTests(unittest.IsolatedAsyncioTestCase):
    async def generate(self, text, doc, current=None, scene=None):
        with patch.object(provider, "complete", return_value=reply(doc)) as complete:
            result = await conversation.respond(object(), text, [], current, scene or {}, builder.validate)
            complete.assert_awaited_once()
            self.assertEqual(result[2], doc)

    def reject(self, text, doc, current=None):
        builder.validate(doc)
        with self.assertRaises(ValueError):
            conversation._parse(reply(doc), builder.validate, text=text, current=current, scene={})

    async def test_delay_does_not_force_changing_the_only_interval(self):
        current = start(dict(type="timer.interval", timer="心跳", seconds=30))
        current["rules"].append(dict(when="timer", timer="心跳", repeat=True,
                                     actions=[dict(type="ui.broadcast", text="心跳")]))
        shower = dict(type="atmosphere", light="dream", weather="stars",
                      particle=dict(shape="heart", color="#CA8CD3", size=1.5))
        draft = dict(current, rules=current["rules"] + after(10, shower)["rules"])
        await self.generate("10秒后下一场爱心流星雨", draft, current)
        self.reject("把循环间隔改成10秒", draft, current)
        self.assertEqual(conversation._interval_edit("把增援从60秒改为30秒", current), 30)
        self.assertIsNone(conversation._interval_edit("每10秒放一次烟花", current))

    async def test_robot_model_and_real_npc_are_different_requests(self):
        doc = start(model("机器人"))
        await self.generate("做一个机器人模型", doc)
        self.reject("做一个机器人模型", start(dict(type="ui.broadcast", text="机器人")))
        self.reject("在我面前放一个机器人NPC", doc)

    async def test_distinct_roles_keep_their_own_location_and_count(self):
        text = "在创美泉放一个向导，在二饭堂放一个售票员"
        guide = dict(type="npc.spawn", group="甲", name="向导", count=1, origin="fountain")
        clerk = dict(type="npc.spawn", group="乙", name="售票员", count=1, origin="canteen2")
        await self.generate(text, start(clerk, guide))
        await self.generate(text, start(guide, clerk), scene=dict(target=dict(label="地面")))
        for bad in (start(guide), start(clerk), start(guide, dict(clerk, origin="fountain")),
                    start(dict(clerk, origin="fountain"), dict(guide, origin="canteen2")),
                    start(guide, dict(clerk, name="向导"))):
            self.reject(text, bad)
        self.reject("在创美泉放一个向导，在二饭堂放两个售票员", start(guide, clerk))
        common = "在创美泉和二饭堂各放一个向导"
        await self.generate(common, start(guide, dict(clerk, name="向导")))
        self.reject(common, start(guide))

    async def test_delayed_walker_must_appear_at_the_requested_time(self):
        text = "5秒后生成一只散步的小狗"
        dog = dict(model("小狗"), motion="walk")
        await self.generate(text, after(5, dog))
        for invalid in (start(dog), after(3, dog), after(6, dog), after(5, dict(dog, motion="float"))):
            self.reject(text, invalid)
        self.reject("生成一只散步的小狗", after(5, dog))
