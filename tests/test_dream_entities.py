"""Exercises data-driven SDK rules, including independent non-combat worlds."""
import math
from types import SimpleNamespace
import unittest

from server import app, defense_geometry
from server.extensions import builder, conversation, entities, logic, navigation, runtime

START = ("room.start", None, None, None, None)


def make(*rules):
    return dict(sdk="2", title="自由组合", vars={}, rules=list(rules))


def start(*actions):
    return dict(when="room.start", actions=list(actions))


def actor(pid, x=0, z=0):
    return SimpleNamespace(id=pid, hp=100, position=lambda: (x, .12, z))


def race():
    return make(start(
        dict(type="route.create", id="赛道", stops=["胜券广场", "双塔棕榈道"]),
        dict(type="entity.define", id="车", hp=30, limit=1, speed=3, appearance={"parts":[
            dict(shape="box", at=[0,0,0], size=[1,1,1], color="#ff2200")]}),
        dict(type="entity.spawn", id="车", route="赛道")),
        dict(when="entity.arrived", entity="车", actions=[
            dict(type="atmosphere", weather="snow", light="normal"), dict(type="finish", text="到站")]))


def targets():
    return make(start(
        dict(type="entity.define", id="甲", hp=5, limit=1),
        dict(type="entity.define", id="乙", hp=5, limit=1),
        dict(type="entity.spawn", id="甲", at="转盘"),
        dict(type="entity.spawn", id="乙", at="图书馆前")),
        {"when":"entity.destroyed", "entity":"甲", "if":[{"alive":"乙","value":False}],
         "actions":[dict(type="finish", text="同时消失")]},
        dict(when="entity.destroyed", entity="乙", actions=[dict(type="finish", text="乙先消失")]),
        dict(when="entity.destroyed", entity="甲", actions=[dict(type="finish", text="甲先消失")]))


def deploy(doc):
    plan, _ = builder.validate(doc)
    state = logic.State()
    logic.dispatch(plan, state, [START], 0)
    return plan, state


class EntityTests(unittest.TestCase):
    def test_arbitrary_paths_and_seats(self):
        for name in navigation.LANDMARKS:
            self.assertTrue(all(app._nav_walkable(*p) for p in navigation.spawns(name, 10)))
        for stops in (["西门","东侧外环道","东门"], ["转盘","创美园","田径场"], ["东门","中轴路","西门"]):
            path = navigation.plan(stops)
            self.assertTrue(all(navigation.position(s) in path for s in stops))
            for a,b in zip(path,path[1:]):
                n = math.ceil(math.dist(a,b)*20)
                self.assertGreater(n, 0)
                for i in range(n):
                    x,z = (u+(v-u)*i/n for u,v in zip(a,b))
                    self.assertTrue(app._nav_walkable(x,z))
                    self.assertFalse(defense_geometry._mask(x,z,24) & 248)

    def test_same_rules_on_another_map(self):
        # Map queries belong to the host. The SDK script and outcomes stay identical.
        sites = {"胜券广场": (1., 5.), "双塔棕榈道": (4., 5.)}
        terrain = navigation.MapAdapter(sites.__getitem__, lambda stops: tuple(map(sites.get,stops)),
                                        lambda *_: (), lambda *_: True)
        doc = race()
        plan = logic.compile_script(doc, terrain=terrain)
        self.assertNotEqual(plan.definitions.routes["赛道"].points,
                            logic.compile_script(doc).definitions.routes["赛道"].points)
        state = logic.State()
        logic.dispatch(plan,state,[START],0)
        for i in range(1,7):
            state.scene.advance([],i/5,.2)
            logic.dispatch(plan,state,[],i/5)
            if state.finished:
                break
        self.assertEqual(state.scene.units[1].pos,(4.,.12,5.))
        self.assertTrue(state.finished)
        self.assertEqual(state.weather, "snow")

    def test_neutral_trip_and_custom_outcome(self):
        plan, state = deploy(race())
        for i in range(1, 201):
            state.scene.advance([], i/10, .1)
            logic.dispatch(plan, state, [], i/10)
            if state.finished:
                break
        self.assertTrue(state.finished)
        self.assertEqual(state.weather, "snow")
        self.assertEqual(logic.snapshot(plan,state,20)["objective"], "到站")
        self.assertFalse(state.scene.teams)
        doc = race()
        doc["rules"].pop()
        plan, state = deploy(doc)
        for i in range(1, 201):
            state.scene.advance([], i/10, .1)
            logic.dispatch(plan, state, [], i/10)
        self.assertFalse(state.finished, "arrival alone must not end a game")

    def test_simultaneous_damage_events_and_removal(self):
        for order, expected in (("乙甲","同时消失"), ("甲乙","同时消失"), ("乙","乙先消失")):
            plan, state = deploy(targets())
            for name in order:
                state.scene.apply(dict(type="entity.damage", id=name, amount=5), 1)
            logic.dispatch(plan,state,[],1)
            self.assertEqual(logic.snapshot(plan,state,1)["objective"],expected)
        plan, state = deploy(targets())
        state.scene.apply(dict(type="entity.remove", id="乙"), 1)
        logic.dispatch(plan,state,[],1)
        self.assertFalse(state.finished)
        self.assertFalse(state.scene.alive("乙"))

    def test_timer_route_batches_and_migration(self):
        attack = dict(range=7, damage=10, cooldown=.5)
        sides = [dict(type="faction.create", id=k, home=home, color="#339933", capacity=5, attack=attack)
                 for k,home in zip("甲乙",["东门","西门"])]
        paths = [dict(type="route.create", id=n, stops=["东门",n,"西门"])
                 for n in ("西侧林荫道","中轴路","东侧外环道")]
        kinds = [dict(type="entity.define", id=k, faction=k, speed=15, hp=25, limit=12, attack=attack)
                 for k in "甲乙"]
        waves = [dict(type="entity.spawn", id=k, route=path["id"], reverse=k=="乙", count=2)
                 for k in "甲乙" for path in paths]
        interval = dict(type="timer.interval", timer="增援", seconds=30)
        doc = make(start(*sides,*paths,*kinds,interval),start(*waves),
                   dict(when="timer",timer="增援",repeat=True,actions=waves))
        plan, state = deploy(doc)
        entities.check_schedule(plan)
        for i in range(901):
            logic.dispatch(plan,state,[],i/10)
            self.assertEqual(state.scene.serial,12*(1+i//300))
            state.scene.advance([],i/10,.1)
        self.assertTrue(state.scene.shots)
        self.assertFalse(state.finished)
        interval["seconds"] = 60
        new = logic.compile_script(doc)
        self.assertTrue(plan.compatible(new))
        logic.migrate(plan,new,state,105)
        self.assertEqual(state.timers["增援"],135)
        interval["seconds"] = 10
        for k in kinds:
            k["limit"] = 6
        with self.assertRaisesRegex(ValueError, "容量不足"):
            entities.check_schedule(logic.compile_script(doc))

    def test_uneven_factions_allies_spectators_and_cooldown(self):
        attack = dict(range=10,damage=13,cooldown=1)
        _, state = deploy(make(start(*[
            dict(type="faction.create", id=side, enemies=enemies, color="#bbbbbb", capacity=1, attack=attack)
            for side,enemies in (("蓝",["橙"]), ("紫",[]), ("橙",["蓝"]))])))
        a,b,c,d = players = [actor(i) for i in range(4)]
        game = state.scene
        game.assign(players)
        self.assertEqual(game.teams,{0:"蓝",1:"紫",2:"橙"})
        self.assertEqual(game.advance(players,0,.1),{0:13,2:13})
        self.assertEqual(game.advance(players,.5,.1),{})
        game.shift(50)
        self.assertEqual(game.advance(players,50.9,.1),{})
        game.assign([b,c,d])
        self.assertEqual(game.teams[d.id],"蓝")
        self.assertEqual(game.advance([b,c,d],51,.1),{2:13,3:13})

    def test_isolated_versions_rollback_and_replay(self):
        a,b = runtime.RoomRuntime(),runtime.RoomRuntime()
        for rt in (a,b):
            rt.activate(logic.compile_script(targets()), [])
            rt.tick()
        a.active.state.scene.apply(dict(type="entity.damage",id="甲",amount=4), 0)
        a.activate(logic.compile_script(race()), [])
        a.tick()
        a.rollback([])
        a.tick()
        self.assertEqual(a.snapshot()["scene"]["units"][0][-1],1)
        self.assertEqual(b.snapshot()["scene"]["units"][0][-1],5)
        a.active.state.scene.apply(dict(type="entity.damage",id="甲",amount=1), 0)
        a.tick()
        self.assertTrue(a.snapshot()["finished"])
        a.replay([])
        a.tick()
        self.assertEqual(a.snapshot()["scene"]["units"][0][-1],5)
        self.assertFalse(a.snapshot()["finished"])

    def test_projectile_arrival_dodge_pause_and_occlusion(self):
        from pathlib import Path
        import json
        doc = json.loads((Path(__file__).parents[1]/"docs/verification/projectile.json").read_text())
        plan,state = deploy(doc)
        game = state.scene
        x,z = game.defs.spawns["玩家方"][0]
        p = actor(1,x,z)
        game.assign([p])
        self.assertFalse(game.advance([actor(1,x+40,z)],0,.1))
        self.assertFalse(game.projectiles)
        self.assertFalse(game.advance([p],1,.1))
        self.assertFalse(game.shots)
        self.assertEqual(len(game.projectiles),1)
        bullet = game.projectiles[0]
        self.assertAlmostEqual(bullet.duration,.811,places=3)
        self.assertFalse(game.advance([p],1.5,.1))
        copy = game.copy()
        self.assertFalse(game.advance([actor(1,x+3,z)],2,.1))
        self.assertFalse(game.projectiles)
        self.assertEqual(len(copy.projectiles),1)
        copy.shift(30)
        self.assertAlmostEqual(copy.frame(31.5)["projectiles"][0][7],.5)
        self.assertFalse(copy.advance([p],31.7,.1))
        self.assertEqual(copy.advance([p],32,.1),{1:8})
        self.assertFalse(copy.advance([p],32.5,.1))
        self.assertFalse(copy.frame(32.5).get("projectiles"))
        game.defs.visible = lambda *_: False
        self.assertFalse(game.advance([p],4,.1))
        self.assertFalse(game.projectiles)

    def test_projectile_blast_uses_enemy_teams_and_current_positions(self):
        attack = dict(range=20,damage=7,cooldown=3,projectile=dict(speed=10,radius=2))
        plan,state = deploy(make(start(
            dict(type="faction.create",id="一",capacity=3,color="#228822",attack=attack),
            dict(type="faction.create",id="二",capacity=3,color="#882222",enemies=[]),
            dict(type="entity.define",id="花灯",faction="二",hp=5,limit=1),
            dict(type="entity.spawn",id="花灯",at="转盘"))))
        game = state.scene
        x,y,z = game.units[1].pos
        game.defs.visible = lambda a,b,h: a[0] < x-5 or b[2] <= z
        game.teams = {1:"一",2:"二",3:"二",4:"一"}
        party = [actor(1,x-10,z),actor(2,x,z),actor(3,x,z+1)]
        self.assertFalse(game.advance(party,0,.1))
        self.assertEqual(len(game.projectiles),1)
        self.assertEqual(game.advance([*party,actor(4,x+1,z)],1.1,.1),{2:7})
        self.assertFalse(game.units)
        self.assertEqual(game.events[0][0],"entity.destroyed")
        self.assertTrue(game.projectiles)  # player 4 launched simultaneously
        game.session.reset(game)
        self.assertFalse(game.projectiles or game.impacts)

    def test_projectile_validation_and_no_decorative_substitution(self):
        for bad in [None,{},dict(speed=True,radius=1),dict(speed=20,radius=-1),
                    dict(speed=99,radius=1),dict(speed=20,radius=1,color="bad")]:
            doc = race()
            doc["rules"][0]["actions"][1]["attack"] = dict(range=9,damage=1,cooldown=1,projectile=bad)
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                builder.validate(doc)
        with self.assertRaisesRegex(ValueError,"零席位"):
            builder.validate(make(start(dict(type="faction.create",id="山",capacity=0,color="#22ffaa",
                                             attack=dict(range=10,damage=2,cooldown=1)))))
        with self.assertRaisesRegex(ValueError,"发射者"):
            conversation._parse(dict(answer="会发射光球",suggestions=[],script=race()),
                                builder.validate,text="做个装置，走近会发射光球")
        with self.assertRaisesRegex(ValueError,"房间支持"):
            conversation._parse(dict(answer="我没有战斗系统",suggestions=[],script=None),
                                builder.validate,text="能自动攻击吗？")

    def test_schema_errors_and_shared_budget(self):
        for index,changes in [(0,dict(stops=["东门","不存在"])), (1,dict(hp=True)), (1,dict(speed=0)),
                              (1,dict(faction="不存在")), (2,dict(at=[])), (2,dict(reverse=1)),
                              (2,dict(route="不存在")), (2,dict(count=2))]:
            doc = race()
            doc["rules"][0]["actions"][index].update(changes)
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                builder.validate(doc)
        doc = race()
        actions = doc["rules"][0]["actions"]
        actions[1]["limit"] = 30
        actions.append(dict(type="npc.spawn",group="门卫",count=1,origin="here"))
        with self.assertRaisesRegex(ValueError, "30"):
            builder.validate(doc)
        actions.pop()
        actions[1]["appearance"]["parts"][0]["radial"] = 8
        with self.assertRaisesRegex(ValueError, "192"):
            builder.validate(doc)
        doc = targets()
        doc["rules"].append(doc["rules"].pop(1))
        with self.assertRaisesRegex(ValueError, "截断"):
            builder.validate(doc)


class ChatTests(unittest.IsolatedAsyncioTestCase):
    async def test_no_offline_template(self):
        with self.assertRaisesRegex(ValueError, "模型"):
            await conversation.respond(None,"两个校门分别是双方基地，沿三条路每 30 秒派出一队小兵。每队五人，摧毁对方基地就赢。",
                                       [],None,{},builder.validate)
