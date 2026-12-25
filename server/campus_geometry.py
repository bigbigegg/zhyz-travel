"""Outdoor campus outdoor collision grid. Coordinates are metres, positive Z south."""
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


class CampusGeometry:
    def __init__(self, campus):
        self.campus = campus

    @lru_cache(maxsize=None)
    def grid(self):
        data = json.loads((Path(__file__).resolve().parents[1]/'maps'/self.campus/'collision.json').read_text())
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


    def nearby(self, x, z):
        return self.grid()[1].get((x//6, z//6), ())


    def walkable(self, x, z, radius=.38):
        if radius == .38:
            return self._walkable(round(x*10), round(z*10))
        return self._clear(x, z, radius)


    @lru_cache(maxsize=32768)
    def _walkable(self, x, z):
        return self._clear(x*.1, z*.1, .4)


    def _clear(self, x, z, radius):
        return not any(o[0] < 2 and touches(x, z, o, radius) for o in self.nearby(x, z)) and inside(x, z, self.grid()[0])


    def surface(self, x, z):
        if self.walkable(x,z):
            return .08
        return self._tread(round(x*10),round(z*10))

    @lru_cache(maxsize=16384)
    def _tread(self, i, j):
        # Follow the highest overlapping tread at foot radius. The caller checks
        # the rise on every half-step, so walls cannot act as a stair shortcut.
        x,z=i*.1,j*.1
        top=None
        for obj in self.nearby(x,z):
            if obj[0] >= 2 or not touches(x,z,obj,.22):
                continue
            if len(obj)!=3 or obj[1] > 6:
                return None
            top=max(top or .08,obj[1])
        return top if top and inside(x,z,self.grid()[0]) else None

    def supports(self, pos, height):
        x, y, z = pos
        if abs(y-.08) < .3:
            return self.walkable(x, z, .95) and all(o[0] > height+.08 or not touches(x, z, o, .95) for o in self.nearby(x, z))
        return any(len(o) == 3 and o[1] < 50 and abs(o[1]-y) < .25 and
                   all(inside(x+dx, z+dz, o[2]) for dx in (-1, 1) for dz in (-1, 1)) for o in self.nearby(x, z))


    @lru_cache(maxsize=65536)
    def _opaque(self, i, j, k):
        a, b, c = i*.25, j*.25, k*.25
        return any(o[0] <= b <= o[1] and touches(a, c, o, .15) for o in self.nearby(a, c))


    def visible(self, pos, target, muzzle):
        x, y, z = pos
        y += muzzle
        dx, dy, dz = target[0]-x, target[1]+.93-y, target[2]-z
        steps = math.ceil(math.hypot(dx, dy, dz)/.26)
        for i in range(1, steps):
            t = i/steps
            a, b, c = x+t*dx, y+t*dy, z+t*dz
            if self._opaque(round(a*4), round(b*4), round(c*4)):
                return False
        return True


FRONTS = (0, 1, 2, 4)
STOP = 10


def cover(paths):
    for lane in FRONTS:
        (a, b), (x, z) = paths[lane][-2:]
        yaw = math.atan2(a-x, b-z)
        for offset, kind in ((-2.6, 'bags'), (0, 'concrete'), (2.6, 'plate')):
            px = x + STOP*math.sin(yaw) + offset*math.cos(yaw)
            pz = z + STOP*math.cos(yaw) - offset*math.sin(yaw)
            yield ((round(px, 2), .08, round(pz, 2)), 150, kind, yaw, 1.2)
