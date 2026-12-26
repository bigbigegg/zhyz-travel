"""Real campus OBBs, guarded releases, and model proposals without network access."""
import unittest
from types import SimpleNamespace
from unittest.mock import patch

from server.extensions import bridge, builder, conversation, flight, logic, provider, runtime, world


def inside(key):
    return world.get_spaces(key, 1)[0]["center"]


def player(point):
    return SimpleNamespace(id=1, hp=100, position=lambda: point, yaw=0)


def reply(script):
    return dict(answer="确认后整栋变形起飞。", suggestions=[], script=script)


class FlightTests(unittest.TestCase):
    def setUp(self):
        self.rt = runtime.RoomRuntime()
        self.doc = flight.demo("27")
        self.plan = builder.validate(self.doc)[0]
        self.empty = builder.validate(flight.recall(self.doc))[0]

    def test_rooftop_annex_and_indoor_spaces_covered(self):
        self.assertTrue(world.BUILDINGS.keys() <= flight.BLOCKS.keys())
        for key, block in flight.BLOCKS.items():
            for floor in world.BUILDINGS.get(key, {}).get("floors", {}).values():
                for space in floor:
                    self.assertTrue(flight.contains(key, space["center"]))
            cx, cy, cz = block["pivot"]
            roof = cy + block["size"][1]/2
            with self.assertRaises(flight.Occupied):
                flight.check_change(None, key, [player([cx, roof, cz])])
            self.assertFalse(flight.contains(key, [cx, roof+2, cz]))
            self.assertFalse(flight.contains(key, [cx+200, cy, cz]))
        for a,b in (("westGate", "southGate"), ("219", "2191"), ("28", "27")):
            self.assertFalse(flight.contains(a, flight.BLOCKS[b]["pivot"]))
            self.assertFalse(flight.contains(b, flight.BLOCKS[a]["pivot"]))

    def test_wand_checks_actual_block_type_and_distance(self):
        for key, block in flight.BLOCKS.items():
            actor = player(block["pivot"])
            hit = dict(point=block["pivot"], label="伪造标签", npc=None, terrain=None, building=key)
            target, _ = bridge.wand_target(hit, actor, self.rt)
            self.assertEqual(target["building"], key)
            self.assertEqual(target["label"], block["name"])
            for bad in (dict(building=27), dict(building="unknown"), dict(building=None), dict(npc=1),
                        dict(point=[block["pivot"][0], 125, block["pivot"][2]])):
                with self.subTest(bad=bad), self.assertRaises(ValueError):
                    bridge.wand_target(dict(hit, **bad), actor, self.rt)
            with self.assertRaisesRegex(ValueError, "附近"):
                bridge.wand_target(hit, player((600, 0, 600)), self.rt)
        actor = player(inside("27"))
        self.rt.activate(self.plan, [])
        with self.assertRaisesRegex(ValueError, "已起飞"):
            bridge.wand_target(dict(hit, building="27", point=inside("27")), actor, self.rt)

    def test_rule_restrictions_and_same_block_conflicts(self):
        act = flight.action("27")
        for invalid in (dict(when="player.enter"), dict(repeat=True),
                        {"if": [dict(var="x", op="==", value=0)]},
                        dict(actions=[act, flight.action("29")]),
                        dict(actions=[dict(act, building="not-in-catalog")]), dict(actions=[dict(act, building=27)]),
                        dict(actions=[dict(act, form="npc")]), dict(actions=[dict(act, motion="spin")]),
                        dict(actions=[dict(act, url="custom")]),
                        dict(actions=[dict(type="finish", text="结束"), act]),
                        dict(actions=[act, dict(type="npc.spawn", group="室内", building="27", floor=1, count=1)]),
                        dict(actions=[act, dict(type="objective", text="寻找", building="27", floor=1)])):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                builder.validate(dict(self.doc, vars={"x": 0}, rules=[dict(self.doc["rules"][0], **invalid)]))
        self.doc["rules"].append(dict(when="zone.enter", building="27", floor=1,
                                     actions=[dict(type="ui.broadcast", text="欢迎")]))
        with self.assertRaisesRegex(ValueError, "事件"):
            builder.validate(self.doc)
        self.doc["rules"][-1]["building"] = "29"
        plan, _ = builder.validate(self.doc)
        self.rt.activate(plan, [player(inside("29"))])
        self.assertEqual(self.rt.tick(), ["欢迎"])

    def test_fixed_npc_in_missing_building_rejected_even_in_dormant_rule(self):
        self.doc["rules"].append(dict(when="player.death", actions=[
            dict(type="npc.spawn", group="老师", count=1, origin="target")]))
        plan, _ = builder.validate(self.doc)
        with self.assertRaisesRegex(ValueError, "起飞楼内"):
            logic.simulate(plan, target=(*inside("27"), 0))
        logic.simulate(plan, target=(*inside("29"), 0))

    def test_unsafe_transitions_are_atomic_including_rollback(self):
        occupant = [player(inside("27"))]
        with self.assertRaisesRegex(flight.Occupied, "离开"):
            self.rt.activate(self.plan, occupant)
        self.assertEqual(self.rt.revision, 0)
        self.rt.activate(self.empty, [])
        self.rt.tick()
        self.rt.activate(self.plan, [])
        self.rt.tick()
        for switch in (self.rt.disable, self.rt.rollback, lambda users: self.rt.activate(self.empty, users),
                       lambda users: self.rt.activate(builder.validate(flight.demo("29"))[0], users)):
            with self.assertRaises(flight.Occupied):
                switch(occupant)
            self.assertEqual(self.rt.revision, 2)
            self.assertEqual(len(self.rt.history), 1)
            self.assertEqual(self.rt.snapshot()["buildingFlight"]["building"], "27")
        self.rt.disable([])
        self.assertNotIn("buildingFlight", self.rt.snapshot())
        with self.assertRaises(flight.Occupied):
            self.rt.rollback(occupant)
        self.rt.rollback([])
        self.assertEqual(self.rt.snapshot()["buildingFlight"]["building"], "27")
        self.rt.disable(occupant, discard_failed=True)
        self.assertEqual(self.rt.snapshot()["permissions"], ["building.transform"])
        self.rt.disable([])
        self.assertNotIn("buildingFlight", self.rt.snapshot())

    def test_shared_timeline_late_join_pause_edits_and_rollback(self):
        with patch.object(runtime.time, "monotonic", return_value=10.) as clock:
            self.rt.activate(self.plan, [])
            self.rt.tick()
            self.assertEqual(self.rt.snapshot()["buildingFlight"],
                             dict(building="27", elapsedMs=0, durationMs=16000))
            clock.return_value = 15.
            self.rt.enqueue("player.enter", 7)
            self.rt.tick()
            self.rt.pause()
            clock.return_value = 115.
            self.assertEqual(self.rt.snapshot()["buildingFlight"]["elapsedMs"], 5000)
            self.rt.resume()
            self.doc["rules"][0]["actions"].append(dict(type="ui.broadcast", text="新提示"))
            self.rt.activate(builder.validate(self.doc)[0], [player(inside("27"))])
            self.rt.tick()
            clock.return_value = 131.
            self.assertEqual(self.rt.snapshot()["buildingFlight"]["elapsedMs"], 21000)
            self.rt.rollback([])
            self.assertEqual(self.rt.snapshot()["buildingFlight"]["elapsedMs"], 21000)
            self.rt.activate(self.empty, [])
            self.rt.tick()
            self.assertNotIn("buildingFlight", self.rt.snapshot())
            clock.return_value = 900.
            self.rt.rollback([])
            self.assertEqual(self.rt.snapshot()["buildingFlight"]["elapsedMs"], 21000)
            self.assertNotIn("buildingFlight", runtime.RoomRuntime().snapshot())


class FlightBuilderTests(unittest.IsolatedAsyncioTestCase):
    async def test_templates_retain_unrelated_actions_and_never_replace_a_draft(self):
        template = dict(template="takeoff", building="29")
        plan, _ = await builder.preview(template, None)
        self.assertEqual(plan.flying, "29")
        with self.assertRaisesRegex(ValueError, "空房间"):
            await builder.preview(template, plan)
        recalled, _ = await builder.preview(dict(template="recall"), plan)
        self.assertEqual(recalled.summary()["permissions"], ["ui.broadcast"])
        doc = flight.demo("29")
        rain = dict(type="atmosphere", light="night", weather="rain")
        doc["rules"][0]["actions"].append(rain)
        recalled, _ = await builder.preview(dict(template="recall"), builder.validate(doc)[0])
        self.assertEqual(recalled.script["rules"], [dict(when="room.start", actions=[rain])])
        self.assertEqual(recalled.title, "厚德楼② · 已召回")
        doc["title"] = "雨夜"
        self.assertEqual(flight.recall(doc)["title"], "雨夜")
        self.assertIsNone(recalled.flying)

    async def test_ambiguity_suggestions_offline_recall(self):
        scene = dict(target=dict(label="厚德楼①"))
        text = "把这栋楼变成机器人飞走"
        answer, options, script, clarify = await conversation.respond(
            None, text, [], None, scene, builder.validate, with_intent=True)
        self.assertTrue(clarify)
        self.assertIsNone(script)
        self.assertEqual(options, ["厚德楼①", "厚德楼②"])
        history = [dict(role="user", content=text), dict(role="assistant", content=answer, suggestions=options)]
        _, _, script = await conversation.respond(None, "第二个", history, None, scene, builder.validate)
        self.assertEqual(flight.selected(script), "29")
        for request in ("召回教学楼", "让它回来", "让它飞回来"):
            _, _, recall = await conversation.respond(None, request, [], script, scene, builder.validate)
            self.assertIsNone(flight.selected(recall))
            reopened = builder.local("厚德楼①变成机器人飞走", "29", 1, builder.validate(recall)[0])
            self.assertEqual(flight.selected(reopened), "27")
        for negative in ("别让它飞回来", "不要让这栋楼起飞", "怎么召回？"):
            self.assertIsNone(conversation.flight_response(negative, script, scene, local=True))

    async def test_model_cannot_fake_takeoff_switch_wings_or_drop_a_flight(self):
        scene = dict(target=dict(building="27"))
        doc = flight.demo("27")
        with patch.object(provider, "complete") as model:
            for wrong in (None, flight.demo("29"), flight.recall(doc)):
                model.side_effect = [reply(wrong), reply(doc)]
                result = await conversation.respond(object(), "把这栋教学楼改造成机器人然后起飞",
                                                    [], None, scene, builder.validate)
                self.assertEqual(result[2], doc)
            model.side_effect = [reply(flight.recall(doc))] * 2
            with self.assertRaisesRegex(ValueError, "擅自"):
                await conversation.respond(object(), "加点雨", [], doc, scene, builder.validate)
            model.side_effect = [reply(doc)] * 2
            with self.assertRaisesRegex(ValueError, "擅自"):
                await conversation.respond(object(), "楼旁边放个机器人", [], None, scene, builder.validate)
