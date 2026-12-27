"""SDK 2. Finite event batches, integer conditions and a closed action vocabulary."""
from __future__ import annotations

import math
import operator
import re
from collections import deque
from copy import deepcopy
from dataclasses import dataclass, field

from . import encounters, entities as simulation, flight, interactions, navigation, walking, world

REGIONS = ("building.enter", "zone.enter", "zone.leave")
EVENTS = ("room.start", "player.enter", "player.leave", "player.death", *REGIONS,
          "timer", "player.choice", "object.near", "npc.near", "quest.complete", *simulation.EVENTS, *interactions.EVENTS)
OPS = {"==": operator.eq, "!=": operator.ne, ">": operator.gt, ">=": operator.ge,
       "<": operator.lt, "<=": operator.le}
ACTIONS = {
    **simulation.ACTIONS,
    "building.transform": ("building", "form", "motion"),
    "set": ("var", "value"), "add": ("var", "value"),
    "timer.start": ("timer", "seconds"), "timer.cancel": ("timer",),
    "timer.interval": ("timer", "seconds"),
    "wave.spawn": ("group", "building", "floor", "count", "name", "maxAlive", "lifetimeSeconds",
                   "damage", "cooldownSeconds", "speedMps", "counter"),
    "wave.clear": ("group",),
    "quest.start": ("building", "floor", "count", "text", "countEntry"),
    "npc.spawn": ("group", "building", "floor", "count"), "npc.remove": ("group",),
    "ui.broadcast": ("text",), "objective": ("text",), "finish": ("text",),
    "voice.say": ("name", "voice", "text"),
    "atmosphere": ("light", "weather"), "choices": ("options",),
    "terrain.create": ("id", "shape", "origin", "direction", "length", "width", "rise", "material"),
    "terrain.remove": ("id",),
    "object.create": ("id", "kind", "height", "origin"),
    "object.remove": ("id",),
}
OPTIONAL = {**simulation.OPTIONAL, "npc.spawn": ("zone", "name", "appearance"), "objective": ("building", "floor", "zone"),
            "object.create": ("offset", "name"), "atmosphere": ("particle",),
            "building.transform": ("appearance",)}
MAX_NPCS = 30
MAX_PLATFORMS = 12
MAX_PROPS = 8
MAX_MODEL_PARTS = 192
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


def _number(value, lo, hi):
    # JSON booleans, non-finite floats and enormous integers must all fail.
    if type(value) not in (int, float) or not lo <= value <= hi:
        raise ValueError(f"需要 {lo} 至 {hi} 之间的数值")


def _vector(value, lo, hi):
    if type(value) is not list or len(value) != 3:
        raise ValueError("需要三个数值组成的数组")
    for n in value:
        _number(n, lo, hi)


def _color(value):
    if type(value) is not str or not re.fullmatch(r"#[0-9A-Fa-f]{6}", value):
        raise ValueError("颜色应为 #RRGGBB")


def _validate_prop(action):
    if "name" in action:
        _text(action["name"], 24, {})
    if action["origin"] not in ("target", "here", "fountain"):
        raise ValueError("不支持的放置点")
    if "offset" in action:
        _vector(action["offset"], -100, 100)
    if type(action.get("bubbles", False)) is not bool:
        raise ValueError("bubbles 只能是布尔值")
    if action["kind"] == "poop":
        if "color" in action:
            _color(action["color"])
        _integer(action["height"], 1, 12)
        return 0
    if action["kind"] != "model":
        raise ValueError("不支持的物体类型")
    _number(action["height"], .2, 40)
    _number(action.get("yaw", 0), -360, 360)
    if action.get("motion", "none") not in ("none", "spin", "float", "floatSpin", "walk"):
        raise ValueError("不支持的模型动画")
    if action.get("motion") == "walk" and action["height"] > 3:
        raise ValueError("行走造物高度最多 3 米，请先缩小造物")
    animated = "animation" in action
    cost = _validate_parts(action["parts"], articulated=animated)
    if animated:
        if action.get("motion") == "walk":
            raise ValueError("自动步态和自编关节动画不能同时使用")
        _validate_animation(action["animation"], action["parts"])
    return cost


def _track_moves(track, duration, loop):
    keys = track["keys"]
    if type(keys) is not list or not 2 <= len(keys) <= 24:
        raise ValueError("每条轨道需 2 至 24 个关键帧")
    limits = track.get("limits", [[-360, 360]] * 3)
    if type(limits) is not list or len(limits) != 3:
        raise ValueError("关节 limits 需按 XYZ 提供三组角度范围")
    for pair in limits:
        if type(pair) is not list or len(pair) != 2:
            raise ValueError("关节角度范围为 [下限,上限]")
        _number(pair[0], -360, 360)
        _number(pair[1], pair[0], 360)
    blend = track.get("blend")
    if "blend" in track and (type(blend) is not list or len(blend) != len(keys)):
        raise ValueError("blend 必须与 keys 逐帧对应")
    poses = []
    for i, frame in enumerate(keys):
        if type(frame) is not list or len(frame) != 4:
            raise ValueError("关键帧格式为 [时间,绕X度数,绕Y度数,绕Z度数]")
        _number(frame[0], 0, duration)
        if (not i and frame[0] != 0) or (i and frame[0] <= keys[i-1][0]):
            raise ValueError("关键帧必须从 0 开始，时间严格递增")
        angles = frame[1:]
        for angle, (lo, hi) in zip(angles, limits):
            _number(angle, lo, hi)
        if blend:
            other = blend[i]
            if type(other) is not list or len(other) != 4:
                raise ValueError("混合帧格式为 [权重,绕X度数,绕Y度数,绕Z度数]")
            weight = other[0]
            _number(weight, 0, 1)
            for angle, (lo, hi) in zip(other[1:], limits):
                _number(angle, lo, hi)
            angles = [a*(1-weight) + b*weight for a, b in zip(angles, other[1:])]
        poses.append(angles)
    if loop and keys[-1][0] == duration and poses[-1] != poses[0]:
        raise ValueError("循环动画末帧恰在周期结束时，角度需回到首帧，或省略末帧自动回到起点")
    return any(pose != poses[0] for pose in poses[1:])


def _validate_animation(clip, parts):
    """A bounded rigid hierarchy in rest-pose model coordinates."""
    _fields(clip, ("tracks",), ("seconds", "beats", "bpm", "loop", "delay"))
    _number(clip.get("delay", 0), 0, 60)
    if "seconds" in clip and not {"beats", "bpm"}.intersection(clip):
        duration = seconds = clip["seconds"]
    elif "seconds" not in clip and {"beats", "bpm"} <= clip.keys():
        duration = clip["beats"]
        _number(duration, 1, 128)
        _number(clip["bpm"], 30, 300)
        seconds = duration * 60 / clip["bpm"]
    else:
        raise ValueError("动画时长需选择 seconds 或同时填写 beats 和 bpm")
    _number(seconds, .5, 60)
    if type(clip.get("loop", True)) is not bool:
        raise ValueError("动画 loop 只能为布尔值")
    tracks = clip["tracks"]
    if type(tracks) is not list or not 1 <= len(tracks) <= 16:
        raise ValueError("一段动画需 1 至 16 个关节轨道")
    # Reject remote pivots that could swing a tiny model across the whole map.
    lo = [min(p["at"][i]-p["size"][i]/2 for p in parts) for i in range(3)]
    hi = [max(p["at"][i]+p["size"][i]/2 for p in parts) for i in range(3)]
    parents = {}
    bound = {p["joint"] for p in parts if "joint" in p}
    moving = False
    for track in tracks:
        _fields(track, ("id", "pivot", "keys"), ("parent", "limits", "blend"))
        key = _identifier(track["id"])
        if key in parents:
            raise ValueError("动画关节 id 不可重复")
        parents[key] = _identifier(track["parent"]) if "parent" in track else None
        _vector(track["pivot"], -100, 100)
        if any(v < a-(b-a) or v > b+(b-a) for v,a,b in zip(track["pivot"],lo,hi)):
            raise ValueError("动画关节转轴离造型过远，请使用模型原始坐标")
        moving |= _track_moves(track, duration, clip.get("loop", True))
    if not moving:
        raise ValueError("动画至少要有一个关节改变角度，请在首尾之间写出不同姿势，不能只填相同的起止角度")
    for name in bound | set(parents):
        path = set()
        while name is not None:
            if name not in parents:
                raise ValueError(f"未声明的动画关节 {name}")
            if name in path:
                raise ValueError("动画关节的 parent 不能循环引用")
            path.add(name)
            name = parents[name]
    unbound = parents.keys() - bound - set(parents.values())
    if unbound:
        raise ValueError("每个末端关节需用 parts 中的 joint 绑定部件，缺少绑定的关节为 " + "、".join(sorted(unbound)))


def _validate_parts(parts, *, flight_model=False, articulated=False):
    if type(parts) is not list or not 1 <= len(parts) <= 32:
        raise ValueError("每个模型需要 1 至 32 个部件")
    optional = ("rotate", "finish", "radial")
    if articulated:
        optional += ("joint",)
    if flight_model:
        optional += ("mirrorX", "row")
    total = 0
    for part in parts:
        _fields(part, ("shape", "at", "size", "color"), optional)
        if "joint" in part:
            _identifier(part["joint"])
        if part["shape"] not in ("box", "sphere", "cylinder", "cone", "torus", "diamond"):
            raise ValueError("不支持的部件形状")
        if part.get("finish", "matte") not in ("matte", "metal", "glow", "glass"):
            raise ValueError("不支持的部件材质")
        _color(part["color"])
        _vector(part["at"], -100, 100)
        _vector(part["size"], .01, 100)
        if "rotate" in part:
            _vector(part["rotate"], -360, 360)
        copies = 1
        if "row" in part:
            row = part["row"]
            _fields(row, ("count", "step"))
            copies = _integer(row["count"], 1, 16)
            _vector(row["step"], -200, 200)
            # Rows include the original. All intermediate centers lie on
            # the segment between the validated first and last centers.
            for origin, delta in zip(part["at"], row["step"]):
                _number(origin + (copies - 1) * delta, -100, 100)
        if type(part.get("mirrorX", False)) is not bool:
            raise ValueError("mirrorX 只能是布尔值")
        if part.get("mirrorX"):
            copies *= 2
        total += copies * _integer(part.get("radial", 1), 1, 16)
    if total > 64:
        raise ValueError("每个模型展开后最多 64 个部件")
    return total


def _copy_prop(prop):
    # Copy the mutable vectors without expanding rows, mirrors or radial copies.
    result = prop.copy()
    if "animation" in prop:
        result["animation"] = deepcopy(prop["animation"])
    if "parts" in prop:
        result["parts"] = []
        for part in prop["parts"]:
            copy = dict(part, at=part["at"].copy(), size=part["size"].copy())
            if "rotate" in part:
                copy["rotate"] = part["rotate"].copy()
            if "row" in part:
                copy["row"] = dict(part["row"], step=part["row"]["step"].copy())
            result["parts"].append(copy)
    return result


def _prop_position(state, action):
    key, origin = action["id"], action["origin"]
    if origin == "target":
        target = state.placements.get((key, origin), state.target)
        if target is None:
            raise ValueError("请先用魔法棒选中放置点")
        x, y, z, _ = target
    elif origin == "fountain":
        x, y, z = FOUNTAIN
    else:
        x, y, z, yaw = state.placements.get((key, origin), state.anchor)
        x += 8 * math.sin(yaw)
        z += 8 * math.cos(yaw)
    dx, dy, dz = action.get("offset", (0, 0, 0))
    x, y, z = x + dx, y + dy, z + dz
    height = action["height"]
    motion = action.get("motion", "none")
    # Renderer fits the entire model into a vertical cylinder before animating.
    radius = height * (2 if action["kind"] == "model" else .75)
    top = y + height * (1.15 if motion in ("float", "floatSpin") else 1)
    if not (abs(x) + radius < 6400 and abs(z) + radius < 6400 and -655 <= y <= top <= 655):
        raise ValueError("物体超出了可移动范围")
    return x, y, z


def prepare_walks(plan, state, previous=None):
    """Resolve each path before the first live tick, including delayed creations."""
    state.routes = {}
    for action in plan.actions.values():
        if action["type"] == "object.create" and action.get("motion") == "walk":
            key = action["id"]
            path = walking.route(*_prop_position(state, action), action["height"], plan.flights)
            prior = (previous or {}).get(key, {})
            start = prior.get("_start") if prior.get("_path") == path else None
            state.routes[key] = (path, start)


def _create_prop(state, action, now):
    x, y, z = _prop_position(state, action)
    key = action["id"]
    prop = dict(id=key, kind=action["kind"], height=action["height"], bubbles=action.get("bubbles", False),
                x=x, y=y, z=z)
    if "name" in action:
        prop["name"] = action["name"]
    if "color" in action:
        prop["color"] = action["color"]
    if action["kind"] == "model":
        # Keep the initial view direction through edits from another angle.
        # Positive Z is south. A target stores the wand ray rather than the viewer.
        pose = state.placements.get((key, action["origin"]))
        yaw = action.get("yaw")
        if yaw is None and pose:
            if action["origin"] == "target":
                yaw = math.degrees(pose[3]) % 360 - 180
            else:
                yaw = math.degrees(math.atan2(pose[0]-x, pose[2]-z))
        prop.update(parts=action["parts"], yaw=yaw or 0, motion=action.get("motion", "none"))
        if "animation" in action:
            prop.update(animation=action["animation"], _start=now)
        if prop["motion"] == "walk" and key in state.routes:
            path, start = state.routes[key]
            prior = state.props.get(key, {})
            if prior.get("_path") == path:
                start = prior["_start"]
            prop.update(_path=path, _start=now if start is None else start)
            state.routes[key] = (path, None)
        if prop == state.props.get(key):
            return
        prop = _copy_prop(prop)
    state.props[key] = prop


def refresh_props(plan, state, now=0):
    for key, action in plan.unique_props.items():
        if key in state.props:
            previous = state.props[key]
            _create_prop(state, action, now)
            # Changing the offset of a performer must preserve the ensemble clock.
            if ("animation" in action and "animation" in previous and
                    dict(previous["animation"], delay=0) == dict(action["animation"], delay=0)):
                state.props[key]["_start"] = previous["_start"]


def near_name(rule):
    return "npc:" + rule["group"] if rule["when"] == "npc.near" else rule.get("object")


def near_event(key):
    return ("npc.near" if key[0].startswith("npc:") else "object.near", None, None, None, key)


def _validate_near(rules, actions, near):
    # A proximity event cannot create the only object that could trigger it.
    # Start from non-proximity rules and allow alternative paths to break cycles.
    reachable = {None}
    sources = [(a["id"] if a["type"] == "object.create" else "npc:" + a["group"], near_name(rules[i]))
               for (i, _), a in actions.items() if a["type"] in ("object.create", "npc.spawn")]
    for _ in range(MAX_PROPS + MAX_NPCS):
        before = len(reachable)
        reachable.update(key for key, parent in sources if parent in reachable)
        if len(reachable) == before:
            break
    if any(key not in reachable for key, _ in near):
        raise ValueError("靠近事件的物体或 NPC 未创建，或其创建依赖形成循环")


@dataclass(frozen=True)
class Plan:
    script: dict
    locations: dict
    handlers: dict
    actions: dict
    points: dict
    offsets: dict
    count: int
    near: tuple
    world: dict | None = None
    quest: dict | None = None
    max_enemies: int = 0
    definitions: simulation.Definitions | None = None
    intervals: dict = field(default_factory=dict)
    flights: tuple[str, ...] = ()
    flight_appearances: dict[str, dict] = field(default_factory=dict)

    def same_flight_look(self, other, building):
        return self.flight_appearances.get(building) == other.flight_appearances.get(building)

    @property
    def flying(self):
        return self.flights[0] if len(self.flights) == 1 else None

    @property
    def unique_props(self):
        # Multiple definitions for one ID may represent different story phases.
        created = {}
        for action in self.actions.values():
            if action["type"] == "object.create":
                key = action["id"]
                created[key] = action if key not in created else None
        return {key: action for key, action in created.items() if action is not None}

    @property
    def title(self):
        return self.script["title"]

    @property
    def uses_target(self):
        return any(a.get("origin") == "target" for a in self.actions.values())

    @property
    def here_ids(self):
        return {a.get("id", a.get("group")) for a in self.actions.values() if a.get("origin") == "here"}

    @property
    def here_terrain_ids(self):
        return {a["id"] for a in self.actions.values()
                if a["type"] == "terrain.create" and a["origin"] == "here"}

    def summary(self):
        data = dict(sdk="2", title=self.title, count=self.count, rules=len(self.script["rules"]),
                    permissions=sorted({a["type"] for a in self.actions.values()}))
        if self.max_enemies:
            data.update(maxEnemies=self.max_enemies)
        if self.world:
            data.update(worldVersion=self.world["version"])
        return data

    def gameplay_size(self):
        # Removing a trailing, flight-only rule never renumbers quest/NPC indices.
        rules = self.script["rules"]
        end = len(rules)
        while end and all(a["type"] == "building.transform" for a in rules[end-1]["actions"]):
            end -= 1
        return end

    def compatible(self, other):
        if not isinstance(other, Plan) or self.script["vars"] != other.script["vars"]:
            return False
        if (self.world or {}).get("worldId") != (other.world or {}).get("worldId"):
            return False

        def structure(plan):
            unique = plan.unique_props

            def structural_fields(action):
                if action["type"] in ("npc.spawn", "building.transform"):
                    return {k: v for k, v in action.items() if k != "appearance"}
                if action["type"] == "atmosphere":
                    return {k: v for k, v in action.items() if k != "particle"}
                if action["type"] == "timer.interval":
                    return {"type": action["type"], "timer": action["timer"]}
                if action["type"] == "object.create" and action["id"] in unique:
                    return {k: v for k, v in action.items() if k in ("id", "type", "origin", "offset")}
                return {k: v for k, v in action.items() if k != "text"}

            return [dict(rule, actions=[structural_fields(a) for a in rule["actions"]])
                    for rule in plan.script["rules"][:plan.gameplay_size()]]
        return structure(self) == structure(other)


def compile_script(script, *, terrain=navigation.CAMPUS):
    _fields(script, ("sdk", "title", "vars", "rules"), ("maxActionsPerTick",))
    _integer(script.get("maxActionsPerTick", 384), 1, 384)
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
    ids, singles, intervals, waves, cleared = set(), set(), {}, {}, set()
    quest = None
    needs_quest = False
    props = set()
    model_costs, near = {}, {}
    voices = 0
    flights = []
    capacity = {}
    for i, rule in enumerate(rules):
        if type(rule) is not dict or rule.get("when") not in EVENTS:
            raise ValueError("不支持的 SDK 2 事件")
        event = rule["when"]
        required, optional = ("when", "actions"), ("if", "repeat", "id")
        if event in REGIONS:
            required += ("building", "floor")
            optional += ("zone",)
        elif event in ("timer", "player.choice"):
            required += ("timer" if event == "timer" else "choice",)
        elif event in interactions.EVENTS:
            if interactions.EVENTS[event]:
                required += (interactions.EVENTS[event],)
        elif event in simulation.EVENTS:
            required += ("entity",)
        elif event == "object.near":
            required += ("object", "distance")
        elif event == "npc.near":
            required += ("group", "distance")
        _fields(rule, required, optional)
        if "id" in rule:
            if _identifier(rule["id"]) in ids:
                raise ValueError("规则 ID 不能重复")
            ids.add(rule["id"])
        if event in REGIONS:
            locations[rule["building"], rule["floor"]] = _spaces(rule)
        if event == "timer":
            timers.add(_identifier(rule["timer"]))
        if event == "player.choice":
            _identifier(rule["choice"])
        if event == "object.near":
            near[_identifier(rule["object"]), _integer(rule["distance"], 1, 30)] = None
        if event == "npc.near":
            near["npc:" + _identifier(rule["group"]), _integer(rule["distance"], 1, 30)] = None
        conditions = rule.get("if", [])
        if type(rule.get("repeat", False)) is not bool or type(conditions) is not list or len(conditions) > 8:
            raise ValueError("repeat 只接受布尔值，每条规则最多 8 个条件")
        for cond in conditions:
            if isinstance(cond, dict) and cond.keys() == {"quest"}:
                if cond["quest"] not in ("active", "inactive", "complete"):
                    raise ValueError("未知的探索任务状态")
                needs_quest = True
                continue
            if isinstance(cond, dict) and cond.keys() == {"alive", "value"}:
                _identifier(cond["alive"])
                if type(cond["value"]) is not bool:
                    raise ValueError("alive 条件的 value 必须为布尔值")
                continue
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
            required, optional = ("type",) + ACTIONS[kind], OPTIONAL.get(kind, ())
            if kind == "npc.spawn" and "origin" in action:
                required = ("type", "group", "origin", "count")
                optional = ("name", "appearance")
            if kind == "object.create":
                if action.get("kind") == "model":
                    required += ("parts",)
                    optional += ("yaw", "motion", "bubbles", "animation")
                else:
                    required += ("bubbles",)
                    optional += ("color",)
            _fields(action, required, optional)
            if "text" in action:
                _text(action["text"], 80, variables)
            if kind == "building.transform":
                if event != "room.start" or rule.get("if") or rule.get("repeat"):
                    raise ValueError("只能在无条件且不重复的 room.start 中让建筑起飞")
                flying = action["building"]
                if any(action[k] != v for k, v in flight.action(flying).items()):
                    raise ValueError("建筑仅支持变为机器人并起飞")
                if flying in flights:
                    raise ValueError("同一栋建筑不能重复起飞")
                if "appearance" in action:
                    look = action["appearance"]
                    _fields(look, ("name", "parts"))
                    _text(look["name"], 24, {})
                    model_costs["flight:" + flying] = _validate_parts(look["parts"], flight_model=True)
                flights.append(flying)
            elif kind == "voice.say":
                voices += 1
                if voices > 8:
                    raise ValueError("每份作品最多 8 条角色台词")
                _text(action["name"], 24, {})
                if (action["voice"] not in ("young", "female", "male", "elder", "child")
                        or re.search(r"[{}<>]|://", action["text"])):
                    raise ValueError("请选择受支持的音色并填写纯台词，不能包含变量、网址或标签")
            elif kind in ("set", "add"):
                if _identifier(action["var"]) not in variables:
                    raise ValueError("动作引用了未声明的变量")
                _integer(action["value"])
            elif kind in ("timer.start", "timer.cancel", "timer.interval"):
                name = _identifier(action["timer"])
                timers.add(name)
                if kind != "timer.cancel":
                    seconds = _integer(action["seconds"], 1, 600)
                    if kind == "timer.start":
                        singles.add(name)
                    elif intervals.setdefault(name, seconds) != seconds:
                        raise ValueError("同一个循环计时器只能有一个周期")
            elif kind == "quest.start":
                if quest or event == "quest.complete" or type(action["countEntry"]) is not bool:
                    raise ValueError("仅支持一个探索任务，请用布尔值指定是否计入首间")
                spaces = _spaces(action)
                _integer(action["count"], 1, len(spaces))
                _text(action["text"], 32, variables)
                locations[action["building"], action["floor"]] = spaces
                quest = action
            elif kind == "wave.clear":
                cleared.add(_identifier(action["group"]))
            elif kind == "wave.spawn":
                group = _identifier(action["group"])
                spaces = _spaces(action)
                count = _integer(action["count"], 1, min(encounters.MAX_ALIVE, len(world.spawn_points(spaces))))
                _integer(action["maxAlive"], count, encounters.MAX_ALIVE)
                _integer(action["lifetimeSeconds"], 1, 600)
                _integer(action["damage"], 0, 20)
                _integer(action["cooldownSeconds"], 1, 60)
                _number(action["speedMps"], 0, 4)
                _text(action["name"], 16, {})
                if not action["speedMps"] or _identifier(action["counter"]) not in variables:
                    raise ValueError("追击速度必须大于 0，波次计数器必须已声明")
                spec = {k: v for k, v in action.items() if k not in ("count", "counter")}
                if waves.setdefault(group, spec) != spec:
                    raise ValueError("同组感染者的属性与地点应一致")
            elif kind == "objective" and set(action) & {"building", "floor", "zone"}:
                _spaces(action)
            elif kind in ("object.create", "object.remove"):
                key = _identifier(action["id"])
                props.add(key)
                if len(props) > MAX_PROPS:
                    raise ValueError("每个梦境最多 8 个物体编号")
                if kind == "object.create":
                    model_costs[key] = max(_validate_prop(action), model_costs.get(key, 0))
            elif kind == "atmosphere":
                if (action["light"] not in ("normal", "night", "sunset", "dream") or
                        action["weather"] not in ("clear", "stars", "snow", "rain", "fireflies")):
                    raise ValueError("不支持的光照或天气")
                if "particle" in action:
                    particle = action["particle"]
                    polygon = type(particle) is dict and particle.get("shape") == "polygon"
                    fields = ("shape", "color", "size")
                    _fields(particle, fields + ("points",) if polygon else fields)
                    if action["weather"] != "stars" or particle["shape"] not in (
                            "heart", "star", "diamond", "circle", "petal", "polygon"):
                        raise ValueError("星雨形状可选爱心、星星、菱形、圆形、花瓣或自绘轮廓")
                    if polygon:
                        points = particle["points"]
                        if type(points) is not list or not 3 <= len(points) <= 16:
                            raise ValueError("自绘粒子需要 3 到 16 个顶点")
                        for point in points:
                            if type(point) is not list or len(point) != 2:
                                raise ValueError("粒子轮廓顶点必须为 [x,y]")
                            for coord in point:
                                _number(coord, -1, 1)
                        if abs(sum(x * points[j-1][1] - y * points[j-1][0]
                                   for j, (x, y) in enumerate(points))) < .001:
                            raise ValueError("请按轮廓顺序绘制有面积的粒子")
                    _color(particle["color"])
                    try:
                        _number(particle["size"], .5, 3)
                    except ValueError:
                        raise ValueError("星雨粒子大小 particle.size 须在 0.5 至 3 之间，要求超出范围时请先确认可接受的大小") from None
            elif kind == "choices":
                options = action["options"]
                if type(options) is not list or len(options) > 4:
                    raise ValueError("每次最多展示 4 个选项")
                choice_ids = set()
                for option in options:
                    _fields(option, ("id", "text"))
                    if _identifier(option["id"]) in choice_ids:
                        raise ValueError("选项标识符不能重复")
                    choice_ids.add(option["id"])
                    _text(option["text"], 20, variables)
            elif kind in ("npc.spawn", "npc.remove"):
                group = _identifier(action["group"])
                if kind == "npc.spawn":
                    if "name" in action:
                        _text(action["name"], 16, variables)
                    n = _integer(action["count"], 1, MAX_NPCS)
                    if "appearance" in action:
                        look = action["appearance"]
                        _fields(look, ("height", "parts"))
                        _number(look["height"], .5, 3)
                        cost = _validate_prop(dict(kind="model", origin="here", **look))
                        if cost > 32:
                            raise ValueError("单个 NPC 造型展开后最多 32 个部件")
                        slot = "npc:" + group
                        model_costs[slot] = max(cost * n, model_costs.get(slot, 0))
                    groups[group] = max(n, groups.get(group, 0))
                    if "origin" in action:
                        if n != 1 or action["origin"] not in ("target", "here", "fountain", "canteen2"):
                            raise ValueError("每个指定落点只能站一位 NPC，请选魔杖、房主身前、创美泉或二饭堂门廊")
                        actions[i, j] = action
                        continue
                    spaces = _spaces(action)
                    zone = action.get("zone")
                    candidates = world.spawn_points([spaces[zone - 1]] if zone else spaces)
                    n = _integer(action["count"], 1, min(MAX_NPCS, len(candidates)))
                    points[i, j] = candidates
                    # Account for different placements of the same group only once per scope.
                    for scope in ((None, zone) if zone else (None,)):
                        room = capacity.setdefault((action["building"], action["floor"], scope), {})
                        room[group] = max(n, room.get(group, 0))
                        limit = len(candidates) if scope else len(world.spawn_points(spaces))
                        if sum(room.values()) > limit:
                            raise ValueError("多组 NPC 超出该区域可用出生点")
            actions[i, j] = action
    _validate_terrain(actions)
    creations = [a for a in actions.values() if a["type"] == "object.create"]
    for action in creations:
        if action.get("motion") == "walk" and sum(a["id"] == action["id"] for a in creations) != 1:
            raise ValueError("行走造物只能有一条同编号创建动作")
    if flights and (any(r.get("building") in flights for r in rules) or any(
            a["type"] != "building.transform" and a.get("building") in flights for a in actions.values())):
        raise ValueError("请先移除起飞楼内的事件、任务、目标和角色，或选择另一栋楼")
    if not quest and (needs_quest or "quest.complete" in handlers):
        raise ValueError("请先声明可启动的探索任务")
    if singles & intervals.keys() or timers - singles - intervals.keys():
        raise ValueError("计时器必须有启动动作，且不能混用单次和循环类型")
    if cleared - waves.keys() or waves.keys() & groups.keys():
        raise ValueError("请使用独立且已声明的感染者组名")
    max_enemies = sum(w["maxAlive"] for w in waves.values())
    definitions = simulation.compile_definitions(rules, actions, model_costs, terrain)
    reserved = definitions.capacity if definitions else 0
    if max_enemies > encounters.MAX_ALIVE:
        raise ValueError("所有组活跃感染者总数最多 10")
    if sum(model_costs.values()) > MAX_MODEL_PARTS:
        raise ValueError(f"房间内所有模型展开后最多 {MAX_MODEL_PARTS} 个部件（含机体、NPC 和造物）")
    if near:
        _validate_near(rules, actions, near)
    if reserved and sum(groups.values()) + max_enemies + reserved > MAX_NPCS:
        raise ValueError(f"实体 limit 之和 {reserved} 加上 NPC 和感染者 {sum(groups.values())+max_enemies} 超过 30，请降低 limit")
    if len(timers) > 8 or sum(groups.values()) + max_enemies > MAX_NPCS:
        raise ValueError("最多 8 个计时器，各组 NPC 总数最多 30")
    offsets, count = {}, 0
    for group, size in groups.items():
        offsets[group] = count
        count += size
    # Copy only after strict depth and size validation. Action keys stay stable across text edits.
    script, actions, quest, definitions = deepcopy((script, actions, quest, definitions))
    # The plan owns the validated models. Keep only clocks in per-tick state.
    looks = {a["building"]: a["appearance"] for a in actions.values()
             if a["type"] == "building.transform" and "appearance" in a}
    return Plan(script, locations, handlers, actions, points, offsets, count, tuple(near),
                quest=quest, definitions=definitions, max_enemies=max_enemies, intervals=intervals, flights=tuple(flights),
                flight_appearances=looks)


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
    placements: dict = field(default_factory=dict)
    enemies: dict = field(default_factory=dict)
    serial: int = 0
    waves: int = 0
    positions: dict = field(default_factory=dict, compare=False)
    visited: set = field(default_factory=set)
    quest_status: str = "inactive"
    flight_started: dict[str, float] = field(default_factory=dict)
    routes: dict | None = None
    particle: dict | None = None
    atmosphere_key: tuple | None = None
    scene: simulation.Scene | None = None

    def atmosphere(self, key, action):
        self.atmosphere_key = key
        self.light, self.weather = action["light"], action["weather"]
        self.particle = deepcopy(action.get("particle"))

    def copy(self, *, for_tick=False):
        # Dispatch only replaces or removes whole props. Release/history copies and
        # public snapshots still own independent arrays, including all part vectors.
        props = self.props.copy() if for_tick else {k: _copy_prop(v) for k, v in self.props.items()}
        return State(self.vars.copy(), self.fired.copy(), self.timers.copy(), self.groups.copy(),
                     self.objective, self.finished, self.light, self.weather, [o.copy() for o in self.options],
                     self.anchor, {k: v.copy() for k, v in self.terrain.items()}, self.target, props,
                     self.placements.copy(), {k: v.copy() for k, v in self.enemies.items()},
                     self.serial, self.waves, self.positions.copy(), self.visited.copy(), self.quest_status,
                     self.flight_started.copy(), self.routes.copy() if self.routes is not None else None,
                     deepcopy(self.particle) if self.particle else None, self.atmosphere_key,
                     self.scene.copy() if self.scene else None)


def migrate(old, new, state, now):
    if state.atmosphere_key is not None:
        state.atmosphere(state.atmosphere_key, new.actions[state.atmosphere_key])
    if old.flights != new.flights or old.flight_appearances != new.flight_appearances:
        state.flight_started = {k: state.flight_started.get(k, now) if old.same_flight_look(new, k) else now
                                for k in new.flights}
        state.fired.intersection_update(range(new.gameplay_size()))
        state.fired.update(range(new.gameplay_size(), len(new.script["rules"])))
    prepare_walks(new, state)
    refresh_props(new, state, now)
    for key, period in new.intervals.items():
        if key in state.timers and old.intervals[key] != period:
            remaining = (state.timers[key] - now) / old.intervals[key]
            state.timers[key] = now + min(1., max(0., remaining)) * period


def dispatch(plan, state, events, now, *, voices=None):
    """Caller supplies private state and commits only after the entire tick succeeds."""
    if state.finished:
        return []
    if state.routes is None:
        prepare_walks(plan, state)
    if plan.definitions and not state.scene:
        state.scene = simulation.Scene(plan.definitions)
    if not state.vars:
        state.vars.update(plan.script["vars"])
    if len(events) > 64:
        raise ValueError("单次更新事件过多")
    due = sorted((t, k) for k, t in state.timers.items() if t <= now)
    messages = []
    created = {}
    budget = plan.script.get("maxActionsPerTick", 384)
    clocks = [("timer", None, None, None, k) for _, k in due]
    # A last room visited at the deadline wins over reinforcement in this tick.
    pending = deque(list(events) + clocks if plan.quest else clocks + list(events))
    if state.scene:
        state.scene.expire(now)
        # Resolve simultaneous signals by authored rule order, independent of
        # which actor the simulation happened to update first.
        def priority(signal):
            return next((i for i in plan.handlers.get(signal[0], ())
                         if plan.script["rules"][i].get(interactions.EVENTS.get(signal[0], "entity")) == signal[4]), len(plan.script["rules"]))
        pending.extendleft(reversed(sorted(state.scene.events, key=priority)))
        state.scene.events.clear()
    skip_entry = None
    while pending:
        event, building, floor, zone, key = pending.popleft()
        if event == "timer":
            if key not in state.timers or state.timers[key] > now:
                continue
            if key in plan.intervals:
                period = plan.intervals[key]
                deadline = state.timers[key]
                state.timers[key] = deadline + (1 + int((now - deadline) // period)) * period
            else:
                del state.timers[key]
        if event == "player.choice":
            if not any(key == option["id"] for option in state.options):
                continue
            state.options.clear()
        if event == "object.near" and (key not in plan.near or key[0] not in state.props):
            continue
        if event == "npc.near" and (key not in plan.near or key[0][4:] not in state.groups):
            continue
        for i in plan.handlers.get(event, ()):
            rule = plan.script["rules"][i]
            if i in state.fired:
                continue
            if event in REGIONS and (rule["building"] != building or rule["floor"] != floor or
                                     rule.get("zone", zone) != zone):
                continue
            if event in ("timer", "player.choice") and rule.get("timer", rule.get("choice")) != key:
                continue
            if event in ("object.near", "npc.near") and (near_name(rule), rule["distance"]) != key:
                continue
            if event in interactions.EVENTS and rule.get(interactions.EVENTS[event]) != key:
                continue
            if event in simulation.EVENTS and rule["entity"] != key:
                continue
            if not all(state.scene.alive(c["alive"]) == c["value"] if "alive" in c else
                       state.quest_status == c["quest"] if "quest" in c else
                       OPS[c["op"]](state.vars[c["var"]], c["value"]) for c in rule.get("if", ())):
                continue
            if not rule.get("repeat", False):
                state.fired.add(i)
            budget -= len(rule["actions"])
            if budget < 0:
                raise ValueError("单次更新动作过多")
            for j, action in enumerate(rule["actions"]):
                kind = action["type"]
                if kind in simulation.DEFINITIONS:
                    continue  # Validated declarations are available to every rule.
                if kind == "round.next":
                    if not state.scene.session.running:
                        break
                    state.scene.session.reset(state.scene)
                    state.timers.clear()
                    state.options.clear()
                    state.fired.intersection_update(plan.handlers.get("room.start", ()))
                    # Settle scores now, even if a departure prevents another start.
                    pending.clear()
                    pending.append(("round.end", None, None, None, None))
                    break
                if kind in simulation.ACTIONS:
                    notice = state.scene.apply(action, now)
                    if notice and len(messages) < 8:
                        messages.append(notice)
                elif kind == "building.transform":
                    state.flight_started.setdefault(action["building"], now)
                elif kind in ("set", "add"):
                    var = action["var"]
                    state.vars[var] = _integer(action["value"] + (state.vars[var] if kind == "add" else 0))
                elif kind == "timer.start":
                    state.timers[action["timer"]] = now + action["seconds"]
                elif kind == "timer.interval":
                    state.timers.setdefault(action["timer"], now + action["seconds"])
                elif kind == "timer.cancel":
                    state.timers.pop(action["timer"], None)
                elif kind == "quest.start" and state.quest_status == "inactive":
                    state.quest_status = "active"
                    if not action["countEntry"] and event in ("building.enter", "zone.enter"):
                        skip_entry = building, floor, zone
                elif kind == "wave.spawn":
                    if encounters.spawn(state, action, now):
                        state.waves += 1
                        var = action["counter"]
                        state.vars[var] = _integer(state.vars[var] + 1)
                        notice = f"第 {state.vars[var]} 波 · 出现 {action['count']} 名{action['name']}"
                    else:
                        notice = "未能生成整批感染者，已跳过本波。请检查活体上限和安全出生点。"
                    if len(messages) < 8:
                        messages.append(notice)
                elif kind == "wave.clear":
                    encounters.clear(state, action["group"])
                elif kind == "npc.spawn":
                    state.groups[action["group"]] = (i, j)
                elif kind == "npc.remove":
                    state.groups.pop(action["group"], None)
                elif kind == "ui.broadcast" and len(messages) < 8:
                    messages.append(_render(action["text"], state))
                elif kind == "voice.say" and voices is not None and len(voices) < 8:
                    voices.append(action.copy())
                elif kind == "atmosphere":
                    state.atmosphere((i, j), action)
                elif kind == "terrain.create":
                    _create_terrain(state, action)
                elif kind == "terrain.remove":
                    state.terrain.pop(action["id"], None)
                elif kind == "object.create":
                    # Repeated events in this batch share a fixed origin per action.
                    if (i, j) not in created:
                        _create_prop(state, action, now)
                        created[i, j] = state.props[action["id"]]
                    else:
                        state.props[action["id"]] = created[i, j]
                elif kind == "object.remove":
                    state.props.pop(action["id"], None)
                elif kind == "choices":
                    state.options = [dict(id=o["id"], text=_render(o["text"], state, 20)) for o in action["options"]]
                elif kind in ("objective", "finish"):
                    state.objective = (i, j)
                    if kind == "finish":
                        state.finished = True
                        if state.scene:
                            state.scene.events.clear()
                            state.scene.shots.clear()
                            state.scene.projectiles.clear()
                            state.scene.impacts.clear()
                            if state.scene.session:
                                state.scene.session.holds.clear()
                                state.scene.session.offers.clear()
                        state.enemies.clear()
                        state.timers.clear()
                        state.options.clear()
                        return messages
            if rule["actions"][-1]["type"] == "round.next":
                break
        quest = plan.quest
        if event == "zone.enter" and quest and state.quest_status == "active":
            if ((building, floor) == (quest["building"], quest["floor"])
                    and (building, floor, zone) != skip_entry):
                state.visited.add(zone)
                if len(state.visited) == quest["count"]:
                    state.quest_status = "complete"
                    pending.appendleft(("quest.complete", None, None, None, None))
            skip_entry = None
    return messages


def npc_point(state, action):
    origin = action["origin"]
    if origin == "canteen2":
        return world.CANTEEN2
    if origin == "fountain":
        return FOUNTAIN
    key = ("npc:" + action["group"], origin)
    pose = state.placements.get(key, state.target if origin == "target" else state.anchor)
    if pose is None:
        raise ValueError("请双击地面，指定角色站立的位置")
    x, y, z, yaw = pose
    if origin == "here":
        x += 4 * math.sin(yaw)
        z += 4 * math.cos(yaw)
    if not (abs(x) < 6399 and abs(z) < 6399 and -655 <= y <= 652):
        raise ValueError("角色位置超出梦境范围，请重新指向")
    return x, y, z


def npc_slots(plan, state):
    # Allocate zone-constrained groups first. Fixed ID ranges keep unaffected groups stable.
    taken = set()
    for key in sorted(state.groups.values(), key=lambda k: ("zone" not in plan.actions[k], k)):
        action = plan.actions[key]
        offset = plan.offsets[action["group"]]
        name = _render(action.get("name", "幸存者"), state, 16)
        if "origin" in action:
            yield offset, action, name+"01", npc_point(state, action)
            continue
        available = (p for p in plan.points[key] if p not in taken)
        for i in range(action["count"]):
            point = next(available)
            taken.add(point)
            yield offset+i, action, f"{name}{i+1:02}", point


def entities(plan, state):
    result = [dict(id=FIRST_ID+i, name=name, color=i%10, x=x, y=y, z=z, yaw=0.,
                   jump_start=0., hp=100, kind="extension")
              for i, _, name, (x,y,z) in npc_slots(plan, state)]
    return sorted(result, key=lambda entity: entity["id"])


def npc_locations(plan, state):
    result = []
    for i, action, name, point in npc_slots(plan, state):
        item = dict(id=FIRST_ID+i, group=action["group"], name=name, x=point[0], y=point[1], z=point[2])
        if "appearance" in action:
            item["appearance"] = _copy_prop(action["appearance"])
        if "origin" in action:
            item.update(origin=action["origin"], place={"target":"魔杖指定位置", "here":"房主选定的前方",
                        "fountain":"创美泉", "canteen2":"二饭堂门廊"}[action["origin"]])
            if action["origin"] == "canteen2":
                item.update(approach=world.CANTEEN2_APPROACH)
        else:
            spaces = _spaces(action)
            zone = world.locate(spaces, point)
            kind = "教室" if spaces[zone-1]["kind"] == "classroom" else "办公室"
            building, floor = action["building"], action["floor"]
            item.update(building=building, floor=floor, zone=zone, approach=encounters.approach(spaces, zone),
                        place=f"{world.BUILDINGS[building]['name']} {floor} 层 · {kind} {zone}")
        result.append(item)
    return sorted(result, key=lambda item: item["id"])


def overhead(state):
    """Find the highest created deck above each object's base, without exposing map positions."""
    if not state.terrain:
        return []
    warnings = []
    for prop in state.props.values():
        highest = prop["y"] + .05
        cover = None
        for deck in state.terrain.values():
            x, z = prop["x"] - deck["x"], prop["z"] - deck["z"]
            along = x * deck["dx"] + z * deck["dz"]
            across = z * deck["dx"] - x * deck["dz"]
            if not 0 <= along <= deck["length"] or abs(across) > deck["width"] / 2:
                continue
            top = deck["y"] + deck["rise"] * along / deck["length"]
            if top > highest:
                highest, cover = top, deck["id"]
        if cover:
            warnings.append(dict(object=prop["id"], platform=cover, lift=math.ceil(highest - prop["y"] + 1)))
    return warnings


def snapshot(plan, state, now):
    action = plan.actions.get(state.objective, {})
    entry = None
    if "building" in action:
        entry = list(_spaces(action)[action.get("zone", 1) - 1]["entry"])
    view = dict(**plan.summary(), objective=_render(action.get("text", ""), state), entry=entry,
                vars=(state.vars or plan.script["vars"]).copy(), finished=state.finished,
                timers={k: max(0, math.ceil(t - now)) for k, t in state.timers.items()},
                spawned=sum(plan.actions[k]["count"] for k in state.groups.values()),
                terrain=[platform.copy() for platform in state.terrain.values()], overhead=overhead(state),
                props=[walking.snapshot(_copy_prop(prop), now) for prop in state.props.values()],
                light=state.light, weather=state.weather, options=[o.copy() for o in state.options])
    if state.scene:
        view["scene"] = state.scene.snapshot(now)
    if state.particle:
        view["particle"] = deepcopy(state.particle)
    if state.flight_started:
        view["buildingFlights"] = [
            dict(building=k, durationMs=flight.DURATION_MS, elapsedMs=max(0, int((now - state.flight_started[k]) * 1000)))
            for k in plan.flights if k in state.flight_started]
        if len(view["buildingFlights"]) == 1:
            # The legacy single-building client reads clocks only. Don't send
            # the potentially large parts array twice on every room update.
            view["buildingFlight"] = view["buildingFlights"][0].copy()
        for item in view["buildingFlights"]:
            look = plan.flight_appearances.get(item["building"])
            if look is not None:
                item["appearance"] = _copy_prop(look)
    if state.groups:
        view["npcLocations"] = npc_locations(plan, state)
    if plan.max_enemies:
        wave_timers = sorted({r["timer"] for r in plan.script["rules"]
                              if r["when"] == "timer" and any(a["type"] == "wave.spawn" for a in r["actions"])})
        view.update(enemies=len(state.enemies), waves=state.waves, waveTimers=wave_timers)
    if plan.intervals:
        view.update(periods=plan.intervals.copy())
    if plan.quest:
        quest = plan.quest
        spaces = _spaces(quest)
        name = world.BUILDINGS[quest["building"]]["name"]
        location = f"{name} {quest['floor']} 层"
        view.update(visited=sorted(state.visited), goal=quest["count"], questStatus=state.quest_status,
                    name=name, building=quest["building"], floor=quest["floor"])
        if state.quest_status == "inactive":
            start = next(r for r in plan.script["rules"] if quest in r["actions"])
            if (start["when"] not in ("building.enter", "zone.enter") or
                    (start["building"], start["floor"]) != (quest["building"], quest["floor"])):
                # Custom stories may unlock exploration only after a vote, timer
                # or visit elsewhere. Keep their existing objective until then.
                return view
        if not state.finished:
            if state.quest_status == "complete":
                view.update(entry=None, objective="探索完成 · " + location)
            else:
                remaining = [(i, s) for i, s in enumerate(spaces, 1) if i not in state.visited]
                if state.quest_status == "inactive" and "zone" in start:
                    zone = start["zone"]
                    remaining = [(zone, spaces[zone-1])]
                label = "办公室" if all(s["kind"] != "classroom" for _, s in remaining) else "房间"
                destination = f"第 {start['zone']} 间{label}" if state.quest_status == "inactive" and "zone" in start else f"任一{label}"
                view.update(entries=[list(s["entry"]) for _, s in remaining], entry=list(remaining[0][1]["entry"]),
                            objective=(f"进入{location}{destination}" if state.quest_status == "inactive"
                                       else _render(quest["text"], state)))
                if state.quest_status == "inactive":
                    view["approach"] = encounters.approach(spaces, start.get("zone"))
    return view


_UNPLACED = object()


def simulate(plan, *, anchor=_UNPLACED, target=_UNPLACED, placements=None):
    """Bounded smoke run. Conditional branches are valid even if this trace never reaches them."""
    # A script-only preview has no real placement yet. The bridge runs another
    # preflight at publication with the actual anchor and per-object bindings.
    anonymous = anchor is _UNPLACED and target is _UNPLACED and placements is None
    state = State(anchor=(0, 0, 0, 0) if anchor is _UNPLACED else anchor,
                  target=(0, 0, 0, 0) if target is _UNPLACED else target, placements=placements or {},
                  routes={} if anonymous else None)
    # Validate placements in dormant branches too: a live object may be refreshed
    # from a previously fired rule when an appearance-only edit is published.
    for action in plan.actions.values():
        if action["type"] == "object.create":
            point = _prop_position(state, action)
        elif action["type"] == "npc.spawn" and "origin" in action:
            point = npc_point(state, action)
        else:
            continue
        if any(flight.contains(k, point) for k in plan.flights):
            raise ValueError("起飞楼内不能放置角色或造物，请换一个位置")
    now = 0
    dispatch(plan, state, [("room.start", None, None, None, None), ("player.enter", None, None, None, None)], now)
    if set(plan.flights) != state.flight_started.keys():
        raise ValueError("请在玩法结束前执行建筑起飞动作")
    if plan.near:
        dispatch(plan, state, [near_event(key) for key in plan.near], now)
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
    result = dict(spawned=len(entities(plan, state)), finished=state.finished, fired=len(state.fired))
    if plan.quest:
        result.update(visited=len(state.visited), goal=plan.quest["count"], questStatus=state.quest_status)
    if state.scene:
        result["entities"] = len(state.scene.units)
    if plan.max_enemies:
        result.update(waves=state.waves, spawnedEnemies=state.serial)
    return result
