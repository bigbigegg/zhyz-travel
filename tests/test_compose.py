"""Ordered SDK 2 composition using only synthetic, local edits."""
import unittest
from copy import deepcopy

from server.extensions import compose, flight, logic


def rule(*actions):
    return dict(when="room.start", actions=list(actions))


def edit(*ops, **kwargs):
    return dict(format="dream.compose/v1", ops=list(ops), **kwargs)


def update(i, j, **changes):
    return dict(op="update", rule=i, action=j, set=changes)


def remove(i, j):
    return dict(op="remove", rule=i, action=j)


def append(*actions):
    return dict(op="append", rule=rule(*actions))


def batch(action, field, values):
    return dict(op="batch", when="room.start", action=action, field=field, values=values)


class ComposeTests(unittest.TestCase):
    def setUp(self):
        self.notice = dict(type="ui.broadcast", text="保留")
        self.style = dict(type="atmosphere", light="night", weather="stars",
                          particle=dict(shape="heart", size=1, color="#FF3366"))
        self.current = dict(sdk="2", title="原作品", vars={"n": 5}, maxActionsPerTick=100, rules=[
            rule(self.style, self.notice),
            {"when": "player.enter", "id": "welcome", "repeat": True,
             "if": [{"var": "n", "op": ">", "value": 0}], "actions": [self.notice]}])

    def test_edit_preserves_unrelated_definitions_and_does_not_mutate_inputs(self):
        doc = edit(update(0, 0, particle=dict(shape="petal", color="#C04080", size=2)),
                   append(dict(type="add", var="n", value=2)))
        before = deepcopy((doc, self.current))
        out = compose.expand(doc, self.current)
        logic.compile_script(out)
        self.assertEqual(out["title"], self.current["title"])
        self.assertEqual(out["vars"], {"n": 5})
        self.assertEqual(out["maxActionsPerTick"], 100)
        self.assertEqual(out["rules"][1], self.current["rules"][1])
        self.assertEqual(out["rules"][2], doc["ops"][1]["rule"])
        self.assertEqual(out["rules"][0]["actions"][0]["particle"]["shape"], "petal")
        out["rules"][0]["actions"][0]["particle"]["size"] = 3
        out["rules"][1]["if"][0]["value"] = 1
        out["rules"][2]["actions"].clear()
        self.assertEqual(before, (doc, self.current))

    def test_echoed_action_type_must_match_and_have_changes(self):
        op = update(0, 0, type="atmosphere", light="sunset")
        expanded = compose.expand(edit(op), self.current)
        self.assertEqual(expanded["rules"][0]["actions"][0], dict(self.style, light="sunset"))
        self.assertEqual(op["set"]["type"], "atmosphere")
        with self.assertRaises(ValueError):
            compose.expand(edit(update(0, 0, type="finish", text="结束")), self.current)

    def test_indices_follow_prior_removals(self):
        doc = edit(remove(0, 1), remove(0, 0), update(0, 0, text="修改"), title="重命名")
        out = compose.expand(doc, self.current)
        self.assertEqual(out["title"], "重命名")
        self.assertEqual(len(out["rules"]), 1)
        self.assertEqual(out["rules"][0]["id"], "welcome")
        self.assertEqual(out["rules"][0]["actions"][0]["text"], "修改")
        logic.compile_script(out)
        with self.assertRaisesRegex(ValueError, "保留"):
            compose.expand(edit(remove(0, 0), remove(0, 0), remove(0, 0)), self.current)

    def test_new_draft_and_35_buildings(self):
        buildings = list(flight.BLOCKS)
        self.assertEqual(len(buildings), 35)
        op = batch(dict(type="building.transform", form="robot", motion="takeoff"), "building", buildings)
        out = compose.expand(edit(op), None)
        self.assertEqual(out["sdk"], "2")
        self.assertEqual(out["vars"], {})
        self.assertTrue(out["title"])
        self.assertEqual([len(r["actions"]) for r in out["rules"]], [8, 8, 8, 8, 3])
        self.assertEqual(logic.compile_script(out).flights, tuple(buildings))
        combined = compose.expand(edit(op), self.current)
        self.assertEqual(combined["rules"][:2], self.current["rules"])
        self.assertEqual(logic.compile_script(combined).flights, tuple(buildings))

    def test_independent_batch_members_and_placement_hints(self):
        doc = edit(batch(self.style, "light", ["normal", "sunset"]),
                   update(0, 1, light="dream"), append(dict(
                       type="object.create", id="a", height=1, kind="poop", bubbles=False,
                       origin="here", relativeTo="b", viewOffset=[1, 2, 3])))
        out = compose.expand(doc, None)
        one, two = out["rules"][0]["actions"]
        self.assertEqual((one["light"], two["light"]), ("normal", "dream"))
        one["particle"]["shape"] = "star"
        self.assertEqual(two["particle"]["shape"], "heart")
        self.assertEqual(self.style["particle"]["shape"], "heart")
        self.assertEqual(out["rules"][1], doc["ops"][2]["rule"])
        # Model-only hints must survive for the upstream resolver.
        with self.assertRaises(ValueError):
            logic.compile_script(out)

    def test_invalid_edits_do_not_partially_apply(self):
        original = deepcopy(self.current)
        bad = [update(0, 0, type="atmosphere"), update(0, 0), update(0, 0, bogus=5),
               dict(op="update", rule=0, action=0, set=[]), dict(op="append", rule={}),
               dict(op="remove", rule=0), dict(remove(0, 0), extra=True), dict(op="clear"),
               append(), append(*([self.notice]*9)), append({"type": "unknown"}),
               batch(self.notice, "type", ["finish"]), batch(self.notice, "absent", [1]),
               batch(self.notice, "text", []), batch(self.notice, "text", "x"),
               batch(self.notice, "text", ["x"]*36),
               dict(batch(self.notice, "text", ["x"]), when="timer"), None, 1, []]
        for index in (-1, True, 0.0, "0", 99):
            bad.extend((remove(index, 0), update(0, index, light="dream")))
        for op in bad:
            with self.subTest(op=op), self.assertRaises(ValueError):
                compose.expand(edit(update(0, 1, text="临时"), op), self.current)
            self.assertEqual(self.current, original)

    def test_rejects_wrong_formats_and_bounds(self):
        for current in ({}, {"sdk": "1"}, {"format": "dream.world/v1"}, [], False):
            with self.assertRaises(ValueError):
                compose.expand(edit(append(self.notice)), current)
        for doc in (None, [], {}, edit(), edit(append(self.notice), vars={}),
                    edit(append(self.notice), title=""), edit(append(self.notice), title="x"*33),
                    edit(*([append(self.notice)]*25)), edit(*([update(0, 1, text="x")]*193)),
                    dict(edit(append(self.notice)), format="other")):
            with self.assertRaises(ValueError):
                compose.expand(doc, self.current)
        with self.assertRaisesRegex(ValueError, "48 KiB"):
            compose.expand(edit(batch(dict(type="object.create", parts=["多"*600]),
                                      "id", list(map(str, range(35))))), None)
        cyclic = []
        cyclic.append(cyclic)
        with self.assertRaises(ValueError):
            compose.expand(edit(update(0, 0, particle=cyclic)), self.current)
