"""Export teaching spaces from the same navigation snapshot as the one-school viewer."""
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from server.defense_geometry import supports


def world(point):
    x, north, height = point
    return [round(x, 3), round(height, 3), round(-north, 3)]


def spawn_points(room):
    # Follow the viewer's mirrored local axes and furniture rectangles. Try
    # the interior path first, then aisles. The structural mask omits desks.
    x, n, h = room["entry"]
    c, s = math.cos(room["a"]), math.sin(room["a"])
    if room.get("reverseU"):
        sign = -1
    else:
        sign = 1
    choices = [(sign*((a-x)*c+(b-n)*s), (b-n)*c-(a-x)*s)
               for a, b, _ in reversed(room["inside"])]
    choices.extend((i/2, -j/2) for i in range(int(2*room["width"]))
                   for j in range(4, int(2*room["depth"])))
    points = []
    for u, v in choices:
        if not (-.3 < u < room["width"]-1.6 and -room["depth"]+.6 < v < -1.6):
            continue
        if any(a-.36 < u < b+.36 and lo-.36 < v < hi+.36 for a, lo, b, hi in room["blocks"]):
            continue
        p = world((x+c*u*sign-s*v, n+s*u*sign+c*v, h))
        if all(math.dist(p, other) >= 1.6 for other in points) and supports(p, 1.8):
            points.append(p)
            if len(points) == 4:
                break
    return points


def bake():
    source = (ROOT / "site/tour-3c5557f5aaed.js").read_text(encoding="utf-8")
    rooms, _ = json.JSONDecoder().raw_decode(source.split("var B1=", 1)[1])
    buildings = {}
    for room in rooms:
        if room.get("kind") not in ("office", "classroom"):
            continue
        key = str(room["block"])
        building = buildings.setdefault(key, {"name": room["wing"].replace(" ", ""), "floors": {}})
        spaces = building["floors"].setdefault(str(room["floor"]), [])
        spaces.append(dict(entry=world(room["entry"]), center=world(room["centre"]),
                           angle=round(room["a"], 6), width=round(room["width"], 3),
                           depth=round(room["depth"], 3), kind=room["kind"], points=spawn_points(room)))
    return buildings


if __name__ == "__main__":
    result = bake()
    path = ROOT / "maps/zh1z/world.json"
    path.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":"))+"\n", encoding="utf-8")
    print("Exported", len(result), "teaching buildings")
