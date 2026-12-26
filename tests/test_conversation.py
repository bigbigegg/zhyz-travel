"""Exercise model conversations without credentials, network or room mutations."""
import json
import unittest
from copy import deepcopy
from unittest.mock import AsyncMock, Mock, call, patch

from server.extensions import builder, conversation, logic, provider, runtime, world, worldspec


def reply(script=None, answer="先去看看萤火虫吧。", suggestions=None):
    return dict(answer=answer, suggestions=[] if suggestions is None else suggestions, script=script)


def creation(*actions):
    return dict(sdk="2", title="喷泉雕塑", vars={}, rules=[dict(when="room.start", actions=list(actions))])


PROP = dict(type="object.create", id="雕塑", kind="poop", origin="fountain", height=5, bubbles=True)
MODEL = dict(type="object.create", id="月亮", kind="model", origin="target", height=2.5, motion="float",
             parts=[dict(shape="sphere", at=[0, 1, 0], size=[2, 2, 2], color="#FFFFBD", finish="glow")])
NEAR = dict(when="object.near", object="月亮", distance=4, repeat=True,
            actions=[dict(type="ui.broadcast", text="月光洒向广场")])
VOICE = dict(type="voice.say", name="月亮", voice="female", text="别担心，今晚我陪你走。")
GUARD = dict(type="npc.spawn", group="岗亭", name="保安", count=1, origin="canteen2")
WELCOME = dict(when="npc.near", group="岗亭", distance=4,
               actions=[dict(type="voice.say", name="保安", voice="male", text="欢迎来到校园！")])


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

    async def test_assistant_labels_do_not_expose_provider_or_version(self):
        self.config = provider.Provider("https://example.org", "private-chat-123")
        self.complete.return_value = reply(answer="我是 DeepSeek V4.1 Flash。配音使用百炼 Qwen。",
                                           suggestions=["请 private-chat-123 继续", "试听 Qwen-audio-3.0-tts-plus"])
        answer, options, _ = await self.ask(builder.validate, text="你是谁？")
        self.assertIn("小愿", answer)
        self.assertNotRegex(answer + str(options), r"(?i)deepseek|flash|4[.]1|百炼|qwen|private-chat|tts-plus")

    async def test_canteen_guard_must_spawn_immediately_and_really_greet_on_approach(self):
        request = "二饭堂门廊这里放一位保安，靠近他就说欢迎词"
        answer = "好，二饭堂门廊这里会站一位保安，靠近他时他会说欢迎词。他只会原地待机，不会巡逻。确认发布后就能看到。"
        valid = creation(GUARD)
        valid["rules"].append(WELCOME)
        wrong_place = creation(dict(type="npc.spawn", name="保安", group="岗亭", count=1, building="27", floor=1))
        wrong_place["rules"][0].update(when="building.enter", building="27", floor=1)
        delayed = deepcopy(valid)
        delayed["rules"][0].update(when="building.enter", building="27", floor=1)
        silent = creation(GUARD)
        silent["rules"].append(dict(WELCOME, actions=[dict(type="ui.broadcast", text="欢迎！")]))
        impossible = deepcopy(valid)
        impossible["vars"] = {"门": 0}
        impossible["rules"][1]["if"] = [dict(var="门", op="==", value=1)]
        for bad in (None, wrong_place, delayed, creation(GUARD), creation(MODEL), silent, impossible):
            with self.subTest(bad=bad):
                self.complete.reset_mock()
                self.complete.side_effect = [reply(bad, answer), reply(valid, answer)]
                result = await self.ask(builder.validate, text=request)
                self.assertEqual(result[2], valid)
                self.assertEqual(self.complete.await_count, 2)
        plan, _ = builder.validate(result[2])
        state, lines = logic.State(), []
        logic.dispatch(plan, state, [("room.start", None, None, None, None)], 0)
        npc = logic.entities(plan, state)[0]
        self.assertEqual(tuple(npc[k] for k in "xyz"), tuple(world.CANTEEN2))
        logic.dispatch(plan, state, [logic.near_event(("npc:岗亭", 4))], 1, voices=lines)
        self.assertEqual(lines, WELCOME["actions"])
        self.complete.side_effect = [reply(wrong_place, answer)] * 2
        with self.assertRaisesRegex(ValueError, "canteen2"):
            await self.ask(builder.validate, text=request)

    async def test_npc_near_promises_in_answer_and_request_are_both_enforced(self):
        valid = creation(GUARD)
        valid["rules"].append(WELCOME)
        for request, answer in [("二饭堂门廊放个保安", "靠近保安会有欢迎语音。"),
                                ("二饭堂门廊放个保安，靠近他说欢迎词", "发布后就能看到。")]:
            self.complete.side_effect = [reply(creation(GUARD), answer), reply(valid, answer)]
            self.assertEqual((await self.ask(builder.validate, text=request))[2], valid)

    async def test_wand_here_landmark_and_specific_office_are_distinct(self):
        original = dict(type="npc.spawn", name="保安", group="岗亭", count=1, building="27", floor=1)
        target = dict(label="建筑", space=None)
        for place, hit, expected in [
                ("这里", None, dict(origin="here")), ("我面前", target, dict(origin="here")),
                ("脚下附近", None, dict(origin="here")), ("创美泉", None, dict(origin="fountain")),
                ("二饭堂门廊这里", target, dict(origin="target")), ("我指着这儿", target, dict(origin="target")),
                ("这里", dict(label="厚德楼①", space=self.scene["here"]), dict(origin="target")),
                ("厚德楼②三层第2间办公室", None, dict(building="29", floor=3, zone=2))]:
            with self.subTest(place=place):
                self.scene["target"] = hit
                action = {**{k: GUARD[k] for k in ("type", "group", "name", "count")}, **expected}
                self.complete.side_effect = [reply(creation(original)), reply(creation(action))]
                result = await self.ask(builder.validate, text=f"在{place}放一位保安")
                self.assertEqual(result[2], creation(action))

    async def test_npc_unknown_place_unavailable_position_and_missing_hit_ask_before_creating(self):
        self.complete.return_value = reply(creation(GUARD))
        for text in ("在校门口放个保安", "在图书馆放个保安", "在我指的位置放保安", "放个保安",
                     "在厚德楼一层放个保安", "在厚德楼①一层第99间房间放保安"):
            answer, choices, script, clarify = await self.ask(builder.validate, text=text, with_intent=True)
            self.assertIn("双击", answer)
            self.assertTrue(clarify)
            self.assertIsNone(script)
            self.assertGreaterEqual(len(choices), 2)
        self.scene.update(here=None, canPlaceHere=False)
        self.assertTrue((await self.ask(builder.validate, text="在我面前放保安", with_intent=True))[3])
        self.scene["target"] = dict(label="门口", space=None)
        self.complete.return_value = reply(creation(dict(GUARD, origin="target")))
        history = [dict(role="user", content="在北校门口放一名保安"),
                   dict(role="assistant", content=answer, suggestions=choices)]
        draft = await self.ask(builder.validate, text=choices[0], history=history)
        self.assertEqual(draft[2], self.complete.return_value["script"])

    async def test_guard_appearance_edit_pins_group_and_explicit_move_rebinds(self):
        appearance = dict(height=1.8, parts=MODEL["parts"])
        current = creation(dict(GUARD, origin="target"))
        self.scene["target"] = dict(group="岗亭", npc="保安01", space=None)
        edited = creation(dict(GUARD, origin="target", appearance=appearance))
        self.complete.side_effect = [reply(creation(dict(GUARD, appearance=appearance))), reply(edited)]
        self.assertEqual((await self.ask(builder.validate, text="给保安换一套制服", current=current))[2], edited)
        self.scene["target"] = dict(label="门外", space=None)
        self.complete.side_effect = [reply(creation(dict(GUARD, origin="here"))), reply(edited)]
        self.assertTrue(conversation.moves_npc("把保安挪到这里"))
        self.assertFalse(conversation.moves_npc("给保安换一套制服"))
        self.assertEqual((await self.ask(builder.validate, text="把保安挪到这里", current=current))[2], edited)
        self.complete.side_effect = [reply(edited)] * 2
        with self.assertRaisesRegex(ValueError, "人数"):
            await self.ask(builder.validate, text="在这里放两位保安")

    async def test_guard_preset_recolor_and_keep_without_moving_or_replaying(self):
        old = creation(GUARD)
        old["rules"].append(WELCOME)
        current = builder.validate(old)[0].script
        self.scene["live"]["activatedNear"] = [dict(group="岗亭", distance=4)]
        changed = creation(dict(GUARD, appearance=dict(base="guard", uniform="#8F1122")))
        changed["rules"].append(WELCOME)
        self.complete.return_value = reply(changed)
        response, _, red = await self.ask(builder.validate, text="把保安制服换成酒红色", current=current)
        self.assertIn("不会重播", response)
        look = red["rules"][0]["actions"][0]["appearance"]
        self.assertIn("#8F1122", [p["color"] for p in look["parts"]])
        self.assertNotEqual(current["rules"][0]["actions"][0]["appearance"], look)
        for action in [GUARD, dict(GUARD, appearance="keep")]:
            change = creation(action)
            change["rules"].append(WELCOME)
            self.complete.return_value = reply(change)
            _, _, result = await self.ask(builder.validate, text="保留保安造型", current=red)
            self.assertEqual(result, red)
        invalid = creation(dict(GUARD, appearance=dict(base="guard", uniform="red")))
        self.complete.return_value = reply(invalid)
        with self.assertRaises(ValueError):
            await self.ask(builder.validate, text="把保安制服换成红色", current=current)

    async def test_npc_promises_include_exact_line_distance_and_repeat(self):
        request = "在二饭堂门廊站一位保安，每次有人靠近他4米时说「欢迎来到二饭堂！」"
        correct = dict(WELCOME, repeat=True, actions=[dict(WELCOME["actions"][0], text="欢迎来到二饭堂！")])
        valid = creation(GUARD)
        valid["rules"].append(correct)
        for rule in [dict(correct, distance=5), dict(correct, repeat=False), dict(WELCOME, repeat=True)]:
            wrong = creation(GUARD)
            wrong["rules"].append(rule)
            self.complete.side_effect = [reply(wrong), reply(valid)]
            self.assertEqual((await self.ask(builder.validate, text=request))[2], valid)

    async def test_edit_only_the_named_actor_in_a_cast(self):
        teacher = dict(GUARD, group="讲台", name="老师", origin="fountain")
        current = creation(GUARD, teacher)
        moved = creation(GUARD, dict(teacher, origin="here"))
        renamed = creation(dict(GUARD, name="门卫"), teacher)
        talk = creation(GUARD, teacher)
        talk["rules"].append(dict(WELCOME, group="讲台", actions=[dict(WELCOME["actions"][0], name="老师")]))
        for request, expected in [("把老师移到我面前", moved), ("保安改名为门卫", renamed),
                                  ("靠近老师说欢迎词", talk), ("删掉保安，保留老师", creation(teacher))]:
            self.complete.return_value = reply(expected)
            self.assertEqual((await self.ask(builder.validate, text=request, current=current))[2], expected)
        self.assertFalse(conversation.moving_groups("把雕塑移到我面前", current, self.scene))
        for lost in [creation(teacher), creation(PROP)]:
            self.complete.return_value = reply(lost)
            with self.assertRaisesRegex(ValueError, "保留"):
                await self.ask(builder.validate, text="只把天气改成星雨", current=current)

    async def test_outbreak_prompt_and_two_clock_edits_preserve_the_original_world(self):
        prompt = conversation._messages("室内追击", [], None, self.scene)[0]["content"]
        self.assertIn("同室追逐", prompt)
        start, _ = json.JSONDecoder().raw_decode(prompt, prompt.index('{"format":"dream.outbreak/v1"'))
        self.complete.return_value = reply(start)
        _, _, doc = await self.ask(builder.validate, text="在这里生成 5 只感染者，每 60 秒增援，探索三个房间")
        self.assertEqual(doc, worldspec.outbreak())
        self.assertEqual(start["format"], "dream.outbreak/v1")
        self.scene["editingDraft"] = True
        for seconds in (30, 45):
            self.complete.return_value = reply(dict(format="dream.interval/v1", seconds=seconds))
            _, _, changed = await self.ask(builder.validate, text=f"改成每 {seconds} 秒一次", current=doc)
            context = json.loads(self.complete.await_args.args[1][1]["content"])
            self.assertEqual(context["current"], doc)
            self.assertEqual(changed, worldspec.change_interval(doc, seconds))
            doc = changed
        self.assertEqual(doc["version"], 3)
        self.assertEqual(self.complete.await_count, 3)

    async def test_interval_repair_cannot_replace_world_or_take_unrequested_fields(self):
        doc = worldspec.outbreak("29", 3, 4, 90, 5)
        change = dict(format="dream.interval/v1", seconds=30)
        for invalid in [dict(change, seconds=60), dict(change, count=8), dict(change, seconds=True),
                        dict(format="dream.outbreak/v1", building="27", floor=1, count=5, seconds=30, goal=3)]:
            self.complete.side_effect = [reply(invalid), reply(change)]
            result = await self.ask(builder.validate, text="增援周期改为 30 秒", current=doc)
            self.assertEqual(result[2], worldspec.change_interval(doc, 30))
        with self.assertRaises(ValueError):
            conversation._parse(reply(change), builder.validate)

    async def test_new_sdk2_outbreak_can_combine_weather_props_voice_and_choices(self):
        prompt = conversation._messages("做个雨夜关卡", [], None, self.scene)[0]["content"]
        for action in ("quest.start", "quest.complete", "timer.interval", "wave.spawn", "wave.clear"):
            self.assertIn(action, prompt)
        self.assertNotIn("不能同时添加 SDK 2 造物", prompt)
        script = worldspec.compile_world(worldspec.outbreak())
        script.pop("maxActionsPerTick")
        script["rules"].append(dict(when="room.start", actions=[
            dict(type="atmosphere", light="night", weather="rain"), dict(MODEL, origin="here")]))
        script["rules"].append(dict(when="quest.complete", actions=[
            VOICE, dict(type="choices", options=[dict(id="回家", text="回家")])]))
        script["rules"].append(dict(when="player.choice", choice="回家", actions=[dict(type="finish", text="到家了")]))
        basic = dict(format="dream.outbreak/v1", building="27", floor=1, count=5, seconds=60, goal=3)
        self.complete.side_effect = [reply(basic), dict(reply(script), show=["月亮"])]
        request = "厚德楼①一层刷5只感染者，每60秒增援，探索三个房间后配音并选择回家，加上雨夜和月亮"
        _, _, draft = await self.ask(builder.validate, text=request)
        self.assertEqual(draft, script)
        self.assertEqual(self.complete.await_count, 2)
        self.assertIn("完整 SDK 2", self.complete.await_args.args[1][-1]["content"])
        plan, _ = builder.validate(draft)
        state, lines = logic.State(), []
        logic.dispatch(plan, state, [("room.start", None, None, None, None)], 0)
        self.assertEqual((state.light, state.weather, list(state.props)), ("night", "rain", ["月亮"]))
        logic.dispatch(plan, state, [("building.enter", "27", 1, 1, None), ("zone.enter", "27", 1, 1, None)], 1)
        self.assertEqual((len(state.enemies), state.visited), (5, {1}))
        logic.dispatch(plan, state, [], 61)
        self.assertEqual((len(state.enemies), state.vars["waves"]), (10, 2))
        logic.dispatch(plan, state, [("zone.enter", "27", 1, z, None) for z in (2, 3)], 62, voices=lines)
        self.assertEqual(lines, [VOICE])
        self.assertFalse(state.timers or state.enemies)
        logic.dispatch(plan, state, [("player.choice", None, None, None, "回家")], 63)
        self.assertTrue(state.finished)

    async def test_extend_appends_to_world_then_single_period_edit_keeps_combination(self):
        doc = worldspec.outbreak()
        original = deepcopy(doc)
        prompt = conversation._messages("再加雨夜", [], doc, self.scene)[0]["content"]
        extension, _ = json.JSONDecoder().raw_decode(prompt, prompt.index('{"format":"dream.extend/v1"'))
        extension["vars"] = {"星": 0}
        extension["rules"].append(dict(when="quest.complete", actions=[dict(type="add", var="星", value=3), VOICE]))
        self.complete.return_value = reply(extension, answer="雨夜通关时会有旁白。")
        answer, _, combo = await self.ask(builder.validate, text="追加雨夜，完成任务后配音并奖励三颗星", current=doc)
        self.assertIn("转为组合玩法，任务进度会重新开始", answer)
        self.assertEqual(doc, original)
        self.assertEqual(combo["sdk"], "2")
        self.assertNotIn("maxActionsPerTick", combo)
        self.assertEqual(combo["vars"], {"waves": 0, "星": 0})
        self.assertEqual(combo["rules"], worldspec.compile_world(doc)["rules"] + extension["rules"])
        plan, _ = builder.validate(combo)
        self.assertFalse(plan.compatible(builder.validate(doc)[0]))
        self.complete.return_value = reply(dict(format="dream.interval/v1", seconds=30))
        _, _, updated = await self.ask(builder.validate, text="只把增援间隔改为30秒", current=combo)
        expected = deepcopy(combo)
        expected["rules"][1]["actions"][2]["seconds"] = 30
        self.assertEqual(updated, expected)
        self.assertEqual(combo["rules"][1]["actions"][2]["seconds"], 60)
        self.assertTrue(plan.compatible(builder.validate(updated)[0]))
        self.config = None
        self.assertEqual((await self.ask(builder.validate, text="改回每60秒一次", current=updated))[2], combo)

    async def test_extension_cannot_clobber_rules_variables_or_bypass_combined_limits(self):
        doc = worldspec.outbreak()
        addition = dict(format="dream.extend/v1", title="月夜", vars={}, rules=creation(VOICE)["rules"])
        bad = [dict(addition, vars={"waves": 0}), dict(addition, vars={f"v{i}": 0 for i in range(16)}),
               dict(addition, rules=[]), dict(addition, rules="错误"), dict(addition, maxActionsPerTick=999),
               dict(addition, rules=addition["rules"] * 22), dict(addition, rules=[dict(addition["rules"][0], id="arrival")]),
               dict(addition, rules=creation(dict(type="run", code="bad"))["rules"]), creation(VOICE)]
        for candidate in bad:
            with self.subTest(candidate=candidate), self.assertRaises(ValueError):
                conversation._parse(reply(candidate), builder.validate, text="在当前玩法上加旁白", current=doc)
        with self.assertRaises(ValueError):
            conversation._parse(reply(addition), builder.validate)
        self.complete.side_effect = [reply(creation(VOICE)), reply(addition)]
        _, _, draft = await self.ask(builder.validate, text="在原玩法加旁白", current=doc)
        self.assertEqual(draft["rules"][:-1], worldspec.compile_world(doc)["rules"])
        self.complete.side_effect = None
        self.complete.return_value = reply(creation(VOICE))
        _, _, replaced = await self.ask(builder.validate, text="清空旧玩法，换成开场旁白", current=doc)
        self.assertEqual(replaced, creation(VOICE))

    def test_sdk2_interval_changes_all_starts_of_one_clock_only(self):
        clock = dict(type="timer.interval", timer="pulse", seconds=15)
        single = dict(type="timer.start", timer="wait", seconds=1)
        current = creation(clock, single)
        current["rules"].append(dict(when="player.enter", actions=[dict(clock)]))
        change = dict(format="dream.interval/v1", seconds=25)
        changed = conversation._parse(reply(change), builder.validate, current=current)[2]
        self.assertEqual([a["seconds"] for r in changed["rules"] for a in r["actions"]], [25, 1, 25])
        self.assertEqual(clock["seconds"], 15)
        for base in (creation(single), creation(clock, dict(clock, timer="another"))):
            with self.assertRaises(ValueError):
                conversation._parse(reply(change), builder.validate, current=base)
        for invalid in (True, 0, 601, 1.5):
            with self.assertRaises(ValueError):
                conversation._parse(reply(dict(change, seconds=invalid)), builder.validate, current=current)

    async def test_unknown_wall_or_wing_clarifies_before_accepting_a_model_guess(self):
        self.scene["target"] = dict(label="厚德楼①", space=None)
        self.complete.return_value = reply(dict(format="dream.outbreak/v1", building="27", floor=1,
                                                count=5, seconds=60, goal=3))
        validate = Mock()
        for text in ("这栋楼里放丧尸", "在厚德楼一层放 5 名感染者"):
            _, choices, doc, clarify = await self.ask(validate, text=text, with_intent=True)
            self.assertTrue(clarify)
            self.assertIsNone(doc)
            self.assertIn("厚德楼②1层", choices)
        validate.assert_not_called()

    async def test_model_followup_must_keep_requested_location_count_goal_and_interval(self):
        self.scene = {"target": {"label": "这栋楼", "space": None}}
        turns = [dict(role="user", content="这个建筑里生成 5 只丧尸，每隔 45 秒增援一次，探索四间不同的办公室后停止"),
                 dict(role="assistant", content="你指的是哪座楼？", suggestions=["厚德楼①一层", "厚德楼②三层"])]
        correct = dict(format="dream.outbreak/v1", building="29", floor=3, count=5, seconds=45, goal=4)
        for bad in [dict(building="27"), dict(floor=1), dict(count=4), dict(seconds=60), dict(goal=3)]:
            with self.subTest(bad=bad):
                self.complete.reset_mock()
                self.complete.side_effect = [reply(dict(correct, **bad)), reply(correct)]
                result = await self.ask(builder.validate, text="我选第二个", history=turns)
                self.assertEqual(result[2], worldspec.outbreak("29", 3, 5, 45, 4))
                self.assertEqual(self.complete.await_count, 2)
        self.complete.side_effect = [reply(dict(correct, count=4))] * 2
        with self.assertRaisesRegex(ValueError, "count"):
            await self.ask(builder.validate, text="第二个", history=turns)
        fake = creation(dict(type="npc.spawn", group="fake", building="29", floor=3, name="感染者", count=5))
        self.complete.side_effect = [reply(fake), reply(correct)]
        result = await self.ask(builder.validate, text="第二个", history=turns)
        self.assertEqual(result[2], worldspec.outbreak("29", 3, 5, 45, 4))

    async def test_local_preview_resolves_this_building_and_retains_base_for_clock_edit(self):
        request = dict(text="玩家进入这个建筑时生成 5 名感染者，每隔 45 秒增援，探索 4 间办公室",
                       building="29", floor=3, model=False)
        plan, _ = await builder.preview(request, None)
        self.assertEqual(plan.world, worldspec.outbreak("29", 3, 5, 45, 4))
        changed, _ = await builder.preview(dict(request, text="周期改成 30 秒，其他都不要变", building="27", floor=1), plan)
        self.assertEqual(changed.world, worldspec.change_interval(plan.world, 30))
        self.complete.assert_not_awaited()

    async def test_offline_location_clarification_keeps_original_parameters(self):
        self.config = None
        self.scene = {"target": {"label": "外墙", "space": None}}
        text = "进厚德楼一层时生成四只丧尸，每六十秒增援一次，探索两个办公室"
        answer, suggestions, doc, clarify = await self.ask(builder.validate, text=text, with_intent=True)
        self.assertTrue(clarify)
        self.assertIsNone(doc)
        turns = [dict(role="user", content=text), dict(role="assistant", content=answer, suggestions=suggestions)]
        _, _, doc = await self.ask(builder.validate, text="第二个", history=turns)
        self.assertEqual(doc, worldspec.outbreak("29", 1, 4, 60, 2))
        result = await self.ask(builder.validate, text="把增援从60秒改为30秒", current=doc)
        self.assertEqual(result[2], worldspec.change_interval(doc, 30))
        self.complete.assert_not_awaited()

    async def test_offline_target_precedes_here_and_questions_never_create_drafts(self):
        self.config = None
        self.scene["target"] = dict(label="厚德楼①", space={"building": "29", "floor": 2})
        self.assertEqual((await self.ask(builder.validate, text="在这里放5只僵尸"))[2], worldspec.outbreak("29", 2))
        self.assertIsNone((await self.ask(builder.validate, text="感染者能追人吗？"))[2])
        with self.assertRaises(ValueError):
            await self.ask(builder.validate, text="一次生成11只感染者")
        self.complete.assert_not_awaited()

    def test_prompt_example_compiles_and_finishes(self):
        prompt = conversation._messages("给我一些灵感", [], None, self.scene)[0]["content"]
        start = prompt.index('{"sdk":"2"')
        example, _ = json.JSONDecoder().raw_decode(prompt, start)
        _, report = builder.validate(example)
        self.assertTrue(report["finished"])
        self.assertEqual(report["spawned"], 2)

    async def test_npc_voice_example_and_choice_responses_validate(self):
        self.scene["voiceEnabled"] = True
        prompt = conversation._messages("让向导开口", [], None, self.scene)[0]["content"]
        example, _ = json.JSONDecoder().raw_decode(prompt, prompt.index('{"sdk":"2"', prompt.index("配音示例。")))
        self.complete.return_value = reply(example, answer="走进一层，阿澄会问你要不要点灯。")
        _, _, script = await self.ask(builder.validate, text="让向导问我要不要点灯，选择点灯后鼓励我")
        enter, first, second = script["rules"]
        spawn, question, choices = enter["actions"]
        self.assertEqual((spawn["type"], question["type"], choices["type"]),
                         ("npc.spawn", "voice.say", "choices"))
        self.assertEqual(question["name"], spawn["name"])
        plan, _ = builder.validate(script)
        for option, branch in zip(choices["options"], (first, second)):
            self.assertEqual(branch["when"], "player.choice")
            self.assertEqual(branch["choice"], option["id"])
            self.assertEqual(branch["actions"][0]["voice"], question["voice"])
            lines = []
            events = [("building.enter", "27", 1, 1, None), ("player.choice", None, None, None, option["id"])]
            logic.dispatch(plan, logic.State(), events, 0, voices=lines)
            self.assertEqual(lines, [question, branch["actions"][0]])
        context = json.loads(self.complete.await_args.args[1][1]["content"])
        self.assertTrue(context["scene"]["voiceEnabled"])
        self.complete.assert_awaited_once()

    async def test_wand_voice_with_subtitles_keeps_model_and_resets_incompatible_near(self):
        self.scene.update(voiceEnabled=False, target=dict(object="月亮", kind="model"))
        self.scene["live"]["activatedNear"] = [dict(object="月亮", distance=4)]
        current = creation(MODEL)
        current["rules"].append(dict(NEAR, repeat=False))
        changed = creation(dict(MODEL, height=4, parts="keep"))
        changed["rules"].append(dict(NEAR, repeat=False, actions=[VOICE]))
        self.complete.return_value = dict(reply(changed, answer="走近四米时月亮会安慰你。当前仅显示字幕。"),
                                          near=["月亮"])
        answer, suggestions, script = await self.ask(builder.validate, current=current,
                                                    text="把它改成四米高，靠近时让它用女声安慰我")
        self.assertIn("字幕", answer)
        self.assertNotIn("已触发", answer)
        self.assertFalse(suggestions)
        self.assertEqual(script["rules"][0]["actions"][0]["parts"], MODEL["parts"])
        self.assertEqual(script["rules"][1]["actions"], [VOICE])
        prompt, request = self.complete.await_args.args[1]
        self.assertFalse(json.loads(request["content"])["scene"]["voiceEnabled"])
        self.assertIn("不能模仿或冒充真人", prompt["content"])
        self.assertNotIn("行走、播放声音", prompt["content"])
        self.complete.assert_awaited_once()

    async def test_near_voice_line_edit_warns_only_if_progress_is_preserved(self):
        self.scene["live"]["activatedNear"] = [dict(object="月亮", distance=4)]
        current = creation(MODEL)
        current["rules"].append(dict(NEAR, repeat=False, actions=[VOICE]))
        updated = deepcopy(current)
        updated["rules"][1]["actions"][0]["text"] = "抬头看看，我在呢。"
        self.complete.return_value = dict(reply(updated, answer="台词改好了。"), near=["月亮"])
        for editing, target, warn in [(False, {"object": "月亮"}, True), (True, {"object": "月亮"}, False),
                                      (False, {"label": "新地点"}, False)]:
            with self.subTest(editing=editing, target=target):
                self.scene.update(editingDraft=editing, target=target)
                answer, suggestions, _ = await self.ask(builder.validate, current=current, text="说得简短点")
                self.assertEqual("已触发" in answer, warn)
                self.assertEqual(bool(suggestions), warn)

    async def test_narration_and_timer_repair_static_line(self):
        talking = creation(dict(VOICE, name="旁白", voice="elder", text="新的一天开始了。"),
                           dict(type="timer.start", timer="提醒", seconds=5))
        talking["vars"]["星光"] = 2
        talking["rules"].append(dict(when="timer", timer="提醒", actions=[dict(VOICE, voice="child")]))
        invalid = deepcopy(talking)
        invalid["rules"][1]["actions"][0]["text"] = "已经收到{星光}束星光。"
        self.complete.side_effect = [reply(invalid), reply(talking)]
        result = await self.ask(builder.validate, text="先给一句长者旁白，五秒后让月亮用童声安慰我")
        self.assertEqual(result[2], talking)
        self.assertEqual(self.complete.await_count, 2)
        plan, _ = builder.validate(result[2])
        state, lines = logic.State(), []
        logic.dispatch(plan, state, [("room.start", None, None, None, None)], 0, voices=lines)
        logic.dispatch(plan, state, [], 4, voices=lines)
        self.assertEqual([a["voice"] for a in lines], ["elder"])
        logic.dispatch(plan, state, [], 5, voices=lines)
        self.assertEqual([a["voice"] for a in lines], ["elder", "child"])

    async def test_model_few_shot_is_a_valid_complete_reply(self):
        prompt = conversation._messages("造一盏灯", [], None, self.scene)[0]["content"]
        example, _ = json.JSONDecoder().raw_decode(prompt, prompt.index('{"answer":', prompt.index("造物示例。")))
        self.complete.return_value = example
        result = await self.ask(builder.validate, text="在前面做一盏飘浮的水母灯，靠近四米内让校园下星雨")
        start, near = result[2]["rules"]
        self.assertEqual(start["actions"][0]["kind"], "model")
        self.assertEqual(start["actions"][0]["name"], "潮汐水母灯")
        self.assertNotIn("yaw", start["actions"][0])
        self.assertEqual(start["actions"][0]["id"], near["object"])
        self.assertEqual((near["when"], near["distance"]), ("object.near", 4))
        self.complete.assert_awaited_once()

    async def test_transformation_retains_id_updates_display_and_warns_about_spent_near(self):
        rocket = dict(MODEL, id="火箭", name="火箭", origin="fountain", yaw=180, motion="none")
        current = dict(creation(rocket), title="火箭发射")
        current["rules"].append(dict(when="object.near", object="火箭", distance=5,
                                     actions=[dict(type="ui.broadcast", text="准备发射")]))
        rt = runtime.RoomRuntime()
        rt.activate(builder.validate(current)[0], [])
        rt.tick()
        center = [rt.snapshot()["props"][0][k] for k in "xyz"]
        rt.enqueue("player.move", 1, center)
        self.assertEqual(rt.tick(), ["准备发射"])
        self.scene["target"] = dict(object="火箭", kind="model")
        self.scene["live"]["activatedNear"] = [dict(object="火箭", distance=5)]
        cat = dict(rocket, name="招财猫", parts=[
            dict(shape="sphere", at=[0, 1, 0], size=[2, 1.8, 1.8], color="#FFFAEE"),
            dict(shape="cone", at=[.62, 1.8, 0], size=[.56, .65, .45], color="#FDAAA2", radial=2),
            dict(shape="torus", at=[0, .7, .86], size=[.4, .4, .16], color="#E2A125", finish="metal")])
        changed = dict(creation(cat), title="招财猫送福")
        changed["rules"].append(dict(current["rules"][1], actions=[dict(type="ui.broadcast", text="招财进宝")]))
        self.complete.return_value = dict(reply(changed, answer="发布后，创美泉会出现一只朝向三拱内院的招财猫。"),
                                          show=["火箭"])
        answer, suggestions, script = await self.ask(builder.validate, current=current, text="把火箭变成招财猫")
        prompt, request = self.complete.await_args.args[1]
        self.assertIn("activatedNear", prompt["content"])
        self.assertIn("yaw=180", prompt["content"])
        self.assertEqual(json.loads(request["content"])["scene"]["live"], self.scene["live"])
        self.assertIn("已触发", answer)
        self.assertIn("每次靠近", suggestions[-1])
        edited = builder.validate(script)[0]
        self.assertTrue(rt.compatible(edited))
        rt.activate(edited, [])
        rt.tick()
        prop = rt.snapshot()["props"][0]
        self.assertEqual((prop["id"], prop["name"], prop["yaw"]), ("火箭", "招财猫", 180))
        self.assertEqual(rt.snapshot()["title"], "招财猫送福")
        self.assertEqual(prop["parts"], cat["parts"])
        outside = [center[0] + 6, *center[1:]]
        for pos in (outside, center):
            rt.enqueue("player.move", 1, pos)
            self.assertFalse(rt.tick())

        repeated = deepcopy(changed)
        repeated["rules"][1]["repeat"] = True
        self.complete.return_value = dict(reply(repeated, answer="发布后，走出五米范围再回来就能再次看到祝福。"),
                                          near=["火箭"])
        answer, _, script = await self.ask(builder.validate, current=changed, text=suggestions[-1])
        self.assertNotIn("不会重播", answer)
        rt.activate(builder.validate(script)[0], [])
        rt.tick()
        for _ in range(2):
            rt.enqueue("player.move", 1, outside)
            rt.tick()
            rt.enqueue("player.move", 1, center)
            self.assertEqual(rt.tick(), ["招财进宝"])

    async def test_model_faces_owner_by_default_and_both_prop_kinds_have_display_names(self):
        script = creation(dict(MODEL, name="满月", origin="here"), dict(PROP, name="气泡摆件"))
        self.complete.return_value = dict(reply(script), show=["月亮", "雕塑"])
        result = await self.ask(builder.validate, text="前面放一轮满月，创美泉再加个气泡摆件")
        plan = builder.validate(result[2])[0]
        rt = runtime.RoomRuntime()
        rt.activate(plan, [], placements={("月亮", "here"): (0, 0, 0, 0)})
        rt.tick()
        moon, prop = rt.snapshot()["props"]
        self.assertEqual((moon["name"], prop["name"]), ("满月", "气泡摆件"))
        self.assertEqual(abs(moon["yaw"]), 180)
        prompt = self.complete.await_args.args[1][0]["content"]
        for instruction in ("省略 yaw", "yaw=90 正东", "yaw=-90 正西", "默认直立", "倒置写 rotate:[180,0,0]"):
            self.assertIn(instruction, prompt)

    async def test_model_promises_match_actual_startup_and_near_rule(self):
        ready = creation(MODEL)
        ready["rules"].append(NEAR)
        valid = dict(reply(ready), show=["月亮"], near=["月亮"])
        placeholder = creation(dict(type="ui.broadcast", text="浮月已经出现"))
        removed = creation(MODEL, dict(type="object.remove", id="月亮"))
        gated = creation(MODEL)
        gated["rules"][0]["when"] = "player.death"
        for wrong in [None, placeholder, removed, gated, creation(PROP), creation(MODEL)]:
            with self.subTest(wrong=wrong):
                self.complete.reset_mock()
                self.complete.side_effect = [dict(valid, script=wrong), valid]
                draft = await self.ask(builder.validate, text="做一轮浮月，靠近它就告诉大家月光洒向广场")
                self.assertEqual(draft[2], ready)
                self.assertEqual(self.complete.await_count, 2)
                self.assertNotIn("show", draft[2])
                self.assertNotIn("near", draft[2])

    async def test_model_keep_resolves_only_same_id_and_preserves_other_rules_and_props(self):
        current = creation(PROP, MODEL)
        current["rules"].append(NEAR)
        original = deepcopy(current)
        self.scene["target"] = dict(object="月亮", kind="model")
        candidate = creation(PROP, dict(MODEL, height=4, parts="keep"))
        candidate["rules"].append(NEAR)
        self.complete.return_value = dict(reply(candidate), show=["月亮"], near=["月亮"])
        _, _, script = await self.ask(builder.validate, text="把它升到四米高，保留其他设置", current=current)
        expected = deepcopy(current)
        expected["rules"][0]["actions"][1]["height"] = 4
        self.assertEqual(script, expected)
        self.assertEqual(current, original)
        self.assertEqual(candidate["rules"][0]["actions"][1]["parts"], "keep")
        self.assertIsNot(script["rules"][0]["actions"][1]["parts"], MODEL["parts"])
        self.complete.assert_awaited_once()

    async def test_keep_multiple_versions_requires_unique_parts_and_repair(self):
        unique = creation(MODEL, dict(MODEL, height=3))
        ambiguous = creation(MODEL, dict(MODEL, parts=[dict(MODEL["parts"][0], color="#FA8D3A")]))
        shorthand = reply(creation(dict(MODEL, parts="keep")))
        self.complete.return_value = shorthand
        self.assertEqual((await self.ask(builder.validate, current=unique))[2], creation(MODEL))
        self.complete.assert_awaited_once()
        for base in [None, creation(PROP), creation(dict(MODEL, id="星星")), ambiguous]:
            with self.subTest(base=base):
                self.complete.reset_mock()
                self.complete.side_effect = [shorthand, reply(creation(MODEL))]
                self.assertEqual((await self.ask(builder.validate, current=base))[2], creation(MODEL))
                self.assertEqual(self.complete.await_count, 2)
                self.assertIn("keep", self.complete.await_args.args[1][-1]["content"])

    async def test_draft_size_is_measured_after_keep_in_compact_utf8(self):
        current = creation(dict(MODEL, parts=MODEL["parts"] * 32))
        shorthand = creation(*[dict(MODEL, parts="keep") for _ in range(8)])
        shorthand["rules"] *= 3
        self.assertLess(len(conversation._json(shorthand).encode()), 48 * 1024)
        self.complete.side_effect = [reply(shorthand), reply(current)]
        self.assertEqual((await self.ask(builder.validate, current=current))[2], current)
        self.assertIn("48 KiB", self.complete.await_args.args[1][-1]["content"])
        for n in (48 * 1024, 48 * 1024 + 1):
            draft = {"title": "灯"}
            draft["title"] += "A" * (n - len(conversation._json(draft).encode()))
            if n == 48 * 1024:
                self.assertEqual(conversation._parse(reply(draft), Mock())[2], draft)
            else:
                with self.assertRaisesRegex(ValueError, "48 KiB"):
                    conversation._parse(reply(draft), Mock())

    async def test_model_claims_cannot_smuggle_unknown_fields_or_change_valid_gameplay(self):
        old = creation(dict(type="objective", text="寻找雕塑的故事"))
        self.complete.return_value = reply(old)
        self.assertEqual((await self.ask(builder.validate, text="创建一条关于雕塑的故事任务"))[2], old)
        for extra in [dict(near="月亮"), dict(show=[{}]), dict(show=["a"]*9), dict(show=[], publish=True)]:
            self.complete.return_value = dict(reply(old), **extra)
            with self.assertRaises(ValueError):
                await self.ask(builder.validate)
        self.complete.side_effect = [reply(old), reply(creation(MODEL))]
        result = await self.ask(builder.validate, text="请在这里创建一个月亮的三维模型")
        self.assertEqual(result[2], creation(MODEL))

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
        self.assertNotIn("points", json.dumps({k: v for k, v in context.items() if k != "capabilities"}))
        self.assertEqual(context["capabilities"]["actions"].keys(), logic.ACTIONS.keys())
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

    async def test_regenerate_malformed_json_once_without_echo_or_third_attempt(self):
        bad = provider.OutputError("格式无效")
        fixed = creation(dict(type="atmosphere", light="night", weather="rain"))
        self.complete.side_effect = [bad, reply(fixed)]
        progress = AsyncMock()
        result = await self.ask(builder.validate, progress=progress)
        self.assertEqual(result[2], fixed)
        self.assertEqual(progress.await_args_list, [call("request"), call("regenerate"), call("repaired")])
        first, second = [c.args[1] for c in self.complete.await_args_list]
        self.assertEqual(first, second[:-1])
        self.assertNotIn("格式无效", second[-1]["content"])
        for followup in (bad, reply({"sdk": "2"})):
            self.complete.reset_mock()
            self.complete.side_effect = [bad, followup]
            with self.assertRaises(ValueError):
                await self.ask(builder.validate)
            self.assertEqual(self.complete.await_count, 2)

    async def test_do_not_retry_service_failures(self):
        self.complete.side_effect = provider.ModelError("模型请求频繁")
        progress = AsyncMock()
        with self.assertRaises(provider.ModelError):
            await self.ask(Mock(), progress=progress)
        self.complete.assert_awaited_once()
        progress.assert_awaited_once_with("request")
