"""Read-only map data. A zone is one rotated indoor space, never a nearby landmark."""
import json
import math
from pathlib import Path

BUILDINGS = json.loads((Path(__file__).resolve().parents[2] / "maps/zh1z/world.json").read_text(encoding="utf-8"))


def catalog():
    return {key: {"name": info["name"], "floors": {floor: len(spaces)
            for floor, spaces in info["floors"].items()}} for key, info in BUILDINGS.items()}


def get_spaces(building, floor):
    if type(building) is not str or type(floor) is not int:
        raise ValueError("建筑编号或楼层格式无效")
    try:
        return BUILDINGS[building]["floors"][str(floor)]
    except KeyError:
        raise ValueError("该建筑或楼层尚无可探索空间") from None


def spawn_points(spaces):
    # Distribute the first NPCs across distinct rooms before reusing a room.
    return [tuple(space["points"][i]) for i in range(4) for space in spaces
            if i < len(space["points"])]


def locate(spaces, position, previous=None):
    x, y, z = position
    for index, space in enumerate(spaces, 1):
        cx, base, cz = space["center"]
        if not -.45 <= y-base <= 2.35:
            continue
        c, s = math.cos(space["angle"]), math.sin(space["angle"])
        u = (x-cx)*c - (z-cz)*s
        v = -(x-cx)*s - (z-cz)*c
        # Small hysteresis at doorways. The corridor belongs to neither room.
        margin = .08 if previous == index else -.18
        if abs(u) < space["width"]/2 + margin and abs(v) < space["depth"]/2 + margin:
            return index
    return None
