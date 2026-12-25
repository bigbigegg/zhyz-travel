"""python3 maps/zju/layout.py path/to/zju-laputa-campus (Shapely 2.x).

OSM © OpenStreetMap contributors, ODbL, via ZJU-LAPUTA/zju-laputa-campus
73a3a4e/data/campus-osm.js. Local X,Z use metres east,south, origin
(-673,-56) in the upstream layout. Campus structures are approximations.
"""
import json
from pathlib import Path
from random import Random
import sys
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union

root = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(root))
from server.defense_zju import PATHS

src = Path(sys.argv[1]) / 'data/campus-osm.js'
data = json.loads(src.read_text().split('=', 1)[1].strip().rstrip(';'))
bounds = box(-202, -175, 240, 184)
buildings, lakes, roads, obstacles, trees = [], [], [], [], []
blocked = []
rng = Random(1897)


def local(row):
    return [(x+673, z+56) for x, z in row['p']]


def coords(ring):
    return [[round(x, 2), round(z, 2)] for x, z in ring.coords]


def parts(shape):
    if shape.is_empty:
        return []
    return shape.geoms if hasattr(shape, 'geoms') else [shape]


boundary = coords(bounds.exterior)[:-1]
for a, b in zip(boundary, boundary[1:] + boundary[:1]):
    obstacles.append([0, 65, coords(LineString([a,b]).buffer(.12, cap_style=3).minimum_rotated_rectangle.exterior)[:-1]])

for idx, row in enumerate(data['buildings']):
    poly = Polygon(local(row))
    if not bounds.contains(poly):
        continue
    if idx == 139:
        poly = box(-54, -121, 54, -23)
    base = 5 if idx in range(130,135) else 0
    top = {139:32, 124:18}.get(idx, row['h'])
    points = coords(poly.exterior)[:-1]
    buildings.append(dict(points=points, name=row.get('n',''), base=base, top=top))
    obstacles.append([base, top, points])
    blocked.append(poly.buffer(3))

for row in data['roads']:
    if '隧道' in row.get('n', ''):
        continue
    for line in parts(LineString(local(row)).intersection(bounds)):
        if line.length > 1:
            roads.append(dict(points=coords(line), width=row['w']))

# Connect paths beneath the raised galleries and cross the narrow canal.
for points in [
    [(-88,-16),(-80,-5),(-65,5),(-36,6),(-22,0)],
    [(-67,-16),(-61,-6),(-48,0),(-22,0),(65,0),(80,-6),(119,-10),(155,-14)],
    [(162,65),(131,77),(104,83),(70,84)], [(77,166),(70,96)],
    [(16,84),(16,16),(0,0)], [(-21,76),(-26,69),(-26,32),(-16,16),(0,0)],
    [(-43,82),(-63,88),(-106,87),(-132,57),(-132,20),(-108,4),(-80,-5)],
    [(80,-6),(79.6,11.5)], [(80,-6),(68,-95),(61,-145)],
]:
    roads.append(dict(points=points, width=5.4))

roadbeds = unary_union([LineString(r['points']).buffer(r['width']/2+.75) for r in roads])
for row in data['waters']:
    water = Polygon(local(row)).buffer(0).intersection(bounds).difference(roadbeds)
    for piece in parts(water):
        if piece.area > 1:
            poly = coords(piece.simplify(.18).exterior)[:-1]
            lakes.append(poly)
            obstacles.append([0, .68, poly])
            blocked.append(piece.buffer(2))

blocked.extend([roadbeds.buffer(1.7), box(-70,-28,70,18)])
blocked.extend(LineString(path).buffer(4) for path in PATHS)
exclusions = unary_union(blocked)
for _ in range(960):
    x, z = round(rng.uniform(-199,237), 1), round(rng.uniform(-172,181), 1)
    if exclusions.contains(Point(x,z)) or any((x-a)**2+(z-b)**2 < 28 for a,b in trees):
        continue
    trees.append((x,z))
    obstacles.append([0, 3.85, x, z, .21])

output = dict(buildings=buildings, boundary=boundary, roads=roads, lakes=lakes, trees=trees, obstacles=obstacles)
Path(__file__).with_name('collision.json').write_text(json.dumps(output, ensure_ascii=False, separators=(',',':'))+'\n')
