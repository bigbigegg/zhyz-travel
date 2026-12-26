"""Compile a closed WorldSpec document to SDK 2. No user code, paths or remote schemas."""
from collections import Counter
from copy import deepcopy
from hashlib import blake2s, sha1
import json
import math
from pathlib import Path
import re

from . import world

_ROOT = Path(__file__).resolve().parents[2]
_ASSETS = _ROOT / "schemas/dream"
_DEFS = json.loads((_ASSETS / "world-v1.schema.json").read_text(encoding="utf-8"))["$defs"]
_TEMPLATE = json.loads((_ASSETS / "outbreak.world.json").read_text(encoding="utf-8"))
_SECTIONS = tuple(k for k, v in _DEFS["module"]["properties"].items() if "propertyNames" in v)
_MAX_BYTES = 48 * 1024


def _map_revision():
    # Same content identifier as git hash-object, including in deployments without Git.
    data = (_ROOT / "maps/zh1z/world.json").read_bytes()
    return sha1(f"blob {len(data)}\0".encode() + data).hexdigest()


MAP_REVISION = _map_revision()


def _bounded(doc):
    remaining = 4096

    def visit(value, depth):
        nonlocal remaining
        remaining -= 1
        if remaining < 0 or depth > 12:
            raise ValueError("世界文档节点过多或嵌套过深")
        if type(value) is dict:
            for key, child in value.items():
                if type(key) is not str:
                    raise ValueError("字段名应为字符串")
                visit(child, depth + 1)
        elif type(value) is list:
            for child in value:
                visit(child, depth + 1)
        elif type(value) is float and not math.isfinite(value):
            raise ValueError("不允许非有限数值")
        elif type(value) not in (str, bool, int, float, type(None)):
            raise ValueError("只允许 JSON 数据")

    visit(doc, 0)
    if len(json.dumps(doc, ensure_ascii=False, separators=(",", ":")).encode()) > _MAX_BYTES:
        raise ValueError("世界文档超过 48 KiB")


def loads(text):
    """Use at the raw JSON boundary, before duplicate keys would be overwritten."""
    def unique(pairs):
        obj = dict(pairs)
        if len(obj) != len(pairs):
            raise ValueError("世界文档存在重复字段")
        return obj

    if type(text) is not str or len(text.encode()) > _MAX_BYTES:
        raise ValueError("请提供 48 KiB 以内的 JSON 文本")
    try:
        doc = json.loads(text, object_pairs_hook=unique)
    except RecursionError:
        raise ValueError("世界文档嵌套过深") from None
    _bounded(doc)
    return doc


_TYPES = {"integer": (int,), "number": (int, float), "boolean": (bool,),
          "object": (dict,), "array": (list,), "string": (str,)}


def _matches(value, spec):
    return (("const" not in spec or value == spec["const"]) and
            ("enum" not in spec or value in spec["enum"]))


def _validate(value, spec, path):
    """Only the fixed local schema subset. Its unions are disjoint by type or op + section."""
    if "$ref" in spec:
        spec = _DEFS[spec["$ref"].split("/")[-1]]
    if "oneOf" in spec:
        choices = [item for item in spec["oneOf"] if type(value) is dict and
                   all(_matches(value.get(k), s) for k, s in item["properties"].items())]
        if len(choices) != 1:
            raise ValueError(f"{path} 不支持的类型、操作或参数")
        spec = choices[0]
    if not _matches(value, spec) or ("type" in spec and type(value) not in _TYPES[spec["type"]]):
        raise ValueError(f"{path} 类型或取值无效")
    if type(value) is dict:
        if not spec.get("minProperties", 0) <= len(value) <= spec.get("maxProperties", 4096):
            raise ValueError(f"{path} 定义数量超出范围")
        for key in spec.get("required", ()):
            if key not in value:
                raise ValueError(f"{path}.{key} 缺少必填字段")
        for key, child in value.items():
            if "propertyNames" in spec:
                _validate(key, spec["propertyNames"], path + " 标识符")
            field = spec.get("properties", {}).get(key, spec.get("additionalProperties"))
            if not field:
                raise ValueError(f"{path}.{key[:32]} 未知字段")
            _validate(child, field, f"{path}.{key}")
    elif type(value) is list:
        if not spec["minItems"] <= len(value) <= spec["maxItems"]:
            raise ValueError(f"{path} 数量超出范围")
        for i, child in enumerate(value):
            _validate(child, spec["items"], f"{path}[{i}]")
            if spec.get("uniqueItems") and child in value[:i]:
                raise ValueError(f"{path} 不允许重复项")
    elif type(value) is str:
        if (not spec.get("minLength", 1) <= len(value) <= spec.get("maxLength", _MAX_BYTES)
                or not value.strip() or not value.isprintable()
                or "pattern" in spec and not re.fullmatch(spec["pattern"], value)):
            raise ValueError(f"{path} 文本格式或长度无效")
    elif type(value) in (int, float):
        if (value > spec["maximum"] or value < spec.get("minimum", -math.inf)
                or value <= spec.get("exclusiveMinimum", -math.inf)):
            raise ValueError(f"{path} 数值超出范围")


def _definitions(modules):
    """Resolve dependency visibility before flattening any names, including disabled code."""
    ready, nodes = set(), {}
    for name, module in modules.items():
        for dep in module["dependsOn"]:
            if dep not in modules or module["enabled"] and not modules[dep]["enabled"]:
                raise ValueError(f"{name} 依赖的模块 {dep} 不存在或已停用")
        for section in _SECTIONS:
            for key, node in module[section].items():
                nodes[f"{name}.{section}.{key}"] = node
    while len(ready) < len(modules):
        found = {name for name, module in modules.items() if set(module["dependsOn"]) <= ready} - ready
        if not found:
            raise ValueError("模块依赖形成循环")
        ready.update(found)
    # The schema has already checked each reference's section and spelling.
    for key, node in nodes.items():
        name = key.split(".")[0]
        for field in ("behavior", "space", "timer", "quest", "state", "entity",
                      "successCounter", "event", "conditions", "actions"):
            if field not in node:
                continue
            for ref in node[field] if type(node[field]) is list else [node[field]]:
                owner = ref.split(".")[0]
                if ref not in nodes or owner != name and owner not in modules[name]["dependsOn"]:
                    raise ValueError(f"{key}.{field} 引用不存在或未声明依赖 {ref}")
    return nodes


def _identifiers(nodes):
    # Include disabled modules so toggling them cannot rename live groups or clocks.
    counts = Counter(key.split(".", 1)[1] for key in nodes)
    ids, used = {}, set()
    for key in nodes:
        _, section, local = key.split(".")
        if counts[f"{section}.{local}"] > 1:
            prefix = blake2s(key.encode(), digest_size=5).hexdigest()
            local = f"m{prefix}_{local[:12]}"
        if (section, local) in used:
            raise ValueError(f"{key} 编译后的标识符冲突")
        used.add((section, local))
        ids[key] = local
    return ids


def _check_policy(doc, nodes):
    limits = doc["resourceLimits"]
    counts = Counter(key.split(".")[1] for key in nodes)
    for section, limit in (("rules", "maxRules"), ("schedulers", "maxTimers"), ("states", "maxVariables")):
        if counts[section] > limits[limit]:
            raise ValueError(f"房间 {section} 超过 {limit} 预算")
    if counts["quests"] > 1:
        raise ValueError("房间只能有一个探索任务")
    if sum(node.get("maxAlive", 0) for node in nodes.values()) > limits["maxActiveEnemies"]:
        raise ValueError("房间感染者总数超过 maxActiveEnemies 预算")
    if sum(len(node.get("actions", [])) for node in nodes.values()) > limits["maxActionsPerTick"]:
        raise ValueError("规则动作总数超过 maxActionsPerTick 预算")

    # Permissions describe the whole portable document. Toggling a module must
    # not grant new capabilities or require a policy-changing patch.
    needed, spaces = set(), {}
    for key, node in nodes.items():
        kind = node.get("type")
        if kind == "indoor.floor":
            try:
                spaces[key] = world.get_spaces(node["building"], node["floor"])
            except ValueError as exc:
                raise ValueError(f"{key} {exc}") from None
            needed.add("map.read")
        elif kind == "infected":
            needed.update(("enemy.spawn", "enemy.chase", "enemy.contact"))
        elif kind == "explore.distinctZones":
            needed.add("quest.explore")
        elif kind == "interval":
            needed.add("clock.use")
        elif kind == "integer":
            needed.add("state.write")
        elif kind == "ui.broadcast":
            needed.add("ui.notify")
        elif kind == "atmosphere":
            if "particle" in node and node["weather"] != "stars":
                raise ValueError("仅星雨可自定义粒子")
            needed.add("environment.set")
    mismatch = needed ^ set(doc["permissions"]["request"])
    if mismatch:
        raise ValueError("权限申请与定义不符 " + ", ".join(sorted(mismatch)))
    for key, node in nodes.items():
        if "space" in node:
            rooms = spaces[node["space"]]
            if max(node.get("zone", 0), node.get("goal", 0)) > len(rooms):
                raise ValueError(f"{key} 超出本层可探索房间数量")
            if node["type"] == "wave.spawn":
                capacity = min(nodes[node["entity"]]["maxAlive"], len(set(world.spawn_points(rooms))))
                if node["count"] > capacity:
                    raise ValueError(f"{key} 单批生成超过存活上限或地图容量")


def _check_sources(nodes):
    """Timers and completion events must be reachable from a non-derived event."""
    started = set()
    rules = [v for k, v in nodes.items() if k.split(".")[1] == "rules"]
    if sum(nodes[ref]["type"] == "quest.start" for rule in rules for ref in rule["actions"]) > 1:
        raise ValueError("每个任务只能有一条启动规则，禁止递归启动")
    for _ in range(len(rules) + 1):
        before = len(started)
        for rule in rules:
            event = nodes[rule["event"]]
            source = event.get("timer") or event.get("quest")
            if source and source not in started:
                continue
            conditions = [nodes[key] for key in rule["conditions"]]
            if any(c["quest"] not in started for c in conditions
                   if c["type"] == "quest.status" and c["equals"] != "inactive"):
                continue
            for ref in rule["actions"]:
                action = nodes[ref]
                if action["type"] == "timer.start":
                    started.add(action["timer"])
                elif action["type"] == "quest.start":
                    if event["type"] == "quest.complete":
                        raise ValueError(f"{ref} 禁止任务完成后递归启动")
                    started.add(action["quest"])
        if len(started) == before:
            break
    for key, node in nodes.items():
        if node.get("type") in ("interval", "explore.distinctZones") and key not in started:
            raise ValueError(f"{key} 没有可达的启动规则")


def _compile_rule(key, nodes, ids):
    def location(node):
        space = nodes[node["space"]]
        return dict(building=space["building"], floor=space["floor"])

    def condition(node):
        if node["type"] == "quest.status":
            return dict(quest=node["equals"])
        return dict(var=ids[node["state"]], op=node["op"], value=node["value"])

    def action(node):
        kind = node["type"]
        if kind == "wave.spawn":
            entity = nodes[node["entity"]]
            guard = nodes[entity["behavior"]]
            return dict(type=kind, group=ids[node["entity"]], count=node["count"], name=entity["name"],
                        maxAlive=entity["maxAlive"], lifetimeSeconds=entity["lifetimeSeconds"],
                        damage=guard["damage"], cooldownSeconds=guard["cooldownSeconds"],
                        speedMps=guard["speedMps"], counter=ids[node["successCounter"]], **location(node))
        if kind == "entity.clear":
            return dict(type="wave.clear", group=ids[node["entity"]])
        if kind == "quest.start":
            quest = nodes[node["quest"]]
            return dict(type=kind, text=quest["label"], count=quest["goal"],
                        countEntry=quest["countEntry"], **location(quest))
        if kind == "timer.start":
            return dict(type="timer.interval", timer=ids[node["timer"]], seconds=nodes[node["timer"]]["seconds"])
        if kind == "timer.cancel":
            return dict(type=kind, timer=ids[node["timer"]])
        if kind == "integer.add":
            return dict(type="add", var=ids[node["state"]], value=node["delta"])
        return node.copy()  # schema-checked ui.broadcast and atmosphere

    rule = nodes[key]
    event = nodes[rule["event"]]
    out = dict(id=ids[key], when=event["type"], repeat=rule["fire"] == "repeat",
               actions=[action(nodes[ref]) for ref in rule["actions"]])
    if "space" in event:
        out.update(location(event))
        if "zone" in event:
            out["zone"] = event["zone"]
    elif event["type"] == "timer.due":
        out.update(when="timer", timer=ids[event["timer"]])
    if rule["conditions"]:
        out["if"] = [condition(nodes[ref]) for ref in rule["conditions"]]
    return out


def compile_world(doc):
    """Return a fresh SDK 2 script. The existing SDK compiler and simulator still run at preview."""
    _bounded(doc)
    _validate(doc, _DEFS["world"], "world")
    if doc["metadata"]["mapRevision"] != MAP_REVISION:
        raise ValueError("metadata.mapRevision 与当前地图版本不符")
    modules = doc["modules"]
    nodes = _definitions(modules)
    ids = _identifiers(nodes)
    _check_policy(doc, nodes)
    _check_sources(nodes)
    active = {key: node for key, node in nodes.items() if modules[key.split(".")[0]]["enabled"]}
    if len(active) != len(nodes):
        _check_sources(active)
    keys = [key for key in active if key.split(".")[1] == "rules"]
    keys.sort(key=lambda key: (active[key]["priority"], ids[key]))
    rules = [_compile_rule(key, active, ids) for key in keys]
    if not rules:
        rules = [dict(id="disabled", when="room.start", actions=[dict(type="ui.broadcast", text="模块已停用")])]
    variables = {ids[key]: node["initial"] for key, node in active.items() if "initial" in node}
    script = dict(sdk="2", title=doc["metadata"]["title"], vars=variables, rules=rules,
                  maxActionsPerTick=doc["resourceLimits"]["maxActionsPerTick"])
    _bounded(script)
    return script


def apply_patch(current_doc, patch):
    """Apply the typed operations to a private copy; validate the final graph atomically."""
    _bounded(patch)
    _validate(patch, _DEFS["patch"], "patch")
    compile_world(current_doc)
    if patch["worldId"] != current_doc["worldId"] or patch["baseVersion"] != current_doc["version"]:
        raise ValueError("作品或基础版本不匹配，请刷新后重试")
    doc = deepcopy(current_doc)
    for i, op in enumerate(patch["operations"]):
        module = doc["modules"].get(op["module"])
        if module is None:
            raise ValueError(f"operations[{i}] 模块不存在")
        if op["op"] == "toggle":
            module["enabled"] = op["enabled"]
            continue
        section, key = module[op["section"]], op["id"]
        if (op["op"] == "create") == (key in section):
            raise ValueError(f"operations[{i}] 新建对象必须不存在，替换或删除的对象必须存在")
        if op["op"] == "delete":
            del section[key]
        else:
            section[key] = deepcopy(op["value"])
    doc["version"] += 1
    compile_world(doc)
    return doc


def outbreak(building="27", floor=1, count=5, seconds=60, goal=3):
    """Expand the trusted indoor_outbreak@1.0.0 template without external imports."""
    doc = deepcopy(_TEMPLATE)
    m = doc["modules"]["outbreak"]
    m["spatial"]["first_floor"].update(building=building, floor=floor)
    m["actions"]["spawn"]["count"] = count
    m["quests"]["inspect"]["goal"] = goal
    m["schedulers"]["wave"]["seconds"] = seconds
    compile_world(doc)
    if (building, floor, count, seconds, goal) != ("27", 1, 5, 60, 3):
        name = world.BUILDINGS[building]["name"]
        doc["metadata"].update(title=f"{name} · {floor} 层感染者",
                               description=f"入室生成 {count} 名感染者，探索 {goal} 个不同房间后停止增援。")
        m["quests"]["inspect"]["label"] = f"探索 {goal} 个不同房间"
        m["actions"]["notify"]["text"] = "探索完成，增援停止。"
    return doc


def change_interval(doc, seconds):
    compile_world(doc)
    clocks = [(name, key, timer) for name, module in doc["modules"].items() if module["enabled"]
              for key, timer in module["schedulers"].items()]
    if len(clocks) != 1:
        raise ValueError("请指定唯一需要修改的增援周期")
    name, key, timer = clocks[0]
    op = dict(op="replace", module=name, section="schedulers", id=key, value=dict(timer, seconds=seconds))
    return apply_patch(doc, dict(format="dream.patch/v1", worldId=doc["worldId"],
                                 baseVersion=doc["version"], operations=[op]))
