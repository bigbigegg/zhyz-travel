"""SYSU Zhuhai. Coordinates match the original plan before centering and scaling."""
if __package__:
    from .campus_geometry import CampusGeometry, cover
else:
    from campus_geometry import CampusGeometry, cover

geometry = CampusGeometry("sysu")
walkable, supports, visible = geometry.walkable, geometry.supports, geometry.visible
DEPOT = (-12, .08, -12)
POSTS = ((-25, .08, -18), (-17, .08, -20))
YAW = (-2.33, 1.99)
SPAWN = ((-17, .08, -11), -2.28)
PLAN = [
    [(670,620),(716,633),(747,642),(780,651),(802,670)],
    [(960,697),(934,691),(902,684),(866,674),(825,663),(802,670)],
    [(786,572),(786,603),(777,603),(779,621),(780,651),(779,672),(802,670)],
    [(720,603),(750,603),(777,603),(779,621),(780,651),(802,670)],
    [(910,663),(902,684),(866,674),(825,663),(821,682),(805,695),(802,670)],
    [(823,568),(823,603),(822,628),(779,621),(780,651),(779,672),(802,670)],
]
PATHS = tuple([(round((x-815)*1.55, 3), round((z-680)*1.55, 3)) for x,z in pts] for pts in PLAN)
ROADS = tuple(tuple((x, .08, z) for x, z in path) for path in PATHS)
BARRIERS = tuple(cover(PATHS))
