"""Compile landmark routes on the campus outdoor grid, outside the room tick."""
from __future__ import annotations

import heapq
import json
import math
from collections import deque
from functools import lru_cache
from pathlib import Path
from typing import Callable, NamedTuple

from . import walking

LANDMARKS = json.loads((Path(__file__).resolve().parents[2] /
                        "maps/zh1z/landmarks.json").read_text(encoding="utf-8"))


class MapAdapter(NamedTuple):
    """Server-provided world queries. Scripts can only reference named sites."""
    position: Callable
    plan: Callable
    spawns: Callable
    visible: Callable


@lru_cache(maxsize=1)
def _grid_graph():
    # Tile the walkable cells with small convex rectangles. One node per
    # rectangle, an edge only across a shared open cell boundary (no corner cuts).
    grid = walking._grid()
    width, height = grid["cols"], grid["rows"]
    assert grid["cell"] == 1
    cells = {}
    for x in range(width):
        for z in range(height):
            i = x*height+z
            if not grid["bits"][i//8] & (1 << (i%8)):
                continue
            px, pz = grid["minX"]+x+.5, grid["minZ"]+z+.5
            # The half-metre wall mask is offset relative to this 1 m grid.
            if not any(walking.geometry._mask(px+dx, pz+dz, 24) & 248
                       for dx in (-.499, 0, .499) for dz in (-.499, 0, .499)):
                cells[x,z] = None
    centers, edges = [], []
    for (x,z), owner in cells.items():
        if owner is not None:
            continue
        right = x+1
        while right-x < 10 and cells.get((right,z), -1) is None:
            right += 1
        bottom = z+1
        while bottom-z < 10 and all(cells.get((a,bottom), -1) is None for a in range(x,right)):
            bottom += 1
        idx = len(centers)
        centers.append(((x+right)/2, (z+bottom)/2))
        edges.append({})
        for a in range(x,right):
            for b in range(z,bottom):
                cells[a,b] = idx
    # Use the middle of each shared edge as its portal.
    for (x,z), i in cells.items():
        for q, portal in (((x+1,z),(x+1,z+.5)), ((x,z+1),(x+.5,z+1))):
            j = cells.get(q, i)
            if j != i:
                edges[i].setdefault(j, []).append(portal)
                edges[j].setdefault(i, []).append(portal)
    for neighbors in edges:
        for j, portals in neighbors.items():
            neighbors[j] = portals[len(portals)//2]
    # Disconnected roof, yard and water fragments are not viable spawn sites.
    unseen = set(range(len(centers)))
    main = set()
    while unseen:
        queue = deque([unseen.pop()])
        component = set(queue)
        while queue:
            for j in edges[queue.popleft()]:
                if j in unseen:
                    queue.append(j)
                    unseen.remove(j)
                    component.add(j)
        if len(component) > len(main):
            main = component
    return {p:i for p,i in cells.items() if i in main}, centers, edges


_GRID = walking._grid()


def _world(p):
    return round(p[0]+_GRID["minX"], 2), round(p[1]+_GRID["minZ"], 2)


@lru_cache(maxsize=64)
def _site(name):
    cells, _, _ = _grid_graph()
    x, z = LANDMARKS[name]
    a, b = math.floor(x-_GRID["minX"]), math.floor(z-_GRID["minZ"])
    for r in range(20):
        candidates = [(i,j) for i in range(a-r,a+r+1) for j in range(b-r,b+r+1) if (i,j) in cells]
        if candidates:
            cell = min(candidates, key=lambda p: math.dist((x,z), _world((p[0]+.5,p[1]+.5))))
            return cell, _world((cell[0]+.5,cell[1]+.5))
    raise ValueError(f"{name} 周围没有连通的室外路面")


def position(name):
    if type(name) is not str or name not in LANDMARKS:
        raise ValueError("请从 landmarks 中选择室外地标")
    return _site(name)[1]


def _clear(a, b):
    """Supercover line between cell centres, including both sides of corners."""
    cells, _, _ = _grid_graph()
    x, z = a
    dx, dz = b[0]-x, b[1]-z
    sx, sz = (1 if dx > 0 else -1), (1 if dz > 0 else -1)
    dx, dz = abs(dx), abs(dz)
    tx, tz = dz, dx
    while (x,z) != b:
        if tx == tz:
            if (x+sx,z) not in cells or (x,z+sz) not in cells:
                return False
            x, z = x+sx, z+sz
            tx, tz = tx+2*dz, tz+2*dx
        elif tx < tz:
            x += sx
            tx += 2*dz
        else:
            z += sz
            tz += 2*dx
        if (x,z) not in cells:
            return False
    return True


@lru_cache(maxsize=512)
def _leg(start, end):
    cells, centers, edges = _grid_graph()
    a, first = _site(start)
    b, _ = _site(end)
    source, goal = cells[a], cells[b]
    queue = [(0, 0, source)]
    prev, costs = {}, {source:0}
    while queue:
        _, cost, i = heapq.heappop(queue)
        if i == goal:
            break
        if cost > costs[i]:
            continue
        for j, portal in edges[i].items():
            new = cost+math.dist(centers[i], portal)+math.dist(portal, centers[j])
            if new < costs.get(j, math.inf):
                prev[j], costs[j] = i, new
                heapq.heappush(queue, (new+math.dist(centers[j], centers[goal]), new, j))
    path = [b]
    while goal != source:
        parent = prev[goal]
        x, z = edges[parent][goal]
        # Pass through a cell on each side of the portal, never along a wall.
        p, q = (int(x), int(z)), (math.ceil(x)-1, math.ceil(z)-1)
        path.extend((p,q) if cells[p] == goal else (q,p))
        goal = parent
    path.append(a)
    path.reverse()
    points = [first]
    i = 0
    while i < len(path)-1:
        j = i+1
        while j+1 < len(path) and _clear(path[i], path[j+1]):
            j += 1
        x,z = path[j]
        if path[i] != path[j]:
            points.append(_world((x+.5,z+.5)))
        i = j
    return tuple(points)


def plan(stops):
    points = []
    for a, b in zip(stops, stops[1:]):
        if position(a) == position(b):
            raise ValueError("相邻路标必须不同")
        points.extend(_leg(a,b)[:-1])
    points.append(position(stops[-1]))
    if len(points) > 256:
        raise ValueError("路线过长，请减少途经地标")
    return tuple(points)


@lru_cache(maxsize=128)
def spawns(name, count):
    cells, _, _ = _grid_graph()
    (a,b), center = _site(name)
    choices = []
    for x in range(a-12,a+13):
        for z in range(b-12,b+13):
            if (x,z) not in cells:
                continue
            p = _world((x+.5,z+.5))
            distance = math.dist(center, p)
            if 6 <= distance <= 12 and walking.geometry.visible((center[0],.12,center[1]), (p[0],.12,p[1]), .93):
                clearance = sum((i,j) in cells for i in range(x-2,x+3) for j in range(z-2,z+3))
                choices.append((-clearance, abs(9-distance), p))
    slots = []
    for _, _, p in sorted(choices):
        if all(math.dist(p,q) >= 1.5 for q in slots):
            slots.append(p)
            if len(slots) == count:
                break
    if len(slots) < count:
        raise ValueError(f"{name} 附近没有足够的出生点")
    return tuple(slots)


CAMPUS = MapAdapter(position, plan, spawns, walking.geometry.visible)
