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
    if before == after:
        return
    for building in (before, after):
        if building and any(contains(building, p) for player in players if (p := player.position()) is not None):
            label = name(building)
            raise Occupied(f"{label}范围内还有玩家，请所有人离开楼内、楼顶和原址空地，再尝试起飞或召回。")


def action(building):
    if type(building) is not str or building not in BOUNDS:
        raise ValueError("请在起飞目录中选一栋独立建筑")
    return dict(type="building.transform", building=building, form="robot", motion="takeoff")


def selected(script):
    if script and script.get("sdk") == "2":
        return next((a["building"] for r in script["rules"] for a in r["actions"]
                     if a["type"] == "building.transform"), None)


def demo(building):
    start = dict(when="room.start", actions=[action(building)])
    return dict(sdk="2", title=name(building) + " · 机甲起飞", vars={}, rules=[start])


def welcome(building):
    label = name(building)
    start = dict(when="room.start", actions=[dict(type="ui.broadcast", text=f"欢迎回来，{label}！")])
    return dict(sdk="2", title=label + " · 欢迎回来", vars={}, rules=[start])


def recall(script):
    building = selected(script)
    if not building:
        raise ValueError("当前作品没有需要召回的建筑")
    result = deepcopy(script)
    for rule in result["rules"]:
        rule["actions"] = [a for a in rule["actions"] if a["type"] != "building.transform"]
    result["rules"] = [r for r in result["rules"] if r["actions"]]
    if any(word in result["title"] for word in ("起飞", "飞走", "飞离", "升空")):
        result["title"] = name(building) + " · 已召回"
    return result if result["rules"] else welcome(building)
