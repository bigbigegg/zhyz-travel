"""Closed model schema, per-room geometry budget and SDK 2 proximity dispatch."""
import json
import math
import unittest

from server.extensions import logic

PART = dict(shape="box", at=[0, 0, 0], size=[1, 1, 1], color="#ac78DF")
MODEL = dict(type="object.create", id="星门", kind="model", height=5, origin="here", parts=[PART])
START = ("room.start", None, None, None, None)
ADD = dict(type="add", var="星", value=1)


def compile_props(*actions, rules=()):
    start = dict(when="room.start", actions=list(actions))
    return logic.compile_script(dict(sdk="2", title="星门", vars={"星": 0}, rules=[start, *rules]))


class ModelTests(unittest.TestCase):
    def test_overhead_reports_highest_deck_and_does_not_move_creation(self):
        ramp = dict(type="terrain.create", id="坡", shape="ramp", origin="here",
                    direction="forward", length=24, width=5, rise=8, material="glass")
        deck = dict(ramp, id="岛", shape="island", origin="坡", length=12, width=12, rise=0)
        plan = compile_props(ramp, deck, MODEL, dict(MODEL, id="飞碟", offset=[3, 0, 23]),
                             dict(MODEL, id="侧面", offset=[7, 0, 23]),
                             dict(MODEL, id="岛上", offset=[0, 8, 23]))
        state = logic.State()
        logic.dispatch(plan, state, [START], 0)
        self.assertEqual(logic.snapshot(plan, state, 0)["overhead"], [
            dict(object="星门", platform="坡", lift=4),
            dict(object="飞碟", platform="岛", lift=9)])
        self.assertEqual(state.props["飞碟"]["y"], 0)

    def test_defaults_materials_and_isolated_snapshots(self):
        shapes = ["box", "sphere", "cylinder", "cone", "torus", "diamond"]
        finishes = ["matte", "metal", "glow", "glass"]
        parts = [dict(PART, shape=s, at=[-100, .5, 100], size=[.01, 100, 4],
                      rotate=[-360, 90.5, 360], finish=finishes[i % 4], radial=2)
                 for i, s in enumerate(shapes)]
        plan = compile_props(MODEL, dict(MODEL, id="星星", parts=parts, origin="fountain", height=.2,
                                         bubbles=True, yaw=-360, motion="floatSpin", offset=[1, 2, 3]))
        parts[0]["at"][0] = 123
        state = logic.State()
        logic.dispatch(plan, state, [START], 0)
        gate, star = logic.snapshot(plan, state, 0)["props"]
        self.assertEqual(gate, dict(id="星门", kind="model", x=0, y=0, z=8, height=5,
                                    bubbles=False, yaw=0, motion="none", parts=[PART]))
        self.assertEqual((star["x"], star["y"], star["z"]), (-93, 2.175, -179))
        self.assertEqual((star["motion"], star["yaw"], star["bubbles"]), ("floatSpin", -360, True))
        self.assertEqual(star["parts"][0]["at"][0], -100)
        saved = state.copy()
        star["parts"][0]["at"][0] = 99
        saved.props["星星"]["parts"][0]["size"][0] = 98
        state.props["星星"]["parts"][0]["rotate"][0] = 97
        current = state.props["星星"]["parts"][0]
        self.assertEqual((current["at"][0], current["size"][0]), (-100, .01))
        self.assertEqual(plan.actions[0, 1]["parts"][0]["rotate"][0], -360)
        self.assertEqual(saved.props["星星"]["parts"][0]["rotate"][0], -360)
        json.dumps(logic.snapshot(plan, state, 0), allow_nan=False)

    def test_model_and_part_fields(self):
        for change in (dict(height=.19), dict(height=40.1), dict(height=True), dict(height=math.nan),
                       dict(parts=[]), dict(parts="model"), dict(parts=[None]), dict(parts=[PART]*33),
                       dict(yaw=361), dict(yaw=-360.1), dict(yaw=math.inf), dict(yaw=10**600),
                       dict(motion="fly"), dict(origin="offsite"), dict(offset=[0, 101, 0]),
                       dict(offset=[0, False, 0]), dict(bubbles=1), dict(texture="file")):
            with self.subTest(change=change), self.assertRaises(ValueError):
                compile_props(dict(MODEL, **change))
        for change in (dict(at=[0, -101, 0]), dict(at=[0, 0]), dict(at=[1, math.nan, 2]),
                       dict(at=(0, 0, 0)), dict(size=[1, 0, 1]), dict(size=[.009, 2, 3]),
                       dict(size=[1, False, 1]), dict(size=[1, 1, 101]), dict(shape=[]),
                       dict(shape="mesh"), dict(finish="mirror"), dict(rotate=[0, 361, 0]),
                       dict(rotate=[1, 0, math.inf]), dict(radial=True), dict(radial=0),
                       dict(radial=17), dict(radial=3.5), dict(color="#abcd"), dict(color="#123xyz"),
                       dict(color=None), dict(url="external")):
            with self.subTest(change=change), self.assertRaises(ValueError):
                compile_props(dict(MODEL, parts=[dict(PART, **change)]))
        for obj in (MODEL, PART):
            for key in obj:
                item = obj.copy()
                del item[key]
                with self.subTest(key=key), self.assertRaises(ValueError):
                    compile_props(item if obj is MODEL else dict(MODEL, parts=[item]))

    def test_budget_counts_largest_per_id(self):
        many = dict(MODEL, parts=[dict(PART, radial=16)]*4)
        three = [many, dict(many, id="b"), dict(many, id="c")]
        plan = compile_props(*three, MODEL, many)
        self.assertEqual(logic.simulate(plan)["fired"], 1)
        compile_props(dict(MODEL, parts=[PART]*32))
        with self.assertRaisesRegex(ValueError, "64"):
            compile_props(dict(MODEL, parts=many["parts"]+[PART]))
        with self.assertRaisesRegex(ValueError, "192"):
            compile_props(*three, MODEL, dict(MODEL, id="d"))

    def test_preserved_placement_and_world_bounds(self):
        target = dict(type="object.create", id="地标", kind="poop", origin="target",
                      offset=[1, .5, -2], height=5, bubbles=True)
        plan = compile_props(dict(MODEL, offset=[-1, 1, 4]), target)
        placements = {("星门", "here"): (1, 2, 3, math.pi/2), ("地标", "target"): (4, 5, 6, 0)}
        logic.simulate(plan, target=None, placements=placements)
        state = logic.State(placements=placements)
        logic.dispatch(plan, state, [START], 0)
        self.assertEqual([[round(p[k], 4) for k in "xyz"] for p in state.props.values()],
                         [[8, 3, 7], [5, 5.5, 4]])
        state.copy().placements.clear()
        self.assertEqual(len(state.placements), 2)
        floating = compile_props(dict(MODEL, height=40, motion="float", origin="target"))
        logic.simulate(floating, target=(6319, 609, 0, 0))
        for target in ((6320, 0, 0, 0), (0, 0, -6320, 0), (0, 610, 0, 0), (0, -656, 0, 0)):
            with self.subTest(target=target), self.assertRaises(ValueError):
                logic.simulate(floating, target=target)

    def test_shape_reload_only_refreshes_live_unambiguous_ids(self):
        old = compile_props(MODEL)
        new = compile_props(dict(MODEL, yaw=45, motion="spin", height=2.5, bubbles=True,
                                 parts=[dict(PART, color="#123abc")]))
        self.assertTrue(old.compatible(new))
        self.assertTrue(new.compatible(compile_props(dict(type="object.create", id="星门", kind="poop",
                                                         origin="here", height=3, bubbles=False))))
        for change in (dict(origin="fountain"), dict(id="新门"), dict(offset=[1, 0, 0])):
            self.assertFalse(old.compatible(compile_props(dict(MODEL, **change))))
        self.assertFalse(compile_props(MODEL, MODEL).compatible(compile_props(MODEL, dict(MODEL, height=6))))
        state = logic.State()
        logic.dispatch(old, state, [START], 0)
        logic.refresh_props(new, state)
        self.assertEqual(state.props["星门"]["height"], 2.5)
        logic.refresh_props(compile_props(MODEL, MODEL), state)
        self.assertEqual(state.props["星门"]["height"], 2.5)
        state.props.clear()
        logic.refresh_props(old, state)
        self.assertFalse(state.props)

    def test_dormant_placements_and_private_tick_updates(self):
        change = dict(when="player.death", actions=[dict(MODEL, origin="target", height=40)])
        plan = compile_props(MODEL, rules=[dict(change, **{"if": [dict(var="星", op=">", value=10)]})])
        with self.assertRaises(ValueError):
            logic.simulate(plan, target=(0, 650, 0, 0))
        logic.simulate(plan, target=None, placements={("星门", "target"): (0, 10, 0, 0)})
        plan = compile_props(MODEL, rules=[change])
        state = logic.State(target=(0, 10, 0, 0))
        logic.dispatch(plan, state, [START], 0)
        trial = state.copy(for_tick=True)
        logic.dispatch(plan, trial, [("player.death", None, None, None, None)], 1)
        self.assertEqual(state.props["星门"]["height"], 5)
        self.assertEqual(trial.props["星门"]["height"], 40)

    def test_unreachable_near_cycles_need_an_independent_spawn(self):
        spawn = dict(when="object.near", object="星门", distance=3, actions=[MODEL])
        with self.assertRaisesRegex(ValueError, "循环"):
            compile_props(ADD, rules=[spawn])
        pair = [dict(spawn, object="月门"), dict(spawn, actions=[dict(MODEL, id="月门")])]
        with self.assertRaisesRegex(ValueError, "循环"):
            compile_props(ADD, rules=pair)
        compile_props(MODEL, rules=pair)

    def test_object_near_dispatch(self):
        near = dict(when="object.near", object="星门", distance=30, actions=[ADD])
        plan = compile_props(MODEL, rules=[near, dict(near, distance=1, repeat=True),
                                           dict(near, actions=[dict(type="ui.broadcast", text="星{星}")])])
        self.assertEqual(plan.near, (("星门", 30), ("星门", 1)))
        state = logic.State()
        far, close = [("object.near", None, None, None, key) for key in plan.near]
        logic.dispatch(plan, state, [far, START, close, close], 0)
        self.assertEqual(state.vars["星"], 2)
        self.assertEqual(logic.dispatch(plan, state, [far, far], 0), ["星3"])
        self.assertEqual(logic.simulate(plan)["fired"], 3)
        for change in (dict(object="未创建"), dict(object=1), dict(distance=False), dict(distance=0),
                       dict(distance=31), dict(distance=1.5), dict(distance=math.nan), dict(radius=8)):
            with self.subTest(change=change), self.assertRaises(ValueError):
                compile_props(MODEL, rules=[dict(near, **change)])
