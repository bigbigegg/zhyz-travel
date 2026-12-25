"""Zijingang west campus. Local origin is the main library's south forecourt."""
if __package__:
    from .campus_geometry import CampusGeometry, cover
else:
    from campus_geometry import CampusGeometry, cover

geometry = CampusGeometry('zju')
walkable, supports, visible = geometry.walkable, geometry.supports, geometry.visible
DEPOT = (-4, .08, -6)
POSTS = ((-6, .08, 3), (6, .08, 3))
YAW = (-1.1, 1.1)
SPAWN = ((0, .08, -6), 3.14)
PATHS = (
    [(-171,-140),(-112,-139),(-67,-139),(-67,-16),(-61,-6),(-48,0),(-22,0),(0,0)],
    [(219,-21),(155,-14),(119,-10),(80,-6),(65,0),(22,0),(0,0)],
    [(77,166),(64,166),(54,155),(35,149),(16,151),(11,145),(11,136),(16,122),(16,103),(4,95),(-3,88),(-4,76),(-21,76),(-26,69),(-26,32),(-16,16),(0,0)],
    [(-171,-140),(-112,-139),(-88,-139),(-88,-16),(-80,-5),(-65,5),(-36,6),(-22,0),(0,0)],
    [(219,-21),(155,-14),(162,65),(131,77),(104,83),(70,84),(51,96),(33,93),(16,84),(16,16),(0,0)],
    [(77,166),(70,96),(51,96),(33,93),(13,82),(-4,76),(-21,76),(-43,82),(-63,88),(-106,87),(-132,57),(-132,20),(-108,4),(-80,-5),(-48,0),(-22,0),(0,0)],
)
ROADS = tuple(tuple((x, .08, z) for x, z in path) for path in PATHS)
BARRIERS = tuple(cover(PATHS))
