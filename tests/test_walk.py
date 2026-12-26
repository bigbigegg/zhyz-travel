"""The walk path and clock are server state, never authored JavaScript or model output."""
import unittest
from copy import deepcopy
from types import SimpleNamespace
from unittest.mock import patch

from server.extensions import bridge, builder, characters, conversation, logic, provider, runtime, walking, world


class WalkTests(unittest.TestCase):
    def setUp(self):
        self.room = runtime.RoomRuntime()
        self.doc = characters.walking_pig("fountain")
        self.start = self.doc["rules"][0]
        self.pig = self.start["actions"][0]
        self.x, self.y, self.z = logic.FOUNTAIN
        self.actor = SimpleNamespace(id=1, hp=100, yaw=0, position=lambda: (self.x+4, self.y, self.z))

    def test_routes_use_baked_campus_ground_and_wall_clearance(self):
        for point in (logic.FOUNTAIN, (-94, .12, -174), world.get_spaces("27", 1)[0]["center"]):
            route = walking.route(*point, 1.1)
            self.assertTrue(2000 <= route.leg_ms <= 6000)
            self.assertEqual((route.x, route.y, route.z), tuple(point))
        for point in ((0, 100, 0), (1000, 0, 1000), (0, 0, 0)):
            with self.assertRaisesRegex(ValueError, "平地"):
                walking.route(*point, 1.1)
        self.pig["origin"] = "target"
        plan, _ = builder.validate(self.doc)
        with self.assertRaisesRegex(ValueError, "平地"):
            logic.simulate(plan, target=(0, 100, 0, 0))
        with self.assertRaisesRegex(ValueError, "平地"):
            self.room.activate(plan, [], target=(0, 100, 0, 0))
        self.assertIsNone(self.room.active)

    def test_strict_motion_and_server_only_clock(self):
        for change in (dict(walk={"x": 0}), dict(elapsedMs=20), dict(motion="wander"), dict(height=4)):
            with self.subTest(change=change), self.assertRaises(ValueError):
                builder.validate(dict(self.doc, rules=[dict(self.start, actions=[dict(self.pig, **change)])]))
        self.start["actions"].append(dict(self.pig, motion="float"))
        with self.assertRaisesRegex(ValueError, "同编号"):
            builder.validate(self.doc)

    def test_stationary_player_crossings_and_wand_follow_walk(self):
        self.doc["rules"].append(dict(when="object.near", object="小猪", distance=1, repeat=True,
                                      actions=[dict(type="ui.broadcast", text="哼哼")]))
        with patch.object(runtime.time, "monotonic", return_value=0.) as clock:
            self.room.activate(builder.validate(self.doc)[0], [self.actor])
            self.assertEqual(self.room.tick(), [])
            self.assertIsNone(self.room.tick())
            clock.return_value = 4.
            self.assertEqual(self.room.tick(), ["哼哼"])
            self.assertIsNone(self.room.tick())
            clock.return_value = 6.
            self.assertIsNone(self.room.tick())
            item = self.room.snapshot()["props"][0]
            self.assertEqual(item["x"], self.x + 6)
            self.assertNotIn("_start", item)
            self.assertNotIn("_path", item)
            self.assertEqual(item["walk"]["elapsedMs"], 6000)
            hit = dict(point=[self.x + 6, self.y, self.z], label="小猪", object="小猪", npc=None, terrain=None)
            self.assertEqual(bridge.wand_target(hit, self.actor, self.room)[0]["object"], "小猪")
            with self.assertRaisesRegex(ValueError, "重新指向"):
                bridge.wand_target(dict(hit, point=list(logic.FOUNTAIN)), self.actor, self.room)
            clock.return_value = 8.7
            self.assertEqual(self.room.tick(), ["哼哼"])
            self.assertAlmostEqual(self.room.snapshot()["props"][0]["x"], self.x + 4, places=2)

    def test_time_survives_compatible_edits_structural_edits_and_empty_room_pause(self):
        with patch.object(runtime.time, "monotonic", return_value=11.) as clock:
            self.room.activate(builder.validate(self.doc)[0], [])
            self.room.tick()
            clock.return_value = 13.
            self.pig["name"] = "桃桃"
            self.room.activate(builder.validate(self.doc)[0], [])
            self.room.tick()
            self.assertEqual(self.room.snapshot()["props"][0]["walk"]["elapsedMs"], 2000)
            self.start["actions"].append(dict(type="atmosphere", light="night", weather="rain"))
            self.room.activate(builder.validate(self.doc)[0], [])
            self.room.tick()
            self.room.pause()
            clock.return_value = 113.
            self.room.resume()
            self.assertEqual(self.room.snapshot()["props"][0]["walk"]["elapsedMs"], 2000)
            self.room.disable()
            clock.return_value = 700.
            self.room.rollback([])
            self.assertEqual(self.room.snapshot()["props"][0]["walk"]["elapsedMs"], 2000)


class WalkChatTests(unittest.IsolatedAsyncioTestCase):
    async def test_keep_an_existing_walker_does_not_create_another_pig(self):
        current = characters.walking_pig("fountain")
        self.assertIsNone(conversation.pig_response("保留会散步的小猪，再做一盏灯", current, {}))
        _, _, script = await conversation.respond(None, "再生成一只会走来走去的小猪", [], current, {}, builder.validate)
        self.assertEqual(len(builder.validate(script)[0].unique_props), 2)

    async def test_original_pig_and_in_place_update(self):
        _, _, doc = await conversation.respond(None, "在我面前生成一只会走来走去的粉红小猪。", [], None, {}, builder.validate)
        pig = doc["rules"][0]["actions"][0]
        self.assertEqual(pig["motion"], "walk")
        self.assertEqual(len(pig["parts"]), 29)
        pig.update(id="旧摆件", origin="target", motion="float", offset=[.5, 0, 0])
        with patch.object(provider, "complete") as model:
            updated = deepcopy(doc)
            updated["rules"][0]["actions"][0]["motion"] = "walk"
            model.return_value = dict(answer="确认后小猪将来回走动。", suggestions=[], script=updated)
            _, _, result = await conversation.respond(object(), "让它走来走去", [], doc,
                                                       dict(target=dict(object="旧摆件")), builder.validate)
            model.assert_awaited_once()
        self.assertEqual(result["rules"][0]["actions"][0], dict(pig, motion="walk"))
        self.assertEqual(pig["motion"], "float")
        template, _ = await builder.preview(dict(template="walk", origin="fountain"), None)
        self.assertEqual(template.unique_props["小猪"]["origin"], "fountain")

    async def test_model_cannot_substitute_hovering_or_dormant_walk(self):
        doc = characters.walking_pig("fountain")
        hover = deepcopy(doc)
        hover["rules"][0]["actions"][0]["motion"] = "float"
        dormant = deepcopy(doc)
        dormant["rules"][0]["when"] = "player.death"
        with patch.object(provider, "complete") as model:
            def answer(script):
                return dict(script=script, answer="确认后会来回走动。", suggestions=[])
            for bad in (None, hover, dormant):
                model.side_effect = [answer(bad), answer(doc)]
                _, _, result = await conversation.respond(object(), "在创美泉生成一只会走来走去的粉红小猪，同时保留天气",
                                                           [], None, {}, builder.validate)
                self.assertEqual(result, doc)
