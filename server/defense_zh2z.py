if __package__:
    from .campus_geometry import CampusGeometry, cover
else:
    from campus_geometry import CampusGeometry, cover

geometry = CampusGeometry("zh2z")
walkable, supports, visible = geometry.walkable, geometry.supports, geometry.visible
DEPOT = (24, .08, -13)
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
BARRIERS = tuple(cover(PATHS))
