"""SYSU East, north axis. Library centre is (0, 0), positive Z south."""
if __package__:
    from .campus_geometry import CampusGeometry, cover
else:
    from campus_geometry import CampusGeometry, cover

geometry = CampusGeometry("east")
walkable, supports, visible = geometry.walkable, geometry.supports, geometry.visible
DEPOT = (-4, .08, -64)
POSTS = ((-5, .08, -78), (5, .08, -78))
YAW = (-2.68, 2.68)
SPAWN = ((0, .08, -65), 3.14)
HOME = (0, -73)
PATHS = (
    [(0,-458),(0,-350),(0,-279),(0,-217),(0,-143),(0,-95),HOME],
    [(63,-250),(50,-250),(50,-143),(50,-90),(48,-73),(30,-73),HOME],
    [(-57,-217),(-50,-217),(-50,-143),(-50,-73),(-30,-73),HOME],
    [(0,-279),(0,-249),(50,-249),(50,-143),(0,-143),(0,-95),HOME],
    [(177,-131),(177,-91),(100,-91),(50,-91),(50,-65),(34,-62),HOME],
    [(-70,-143),(-125,-143),(-125,-73),(-50,-73),(-30,-73),HOME],
)
ROADS = tuple(tuple((x, .08, z) for x, z in path) for path in PATHS)
BARRIERS = tuple(cover(PATHS))
