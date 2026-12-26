"""SDK 2. Finite event batches, integer conditions and a closed action vocabulary."""
from __future__ import annotations

import math
import operator
import re
from copy import deepcopy
from dataclasses import dataclass, field

from . import world

REGIONS = ("building.enter", "zone.enter", "zone.leave")
EVENTS = ("room.start", "player.enter", "player.leave", "player.death", *REGIONS, "timer", "player.choice")
OPS = {"==": operator.eq, "!=": operator.ne, ">": operator.gt, ">=": operator.ge,
       "<": operator.lt, "<=": operator.le}
ACTIONS = {
    "set": ("var", "value"), "add": ("var", "value"),
    "timer.start": ("timer", "seconds"), "timer.cancel": ("timer",),
    "npc.spawn": ("group", "building", "floor", "count"), "npc.remove": ("group",),
    "ui.broadcast": ("text",), "objective": ("text",), "finish": ("text",),
    "atmosphere": ("light", "weather"), "choices": ("options",),
    "terrain.create": ("id", "shape", "origin", "direction", "length", "width", "rise", "material"),
    "terrain.remove": ("id",),
    "object.create": ("id", "kind", "height", "bubbles", "origin"),
    "object.remove": ("id",),
}
OPTIONAL = {"npc.spawn": ("zone", "name"), "objective": ("building", "floor", "zone")}
MAX_NPCS = 30
MAX_PLATFORMS = 12
MAX_PROPS = 8
FOUNTAIN = (-94, .175, -182)  # 创美泉 · 圆形铺地 (world axes)
DIRECTIONS = {"north": (0, -1), "south": (0, 1), "east": (1, 0), "west": (-1, 0)}
FIRST_ID = 61000
TOKEN = re.compile(r"\{(\w{1,24})\}")


def _fields(obj, required, optional=()):
    if type(obj) is not dict or not set(required) <= obj.keys() <= set(required + optional):
        raise ValueError("请检查 SDK 2 字段，必填 " + ", ".join(required))


def _integer(value, lo=-999999, hi=999999):
    if type(value) is not int or not lo <= value <= hi:
        raise ValueError(f"需要 {lo} 至 {hi} 之间的整数")
    return value


def _identifier(name):
    if type(name) is not str or not re.fullmatch(r"\w{1,24}", name):
        raise ValueError("标识符只允许 1 至 24 个字母、汉字、数字或下划线")
    return name


def _text(text, limit, variables):
    if type(text) is not str or not text.strip() or len(text) > limit or not text.isprintable():
        raise ValueError(f"请输入 1 至 {limit} 个可显示字符")
    if any(key not in variables for key in TOKEN.findall(text)) or re.search("[{}]", TOKEN.sub("", text)):
        raise ValueError("文本中只能引用已声明的 {变量名}")


def _render(text, state, limit=80):
    return TOKEN.sub(lambda m: str(state.vars[m[1]]), text)[:limit]


def _spaces(item):
    if "building" not in item or "floor" not in item:
        raise ValueError("地点需要同时指定建筑编号和楼层")
    spaces = world.get_spaces(item["building"], item["floor"])
    if "zone" in item:
        _integer(item["zone"], 1, len(spaces))
    return spaces


def _validate_terrain(actions):
    origins = {}
    removed = set()
    for action in actions.values():
        if action["type"] not in ("terrain.create", "terrain.remove"):
            continue
        key = _identifier(action["id"])
        if key in ("here", "target"):
            raise ValueError("here 和 target 是保留的起点名称")
        if action["type"] == "terrain.remove":
            removed.add(key)
            continue
        if (action["shape"] not in ("bridge", "ramp", "island")
                or action["material"] not in ("stone", "grass", "glass", "ice")
                or action["direction"] not in (*DIRECTIONS, "forward")):
            raise ValueError("不支持的平台形状、材质或朝向")
        length = _integer(action["length"], 2, 80)
        _integer(action["width"], 2, 32)
        _integer(action["rise"], 0, min(24, length // 3) if action["shape"] == "ramp" else 0)
        origins.setdefault(key, set()).add(_identifier(action["origin"]))
    if len(origins) > MAX_PLATFORMS:
        raise ValueError("每个梦境最多 12 个平台")
    if not removed <= origins.keys():
        raise ValueError("只能移除脚本中声明的平台")
    # A cycle could advance the same chain indefinitely on recurring events.
    resolved = {"here", "target"}
    while origins:
        ready = [key for key, parents in origins.items() if parents <= resolved]
        if not ready:
            raise ValueError("平台起点引用不存在或形成了循环")
        for key in ready:
            del origins[key]
            resolved.add(key)


def _create_terrain(state, action):
    x, y, z, yaw = state.anchor
    parent = None
    if action["origin"] == "target":
        if state.target is None:
            raise ValueError("请先用魔法棒选中起点")
        x, y, z, yaw = state.target
    elif action["origin"] != "here":
        parent = state.terrain.get(action["origin"])
        if parent is None:
            raise ValueError("请先创建起点平台 " + action["origin"])
        x = parent["x"] + parent["dx"] * parent["length"]
        z = parent["z"] + parent["dz"] * parent["length"]
        y = parent["y"] + parent["rise"]
    if action["direction"] == "forward":
        dx, dz = (parent["dx"], parent["dz"]) if parent else (math.sin(yaw), math.cos(yaw))
    else:
        dx, dz = DIRECTIONS[action["direction"]]
    length, width, rise = action["length"], action["width"], action["rise"]
    # Both ends and their corners must fit the hosted room movement protocol.
    if not (max(abs(x), abs(x + dx * length)) + abs(dz) * width / 2 < 6400
            and max(abs(z), abs(z + dz * length)) + abs(dx) * width / 2 < 6400
            and -655 <= y <= y + rise <= 655):
        raise ValueError("平台超出了可移动范围")
    state.terrain[action["id"]] = dict(id=action["id"], shape=action["shape"], material=action["material"],
                                       x=x, y=y, z=z, dx=dx, dz=dz, length=length, width=width, rise=rise)


def _create_prop(state, action):
    if action["origin"] == "target":
        if state.target is None:
            raise ValueError("请先用魔法棒选中放置点")
        x, y, z, _ = state.target
    elif action["origin"] == "fountain":
        x, y, z = FOUNTAIN
    else:
        x, y, z, yaw = state.anchor
        x += 8 * math.sin(yaw)
        z += 8 * math.cos(yaw)
    if not (abs(x) < 6400 and abs(z) < 6400 and -655 <= y <= y + action["height"] <= 655):
        raise ValueError("物体超出了可移动范围")
    state.props[action["id"]] = dict(id=action["id"], kind=action["kind"], height=action["height"],
                                      bubbles=action["bubbles"], x=x, y=y, z=z)


@dataclass(frozen=True)
class Plan:
    script: dict
    locations: dict
    handlers: dict
    actions: dict
    points: dict
    offsets: dict
    count: int

    @property
    def title(self):
        return self.script["title"]

    @property
    def uses_target(self):
        return any(a.get("origin") == "target" for a in self.actions.values())

    @property
    def here_ids(self):
        return {a["id"] for a in self.actions.values() if a.get("origin") == "here"}

    def summary(self):
        return dict(sdk="2", title=self.title, count=self.count, rules=len(self.script["rules"]),
                    permissions=sorted({a["type"] for a in self.actions.values()}))

    def compatible(self, other):
        if not isinstance(other, Plan) or self.script["vars"] != other.script["vars"]:
            return False

        def structure(plan):
            return [dict(rule, actions=[{k: v for k, v in a.items() if k != "text"}
                                        for a in rule["actions"]]) for rule in plan.script["rules"]]
        return structure(self) == structure(other)


def compile_script(script):
    _fields(script, ("sdk", "title", "vars", "rules"))
    variables, rules = script["vars"], script["rules"]
    if script["sdk"] != "2" or type(variables) is not dict or len(variables) > 16:
        raise ValueError("SDK 2 最多声明 16 个变量")
    if type(rules) is not list or not 1 <= len(rules) <= 24:
        raise ValueError("SDK 2 需要 1 至 24 条规则")
    _text(script["title"], 32, {})
    for key, value in variables.items():
        _identifier(key)
        _integer(value)

    locations, handlers, actions, points, groups = {}, {}, {}, {}, {}
    timers = set()
    props = set()
    capacity = {}
    for i, rule in enumerate(rules):
        if type(rule) is not dict or rule.get("when") not in EVENTS:
            raise ValueError("不支持的 SDK 2 事件")
        event = rule["when"]
        required, optional = ("when", "actions"), ("if", "repeat")
        if event in REGIONS:
            required += ("building", "floor")
            optional += ("zone",)
        elif event in ("timer", "player.choice"):
            required += ("timer" if event == "timer" else "choice",)
        _fields(rule, required, optional)
        if event in REGIONS:
            locations[rule["building"], rule["floor"]] = _spaces(rule)
        if event == "timer":
            timers.add(_identifier(rule["timer"]))
        if event == "player.choice":
            _identifier(rule["choice"])
        conditions = rule.get("if", [])
        if type(rule.get("repeat", False)) is not bool or type(conditions) is not list or len(conditions) > 8:
            raise ValueError("repeat 只接受布尔值，每条规则最多 8 个条件")
        for cond in conditions:
            _fields(cond, ("var", "op", "value"))
            if _identifier(cond["var"]) not in variables or type(cond["op"]) is not str or cond["op"] not in OPS:
                raise ValueError("未声明的变量或不支持的比较符")
            _integer(cond["value"])
        batch = rule["actions"]
        if type(batch) is not list or not 1 <= len(batch) <= 8:
            raise ValueError("每条规则需要 1 至 8 个动作")
        handlers.setdefault(event, []).append(i)
        for j, action in enumerate(batch):
            kind = action.get("type") if type(action) is dict else None
            if type(kind) is not str or kind not in ACTIONS:
                raise ValueError("未授权的 SDK 2 动作")
            _fields(action, ("type",) + ACTIONS[kind], OPTIONAL.get(kind, ()))
            if "text" in action:
                _text(action["text"], 80, variables)
            if kind in ("set", "add"):
                if _identifier(action["var"]) not in variables:
                    raise ValueError("动作引用了未声明的变量")
                _integer(action["value"])
            elif kind in ("timer.start", "timer.cancel"):
                timers.add(_identifier(action["timer"]))
                if kind == "timer.start":
                    _integer(action["seconds"], 1, 600)
            elif kind == "objective" and set(action) & {"building", "floor", "zone"}:
                _spaces(action)
            elif kind in ("object.create", "object.remove"):
                props.add(_identifier(action["id"]))
                if len(props) > MAX_PROPS:
                    raise ValueError("每个梦境最多 8 个物体编号")
                if kind == "object.create":
                    if action["kind"] != "poop" or action["origin"] not in ("target", "here", "fountain"):
                        raise ValueError("不支持的物体类型或放置点")
                    _integer(action["height"], 1, 12)
                    if type(action["bubbles"]) is not bool:
                        raise ValueError("bubbles 只能是布尔值")
            elif kind == "atmosphere":
                if (action["light"] not in ("normal", "night", "sunset", "dream") or
                        action["weather"] not in ("clear", "stars", "snow", "rain", "fireflies")):
                    raise ValueError("不支持的光照或天气")
            elif kind == "choices":
                options = action["options"]
                if type(options) is not list or len(options) > 4:
                    raise ValueError("每次最多展示 4 个选项")
                ids = set()
                for option in options:
                    _fields(option, ("id", "text"))
                    if _identifier(option["id"]) in ids:
                        raise ValueError("选项标识符不能重复")
                    ids.add(option["id"])
                    _text(option["text"], 20, variables)
            elif kind in ("npc.spawn", "npc.remove"):
                group = _identifier(action["group"])
                if kind == "npc.spawn":
                    spaces = _spaces(action)
                    zone = action.get("zone")
                    if "name" in action:
                        _text(action["name"], 16, variables)
                    candidates = world.spawn_points([spaces[zone - 1]] if zone else spaces)
                    n = _integer(action["count"], 1, min(MAX_NPCS, len(candidates)))
                    points[i, j] = candidates
                    groups[group] = max(n, groups.get(group, 0))
                    # Account for different placements of the same group only once per scope.
                    for scope in ((None, zone) if zone else (None,)):
                        room = capacity.setdefault((action["building"], action["floor"], scope), {})
                        room[group] = max(n, room.get(group, 0))
                        limit = len(candidates) if scope else len(world.spawn_points(spaces))
                        if sum(room.values()) > limit:
                            raise ValueError("多组 NPC 超出该区域可用出生点")
            actions[i, j] = action
    _validate_terrain(actions)
    if len(timers) > 8 or sum(groups.values()) > MAX_NPCS:
        raise ValueError("最多 8 个计时器，各组 NPC 总数最多 30")
    offsets, count = {}, 0
    for group, size in groups.items():
        offsets[group] = count
        count += size
    # Copy only after strict depth and size validation. Action keys stay stable across text edits.
    script, actions = deepcopy((script, actions))
    return Plan(script, locations, handlers, actions, points, offsets, count)


@dataclass
class State:
    vars: dict = field(default_factory=dict)
    fired: set = field(default_factory=set)
    timers: dict = field(default_factory=dict)
    groups: dict = field(default_factory=dict)
    objective: tuple | None = None
    finished: bool = False
    light: str = "normal"
    weather: str = "clear"
    options: list = field(default_factory=list)
    anchor: tuple = (0, 0, 0, 0)
    terrain: dict = field(default_factory=dict)
    target: tuple | None = None
    props: dict = field(default_factory=dict)

    def copy(self):
        return State(self.vars.copy(), self.fired.copy(), self.timers.copy(), self.groups.copy(),
                     self.objective, self.finished, self.light, self.weather, [o.copy() for o in self.options],
                     self.anchor, {k: v.copy() for k, v in self.terrain.items()}, self.target,
                     {k: v.copy() for k, v in self.props.items()})


def dispatch(plan, state, events, now):
    """Caller supplies private state and commits only after the entire tick succeeds."""
    if state.finished:
        return []
    if not state.vars:
        state.vars.update(plan.script["vars"])
    if len(events) > 64:
        raise ValueError("单次更新事件过多")
    due = sorted((t, k) for k, t in state.timers.items() if t <= now)
    messages = []
    budget = 384
    for event, building, floor, zone, key in [("timer", None, None, None, k) for _, k in due] + list(events):
        if event == "timer":
            if key not in state.timers or state.timers[key] > now:
                continue
            del state.timers[key]
        if event == "player.choice":
            if not any(key == option["id"] for option in state.options):
                continue
            state.options.clear()
        for i in plan.handlers.get(event, ()):
            rule = plan.script["rules"][i]
            if i in state.fired:
                continue
            if event in REGIONS and (rule["building"] != building or rule["floor"] != floor or
                                     rule.get("zone", zone) != zone):
                continue
            if event in ("timer", "player.choice") and rule.get("timer", rule.get("choice")) != key:
                continue
            if not all(OPS[c["op"]](state.vars[c["var"]], c["value"]) for c in rule.get("if", ())):
                continue
            if not rule.get("repeat", False):
                state.fired.add(i)
            budget -= len(rule["actions"])
            if budget < 0:
                raise ValueError("单次更新动作过多")
            for j, action in enumerate(rule["actions"]):
                kind = action["type"]
                if kind in ("set", "add"):
                    var = action["var"]
                    state.vars[var] = _integer(action["value"] + (state.vars[var] if kind == "add" else 0))
                elif kind == "timer.start":
                    state.timers[action["timer"]] = now + action["seconds"]
                elif kind == "timer.cancel":
                    state.timers.pop(action["timer"], None)
                elif kind == "npc.spawn":
                    state.groups[action["group"]] = (i, j)
                elif kind == "npc.remove":
                    state.groups.pop(action["group"], None)
                elif kind == "ui.broadcast" and len(messages) < 8:
                    messages.append(_render(action["text"], state))
                elif kind == "atmosphere":
                    state.light, state.weather = action["light"], action["weather"]
                elif kind == "terrain.create":
                    _create_terrain(state, action)
                elif kind == "terrain.remove":
                    state.terrain.pop(action["id"], None)
                elif kind == "object.create":
                    _create_prop(state, action)
                elif kind == "object.remove":
                    state.props.pop(action["id"], None)
                elif kind == "choices":
                    state.options = [dict(id=o["id"], text=_render(o["text"], state, 20)) for o in action["options"]]
                elif kind in ("objective", "finish"):
                    state.objective = (i, j)
                    if kind == "finish":
                        state.finished = True
                        state.timers.clear()
                        state.options.clear()
                        return messages
    return messages


def entities(plan, state):
    # Allocate zone-constrained groups first. Fixed ID ranges keep unaffected groups stable.
    result, taken = [], set()
    for key in sorted(state.groups.values(), key=lambda k: ("zone" not in plan.actions[k], k)):
        action = plan.actions[key]
        offset = plan.offsets[action["group"]]
        name = _render(action.get("name", "幸存者"), state, 16)
        available = (p for p in plan.points[key] if p not in taken)
        for i in range(action["count"]):
            point = next(available)
            taken.add(point)
            x, y, z = point
            result.append(dict(id=FIRST_ID+offset+i, name=f"{name}{i+1:02}", color=(offset+i)%10,
                               x=x, y=y, z=z, yaw=0., jump_start=0., hp=100, kind="extension"))
    return sorted(result, key=lambda entity: entity["id"])


def snapshot(plan, state, now):
    action = plan.actions.get(state.objective, {})
    entry = None
    if "building" in action:
        entry = list(_spaces(action)[action.get("zone", 1) - 1]["entry"])
    return dict(**plan.summary(), objective=_render(action.get("text", ""), state), entry=entry,
                vars=(state.vars or plan.script["vars"]).copy(), finished=state.finished,
                timers={k: max(0, math.ceil(t - now)) for k, t in state.timers.items()},
                spawned=sum(plan.actions[k]["count"] for k in state.groups.values()),
                terrain=[platform.copy() for platform in state.terrain.values()],
                props=[prop.copy() for prop in state.props.values()],
                light=state.light, weather=state.weather, options=[o.copy() for o in state.options])


def simulate(plan, *, anchor=(0, 0, 0, 0), target=(0, 0, 0, 0)):
    """Bounded smoke run. Conditional branches are valid even if this trace never reaches them."""
    state = State(anchor=anchor, target=target)
    now = 0
    dispatch(plan, state, [("room.start", None, None, None, None), ("player.enter", None, None, None, None)], now)
    for (building, floor), spaces in plan.locations.items():
        for zone in range(1, len(spaces)+1):
            dispatch(plan, state, [(e, building, floor, zone, None) for e in REGIONS], now)
    dispatch(plan, state, [(e, None, None, None, None) for e in ("player.death", "player.leave")], now)
    for _ in range(8):
        if state.options:
            dispatch(plan, state, [("player.choice", None, None, None, state.options[0]["id"])], now)
        elif state.timers:
            now = min(state.timers.values())
            dispatch(plan, state, [], now)
        else:
            break
    return dict(spawned=len(entities(plan, state)), finished=state.finished, fired=len(state.fired))
