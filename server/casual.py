"""Outdoor navigation for public campus rooms. One school uses its own legacy grid."""
import math
import random


class CampusWalk:
    def __init__(self, arena):
        self.surface = arena.geometry.geometry.surface
        self.ground = arena.geometry.geometry.ground
        self.visible = arena.geometry.visible
        self.walkable = arena.geometry.walkable
        self.spawn = getattr(arena.geometry, "CASUAL_SPAWN", arena.geometry.SPAWN[0])
        self.road_points = tuple(point for road in arena.geometry.ROADS for point in road)

    def height(self, x, z):
        y = self.surface(x, z)
        return y if y is not None else self.ground(x,z)

    def step(self, x, z, a, b):
        previous = self.surface(x, z)
        if previous is None:
            return False
        samples = max(2, math.ceil(math.hypot(a-x, b-z) / .42))
        for i in range(1, samples+1):
            h = self.surface(x+(a-x)*i/samples, z+(b-z)*i/samples)
            if h is None or abs(h-previous) > .43:
                return False
            previous = h
        return True

    def sample(self, center, inner, outer):
        angle = random.uniform(0, math.tau)
        r = random.uniform(inner, outer)
        x, z = center[0] + math.cos(angle)*r, center[2] + math.sin(angle)*r
        return (x, self.ground(x,z), z) if self.walkable(x, z, .6) else None

    def spawn_around(self, players, zombies, minimum, aggro):
        # A shared meeting point for a new connection without a movement packet.
        target = random.choice(players) if players else self.spawn
        best, best_score = None, -math.inf
        for _ in range(32):
            pos = self.sample(target, minimum, max(minimum+1, aggro-.5))
            if pos is None:
                continue
            x, _, z = pos
            gap = min((math.hypot(x-a, z-b) for a, _, b in players), default=minimum)
            space = all(m.get("dead") or math.hypot(x-m["x"], z-m["z"]) > 1.5 for m in zombies)
            score = min(gap, minimum) + 2*space
            if score > best_score:
                best, best_score = pos, score
            if space and gap >= minimum and self.visible(pos, target, .95):
                return pos
        return best or self.spawn
