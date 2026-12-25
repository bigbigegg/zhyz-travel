"""Bake a compact, offline arena. Usage: python3 bake.py /path/to/gzhu-3d/public/geo /path/to/overpass.json

Source of approximate dimensions and coordinates: RenardYu/gzhu-3d
2fab26f42211cde4c6b768b4811ff13429bb3efc. No source models or textures used.
"""
import json
import sys
from island import compile_island
from pathlib import Path


def xy(lon, lat):
    return [round((lon-113.36487)*102600)*.4, (round((23.0431269-lat)*110800)-100)*.4]


def features(kind):
    for item in json.loads((Path(sys.argv[1])/(kind+'.geojson')).read_text())['features']:
        shape = item['geometry']
        points = shape['coordinates']
        if shape['type'] == 'Polygon':
            points = points[0][:-1]
        yield item['id'], item['properties'], [xy(*p) for p in points]


def rect(x,z,w,d):
    return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]


def compact(obj):
    if isinstance(obj, float):
        return round(obj, 2)
    if isinstance(obj, list):
        return [compact(o) for o in obj]
    if isinstance(obj, dict):
        return {k: compact(v) for k,v in obj.items()}
    return obj


boundary = [[-212,-148],[-90,-314],[99,-314],[366,-170],[380,116],
            [280,156],[100,184],[-169,178],[-214,125]]
obstacles, buildings, roads = [], [], []
lakes = [p for key,_,p in features('waterways') if key in ('zhishan-lake','east-bay')]
for key,meta,points in features('buildings'):
    if key.endswith('gate'):
        continue
    height = meta['height']*.55
    if key=='motto-tower':
        height=22
    if key=='dexin-pavilion':
        points=rect(-57,-47,3.2,3.2)
    if key=='library-main':
        # Reduce the shell complexity on the curved north facade.
        points = points[:9] + points[9::2]
    buildings.append(dict(id=key, obstacle=len(obstacles), floors=meta['floors']))
    obstacles.append([0, height, points])

for x in (-2, 19.6):
    obstacles.append([0,6,rect(x,147,2,3)])
obstacles.append([5.2,6,rect(8.8,147,24,3.4)])
for key,meta,points in features('roads'):
    if key == 'culture-gallery-walk':
        points = points[::5]+points[-1:]
    roads.append(dict(width=meta['width']*.4, points=points))
for path in [
    [(-290,-5),(-182,-5)], [(-156,-5),(-84,-5)],
    [(-61,92),(-36,99),(0,100),(34,101),(53,139)],
    [(-73,167),(-34,137),(0,100)], [(254,242),(142,240),(141,218.5),(107,218.5),(99,157)],
    [(304,228),(304,242)], [(22,434),(22,480)]
]:
    roads.append(dict(width=4,points=[[x*.4,(z-100)*.4] for x,z in path]))

outer = len(obstacles)
boundary,network,stops = compile_island(sys.argv[2],boundary,obstacles,roads,lakes)
walls = len(obstacles)
for (x,z),(u,v) in zip(boundary, boundary[1:]+boundary[:1]):
    h = ((x-u)**2 + (z-v)**2)**.5
    a,b = (v-z)*.36/h, (x-u)*.36/h
    obstacles.append([0,70,[[x-a,z-b],[u-a,v-b],[u+a,v+b],[x+a,z+b]]])
# Fit the full island inside the multiplayer signed 16-bit position range.
dx,dz=-240,190
for points in [boundary,*lakes,*(r['points'] for r in roads),*(r[1] for r in network),*(o[2] for o in obstacles)]:
    for pt in points:
        pt[0]+=dx
        pt[1]+=dz
data = dict(outer=outer,network=network,stops=stops,offset=[dx,dz],boundary=boundary,roads=roads,lakes=lakes,buildings=buildings,
            obstacles=obstacles,walls=walls)
Path(__file__).with_name('collision.json').write_text(json.dumps(compact(data),separators=(',',':'))+'\n')
