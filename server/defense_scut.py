"""SCUT University Town. The original walking region is centred at the origin, positive Z points south."""
if __package__:
    from .campus_geometry import CampusGeometry, cover
else:
    from campus_geometry import CampusGeometry, cover

geometry = CampusGeometry("scut")
walkable, supports, visible = geometry.walkable, geometry.supports, geometry.visible
DEPOT = (-193, .08, 176)
POSTS = ((-194, .08, 185), (-182, .08, 185))
YAW = (-.6, .6)
SPAWN = ((-188, .08, 175), 3.14)
# Local coordinates in metres, aligned with the source campus survey.
PLAN = [
    [(0,-203),(0,-135),(0,98),(-9,129),(-9,152),(0,170)],
    [(149,133),(96,129),(75,130),(68,157),(60,160),(40,160),(0,170)],
    [(-201,303),(-201,206),(-201,130),(-83,130),(-68,157),(-60,160),(-40,160),(0,170)],
    [(0,-203),(0,-174),(31,-171),(31,138),(36,147),(40,160),(0,170)],
    [(149,133),(96,129),(96,217),(87,235),(75,216),(60,213),(40,210),(19,194),(0,170)],
    [(-201,303),(-201,206),(-100,205),(-77,201),(-44,193),(-22,177),(0,170)],
]
PATHS = tuple([(x-188, 351-y) for x,y in pts] for pts in PLAN)
ROADS = tuple(tuple((x, .08, z) for x, z in path) for path in PATHS)
BARRIERS = tuple(cover(PATHS))
