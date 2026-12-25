"""Guangzhou University, University Town campus. South is positive Z."""
if __package__:
    from .campus_geometry import CampusGeometry, cover
else:
    from campus_geometry import CampusGeometry, cover

geometry = CampusGeometry("gzhu")
walkable, supports, visible = geometry.walkable, geometry.supports, geometry.visible
DEPOT = (-235, .08, 184)
POSTS = ((-245.6, .08, 193.7), (-234.4, .08, 193.7))
YAW = (-.7, .7)
SPAWN = ((-242.8, .08, 183.5), -2.78)

# 40% horizontal scale. The objective is 100 campus metres south of the library.
PLAN = (
    [(22,454),(17,368),(10,275),(7,210),(3,132),(0,100)],
    [(-290,-5),(-182,-5),(-84,-5),(-78,40),(-51,42),
     (-41,54),(-47,73),(-61,92),(-36,99),(0,100)],
    [(254,332),(254,242),(142,240),(141,218.5),(107,218.5),(99,157),(90,139),
     (53,139),(34,101),(0,100)],
    [(22,454),(-45,422),(-145,335),(-159,225),(-159,211),
     (-32,211),(7,210),(3,132),(0,100)],
    [(-290,-5),(-182,-5),(-182,167),(-73,167),(-34,137),(0,100)],
    [(254,332),(254,242),(304,242),(304,141),(201,138),(106,159),
     (90,139),(53,139),(34,101),(0,100)],
)
PATHS = tuple(tuple((round(x*.4-240, 2), round((z-100)*.4+190, 2)) for x,z in path) for path in PLAN)
ROADS = tuple(tuple((x, .08, z) for x,z in path) for path in PATHS)
BARRIERS = tuple(cover(PATHS))
