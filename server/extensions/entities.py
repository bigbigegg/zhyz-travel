"""SDK 2 entity definitions and bounded room-local component simulation."""
from __future__ import annotations

import math
from bisect import bisect_right
from collections import Counter
from copy import deepcopy
from dataclasses import dataclass, field, replace
from itertools import accumulate
from typing import Callable

from . import interactions

EVENTS = ("entity.destroyed", "entity.arrived")
DEFINITIONS = ("faction.create", "route.create", "entity.define", *interactions.DECLARATIONS)
ACTIONS = {
    **interactions.ACTIONS,
    "faction.create": ("id", "color", "capacity"),
    "route.create": ("id", "stops"),
    "entity.define": ("id", "hp", "limit"),
    "entity.spawn": ("id",),
    "entity.damage": ("id", "amount"),
    "entity.remove": ("id",),
}
OPTIONAL = {
    **interactions.OPTIONAL,
    "faction.create": ("home", "enemies", "attack", "respawn"),
    "entity.define": ("faction", "speed", "attack", "appearance", "height", "lifetime"),
    "entity.spawn": ("at", "route", "reverse", "patrol", "count"),
}


@dataclass(frozen=True)
class Route:
    points: tuple
    distances: tuple

    @classmethod
    def compile(cls, points):
        legs = (math.dist(a,b) for a,b in zip(points, points[1:]))
        return cls(points, tuple(accumulate(legs, initial=0.)))

    @property
    def length(self):
        return self.distances[-1]

    def pose(self, distance, reverse):
        d = self.length-distance if reverse else distance
        i = max(0, min(len(self.points)-2, bisect_right(self.distances, d)-1))
        x, z = self.points[i]
        dx, dz = self.points[i+1][0]-x, self.points[i+1][1]-z
        t = (d-self.distances[i])/(self.distances[i+1]-self.distances[i])
        return (x+dx*t, .12, z+dz*t), math.atan2(dx,dz) + reverse*math.pi


@dataclass
class Definitions:
    visible: Callable
    factions: dict = field(default_factory=dict)
    routes: dict = field(default_factory=dict)
    types: dict = field(default_factory=dict)
    spawns: dict = field(default_factory=dict)
    sites: dict = field(default_factory=dict)
    items: dict = field(default_factory=dict)
    interactions: dict = field(default_factory=dict)
    rounds: bool = False

    @property
    def capacity(self):
        return sum(spec["limit"] for spec in self.types.values())

    def hostile(self, side, target):
        if not side or not target or target == side:
            return False
        return target in self.factions[side].get("enemies", self.factions)


def compile_definitions(rules, actions, model_costs, terrain):
    from .logic import _color, _fields, _identifier, _integer, _number, _validate_parts
    defs = Definitions(visible=terrain.visible)
    routes = {}
    tables = dict(zip(DEFINITIONS, (defs.factions, routes, defs.types, defs.items, defs.interactions)))
    for (i, _), a in actions.items():
        kind = a["type"]
        if kind not in ACTIONS or kind == "round.next":
            continue
        key = _identifier(a["id"])
        if kind in tables:
            rule = rules[i]
            if rule["when"] != "room.start" or rule.get("repeat") or rule.get("if"):
                raise ValueError(f"{kind} 只能放在无条件、不重复的 room.start")
            if key in tables[kind]:
                raise ValueError(f"{kind} 重复定义 {key}")
            tables[kind][key] = a
        if "attack" in a:
            attack = a["attack"]
            _fields(attack, ("range", "damage", "cooldown"), ("projectile",))
            if "projectile" in attack:
                projectile = attack["projectile"]
                _fields(projectile, ("speed", "radius"), ("color",))
                _number(projectile["speed"], 3, 60)
                _number(projectile["radius"], .25, 6)
                if "color" in projectile:
                    _color(projectile["color"])
            _number(attack["range"], 1, 25)
            _integer(attack["damage"], 1, 500)
            _number(attack["cooldown"], .25, 60)
        if kind == "faction.create":
            _color(a["color"])
            if type(a.get("respawn",True)) is not bool:
                raise ValueError("respawn 只能为布尔值")
            _integer(a["capacity"], 0, 10)
            if not a["capacity"] and "attack" in a:
                raise ValueError("faction.create.attack 只作用于玩家，零席位阵营请把 attack 放在 entity.define 中")
            if "home" in a:
                terrain.position(a["home"])
            enemies = a.get("enemies", [])
            if type(enemies) is not list or len(enemies) > 6:
                raise ValueError("enemies 应为阵营编号数组")
            for enemy in enemies:
                _identifier(enemy)
        elif kind == "route.create":
            stops = a["stops"]
            if type(stops) is not list or not 2 <= len(stops) <= 6:
                raise ValueError("stops 需要 2 至 6 个有序地标")
            for name in stops:
                terrain.position(name)
        elif kind == "entity.define":
            _integer(a["hp"], 1, 100000)
            _integer(a["limit"], 1, 30)
            _number(a.get("height", 1.6), .3, 12)
            if "faction" in a:
                _identifier(a["faction"])
            if "speed" in a:
                _number(a["speed"], .2, 18)
            if "lifetime" in a:
                _integer(a["lifetime"], 1, 600)
            look = a.get("appearance", "robot")
            if type(look) is dict:
                _fields(look, ("parts",))
                model_costs["entity:"+key] = _validate_parts(look["parts"])*a["limit"]
            elif look not in ("robot", "crystal"):
                raise ValueError("appearance 应为 robot、crystal 或自定义 {parts}")
        elif kind == "entity.damage":
            _integer(a["amount"], 1, 100000)
    if len(defs.factions) > 6 or len(routes) > 8 or len(defs.types) > 16:
        raise ValueError("最多 6 个阵营、8 条路线、16 种实体")
    if sum(f["capacity"] for f in defs.factions.values()) > 10:
        raise ValueError("玩家席位合计不能超过 10，非玩家阵营用 capacity=0")
    for key, f in defs.factions.items():
        if any(e not in defs.factions or e == key for e in f.get("enemies", ())):
            raise ValueError("敌对关系只能引用已声明的其他阵营")
        if "home" in f and f["capacity"]:
            defs.spawns[key] = terrain.spawns(f["home"], f["capacity"])
    for spec in defs.types.values():
        if "attack" in spec and "faction" not in spec:
            raise ValueError("自动攻击的实体需要 faction，另声明可被攻击的敌对阵营")
        if "faction" in spec and spec["faction"] not in defs.factions:
            raise ValueError("实体引用了不存在的阵营")
    interactions.compile_rules(defs, rules, terrain)
    moving, spawned = set(), set()
    for a in actions.values():
        if a["type"] not in ("entity.spawn","entity.damage","entity.remove"):
            continue
        key = a["id"]
        if key not in defs.types:
            raise ValueError(f"请先用 entity.define 声明 {key}")
        if a["type"] != "entity.spawn":
            continue
        spawned.add(key)
        _integer(a.get("count", 1), 1, defs.types[key]["limit"])
        if ("at" in a) == ("route" in a):
            raise ValueError("entity.spawn 只选 at 地标或 route 路线其一")
        if "route" in a:
            if _identifier(a["route"]) not in routes or "speed" not in defs.types[key]:
                raise ValueError(f"{key} 沿路移动需声明路线并设置实体 speed")
            moving.add(key)
        else:
            site = terrain.position(a["at"])
            defs.sites[a["at"]] = site
        for k in ("reverse", "patrol"):
            if k in a and ("route" not in a or type(a[k]) is not bool):
                raise ValueError(f"{k} 只接受布尔值且需要路线")
    terminal = set()
    for rule in rules:
        if rule["when"] in EVENTS:
            valid = moving if rule["when"] == "entity.arrived" else spawned
            if _identifier(rule["entity"]) not in valid:
                raise ValueError("实体事件需要对应的生成动作，抵达事件还需要路线")
            trigger = rule["when"], rule["entity"]
            if trigger in terminal:
                raise ValueError(f"{trigger} 已被前面的无条件 finish 截断。请用完整 SDK 2 调整顺序，先判断有条件的结局。")
            if not rule.get("if") and any(a["type"] == "finish" for a in rule["actions"]):
                terminal.add(trigger)
        for cond in rule.get("if", []):
            if "alive" in cond and cond["alive"] not in defs.types:
                raise ValueError("alive 条件引用了不存在的实体")
    if not (defs.types or defs.factions or routes or defs.items or defs.interactions or defs.rounds):
        return None
    defs.routes = {key: Route.compile(terrain.plan(a["stops"])) for key,a in routes.items()}
    return defs


def check_schedule(plan):
    """Flag generated periodic convoys that cannot fit a second departure."""
    defs = plan.definitions
    if not defs or not plan.intervals:
        return
    batches = Counter()
    lengths = {}
    cleared = {a["id"] for a in plan.actions.values() if a["type"] == "entity.remove"}
    for rule in plan.script["rules"]:
        if (rule["when"] != "timer" or not rule.get("repeat") or rule.get("if")
                or rule["timer"] not in plan.intervals):
            continue
        timer = rule["timer"]
        for action in rule["actions"]:
            if action["type"] != "entity.spawn" or "route" not in action:
                continue
            key = action["id"]
            spec = defs.types[key]
            period = plan.intervals[timer]
            if key in cleared or spec.get("lifetime", math.inf) <= period:
                continue
            distance = defs.routes[action["route"]].length
            if distance > 2*period*spec["speed"]:
                batches[timer,key] += action.get("count", 1)
                lengths[action["route"]] = round(distance)
    short = [f"{key} 每轮 {n} 个需 limit≥{2*n}" for (_,key),n in batches.items()
             if defs.types[key]["limit"] < 2*n]
    if short:
        raise ValueError("连续生成的容量不足，" + "，".join(short) + f"。路线长度（米）{lengths}。"
                         "考虑提高 speed，核对每条 stops 包含起终点及中途地标，所有 limit 总和≤30。")


@dataclass
class Entity:
    uid: int
    kind: str
    hp: int
    pos: tuple
    yaw: float = 0.
    route: str | None = None
    distance: float = 0.
    reverse: bool = False
    patrol: bool = False
    ready: float = 0.
    expires: float = math.inf


MAX_PROJECTILES = 128


@dataclass(frozen=True)
class Projectile:
    side: str
    origin: tuple
    aim: tuple
    launched: float
    duration: float
    damage: int
    radius: float
    color: str

    def frame(self, now):
        return [self.color, *self.origin, *self.aim, round(now-self.launched, 3),
                round(self.duration, 3), self.radius]


@dataclass
class Scene:
    defs: Definitions
    units: dict = field(default_factory=dict)
    serial: int = 0
    teams: dict = field(default_factory=dict)
    ready: dict = field(default_factory=dict)
    events: list = field(default_factory=list)
    shots: list = field(default_factory=list)
    projectiles: list = field(default_factory=list)
    impacts: list = field(default_factory=list)
    next_frame: float = 0.
    session: interactions.Session | None = None

    def __post_init__(self):
        if self.session is None and (self.defs.items or self.defs.interactions or self.defs.rounds
                                     or self.defs.factions):
            self.session = interactions.Session()

    def copy(self):
        return replace(self, units={k:replace(u) for k,u in self.units.items()},
                       teams=self.teams.copy(), ready=self.ready.copy(),
                       events=self.events.copy(), shots=self.shots.copy(),
                       projectiles=self.projectiles.copy(), impacts=self.impacts.copy(),
                       session=self.session.copy() if self.session else None)

    def shift(self, elapsed):
        self.ready = {pid:t+elapsed for pid,t in self.ready.items()}
        for u in self.units.values():
            u.ready += elapsed
            u.expires += elapsed
        self.next_frame = 0.
        self.shots.clear()
        self.impacts.clear()
        self.projectiles = [replace(p, launched=p.launched+elapsed) for p in self.projectiles]
        if self.session:
            self.session.holds.clear()
            self.session.await_release.clear()

    def leave(self, pid, pos=None):
        if self.session:
            self.session.exit(self,pid,pos)
            self.session.fallen.discard(pid)
        self.teams.pop(pid, None)
        self.ready.pop(pid, None)

    def assign(self, players):
        ids = [p.id for p in players]
        for pid in self.teams.keys()-set(ids):
            self.leave(pid)
        if self.defs.rounds and self.session.running:
            return  # Mid-round arrivals wait for the next roster.
        counts = Counter(self.teams.values())
        for pid in ids:
            if pid not in self.teams:
                available = [k for k,f in self.defs.factions.items() if counts[k] < f["capacity"]]
                if available:
                    side = min(available, key=counts.__getitem__)
                    self.teams[pid] = side
                    counts[side] += 1

    def alive(self, key):
        return any(u.kind == key for u in self.units.values())

    def _event(self, name, kind):
        # As with zone.enter, simultaneous signals of one kind coalesce.
        event = (name, None, None, None, kind)
        if event not in self.events:
            self.events.append(event)

    def _damage(self, u, amount):
        u.hp -= amount
        if u.hp <= 0:
            del self.units[u.uid]
            self._event("entity.destroyed", u.kind)

    def apply(self, a, now):
        key = a["id"]
        spec = self.defs.types[key]
        batch = [u for u in self.units.values() if u.kind == key]
        if a["type"] == "entity.damage":
            for u in batch:
                self._damage(u, a["amount"])
        elif a["type"] == "entity.remove":
            for u in batch:
                del self.units[u.uid]
        else:
            count = a.get("count", 1)
            if len(batch)+count > spec["limit"]:
                return f"{key} 已达容量，本批未生成"
            route = a.get("route")
            reverse = a.get("reverse", False)
            for j in range(count):
                self.serial += 1
                u = Entity(self.serial, key, spec["hp"], (), route=route, reverse=reverse,
                           patrol=a.get("patrol", False), expires=now+spec.get("lifetime", math.inf))
                if route:
                    line = self.defs.routes[route]
                    u.distance = min(1.6*j, line.length*j/count)
                    u.pos, u.yaw = line.pose(u.distance, reverse)
                else:
                    x,z = self.defs.sites[a["at"]]
                    u.pos = (x,.12,z)
                self.units[u.uid] = u

    def expire(self, now):
        self.units = {i:u for i,u in self.units.items() if u.expires > now}

    def _impact(self, targets, now, damage, hits):
        # Aim is frozen at launch. Check who is still in the impact area at arrival.
        flying = []
        self.impacts = [p for p in self.impacts if now < p.launched+p.duration+.35]
        for p in self.projectiles:
            if now < p.launched+p.duration:
                flying.append(p)
                continue
            if len(self.impacts) < MAX_PROJECTILES:
                self.impacts.append(p)
            for team, pos, target in targets:
                if (self.defs.hostile(p.side, team) and math.dist(pos, p.aim) <= p.radius
                        and self.defs.visible(p.aim, pos, .93)):
                    if isinstance(target, Entity):
                        hits[target.uid] += p.damage
                    else:
                        damage[target] += p.damage
        self.projectiles = flying

    def advance(self, players, now, dt):
        """Take one simultaneous targeting snapshot. Emit facts, never decide winners."""
        self.expire(now)
        targets = [(self.teams[p.id],pos,p.id) for p in players if p.id in self.teams
                   and (pos := p.position()) is not None]
        targets += [(self.defs.types[u.kind].get("faction"), u.pos, u) for u in self.units.values()]
        damage, hits = Counter(), Counter()
        self._impact(targets, now, damage, hits)
        for side, pos, actor in targets:
            unit = isinstance(actor, Entity)
            spec = self.defs.types[actor.kind] if unit else self.defs.factions[side]
            attack = spec.get("attack")
            if attack:
                choices = [(math.dist(pos,q), q, target) for team,q,target in targets
                           if self.defs.hostile(side, team)]
                engaged = False
                for distance, q, target in sorted(choices, key=lambda t:t[0]):
                    if distance > attack["range"]:
                        break
                    projectile = attack.get("projectile")
                    muzzle = spec.get("height", 1.6)*.75 if unit and projectile else .93
                    if not self.defs.visible(pos, q, muzzle):
                        continue
                    engaged = True
                    if (actor.ready if unit else self.ready.get(actor,0)) <= now:
                        if projectile:
                            if len(self.projectiles) >= MAX_PROJECTILES:
                                break
                            origin = (pos[0], pos[1]+muzzle, pos[2])
                            end = (q[0], q[1]+.93, q[2])
                            duration = max(.05, math.dist(origin,end)/projectile["speed"])
                            self.projectiles.append(Projectile(
                                side, origin, tuple(q), now, duration, attack["damage"],
                                projectile["radius"], projectile.get("color",self.defs.factions[side]["color"])))
                            self.next_frame = 0
                        elif isinstance(target, Entity):
                            hits[target.uid] += attack["damage"]
                        else:
                            damage[target] += attack["damage"]
                        if unit:
                            actor.ready = now+attack["cooldown"]
                        else:
                            self.ready[actor] = now+attack["cooldown"]
                        if not projectile and len(self.shots) < 80:
                            self.shots.append([side, *[round(v,2) for v in (*pos,*q)]])
                    if unit:
                        actor.yaw = math.atan2(q[0]-pos[0], q[2]-pos[2])
                    break
                if engaged:
                    continue
            if unit and actor.route:
                line = self.defs.routes[actor.route]
                actor.distance = min(line.length, actor.distance+spec["speed"]*max(0,min(.2,dt)))
                actor.pos, actor.yaw = line.pose(actor.distance, actor.reverse)
                if actor.distance >= line.length:
                    self._event("entity.arrived", actor.kind)
                    if actor.patrol:
                        actor.reverse = not actor.reverse
                        actor.distance = 0.
                    else:
                        actor.route = None
        for uid, amount in hits.items():
            self._damage(self.units[uid], amount)
        return damage

    def frame(self, now=0):
        data = dict(teams=self.teams.copy(), units=[
            [u.uid, u.kind, round(u.pos[0],2), round(u.pos[2],2), round(u.yaw,2), u.hp]
            for u in self.units.values()])
        if self.projectiles or self.impacts:
            data["projectiles"] = [p.frame(now) for p in (*self.projectiles, *self.impacts)]
        if self.session and (self.defs.rounds or self.defs.interactions or self.defs.items):
            data["activity"] = self.session.frame()
        return data

    def snapshot(self, now=0):
        return dict(self.frame(now), rounds=self.defs.rounds,
                    sites={v["at"]:self.defs.sites[v["at"]] for v in self.defs.interactions.values()
                           if "at" in v},
                    interactions={k: v["seconds"] for k,v in self.defs.interactions.items()},
                    factions=deepcopy(list(self.defs.factions.values())),
                    types=deepcopy(list(self.defs.types.values())), spawns=self.defs.spawns.copy(),
                    paths=[p.points for p in self.defs.routes.values()])
