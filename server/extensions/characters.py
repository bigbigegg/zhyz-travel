"""Original NPC appearances built from the same bounded solids as Dream Maker props."""


def pig_parts():
    """Pink piglet, facing +Z. Four separate pairs of legs and dark hooves."""
    pink, rose, blush = "#FFA3B5", "#F36B87", "#FFCCD0"
    parts = []

    def add(color, at, size, shape="sphere", rotate=None):
        part = dict(shape=shape, at=list(at), size=list(size), color=color)
        if rotate:
            part["rotate"] = list(rotate)
        parts.append(part)

    add(pink, (0, .49, -.10), (.83, .71, 1.12))
    add(blush, (0, .34, -.10), (.73, .39, .92))
    add("#FFADBE", (0, .57, .37), (.84, .74, .73))
    add("#B3415D", (0, .407, .698), (.143, .084, .029), "torus", (24, 0, 0))
    add(rose, (0, .513, .723), (.39, .26, .176))
    add("#FF91A2", (0, .52, .762), (.355, .219, .118))
    for s in (-1, 1):
        add("#82364B", (s*.083, .525, .815), (.053, .095, .027))
        add("#372432", (s*.22, .633, .677), (.085, .112, .061))
        add("#FFFAF1", (s*.22-.011, .656, .704), (.028, .033, .016))
        add("#FF6883", (s*.29, .50, .618), (.136, .071, .04), rotate=(0, s*41, 0))
        add(rose, (s*.268, .86, .344), (.245, .32, .148), "cone", (12, 0, -s*24))
        add("#FFCCD4", (s*.28, .87, .385), (.17, .222, .107), "cone", (12, 0, -s*24))
        for z in (-.384, .246):
            add(pink, (s*.225, .191, z), (.195, .336, .209))
            add("#79434F", (s*.225, .057, z+.012), (.172, .114, .201))
    add(rose, (0, .536, -.668), (.055, .056, .154), rotate=(22, 0, 0))
    add(rose, (.008, .613, -.728), (.155, .151, .046), "torus", (0, 26, 0))
    add(rose, (.066, .624, -.761), (.073, .039, .049), rotate=(0, 0, 35))
    return parts


def walking_pig(origin="here", key="小猪"):
    action = dict(type="object.create", id=key, name="粉红小猪", origin=origin,
                  kind="model", height=1.1, motion="walk", parts=pig_parts())
    return dict(sdk="2", title="小猪散步", vars={}, rules=[dict(when="room.start", actions=[action])])


def guard_appearance(height=1.8, uniform="#304F79"):
    """Return a fresh, front-facing (+Z) campus guard in metres."""
    navy, blue, leather = "#192D50", uniform, "#101C2E"
    skin, gold, ink = "#FFC599", "#FFCE5B", "#382239"
    parts = []

    def add(shape, color, at, size, *, roll=0, pitch=0, metal=False):
        part = dict(shape=shape, at=list(at), size=list(size), color=color)
        if roll or pitch:
            part["rotate"] = [pitch, 0, roll]
        if metal:
            part["finish"] = "metal"
        parts.append(part)

    # Trousers, tunic and belt. The boots project forward past the trouser cuffs.
    add("box", navy, (0, .714, 0), (.406, .175, .255))
    add("box", blue, (0, 1.012, 0), (.436, .466, .276))
    add("box", leather, (0, .798, 0), (.449, .078, .294))
    add("box", gold, (0, .798, .153), (.097, .061, .023), metal=True)
    for side in (-1, 1):
        add("box", navy, (.118*side, .389, 0), (.176, .617, .225))
        add("box", leather, (.118*side, .063, .04), (.194, .126, .326))
        add("cylinder", blue, (.288*side, .986, 0), (.149, .466, .19), roll=7*side)
        add("box", gold, (.26*side, 1.219, 0), (.135, .029, .14), roll=7*side, metal=True)
        add("sphere", skin, (.32*side, .725, .009), (.138, .166, .151))

    # Pale shirt opening, knotted tie, brass nameplate.
    add("cylinder", skin, (0, 1.262, 0), (.178, .146, .173))
    add("diamond", "#E3F3FF", (0, 1.159, .138), (.208, .179, .038))
    add("box", leather, (0, 1.004, .149), (.057, .239, .023))
    add("diamond", navy, (0, 1.137, .162), (.092, .103, .041))
    add("box", gold, (.135, 1.082, .146), (.112, .046, .022), metal=True)

    # The upper arc of the mouth is buried in the cheek so only a smile shows.
    add("sphere", ink, (0, 1.489, -.048), (.454, .394, .374))
    add("sphere", skin, (0, 1.46, .014), (.448, .404, .402))
    for side in (-1, 1):
        add("sphere", skin, (.216*side, 1.454, -.005), (.08, .109, .09))
        add("sphere", ink, (.084*side, 1.482, .201), (.051, .076, .031))
        add("sphere", "#FFFFFF", (.084*side-.006, 1.496, .214), (.018, .02, .012))
    add("torus", "#8A3940", (0, 1.365, .178), (.126, .071, .028), pitch=15)

    # Peaked cap, dark band, forward brim and a gold diamond badge.
    add("sphere", blue, (0, 1.701, -.006), (.548, .198, .508))
    add("cylinder", navy, (0, 1.623, 0), (.466, .077, .446))
    add("sphere", leather, (0, 1.59, .177), (.456, .041, .302), pitch=6)
    add("diamond", gold, (0, 1.672, .242), (.112, .116, .042), metal=True)
    return dict(height=height, parts=parts)
