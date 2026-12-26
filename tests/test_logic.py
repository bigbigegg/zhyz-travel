"""Offline SDK 2 verification. No server, model or persistent state required."""
import json
import math
import unittest
from types import SimpleNamespace
from unittest.mock import patch

from server.extensions import logic, runtime, world


def script(*rules):
    return {"sdk": "2", "title": "寻星", "vars": {"星": 0}, "rules": list(rules)}


def rule(event, *actions, **kwargs):
    return dict(when=event, actions=list(actions), **kwargs)


def event(kind, key=None):
    return kind, None, None, None, key


def spawn(group, count, **options):
    return dict(type="npc.spawn", group=group, building="27", floor=1, count=count, **options)


def start(*actions):
    return rule("room.start", *actions)


ADD = dict(type="add", var="星", value=1)
SAY = dict(type="ui.broadcast", text="找到{星}颗星")
TIMER = dict(type="timer.start", timer="wait", seconds=3)
START = event("room.start")
OPTIONS = dict(type="choices", options=[dict(id="点亮", text="点亮星空"), dict(id="走", text="离开")])
BRIDGE = dict(type="terrain.create", id="桥", shape="bridge", origin="here", direction="forward",
              length=12, width=4, rise=0, material="glass")
PROP = dict(type="object.create", id="雕塑", kind="poop", height=5, bubbles=True, origin="here")


class LogicTests(unittest.TestCase):
    def test_prop_anchors_copy_overwrite_and_remove(self):
        plan = logic.compile_script(script(
            start(PROP, dict(PROP, id="泉", origin="fountain"), dict(PROP, id="指向", origin="target")),
            rule("player.enter", dict(PROP, bubbles=False, height=6)),
            rule("player.leave", dict(type="object.remove", id="雕塑"))))
        self.assertTrue(plan.uses_target)
        self.assertIn("雕塑", plan.here_ids)
        state = logic.State(anchor=(10, 2, 20, math.pi / 2), target=(-12, 1.25, 45, .2))
        logic.dispatch(plan, state, [START], 0)
        saved = state.copy()
        here, fountain, target = logic.snapshot(plan, state, 0)["props"]
        self.assertEqual(here, dict(id="雕塑", kind="poop", height=5, bubbles=True, x=18, y=2, z=20))
        self.assertEqual(tuple(fountain[k] for k in "xyz"), (-94, .175, -182))
        self.assertEqual(tuple(target[k] for k in "xyz"), state.target[:3])
        here["height"] = 7
        saved.props["雕塑"]["height"] = 8
        self.assertEqual(state.props["雕塑"]["height"], 5)
        logic.dispatch(plan, state, [event("player.enter")], 1)
        self.assertEqual(len(state.props), 3)
        self.assertFalse(state.props["雕塑"]["bubbles"])
        self.assertEqual(state.props["雕塑"]["height"], 6)
        logic.dispatch(plan, state, [event("player.leave")], 2)
        self.assertEqual(set(state.props), {"泉", "指向"})

    def test_prop_limits_and_strict_schema(self):
        for change in [dict(id=""), dict(kind="model"), dict(origin="elsewhere"), dict(height=0),
                       dict(height=13), dict(height=5.1), dict(height=True), dict(bubbles=1),
                       dict(x=10), dict(url="external"), dict(type="object.remove")]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                logic.compile_script(script(start(dict(PROP, **change))))
        with self.assertRaises(ValueError):
            logic.compile_script(script(*(start(dict(PROP, id=str(n))) for n in range(9))))
        with self.assertRaises(ValueError):
            logic.simulate(logic.compile_script(script(start(PROP))), anchor=(0, 0, 6394, 0))
        with self.assertRaises(ValueError):
            logic.simulate(logic.compile_script(script(start(dict(PROP, origin="target")))), target=None)

    def test_forward_continues_parent_direction_instead_of_player_yaw(self):
        ramp = dict(BRIDGE, id="云梯", origin="target", shape="ramp", rise=4)
        deck = dict(BRIDGE, origin="云梯")
        plan = logic.compile_script(script(start(ramp, deck)))
        anchor = (10, 3, 20, 0)
        target = (2, 4, 6, math.atan2(.6, .8))
        state = logic.State(anchor=anchor, target=target)
        logic.dispatch(plan, state, [START], 0)
        bridge = state.terrain["桥"]
        self.assertAlmostEqual(bridge["dx"], .6)
        self.assertAlmostEqual(bridge["dz"], .8)
        self.assertAlmostEqual(bridge["x"], 2 + 12*.6)
        self.assertAlmostEqual(bridge["z"], 6 + 12*.8)
        self.assertEqual(bridge["y"], 8)
        for invalid in (None, (0, 0, 6399, 0)):
            with self.subTest(target=invalid), self.assertRaises(ValueError):
                logic.simulate(plan, anchor=anchor, target=invalid)

    def test_terrain_placement_copy_and_removal(self):
        ramp = dict(BRIDGE, id="坡", shape="ramp", material="stone", origin="桥", direction="north", rise=4)
        island = dict(BRIDGE, id="岛", shape="island", material="grass", origin="坡", direction="west")
        plan = logic.compile_script(script(
            start(BRIDGE, ramp, island),
            rule("player.enter", dict(BRIDGE, material="ice", direction="south")),
            rule("player.leave", dict(type="terrain.remove", id="桥"))))
        state = logic.State(anchor=(10, 5, 20, math.pi / 2))
        logic.dispatch(plan, state, [START], 0)
        snapshot = json.loads(json.dumps(logic.snapshot(plan, state, 0)))
        bridge, slope, platform = snapshot["terrain"]
        self.assertEqual(set(bridge), {"id", "shape", "material", "x", "y", "z", "dx", "dz", "length", "width", "rise"})
        self.assertAlmostEqual(bridge["dx"], 1)
        self.assertAlmostEqual(bridge["dz"], 0)
        self.assertEqual((slope["x"], slope["y"], slope["z"]), (22, 5, 20))
        self.assertEqual((platform["x"], platform["y"], platform["z"]), (22, 9, 8))
        self.assertEqual((platform["dx"], platform["dz"]), (-1, 0))
        copy = state.copy()
        copy.terrain["坡"]["x"] = 0
        self.assertEqual(state.terrain["坡"]["x"], 22)
        self.assertEqual(copy.anchor, state.anchor)
        logic.dispatch(plan, state, [event("player.enter")], 1)
        self.assertEqual(len(state.terrain), 3)
        self.assertEqual(state.terrain["桥"]["material"], "ice")
        self.assertEqual(state.terrain["岛"], platform)
        logic.dispatch(plan, state, [event("player.leave")], 2)
        self.assertEqual(set(state.terrain), {"坡", "岛"})
        self.assertEqual(copy.terrain["桥"], bridge)

    def test_terrain_caps_and_missing_references(self):
        for change in [dict(id="here"), dict(origin="桥"), dict(origin="missing"), dict(direction=[]),
                       dict(width=True), dict(length=81), dict(width=33), dict(rise=1),
                       dict(shape="ramp", rise=5), dict(shape="ramp", rise=25, length=80),
                       dict(material="lava"), dict(shape="wall"), dict(x=1)]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                logic.compile_script(script(start(dict(BRIDGE, **change))))
        rules = [start(dict(BRIDGE, id=str(i))) for i in range(13)]
        plan = logic.compile_script(script(*rules[:12]))
        state = logic.State()
        logic.dispatch(plan, state, [START], 0)
        self.assertEqual(len(state.terrain), 12)
        with self.assertRaises(ValueError):
            logic.compile_script(script(*rules))
        with self.assertRaises(ValueError):
            logic.compile_script(script(start(dict(BRIDGE, origin="坡"), dict(BRIDGE, id="坡", origin="桥"))))
        plan = logic.compile_script(script(start(dict(BRIDGE, id="岛", origin="桥"), BRIDGE)))
        with self.assertRaises(ValueError):
            logic.simulate(plan)
        plan = logic.compile_script(script(start(BRIDGE)))
        for anchor in [(0, 0, 6399, 0), (math.nan, 0, 0, 0)]:
            with self.assertRaises(ValueError):
                logic.dispatch(plan, logic.State(anchor=anchor), [START], 0)

    def test_condition_order_repeat_and_independent_copy(self):
        region = dict(building="27", floor=1)
        plan = logic.compile_script(script(
            start(dict(type="objective", text="已找到{星}颗星", zone=3, **region)),
            rule("zone.enter", ADD, zone=1, **region),
            rule("zone.enter", ADD, zone=2, **region),
            rule("zone.enter", SAY, repeat=True, **region, **{"if": [
                dict(var="星", op=">=", value=2), dict(var="星", op="<", value=5)]})))
        state = logic.State()
        logic.dispatch(plan, state, [START, ("zone.enter", "27", 2, 1, None)], 0)
        other = state.copy()
        one, two = [("zone.enter", "27", 1, zone, None) for zone in (1, 2)]
        self.assertEqual(logic.dispatch(plan, state, [one, one, two, two], 0), ["找到2颗星"]*2)
        snapshot = logic.snapshot(plan, state, 0)
        self.assertEqual(snapshot["objective"], "已找到2颗星")
        self.assertEqual(snapshot["entry"], world.get_spaces("27", 1)[2]["entry"])
        snapshot["vars"].clear()
        self.assertEqual(state.vars, {"星": 2})
        self.assertEqual(other.vars, {"星": 0})
        self.assertEqual(other.fired, {0})
        self.assertEqual(plan.locations, {("27", 1): world.get_spaces("27", 1)})
        self.assertEqual(logic.simulate(plan)["fired"], 3)

    def test_timers_rearm_cancel_and_expire_only_when_due(self):
        plan = logic.compile_script(script(
            start(TIMER), rule("timer", ADD, TIMER, timer="wait", repeat=True),
            rule("player.death", dict(type="timer.cancel", timer="wait"))))
        state = logic.State()
        logic.dispatch(plan, state, [START, event("timer", "wait")], 0)
        self.assertEqual(logic.snapshot(plan, state, 1.4)["timers"], {"wait": 2})
        copy = state.copy()
        logic.dispatch(plan, state, [], 3)
        logic.dispatch(plan, state, [], 30)
        self.assertEqual(state.vars["星"], 2)
        self.assertEqual(state.timers, {"wait": 33})
        logic.dispatch(plan, state, [event("player.death")], 31)
        logic.dispatch(plan, state, [], 40)
        self.assertEqual(state.vars["星"], 2)
        self.assertFalse(state.timers)
        self.assertEqual(copy.timers, {"wait": 3})

    def test_group_replacement_stable_ids_and_disjoint_points(self):
        plan = logic.compile_script(script(
            start(spawn("全层", 10), spawn("向导", 4, zone=1, name="守卫")),
            rule("player.enter", spawn("全层", 1, zone=2)),
            rule("player.leave", dict(type="npc.remove", group="全层"))))
        state = logic.State()
        logic.dispatch(plan, state, [START], 0)
        actors = logic.entities(plan, state)
        self.assertEqual([a["id"] for a in actors], list(range(61000, 61014)))
        self.assertEqual(len({(a["x"], a["y"], a["z"]) for a in actors}), 14)
        for actor in actors[-4:]:
            self.assertEqual(world.locate(world.get_spaces("27", 1), [actor[k] for k in "xyz"]), 1)
            self.assertIn("守卫", actor["name"])
        logic.dispatch(plan, state, [event("player.enter")], 1)
        self.assertEqual(logic.snapshot(plan, state, 1)["spawned"], 5)
        logic.dispatch(plan, state, [event("player.leave")], 2)
        self.assertEqual(logic.entities(plan, state), actors[-4:])

    def test_choice_once_finish_and_sync(self):
        plan = logic.compile_script(script(
            start(OPTIONS, TIMER, dict(type="atmosphere", light="night", weather="fireflies")),
            rule("player.choice", ADD, OPTIONS, dict(type="finish", text="找到{星}颗星"), choice="点亮"),
            rule("player.choice", SAY, choice="走")))
        state = logic.State()
        logic.dispatch(plan, state, [START, event("player.choice", "不存在")], 0)
        saved = state.copy()
        self.assertEqual(logic.dispatch(plan, state, [event("player.choice", "点亮"), event("player.choice", "走")], 0), [])
        self.assertEqual(logic.dispatch(plan, state, [event("player.death")], 4), [])
        snapshot = json.loads(json.dumps(logic.snapshot(plan, state, 4)))
        self.assertEqual(snapshot["objective"], "找到1颗星")
        self.assertTrue(snapshot["finished"])
        self.assertEqual((snapshot["light"], snapshot["weather"]), ("night", "fireflies"))
        self.assertFalse(snapshot["options"] or snapshot["timers"])
        self.assertEqual(saved.options, OPTIONS["options"])
        self.assertEqual(logic.dispatch(plan, saved, [event("player.choice", "走")]*2, 1), ["找到0颗星"])

    def test_text_edit_compatibility_and_declared_variables(self):
        source = script(start(dict(type="set", var="星", value=4), dict(type="objective", text="{星}")))
        old = logic.compile_script(source)
        source["rules"][0]["actions"][1]["text"] = "星数 {星}"
        new = logic.compile_script(source)
        state = logic.State()
        logic.dispatch(old, state, [START], 0)
        self.assertTrue(old.compatible(new))
        self.assertEqual(logic.snapshot(old, state, 0)["objective"], "4")
        self.assertEqual(logic.snapshot(new, state, 0)["objective"], "星数 4")
        source["rules"][0]["actions"][0]["value"] = 1
        self.assertFalse(old.compatible(logic.compile_script(source)))

    def test_invalid_payloads_and_limits(self):
        bad = [script(), script(*([start(SAY)] * 25)), script(start(*([SAY] * 9))),
               dict(script(start(SAY)), vars={str(n): 0 for n in range(17)}),
               dict(script(start(SAY)), vars={"星": True}),
               dict(script(start(SAY)), code=""), script(dict(start(SAY), repeat=1)),
               script(rule("unknown", SAY)), script(rule("zone.enter", SAY, building=[], floor=1)),
               script(rule("timer", SAY)), script(rule("player.choice", SAY)),
               script(dict(start(SAY), **{"if": [dict(var="星", op="=", value=1)]})),
               script(*[start(dict(TIMER, timer=str(n))) for n in range(9)]),
               script(start(spawn("a", 3, zone=1), spawn("b", 2, zone=1))),
               script(start(spawn("a", 20), dict(spawn("b", 12), floor=2)))]
        for action in [dict(type="exec"), dict(type=[]), dict(SAY, extra=""),
                       dict(SAY, text="{星.name}"), dict(SAY, text="{unknown}"),
                       dict(ADD, value=True), dict(ADD, value=-1000000), dict(ADD, var="x"),
                       dict(TIMER, seconds=0), dict(TIMER, seconds=601),
                       dict(type="objective", zone=1, text="目标"), spawn("a", 5, zone=1),
                       spawn("a", 1, zone=True), dict(type="atmosphere", light="evil", weather="stars"),
                       dict(OPTIONS, options=OPTIONS["options"]*2), dict(OPTIONS, options=["x"])]:
            bad.append(script(start(action)))
        for source in bad:
            with self.subTest(script=source), self.assertRaises(ValueError):
                logic.compile_script(source)

    def test_bounded_exec(self):
        plan = logic.compile_script(script(rule("player.enter", *([SAY]*8), repeat=True)))
        state = logic.State()
        self.assertEqual(len(logic.dispatch(plan, state, [event("player.enter")]*3, 1)), 8)
        for total in (64, 65):
            with self.assertRaises(ValueError):
                logic.dispatch(plan, state, [event("player.enter")]*total, 2)
        overflowing = logic.compile_script(dict(script(start(ADD)), vars={"星": 999999}))
        with self.assertRaises(ValueError):
            logic.dispatch(overflowing, state=logic.State(), events=[START], now=0)


class LogicRuntimeTests(unittest.TestCase):
    def setUp(self):
        self.rt = runtime.RoomRuntime()
        self.spaces = world.get_spaces("27", 1)
        self.player = SimpleNamespace(id=7, hp=100, position=lambda: self.spaces[0]["center"])
        self.players = [self.player]

    def test_prop_rollback_restores_location_and_effect(self):
        rt = self.rt
        rt.activate(logic.compile_script(script(start(PROP))), [], anchor=(0, 0, 1, 0))
        rt.tick()
        original = rt.snapshot()["props"]
        rt.activate(logic.compile_script(script(start(dict(PROP, bubbles=False, origin="fountain")))), [])
        rt.tick()
        self.assertFalse(rt.snapshot()["props"][0]["bubbles"])
        rt.rollback([])
        rt.tick()
        self.assertEqual(rt.snapshot()["props"], original)
        rt.disable()
        self.assertFalse(rt.snapshot().get("props"))

    def test_same_script_new_target_rebuilds_and_rollback_restores_original(self):
        rt = self.rt
        plan = logic.compile_script(script(
            start(BRIDGE, dict(BRIDGE, id="坡", shape="ramp", origin="target", rise=2)),
            rule("player.death", ADD, repeat=True)))
        anchor = (10, 0, 20, 0)
        a, b = (15, 2, 10, 0), (20, 4, 12, math.pi/2)
        rt.activate(plan, self.players, anchor=anchor, target=a)
        rt.tick()
        rt.enqueue("player.death", self.player.id)
        rt.tick()
        original = rt.snapshot()
        self.assertEqual(original["vars"], {"星": 1})
        self.assertTrue(rt.compatible(plan, a))
        self.assertFalse(rt.compatible(plan, b))
        rt.activate(plan, self.players, anchor=anchor, target=b)
        rt.tick()
        moved = rt.snapshot()
        self.assertEqual(moved["vars"], {"星": 0})
        self.assertEqual(moved["terrain"][0], original["terrain"][0])
        ramp = moved["terrain"][1]
        self.assertEqual((ramp["x"], ramp["y"], ramp["z"]), b[:3])
        self.assertAlmostEqual(ramp["dx"], 1)
        rt.rollback(self.players)
        rt.tick()
        self.assertEqual(rt.snapshot()["vars"], original["vars"])
        self.assertEqual(rt.snapshot()["terrain"], original["terrain"])
        self.assertEqual(rt.active.state.target, a)

    @patch("server.extensions.runtime.time.monotonic")
    def test_rollback_resumes_timer_and_never_replays_entries(self, clock):
        region = dict(building="27", floor=1, repeat=True)
        plan = logic.compile_script(script(
            rule("room.start", ADD, TIMER, SAY, repeat=True),
            rule("player.enter", ADD, repeat=True),
            rule("building.enter", ADD, **region),
            rule("zone.enter", ADD, **region),
            rule("timer", ADD, SAY, timer="wait")))
        for pause in ("disable", "replace", "recover"):
            with self.subTest(pause=pause):
                rt = runtime.RoomRuntime()
                clock.return_value = 10
                rt.activate(plan, self.players)
                self.assertEqual(rt.tick(), ["找到1颗星"])
                self.assertEqual(rt.snapshot()["vars"], {"星": 4})
                clock.return_value = 11
                if pause == "disable":
                    rt.disable()
                else:
                    rt.activate(logic.compile_script(script(start(SAY))), self.players)
                    rt.tick()
                clock.return_value = 101
                rt.rollback(self.players, recover=pause == "recover")
                self.assertEqual(rt.tick(), [])
                self.assertEqual(rt.snapshot()["timers"], {"wait": 2})
                self.assertEqual(rt.snapshot()["vars"], {"星": 4})
                rt.enqueue("player.move", self.player.id, self.player.position())
                rt.tick()
                self.assertEqual(rt.snapshot()["vars"], {"星": 4})
                clock.return_value = 103
                self.assertEqual(rt.tick(), ["找到5颗星"])
                self.assertFalse(rt.snapshot()["timers"])
                rt.enqueue("player.move", self.player.id, self.spaces[1]["center"])
                rt.tick()
                self.assertEqual(rt.snapshot()["vars"], {"星": 6})

    def test_text_only_reload_retains_progress_but_invalidates_old_choices(self):
        rt = self.rt
        source = script(rule("room.start", ADD, OPTIONS, repeat=True),
                        rule("player.choice", ADD, SAY, choice="点亮"))
        rt.activate(logic.compile_script(source), self.players)
        rt.tick()
        old_id = rt.snapshot()["choiceId"]
        source["title"] = "重新命名"
        rt.activate(logic.compile_script(source), self.players)
        rt.tick()
        current_id = rt.snapshot()["choiceId"]
        self.assertNotEqual(current_id, old_id)
        for invalid in (old_id, float(current_id), True):
            rt.choose(7, {"id": invalid, "option": "点亮"})
            self.assertIsNone(rt.choice)
        rt.choose(7, {"id": current_id, "option": "点亮"})
        self.assertEqual(rt.tick(), ["找到2颗星"])
        rt.rollback(self.players)
        rt.tick()
        self.assertEqual(rt.snapshot()["vars"], {"星": 2})
        self.assertEqual(rt.snapshot()["options"], [])
