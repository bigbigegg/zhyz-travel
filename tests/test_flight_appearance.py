"""SDK 2 custom flight bodies, independent clocks and shared model limits."""
import json
import unittest
from copy import deepcopy
from types import SimpleNamespace
from unittest.mock import patch

from server.extensions import builder, capabilities, compose, flight, logic, runtime


def part(**changes):
    return dict(dict(shape="diamond", color="#45A1DE", at=[0, 1, 0], size=[1, 2, 1],
                     rotate=[10, 45, 30], finish="glow"), **changes)


def look(name="星翼", **changes):
    return dict(name=name, parts=[part(**changes)])


def occupant(key):
    return SimpleNamespace(id=1, hp=100, position=lambda: flight.BLOCKS[key]["pivot"])


class FlightAppearanceTests(unittest.TestCase):
    def setUp(self):
        self.rt = runtime.RoomRuntime()
        clock = patch.object(runtime.time, "monotonic", return_value=10.)
        self.now = clock.start()
        self.addCleanup(clock.stop)

    def publish(self, doc, players=()):
        plan, _ = builder.validate(doc)
        self.rt.activate(plan, players)
        self.rt.tick()
        return plan

    def clocks(self):
        return {f["building"]: f["elapsedMs"] for f in self.rt.snapshot().get("buildingFlights", [])}

    def test_sdk_contract_and_strict_validation(self):
        catalog = capabilities.catalog()
        self.assertIn("appearance?", catalog["actions"]["building.transform"])
        self.assertIn("非人形", catalog["variants"]["building.transform.appearance"])
        doc = flight.demo("27")
        action = doc["rules"][0]["actions"][0]
        action["appearance"] = dict(name="翼"*24, parts=[part(radial=2) for _ in range(32)])
        self.assertEqual(builder.validate(doc)[0].flights, ("27",))
        for invalid in (None, "keep", {}, {"name": "鸟"}, {"parts": [part()]}, look(""),
                        look(" "), look("a"*25), look("{x}"), dict(look(), height=6),
                        dict(look(), parts=[]), dict(look(), parts=[part()]*33),
                        dict(look(), parts=[part(radial=16)]*4+[part()]), look(radial=True),
                        look(shape="person"), look(finish="cloth"), look(color="pink"),
                        look(size=[1, 2, 0]), look(rotate=[0, 500, 0]), look(url="external")):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                action["appearance"] = invalid
                logic.compile_script(doc)
        for wrong in (dict(form="bird"), dict(motion="hover"), dict(building="unknown")):
            with self.assertRaises(ValueError):
                logic.compile_script(dict(doc, rules=[dict(when="room.start", actions=[
                    dict(flight.action("27", look()), **wrong)])]))

    def test_global_model_limit_counts_flights_npcs_and_props(self):
        full = dict(name="流光", parts=[part(radial=16)]*4)
        doc = flight.demo(["27", "29"], appearances={"27": full, "29": full})
        actions = doc["rules"][0]["actions"]
        actions.extend([
            dict(type="npc.spawn", group="27", building="40", floor=1, count=2,
                 appearance=dict(height=1, parts=[part(radial=16)])),
            dict(type="object.create", id="27", kind="model", height=1, origin="here",
                 parts=[part(radial=16), part(radial=16)])])
        builder.validate(doc)  # 2*64 + 2*16 + 32 = 192, IDs are in separate namespaces.
        actions[-1]["parts"].append(part())
        with self.assertRaisesRegex(ValueError, "192"):
            logic.compile_script(doc)

    def test_flight_only_row_mirror_and_radial_cost(self):
        catalog = capabilities.catalog()["variants"]
        self.assertIn(str(logic.MAX_MODEL_PARTS), catalog["building.transform.appearance"])
        for key in ("mirrorX", "row", "count", "step", "radial"):
            self.assertIn(key, catalog["building.transform.appearance.parts"])
        row = dict(count=16, step=[1, 2, -3])
        look64 = look(row=row, mirrorX=True, radial=2)
        # One compact definition per building gives 16 * 2 * 2 pieces.
        looks = dict.fromkeys(["27", "28", "29"], look64)
        doc = flight.demo(list(looks), appearances=looks)
        self.publish(doc)
        overflow = flight.launch(doc, "17", appearances={"17": look()})
        with self.assertRaisesRegex(ValueError, str(logic.MAX_MODEL_PARTS)):
            logic.compile_script(overflow)
        doc["rules"][0]["actions"][0]["appearance"]["parts"].append(part())
        with self.assertRaisesRegex(ValueError, "64"):
            logic.compile_script(doc)
        for extra in (dict(row=row), dict(mirrorX=False), dict(mirrorX=True)):
            obj = dict(type="object.create", kind="model", id="A", height=1, origin="here", parts=[part(**extra)])
            npc = dict(type="npc.spawn", group="A", origin="here", count=1,
                       appearance=dict(height=1, parts=[part(**extra)]))
            for action in (obj, npc):
                with self.subTest(action=action), self.assertRaises(ValueError):
                    logic.compile_script(dict(sdk="2", title="测试", vars={},
                                              rules=[dict(when="room.start", actions=[action])]))

    def test_row_validation_and_snapshot_ownership(self):
        row = dict(count=2, step=[200, -200, -.3])
        body = look(at=[-100, 100, 0], row=row, mirrorX=False, radial=16)
        doc = flight.demo("27", appearances={"27": body})
        plan = self.publish(doc)
        model = self.rt.snapshot()["buildingFlights"][0]["appearance"]
        self.assertEqual(model, body)
        model["parts"][0]["row"]["count"] = 4
        model["parts"][0]["row"]["step"][0] = 0
        self.assertEqual(plan.flight_appearances["27"], body)
        self.assertEqual(self.rt.snapshot()["buildingFlights"][0]["appearance"], body)
        for bad in (None, {}, [], dict(count=True, step=[0, 0, 0]), dict(row, extra=0),
                    dict(row, count=0), dict(count=17, step=[0, 0, 0]), dict(row, step=[1, 2]),
                    dict(row, step=[False, 0, 1]), dict(row, step=[1, 2, float("nan")]),
                    dict(row, step=[1, 2, float("inf")]), dict(count=3, step=[51, 0, 0]),
                    dict(count=3, step=[0, -51, 0]), dict(count=4, step=[0, 0, 34])):
            with self.subTest(row=bad), self.assertRaises(ValueError):
                logic.compile_script(flight.demo("27", appearances={"27": look(row=bad)}))
        for bad in (None, "true", 0, 1, [], {}):
            with self.subTest(mirrorX=bad), self.assertRaises(ValueError):
                logic.compile_script(flight.demo("27", appearances={"27": look(mirrorX=bad)}))

    def test_snapshot_isolated_compact_and_backward_compatible(self):
        doc = flight.demo("28", appearances={"28": look(radial=16)})
        plan = self.publish(doc)
        doc["rules"][0]["actions"][0]["appearance"]["parts"][0]["size"][0] = 99
        snapshot = self.rt.snapshot()
        old = dict(building="28", elapsedMs=0, durationMs=16000)
        self.assertEqual(snapshot["buildingFlight"], old)
        self.assertEqual(snapshot["buildingFlights"], [dict(old, appearance=look(radial=16))])
        self.assertEqual(json.dumps(snapshot).count('"appearance"'), 1)
        item = snapshot["buildingFlights"][0]["appearance"]["parts"][0]
        for field in ("at", "size", "rotate"):
            item[field][0] = 98
        self.assertEqual(plan.flight_appearances["28"], look(radial=16))
        self.now.return_value = 42
        self.assertEqual(self.rt.snapshot()["buildingFlights"][0]["appearance"], look(radial=16))
        self.publish(flight.demo("28"))
        self.assertEqual(self.rt.snapshot()["buildingFlights"], [old])

    def test_full_campus_snapshot_stays_compact_at_part_budget(self):
        keys = list(flight.BLOCKS)
        counts = [5 + int(i < 17) for i in range(len(keys))]
        self.assertEqual(sum(counts), logic.MAX_MODEL_PARTS)
        looks = {k: dict(name="机体" + k, parts=[part() for _ in range(n)])
                 for k, n in zip(keys, counts)}
        self.publish(flight.demo(keys, appearances=looks))
        view = self.rt.snapshot()
        self.assertNotIn("buildingFlight", view)
        self.assertEqual({f["building"]: f["appearance"] for f in view["buildingFlights"]}, looks)
        raw = json.dumps(view, separators=(",", ":"), ensure_ascii=False).encode()
        self.assertLess(len(raw), builder.MAX_SCRIPT_BYTES)
        self.assertIsNone(self.rt.tick(), "the animation clock alone does not enqueue a new snapshot")

    def test_edit_mixed_rule_preserves_timer_progress_and_other_flights(self):
        doc = flight.demo(["27", "29"], appearances={"27": look()})
        doc["vars"] = {"n": 0}
        doc["rules"][0]["actions"].append(dict(type="timer.interval", timer="t", seconds=5))
        doc["rules"].append(dict(when="timer", timer="t", repeat=True,
                                 actions=[dict(type="add", var="n", value=1)]))
        self.publish(doc)
        run = self.rt.active.run
        self.now.return_value = 31
        self.rt.tick()
        update = dict(op="update", rule=0, action=0, set=dict(appearance=look(color="#FA4235")))
        edited = compose.expand(dict(format=compose.FORMAT, ops=[update]), doc)
        # Replaying a projection must never materialize the original at an occupied site.
        self.publish(edited, [occupant("27")])
        self.assertEqual(self.rt.active.run, run)
        self.assertEqual(self.clocks(), {"27": 0, "29": 21000})
        self.assertEqual(self.rt.snapshot()["vars"], {"n": 1})
        self.assertEqual(self.rt.snapshot()["timers"], {"t": 4})
        self.now.return_value = 36
        self.rt.tick()
        self.assertEqual(self.clocks(), {"27": 5000, "29": 26000})
        self.rt.rollback([occupant("27")])
        self.assertEqual(self.rt.snapshot()["vars"], {"n": 2})
        self.assertEqual(self.clocks(), {"27": 0, "29": 26000})
        self.assertEqual(self.rt.snapshot()["buildingFlights"][0]["appearance"], look())

    def test_append_pause_and_disable_keep_independent_clocks(self):
        doc = flight.demo(["27", "29"])
        self.publish(doc)
        self.now.return_value = 16
        changed = flight.launch(doc, "28")
        changed["rules"][0]["actions"][0]["appearance"] = look()
        self.publish(changed)
        self.assertEqual(self.clocks(), {"27": 0, "29": 6000, "28": 0})
        self.now.return_value = 18
        self.publish(deepcopy(changed))
        self.rt.pause()
        self.now.return_value = 50
        self.rt.resume()
        expected = {"27": 2000, "29": 8000, "28": 2000}
        self.assertEqual(self.clocks(), expected)
        with self.assertRaises(flight.Occupied):
            self.rt.disable([occupant("27")])
        self.rt.disable()
        self.assertEqual(self.clocks(), {})
        self.now.return_value = 100
        self.rt.rollback([])
        self.assertEqual(self.clocks(), expected)
        self.rt.disable([occupant("27")], discard_failed=True)
        self.assertEqual(self.clocks(), expected)
        self.assertEqual(self.rt.snapshot()["buildingFlights"][0]["appearance"], look())

    def test_fault_recovery_resumes_previous_safe_look_and_clock(self):
        base = flight.demo(["27", "29"], appearances={"27": look()})
        self.publish(base)
        self.now.return_value = 17
        self.publish(flight.demo(["27", "29"], appearances={"27": look("新造型")}))
        self.assertEqual(self.clocks(), {"27": 0, "29": 7000})
        self.now.return_value = 19
        self.rt.rollback([], recover=True)
        self.assertEqual(self.clocks(), {"27": 7000, "29": 9000})
        self.assertEqual(self.rt.snapshot()["buildingFlights"][0]["appearance"], look())
