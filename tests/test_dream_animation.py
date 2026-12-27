"""Joint tracks stay local to an authored prop and follow the room clock."""
import copy
import unittest

from server.extensions import builder, compose, logic, runtime


def sculpture():
    return dict(type="object.create", id="起重机", kind="model", height=2, origin="here",
                parts=[dict(shape="box",at=[0,1,0],size=[1,2,1],color="#1188ff",joint="架"),
                       dict(shape="box",at=[1,2,0],size=[2,.1,.1],color="#eebb22",joint="杆")],
                animation=dict(seconds=2, tracks=[
                    dict(id="杆",parent="架",pivot=[0,2,0],keys=[[0,0,0,0],[1,0,0,30]]),
                    dict(id="架",pivot=[0,0,0],keys=[[0,0,0,0],[1,0,60,0]])]))


def script(action):
    return dict(sdk="2",title="港口",vars={},rules=[dict(when="room.start",actions=[action])])


class AnimationTests(unittest.TestCase):
    def test_snapshot_delayed_join_pause_and_migration(self):
        action = sculpture()
        plan, _ = builder.validate(script(action))
        state = logic.State()
        logic.dispatch(plan,state,[("room.start",None,None,None,None)],10)
        prop = logic.snapshot(plan,state,11.25)["props"][0]
        self.assertNotIn("_start",prop)
        self.assertEqual(prop["elapsedMs"],1250)
        prop["animation"]["tracks"][0]["keys"][0][1] = 80
        runtime.RoomRuntime._shift(state,20)
        saved = state.copy()
        self.assertEqual(logic.snapshot(plan,state,32)["props"][0]["elapsedMs"],2000)
        self.assertEqual(saved.props["起重机"]["animation"],action["animation"])
        action = copy.deepcopy(action)
        action["parts"][0]["color"] = "#ee3311"
        recolor,_ = builder.validate(script(action))
        logic.migrate(plan,recolor,state,33)
        self.assertEqual(logic.snapshot(recolor,state,33)["props"][0]["elapsedMs"],3000)
        clip = dict(action["animation"],seconds=4,loop=False)
        edit = dict(format="dream.compose/v1",ops=[dict(op="update",rule=0,action=0,set=dict(animation=clip))])
        changed,_ = builder.validate(compose.expand(edit,recolor.script))
        logic.migrate(recolor,changed,state,34)
        view = logic.snapshot(changed,state,34)["props"][0]
        self.assertEqual(view["elapsedMs"],0)
        self.assertEqual(view["animation"],clip)
        self.assertTrue("loop" not in saved.props["起重机"]["animation"])

    def test_bad_hierarchy_or_clock_is_rejected(self):
        for update in [dict(parent="杆"),dict(parent="无"),dict(id="架"),dict(keys=[]),
                       dict(keys=[[0,0,0,0],[0,0,1,2]]),dict(keys=[[0,0,0,0],[1,0,0,361]]),
                       dict(keys=[[0,0,0,0],[2,0,1,2]]),dict(keys=[[0,0,0,0],[1,0,float("inf"),2]]),
                       dict(pivot=[0,100,0])]:
            action = sculpture()
            action["animation"]["tracks"][0].update(update)
            with self.subTest(update=update), self.assertRaises(ValueError):
                logic.compile_script(script(action))
        for update in (dict(loop=1),dict(seconds=.01),dict(tracks=[])):
            action = sculpture()
            action["animation"].update(update)
            with self.assertRaises(ValueError):
                logic.compile_script(script(action))
        for update in (dict(motion="walk"),dict(parts=[dict(sculpture()["parts"][1],joint="未知")])):
            with self.assertRaises(ValueError):
                logic.compile_script(script(dict(sculpture(),**update)))

    def test_motion_followup_does_not_duplicate_model(self):
        from server.extensions import conversation
        doc = script(sculpture())
        for text in ["让它抬臂再放下", "改成暂停一下再摆动", "让它招手再摆手"]:
            self.assertEqual(conversation.prop_intent(text,doc,{})[0], "edit")
        self.assertEqual(conversation.prop_intent("在旁边再放一个",doc,{})[0],"add")

    def test_ensemble_references_and_delay_edits(self):
        from server.extensions import conversation
        first = dict(sculpture(), name="纸机器人")
        first["animation"].pop("seconds")
        first["animation"].update(beats=8, bpm=120)
        draft = script(first)
        for i in (1, 2):
            draft["rules"][0]["actions"].append(dict(
                first, id=f"复制{i}", offset=[i*3, 0, 0], parts={"from": first["id"]},
                animation={"from": first["id"], "delay": i*.5}))
        reply = dict(answer="三个机器人依次跳舞", suggestions=[], script=draft)
        _, _, expanded, _ = conversation._parse(
            reply, builder.validate, text="在我面前放三个机器人，依次跳舞")
        models = list(conversation._models(expanded))
        self.assertEqual([m["animation"].get("delay", 0) for m in models], [0, .5, 1])
        self.assertIsNot(models[0]["animation"]["tracks"], models[1]["animation"]["tracks"])
        self.assertIsNot(models[0]["parts"], models[1]["parts"])
        self.assertEqual(draft["rules"][0]["actions"][1]["parts"], {"from": first["id"]})
        plan, _ = builder.validate(expanded)
        state = logic.State()
        logic.dispatch(plan, state, [("room.start", None, None, None, None)], 7)
        update = dict(format="dream.compose/v1", ops=[
            dict(op="update", rule=0, action=1, set={"animation": {"from": "复制1", "delay": .7}})])
        changed = conversation._restore_parts(compose.expand(update, expanded), expanded)
        edited, _ = builder.validate(changed)
        logic.migrate(plan, edited, state, 8)
        props = logic.snapshot(edited, state, 9)["props"]
        self.assertEqual([p["elapsedMs"] for p in props], [2000]*3)
        self.assertEqual(state.props["复制1"]["animation"]["delay"], .7)
        with self.assertRaises(ValueError):
            conversation._parse(reply, builder.validate, text="在我面前放三个机器人NPC")
        for ref in ({"from": "未定义"}, {"from": "复制2"}, {"from": first["id"], "parts": []}):
            draft["rules"][0]["actions"][1]["parts"] = ref
            with self.assertRaises(ValueError):
                conversation._restore_parts(draft, None)

    def test_track_limits_and_blend(self):
        action = sculpture()
        track = action["animation"]["tracks"][0]
        track.update(limits=[[0, 0], [0, 0], [-30, 60]],
                     blend=[[0, 0, 0, 0], [.5, 0, 0, 60]])
        builder.validate(script(action))
        for update in (dict(limits=[[0, 1]]), dict(limits=[[0, 0], [2, 1], [0, 60]]),
                       dict(limits=[[0, 0], [0, 0], [0, 35]]), dict(blend=[]),
                       dict(blend=[[0, 0, 0, 0], [1.2, 0, 0, 60]]),
                       dict(blend=[[0, 0, 0, 0], [0, 0, 0, 61]])):
            bad = copy.deepcopy(action)
            bad["animation"]["tracks"][0].update(update)
            with self.subTest(update=update), self.assertRaises(ValueError):
                builder.validate(script(bad))
        action["animation"]["tracks"].pop()
        action["parts"].pop(0)
        track.pop("parent")
        track["blend"][1] = [.5, 0, 0, -30]
        with self.assertRaisesRegex(ValueError, "改变角度"):
            builder.validate(script(action))

    def test_tempo_requires_one_unambiguous_timebase(self):
        for fields in ({}, dict(bpm=120), dict(beats=4), dict(seconds=2, bpm=120, beats=4),
                       dict(beats=128, bpm=30), dict(beats=1, bpm=300), dict(beats=8, bpm=True),
                       dict(beats=4, bpm=301), dict(seconds=2, delay=-1), dict(seconds=2, delay=61)):
            action = sculpture()
            action["animation"] = dict(fields, tracks=action["animation"]["tracks"])
            with self.subTest(fields=fields), self.assertRaises(ValueError):
                builder.validate(script(action))
