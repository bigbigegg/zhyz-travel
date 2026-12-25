"""Zhuhai No.2 outdoor collision grid. Coordinates are metres, positive Z south."""
import json
import math
from collections import defaultdict
from functools import lru_cache
from pathlib import Path


def inside(x, z, polygon):
    hit = False
    a, b = polygon[-1]
    for c, d in polygon:
        if (b > z) != (d > z) and x < (c - a) * (z - b) / (d - b) + a:
            hit = not hit
        a, b = c, d
    return hit


def touches(x, z, shape, margin):
    if len(shape) == 5:
        return (x-shape[2])**2 + (z-shape[3])**2 <= (shape[4]+margin)**2
    points = shape[2]
    if inside(x, z, points):
        return True
    a, b = points[-1]
    for c, d in points:
        dx, dz = c-a, d-b
        t = min(1, max(0, ((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz or 1)))
        if (x-a-t*dx)**2 + (z-b-t*dz)**2 <= margin*margin:
            return True
        a, b = c, d
    return False


@lru_cache(maxsize=1)
def grid():
    data = json.loads((Path(__file__).resolve().parents[1]/'maps/zh2z/collision.json').read_text())
    cells = defaultdict(list)
    for obj in data['obstacles']:
        if len(obj) == 5:
            _, _, x, z, r = obj
            xs, zs = (x-r, x+r), (z-r, z+r)
        else:
            xs, zs = zip(*obj[2])
        for i in range(math.floor((min(xs)-1)/6), math.floor((max(xs)+1)/6)+1):
            for j in range(math.floor((min(zs)-1)/6), math.floor((max(zs)+1)/6)+1):
                cells[i, j].append(obj)
    return data['boundary'], cells


def nearby(x, z):
    return grid()[1].get((x//6, z//6), ())


def walkable(x, z, radius=.38):
    if radius == .38:
        return _walkable(round(x*10), round(z*10))
    return _clear(x, z, radius)


@lru_cache(maxsize=32768)
def _walkable(x, z):
    return _clear(x*.1, z*.1, .4)


def _clear(x, z, radius):
    return not any(o[0] < 2 and touches(x, z, o, radius) for o in nearby(x, z)) and inside(x, z, grid()[0])


def supports(pos, height):
    x, y, z = pos
    if abs(y-.08) < .3:
        return walkable(x, z, .95) and all(o[0] > height+.08 or not touches(x, z, o, .95) for o in nearby(x, z))
    return any(len(o) == 3 and o[1] < 50 and abs(o[1]-y) < .25 and
               all(inside(x+dx, z+dz, o[2]) for dx in (-1, 1) for dz in (-1, 1)) for o in nearby(x, z))


@lru_cache(maxsize=65536)
def _opaque(i, j, k):
    a, b, c = i*.25, j*.25, k*.25
    return any(o[0] <= b <= o[1] and touches(a, c, o, .15) for o in nearby(a, c))


def visible(pos, target, muzzle):
    x, y, z = pos
    y += muzzle
    dx, dy, dz = target[0]-x, target[1]+.93-y, target[2]-z
    steps = math.ceil(math.hypot(dx, dy, dz)/.26)
    for i in range(1, steps):
        t = i/steps
        a, b, c = x+t*dx, y+t*dy, z+t*dz
        if _opaque(round(a*4), round(b*4), round(c*4)):
            return False
    return True


# All six paths sampled against the collision grid. Lane modulo 3 identifies
# the approach. The outer teaching-block detour enters from the southeast.
PATHS = (
    [(-46, -106), (-28, -66), (-12, -30), (6, -23), (8, -24), (21, -6)],
    [(160, 10), (56, -2), (50, -5), (36, -4), (34, -5), (21, -6)],
    [(-140, 30), (-79, -30), (-47, -31), (-40, -24), (-18, -24), (-7, -18), (21, -6)],
    [(-46, -106), (-45, -88), (-50, -50), (-29, -29), (6, -23), (8, -24), (21, -6)],
    [(160, 10), (109, 8), (104, 14), (102, 28), (67, 29), (63, 30), (59, 30), (29, 21), (26, 18), (26, 17), (29, 9), (21, -6)],
    [(-126, -64), (-77, -50), (-44, -40), (-7, -18), (21, -6)],
)
ROADS = tuple(tuple((x, .08, z) for x, z in path) for path in PATHS)
POSTS = ((21, .08, -14), (18, .08, -9))
YAW = (-2.4, -1.94)
SPAWN = ((24, .08, -9), -1.86)
# Place a short line of cover perpendicular to each final approach.
FRONTS = (0, 1, 2, 4)
STOP = 10


def cover():
    for lane in FRONTS:
        (a, b), (x, z) = PATHS[lane][-2:]
        yaw = math.atan2(a-x, b-z)
        for offset, kind in ((-2.6, 'bags'), (0, 'concrete'), (2.6, 'plate')):
            px = x + STOP*math.sin(yaw) + offset*math.cos(yaw)
            pz = z + STOP*math.cos(yaw) - offset*math.sin(yaw)
            yield ((round(px, 2), .08, round(pz, 2)), 150, kind, yaw, 1.2)


BARRIERS = tuple(cover())
