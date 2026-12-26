"""Room-local takeoff for independent structures on the shipped zh1z map."""
import json
import math
from copy import deepcopy
from pathlib import Path

DURATION_MS = 16000
# The model may select a key. It never supplies a mesh, dimensions or coordinates.
BLOCKS = json.loads((Path(__file__).resolve().parents[2] / "site/dream-buildings.json").read_text(encoding="utf-8"))
BOUNDS = {k: (b["pivot"][0], b["pivot"][2], b["size"][0], b["size"][2]) for k, b in BLOCKS.items()}


def name(building):
    return BLOCKS[building]["name"]


class Occupied(ValueError):
    """A change to the collision map must wait for players to leave."""


def contains(building, position, margin=1.):
    x, y, z = position
    cx, cz, width, depth = BOUNDS[building]
    block = BLOCKS[building]
    c, s = math.cos(block["yaw"]), math.sin(block["yaw"])
    u = (x-cx) * c - (z-cz) * s
    v = (x-cx) * s + (z-cz) * c
    return (abs(u) <= width/2 + margin and abs(v) <= depth/2 + margin
            and abs(y-block["pivot"][1]) <= block["size"][1]/2 + margin)


def check_change(before, after, players):
    # A player on an unchanged empty site must not block an unrelated launch.
    old = {before} if isinstance(before, str) else set(before or ())
    new = {after} if isinstance(after, str) else set(after or ())
    changed = old ^ new
    if not changed:
        return
    points = [p for player in players if (p := player.position()) is not None]
    occupied = [name(k) for k in BLOCKS if k in changed and any(contains(k, p) for p in points)]
    if occupied:
        raise Occupied(f"{'、'.join(occupied)}范围内还有玩家，请所有人离开楼内、楼顶和原址空地，再尝试起飞或召回。")


def action(building, appearance=None):
    if type(building) is not str or building not in BOUNDS:
        raise ValueError("请在起飞目录中选一栋独立建筑")
    result = dict(type="building.transform", building=building, form="robot", motion="takeoff")
    if appearance is not None:
        result["appearance"] = deepcopy(appearance)
    return result


def selected_all(script):
    if not script or script.get("sdk") != "2":
        return ()
    return tuple(a["building"] for r in script["rules"] for a in r["actions"]
                 if a["type"] == "building.transform")


def selected(script):
    keys = selected_all(script)
    return keys[0] if len(keys) == 1 else None


def _keys(buildings):
    if type(buildings) is str:
        buildings = (buildings,)
    if (type(buildings) not in (list, tuple) or not 1 <= len(buildings) <= len(BLOCKS)
            or any(type(k) is not str or k not in BLOCKS for k in buildings)
            or len(set(buildings)) != len(buildings)):
        raise ValueError("请从起飞目录中选择不重复的独立建筑")
    return tuple(buildings)


def _label(keys):
    return "、".join(map(name, keys)) if len(keys) <= 2 else f"{len(keys)} 栋建筑"


def demo(buildings, *, appearances=None):
    return launch(None, buildings, appearances=appearances)


def welcome(buildings):
    label = _label(_keys(buildings))
    start = dict(when="room.start", actions=[dict(type="ui.broadcast", text=f"欢迎回来，{label}！")])
    return dict(sdk="2", title=label + " · 欢迎回来", vars={}, rules=[start])


def launch(script, buildings, *, appearances=None):
    keys = _keys(buildings)
    if script is not None and script.get("sdk") != "2":
        raise ValueError("追加起飞需要 SDK 2 作品，请先选择空房间或 SDK 2 草稿")
    before = selected_all(script)
    added = tuple(k for k in keys if k not in before)
    if not added:
        raise ValueError("所选建筑已在起飞列表中")
    result = deepcopy(script) if script else dict(sdk="2", title="", vars={}, rules=[])
    rules = result["rules"]
    label, _, suffix = result["title"].rpartition(" · ")
    if suffix == "欢迎回来" and rules == [dict(when="room.start", actions=[
            dict(type="ui.broadcast", text=f"欢迎回来，{label}！")])]:
        rules.clear()
    if not rules or result["title"] == _label(before) + " · 机甲起飞":
        result["title"] = _label(before + added) + " · 机甲起飞"
    # Keep independent flight-only rules at the end so unrelated event/action
    # indices and in-progress gameplay remain stable when appending buildings.
    for key in added:
        if (not rules or rules[-1].keys() != {"when", "actions"} or rules[-1]["when"] != "room.start"
                or len(rules[-1]["actions"]) >= 8 or
                any(a["type"] != "building.transform" for a in rules[-1]["actions"])):
            rules.append(dict(when="room.start", actions=[]))
        rules[-1]["actions"].append(action(key, appearances.get(key) if appearances else None))
    return result


def recall(script, buildings=None):
    before = selected_all(script)
    if not before:
        raise ValueError("当前作品没有需要召回的建筑")
    returning = before if buildings is None else _keys(buildings)
    if not set(returning) <= set(before):
        raise ValueError("请选择已经起飞的建筑召回")
    result = deepcopy(script)
    for rule in result["rules"]:
        rule["actions"] = [a for a in rule["actions"]
                           if a["type"] != "building.transform" or a["building"] not in returning]
    result["rules"] = [r for r in result["rules"] if r["actions"]]
    remaining = selected_all(result)
    if any(word in result["title"] for word in ("起飞", "飞走", "飞离", "升空")):
        result["title"] = (_label(remaining) + " · 机甲起飞" if remaining
                           else _label(returning) + " · 已召回")
    return result if result["rules"] else welcome(returning)
