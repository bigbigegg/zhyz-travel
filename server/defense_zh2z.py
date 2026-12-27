"""Zhuhai No. 2. The east side of Confucius Square leaves the monument clear."""
import math

if __package__:
    from .campus_geometry import CampusGeometry, cover
else:
    from campus_geometry import CampusGeometry, cover

geometry = CampusGeometry("zh2z")
walkable, supports, visible = geometry.walkable, geometry.supports, geometry.visible
terrain_height = geometry.ground

HOME = (15.5, -5.5)
CASUAL_SPAWN = (-8, .08, -22)
SPAWN = ((20, .08, -9), -1.0)
DEPOT = (21, .08, -13)
POSTS = ((15, .08, -11), (19, .08, 0))
YAW = (-2.45, .72)

# Each approach has two variations. The track column uses the bridge through
# the covered courts. The teaching block exits via the arcade or library hill.
NORTH = [(-48, -112), (-48, -109), (-28, -66)]
PATHS = (
    [*NORTH, (-12, -31), (14, -19), HOME],
    [(153, 11), (110, 4.5), (94, 2.5), (60, -1.5), (59, -1),
     (52, 14), (50, 14), (50, -4), (40, -4), (33, -4), HOME],
    [(-140, 30), (-87, 5.4), (-9, 5.4), (-6, -5.5), HOME],
    [*NORTH, (-20, -73), (15, -86), (31, -52), (7, -40), (10, -26), (14, -19), HOME],
    [(158, 59), (71, 48), (71, 72), (43.4, 67.8), (31.8, 61.2),
     (25.4, 50.8), (18.7, 37.4), (7, 11), HOME],
    [(-126, -64), (-79, -30), (-70, -29), (-65, -25), (-58, -25),
     (-47, -31), (-40, -24), (-15, -24), (-8, -21), (-6, -5.5), HOME],
)


def profile(path):
    """Add grade changes to the client's 3D route ribbon, once at startup."""
    x, z = path[0]
    yield x, round(terrain_height(x, z), 3), z
    for (x, z), (u, v) in zip(path, path[1:]):
        steps = math.ceil(math.hypot(u-x, v-z) / .3)
        px, pz = x, z
        last = terrain_height(x, z)
        slope = None
        for i in range(1, steps+1):
            a = round(x + (u-x)*i/steps, 3)
            b = round(z + (v-z)*i/steps, 3)
            h = terrain_height(a, b)
            if slope is not None and abs(h-last-slope) > .004:
                yield px, round(last, 3), pz
            slope, last, px, pz = h-last, h, a, b
        yield u, round(last, 3), v


ROADS = tuple(tuple(profile(path)) for path in PATHS)
BARRIERS = tuple(cover(PATHS))
