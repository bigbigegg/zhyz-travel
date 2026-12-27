"""Bounded out-and-back routes on the real zh1z map. Scripts cannot supply paths or time."""
import base64
import json
import math
from functools import lru_cache
from pathlib import Path
from typing import NamedTuple

from . import flight
if "." in __package__:
    from .. import defense_geometry as geometry
else:
    import defense_geometry as geometry


class Route(NamedTuple):
    x: float
    y: float
    z: float
    dx: float
    dz: float
    leg_ms: int
    turn_ms: int = 700


@lru_cache(maxsize=1)
def _grid():
    # Same column-major packed bits as app._load_nav_grid, without importing the hub.
    grid = json.loads(Path(__file__).resolve().parents[1].joinpath("nav_grid.json").read_bytes())
    grid["bits"] = base64.b64decode(grid["bits"])
    return grid


def _outdoor(x, z):
    grid = _grid()
    i = math.floor((x - grid["minX"]) / grid["cell"])
    j = math.floor((z - grid["minZ"]) / grid["cell"])
    if not (0 <= i < grid["cols"] and 0 <= j < grid["rows"]):
        return False
    index = i * grid["rows"] + j
    return grid["bits"][index // 8] & (1 << (index % 8))


@lru_cache(maxsize=512)
def route(x, y, z, height, missing=()):
    """Sample at half the structural grid spacing. Never snap through walls or between floors."""
    clearance = max(1.5, height + .15)

    def valid(px, pz):
        pos = (px, y, pz)
        if any(flight.contains(k, pos) for k in missing):
            return False
        outdoor = abs(y-.12) <= .2 and _outdoor(px, pz)
        if not outdoor and not geometry.supports(pos, clearance):
            return False
        return geometry.visible((x, y, z), pos, .93)

    if valid(x, z):
        best_steps = 0
        for ax, az in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            steps = 0
            for step in range(1, 25):
                if not valid(x + ax * step/4, z + az * step/4):
                    break
                steps = step
            if steps > best_steps:
                best_steps, dx, dz = steps, ax * steps/4, az * steps/4
            if steps == 24:
                break
        if best_steps >= 8:
            return Route(x, y, z, dx, dz, best_steps * 250)
    raise ValueError("这里没有连续 2 米的可行走平地，请用魔法棒双击开阔的校园地面，或选择创美泉")


def position(prop, now):
    path = prop.get("_path")
    if path is None:
        return prop["x"], prop["y"], prop["z"]
    half = path.leg_ms + path.turn_ms
    lap = max(0, int((now - prop["_start"]) * 1000)) % (2 * half)
    t = min(1., (lap % half) / path.leg_ms)
    if lap >= half:
        t = 1 - t
    return path.x + path.dx * t, path.y, path.z + path.dz * t


def snapshot(item, now):
    """Project a private copy at send time, stripping server clock values."""
    if "animation" in item:
        item["elapsedMs"] = max(0, int((now - item.pop("_start")) * 1000))
    if "_path" in item:
        item["x"], item["y"], item["z"] = position(item, now)
        path = item.pop("_path")
        item["walk"] = dict(x=path.x, z=path.z, dx=path.dx, dz=path.dz,
                            legMs=path.leg_ms, turnMs=path.turn_ms,
                            elapsedMs=max(0, int((now - item.pop("_start")) * 1000)))
    return item
