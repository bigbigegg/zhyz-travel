"""SYSU East. Same uniform scale and origin as maps/east/entry.js."""
if __package__:
    from .campus_geometry import CampusGeometry, cover
else:
    from campus_geometry import CampusGeometry, cover


def local(x,z):
    return round((x+100)*.73,3),round((z-225)*.73,3)


def ground(x,z):
    a,b=local(x,z)
    return a,.08,b


geometry = CampusGeometry("east")
walkable, supports, visible = geometry.walkable, geometry.supports, geometry.visible
DEPOT = ground(-5,-67)
POSTS = (ground(-6,-79),ground(6,-79))
YAW = (-2.68,2.68)
SPAWN = (ground(0,-65),3.14)
HOME = (0,-73)
PLAN = (
    [(0,-458),(0,-350),(0,-279),(-12,-266),(-25,-259),(-28,-245),(-29,-242),
     (-25,-238),(-12,-228),(-4,-212),(0,-208),(0,-95),HOME],
    [(63,-250),(62,-221),(61,-215),(62,-145),(61,-90),(48,-73),(30,-73),HOME],
    [(-57,-217),(-51,-217),(-51,-143),(-51,-73),(-30,-73),HOME],
    [(0,-279),(12,-266),(25,-259),(29,-242),(25,-238),(12,-228),(5,-214),(0,-208),(0,-95),HOME],
    [(158,-131),(169,-126),(174,-118),(175,-110),(170,-104),(158,-94),(158,-91),
     (120,-93),(100,-91),(58,-90),(50,-91),(50,-65),(34,-64),HOME],
    [(-70,-135),(-72,-137),(-78,-135),(-78,-121),(-80,-99),(-78,-73),(-51,-73),(-30,-73),HOME],
)
PATHS = tuple(tuple(local(*p) for p in path) for path in PLAN)
ROADS = tuple(tuple((x,.08,z) for x,z in path) for path in PATHS)
BARRIERS = tuple(cover(PATHS))
