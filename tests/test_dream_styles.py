"""Live styling is stateful, isolated by room and compatible with old SDK 2 works."""
import unittest

from server.extensions import bridge, builder, runtime


HEART = dict(shape="heart", color="#FF69B4", size=2)
STARS = dict(type="atmosphere", light="night", weather="stars")
SCULPTURE = dict(type="object.create", id="便便", kind="poop", origin="target", height=5, bubbles=True)


def plan(*actions, extra=()):
    doc = dict(sdk="2", title="爱心流星雨", vars={}, rules=[dict(when="room.start", actions=list(actions)), *extra])
    return builder.validate(doc)[0]


class StyleTests(unittest.TestCase):
    def test_migrate_without_moving_then_rollback_and_copy(self):
        rt = runtime.RoomRuntime()
        point = (-82, .12, -197, 0)
        rt.activate(plan(SCULPTURE, STARS), [], target=point)
        rt.tick()
        before = rt.snapshot()
        self.assertNotIn("particle", before)
        self.assertNotIn("color", before["props"][0])
        edit = plan(dict(SCULPTURE, color="#A855F7"), dict(STARS, particle=HEART))
        self.assertTrue(rt.compatible(edit, target=point))
        rt.activate(edit, [], target=point)
        rt.tick()
        after = rt.snapshot()
        self.assertEqual(after["props"][0], dict(before["props"][0], color="#A855F7"))
        self.assertEqual(after["particle"], HEART)
        after["particle"]["size"] = 9999
        self.assertEqual(rt.snapshot()["particle"], HEART)
        rt.rollback([])
        restored = rt.snapshot()
        self.assertNotIn("particle", restored)
        self.assertEqual(restored["props"], before["props"])

    def test_scheduled_weather_does_not_leak_or_reactivate(self):
        rt = runtime.RoomRuntime()
        def change(particle):
            return plan(dict(STARS, particle=particle), extra=[
                dict(when="player.death", actions=[dict(STARS, weather="clear")])])
        rt.activate(change(HEART), [])
        rt.tick()
        self.assertEqual(rt.snapshot()["particle"], HEART)
        rt.enqueue("player.death", 1)
        rt.tick()
        rt.activate(change(dict(HEART, shape="diamond")), [])
        rt.tick()
        self.assertEqual(rt.snapshot()["weather"], "clear")
        self.assertNotIn("particle", rt.snapshot())
        self.assertNotIn("particle", runtime.RoomRuntime().snapshot())

    def test_closed_parameters(self):
        for shape in ("heart", "circle", "diamond", "star", "petal"):
            plan(dict(STARS, particle=dict(HEART, shape=shape)))
        for color in ("purple", "#000", "#abcdef00", "rgb(1,2,3)", [], True):
            with self.subTest(color=color), self.assertRaises(ValueError):
                plan(dict(SCULPTURE, color=color))
        for particle in (None, [], {}, dict(HEART, size=True), dict(HEART, size=4),
                         dict(HEART, size=.49), dict(HEART, shape="shader"),
                         dict(HEART, color="hotpink"), dict(HEART, extra="new")):
            with self.subTest(particle=particle), self.assertRaises(ValueError):
                plan(dict(STARS, particle=particle))
        with self.assertRaises(ValueError):
            plan(dict(STARS, weather="rain", particle=HEART))

    def test_preview_tracks_added_then_modified_across_drafts(self):
        npc = dict(type="npc.spawn", origin="here", count=1, group="向导", name="向导")
        initial = plan(SCULPTURE, npc)
        change = plan(dict(SCULPTURE, color="#9876FF"), dict(npc, name="游客"), dict(SCULPTURE, id="新造物"))
        self.assertEqual(bridge._preview_changes(initial, change),
                         dict(changedProps=["新造物", "便便"], changedGroups=["向导"], changedModels=[2, 0, 1]))
        self.assertEqual(bridge._preview_changes(change, change), dict(changedProps=[], changedGroups=[], changedModels=[]))

    def test_second_appearance_of_the_same_creation(self):
        def staged(color):
            return plan(SCULPTURE, STARS, extra=[dict(when="player.enter",
                        actions=[dict(SCULPTURE, color=color)])])
        self.assertEqual(bridge._preview_changes(staged("#112233"), staged("#774422"))["changedModels"], [2])

    def test_polygon_validation_and_isolated_snapshots(self):
        particle = dict(HEART, shape="polygon", points=[[-1, 1], [1, 1], [0, -1]])
        rt = runtime.RoomRuntime()
        rt.activate(plan(dict(STARS, particle=particle)), [])
        rt.tick()
        rt.snapshot()["particle"]["points"][1][1] = -1
        self.assertEqual(rt.snapshot()["particle"], particle)
        for points in ([], [[1, 0]]*3, [[1, 1], [1, 0], [False, 1]],
                       [[1, 1], [1, 0], [2, 1]], [[0, 0]]*17, ["a", "b", "c"]):
            with self.subTest(points=points), self.assertRaises(ValueError):
                plan(dict(STARS, particle=dict(particle, points=points)))
        with self.assertRaises(ValueError):
            plan(dict(STARS, particle=dict(particle, shape="star")))

    def test_viewer_relative_placement_uses_prior_binding_not_world_east(self):
        from server.extensions import conversation, logic
        current = plan(SCULPTURE)
        here = (10, 0, 10, 0)
        previous = {("便便", "target"): (15, .1, 15, 0)}
        view = bridge._view_frame(here, current, previous, None)
        item = dict(SCULPTURE, origin="here", id="新建", viewOffset=[6, 0, 0], relativeTo="便便")
        raw = dict(sdk="2", title="右侧", vars={}, rules=[dict(when="room.start", actions=[item])])
        edit = conversation._view_offsets(raw, current.script, dict(view=view))
        fitted = builder.validate(edit)[0]
        self.assertEqual(logic._prop_position(logic.State(anchor=here), fitted.unique_props["新建"]), (9, .1, 15))
        self.assertNotIn("offset", item)
        for bad in (dict(offset=[0, 0, 0]), dict(relativeTo="没找到"), dict(viewOffset=[True, 0, 0])):
            with self.assertRaises(ValueError):
                conversation._view_offsets(dict(raw, rules=[dict(when="room.start", actions=[dict(item, **bad)])]),
                                           current.script, dict(view=view))
