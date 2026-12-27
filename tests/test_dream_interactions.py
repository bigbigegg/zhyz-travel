"""Replay two real model outputs through the public SDK and a simulated room clock."""
import json
from pathlib import Path
from types import SimpleNamespace
import unittest

from server.extensions import builder, logic


def output(name):
    return json.loads((Path(__file__).parents[1]/"docs"/"verification"/(name+".json")).read_text())


class ActivityTests(unittest.TestCase):
    def start(self, name="rounds", count=10):
        self.plan, _ = builder.validate(output(name))
        self.state = logic.State()
        logic.dispatch(self.plan, self.state, [("room.start", None, None, None, None)], 0)
        self.game = self.state.scene
        self.session = self.game.session
        self.now = 0
        self.players = [SimpleNamespace(id=i+1) for i in range(count)]
        self.positions = {p.id: (0,.12,0) for p in self.players}
        self.game.assign(self.players)
        if self.session.begin(self.game):
            self.tick()

    def tick(self, seconds=0):
        self.now += seconds
        self.session.update(self.game, self.positions, self.now)
        logic.dispatch(self.plan, self.state, [], self.now)

    def move(self, pid, at):
        x,z = self.game.defs.sites[at]
        self.positions[pid] = (x,.12,z)
        self.session.move(pid, self.positions[pid])

    def press(self, pid, key, seconds=0):
        for _ in range(round(seconds*4)+1):
            self.session.input(self.game, pid, self.positions[pid],
                               {"round":self.session.number, "id":key}, self.now)
            self.tick()
            if seconds:
                self.now += .25

    def eliminate(self, *ids):
        for pid in ids:
            self.session.exit(self.game, pid, self.positions.pop(pid))
        self.tick()

    def restart(self, attack, defense):
        self.assertEqual((self.state.vars["进攻分"], self.state.vars["防守分"]), (attack, defense))
        self.assertFalse(self.session.running)
        self.assertFalse(self.state.timers)
        self.assertFalse(self.state.finished)
        self.positions = {p.id: (0,.12,0) for p in self.players}
        self.assertTrue(self.session.begin(self.game))
        self.tick()
        self.assertEqual(self.session.items["能量核心"].holder, 1)
        self.assertEqual(self.state.timers, {"回合":self.now+120})

    def test_two_sites_and_five_rounds(self):
        self.start()
        self.assertEqual(list(self.game.teams.values()), ["进攻方","防守方"]*5)
        self.move(1,"创美园")
        self.press(1,"创美园部署",3)
        self.assertEqual(self.state.timers, {"触发":self.now-.25+40})
        self.eliminate(1,3,5,7,9)
        self.assertTrue(self.session.running)
        self.tick(40)
        self.restart(1,0)
        self.move(1,"中轴路")
        self.press(1,"中轴路部署",3)
        self.move(2,"中轴路")
        self.press(2,"解除部署",5)
        self.restart(1,1)
        self.tick(120)
        self.restart(1,2)
        self.eliminate(2,4,6,8,10)
        self.restart(2,2)
        self.move(1,"中轴路")
        self.press(1,"中轴路部署",3)
        self.eliminate(2,4,6,8,10)
        self.assertEqual(self.state.vars["进攻分"],3)
        self.assertTrue(self.state.finished)
        self.assertEqual(self.session.number,5)

    def test_wait_late_join_and_final_departure(self):
        self.start(count=1)
        self.assertFalse(self.session.running)
        self.assertFalse(self.state.timers)
        self.players.append(SimpleNamespace(id=2))
        self.game.assign(self.players)
        self.assertTrue(self.session.begin(self.game))
        self.tick()
        self.game.assign(self.players+[SimpleNamespace(id=3)])
        self.assertNotIn(3,self.game.teams)
        self.eliminate(1)
        self.restart(0,1)
        self.tick(120)
        self.restart(0,2)
        self.game.leave(1)
        self.tick()
        self.assertTrue(self.state.finished)
        self.assertEqual(self.state.vars["防守分"],3)

    def test_custody_exclusivity_cancellation_and_isolation(self):
        self.start()
        for i in range(1,6):
            self.move(i,"中轴路")
        self.press(1,"创美园部署")
        self.assertFalse(self.session.holds)
        self.press(1,"中轴路部署",1)
        self.press(1,None)
        self.assertFalse(self.session.holds)
        self.press(1,"中轴路部署",1)
        self.move(1,"创美园")
        self.move(1,"中轴路")
        self.assertFalse(self.session.holds)
        self.press(1,"中轴路部署",1)
        self.tick(1)
        self.assertFalse(self.session.holds)
        self.press(1,"中轴路部署",1)
        saved = self.state.copy()
        self.eliminate(1)
        self.assertEqual(self.session.items["能量核心"].state,"loose")
        self.assertEqual(saved.scene.session.items["能量核心"].holder,1)
        self.press(2,"拾取核心",1)
        self.assertEqual(self.session.items["能量核心"].state,"loose")
        for _ in range(5):
            self.press(3,"拾取核心")
            self.press(5,"拾取核心")
            self.tick(.25)
        self.assertEqual(self.session.items["能量核心"].holder,3)
        self.game.leave(3)
        self.press(5,"拾取核心",1)
        self.assertEqual(self.session.items["能量核心"].holder,5)
        self.press(5,None)
        self.session.input(self.game,5,self.positions[5],dict(round=0,id="中轴路部署"),self.now)
        self.assertFalse(self.session.holds)
        self.game.defs.visible = lambda *args: False
        self.press(5,"中轴路部署")
        self.assertFalse(self.session.holds)

    def test_cooperative_noncombat_delivery(self):
        self.start("courier",2)
        self.move(2,"胜券广场")
        self.press(2,"捡起快递手册",1)
        self.assertEqual(self.session.items["快递手册"].holder,2)
        self.press(2,None)
        self.move(2,"双塔棕榈道")
        self.press(2,"放下快递手册",2)
        self.assertTrue(self.state.finished)
        self.assertEqual(self.state.weather,"snow")

    def test_invalid_op_graph_and_round_rules(self):
        for change in (dict(op="use"),dict(op="consume"),dict(item="无"),dict(seconds=0),dict(faction="无")):
            script = output("courier")
            script["rules"][0]["actions"][2].update(change)
            with self.assertRaises(ValueError):
                builder.validate(script)
        script = output("rounds")
        script["rules"] = [r for r in script["rules"] if r["when"]!="round.start"]
        with self.assertRaises(ValueError):
            builder.validate(script)

    def test_use_on_custom_map_requires_fresh_press(self):
        from server.extensions.navigation import MapAdapter
        terrain = MapAdapter(lambda site: (11,12), lambda stops: (), lambda *_: (), lambda *_: True)
        script = dict(sdk="2",title="灯塔",vars={"亮灯":0},rules=[
            dict(when="room.start",actions=[dict(type="interaction.create",id="转动",op="use",
                                                 at="港口灯塔",seconds=.5,range=2)]),
            dict(when="interaction.complete",interaction="转动",repeat=True,
                 actions=[dict(type="add",var="亮灯",value=1)])])
        self.plan = logic.compile_script(script,terrain=terrain)
        self.state = logic.State()
        logic.dispatch(self.plan,self.state,[("room.start",None,None,None,None)],0)
        self.game = self.state.scene
        self.session = self.game.session
        self.session.begin(self.game)
        self.positions = {1:(11,.12,12)}
        self.now = 0
        self.press(1,"转动",2)
        self.assertEqual(self.state.vars["亮灯"],1)
        self.press(1,None)
        self.press(1,"转动",.5)
        self.assertEqual(self.state.vars["亮灯"],2)
        self.assertEqual(self.game.snapshot()["sites"],{"港口灯塔":(11,12)})

    def test_model_cannot_promise_missing_pickup(self):
        from server.extensions import conversation
        script = output("rounds")
        start = script["rules"][0]
        start["actions"] = [a for a in start["actions"] if a.get("op")!="take"]
        with self.assertRaisesRegex(ValueError,"op=take"):
            conversation._parse(dict(answer="物品掉落，队友可以捡。",script=script,suggestions=[]),
                                builder.validate,text="队友可以捡起")
