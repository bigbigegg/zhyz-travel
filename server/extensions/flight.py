"""Room-local flight preset for the two named teaching blocks on zh1z."""
import math
from copy import deepcopy

from . import world


DURATION_MS = 16000
# Full building bounds in campus-fffea98764ad63f8.glb, including separate
# rooftop and annex nodes (pivot x/z, width, depth), on classroom axes.
# Use world.json building keys, NOT the GLB node indices 40 and 41.
BOUNDS = {
    "27": (-138.4875, -181.4554, 57.6013, 27.755),
    "29": (-78.2824, -227.65, 41.7079, 66.3942),
}
_COS, _SIN = math.cos(.402791), math.sin(.402791)


class Occupied(ValueError):
    """A change to the collision map must wait for players to leave."""


def contains(building, position, margin=1.):
    x, y, z = position
    cx, cz, width, depth = BOUNDS[building]
    u = (x-cx) * _COS - (z-cz) * _SIN
    v = (x-cx) * _SIN + (z-cz) * _COS
    return (abs(u) <= width/2 + margin and abs(v) <= depth/2 + margin
            and abs(y-12.25) <= 24.44/2 + margin)


def check_change(before, after, players):
    if before == after:
        return
    for building in (before, after):
        if building and any(contains(building, p) for player in players if (p := player.position()) is not None):
            name = world.BUILDINGS[building]["name"]
            raise Occupied(f"{name}范围内还有玩家，请所有人离开楼内、楼顶和原址空地，再尝试起飞或召回。")


def action(building):
    if type(building) is not str or building not in BOUNDS:
        raise ValueError("整栋变形只支持厚德楼①、厚德楼②")
    return dict(type="building.transform", building=building, form="robot", motion="takeoff")


def selected(script):
    if script and script.get("sdk") == "2":
        return next((a["building"] for r in script["rules"] for a in r["actions"]
                     if a["type"] == "building.transform"), None)


def demo(building):
    start = dict(when="room.start", actions=[action(building)])
    return dict(sdk="2", title=world.BUILDINGS[building]["name"] + " · 机甲起飞", vars={}, rules=[start])


def welcome(building):
    name = world.BUILDINGS[building]["name"]
    start = dict(when="room.start", actions=[dict(type="ui.broadcast", text=f"欢迎回来，{name}！")])
    return dict(sdk="2", title=name + " · 欢迎回来", vars={}, rules=[start])


def recall(script):
    building = selected(script)
    if not building:
        raise ValueError("当前作品没有需要召回的教学楼")
    result = deepcopy(script)
    for rule in result["rules"]:
        rule["actions"] = [a for a in rule["actions"] if a["type"] != "building.transform"]
    result["rules"] = [r for r in result["rules"] if r["actions"]]
    if any(word in result["title"] for word in ("起飞", "飞走", "飞离", "升空")):
        result["title"] = world.BUILDINGS[building]["name"] + " · 已召回"
    return result if result["rules"] else welcome(building)
