"""Bake the original Guangzhou University local-metre campus. Usage: python3 bake.py /path/to/gzhu-3d/public/geo

Source of approximate dimensions and coordinates: RenardYu/gzhu-3d
2fab26f42211cde4c6b768b4811ff13429bb3efc.
"""
import json
import sys

from pathlib import Path


def xy(lon, lat):
    return [(lon-113.36487)*102600, (23.0431269-lat)*110800]


def features(kind):
    for item in json.loads((Path(sys.argv[1])/(kind+'.geojson')).read_text())['features']:
        shape = item['geometry']
        points = shape['coordinates']
        if shape['type'] == 'Polygon':
            points = points[0][:-1]
        yield item['id'], item['properties'], [xy(*p) for p in points]


def rect(x,z,w,d):
    return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]


boundary=rect(221.5,-71,1347,1118)
obstacles, buildings, roads = [], [], []
lakes = [p for key,_,p in features('waterways')]
for key,meta,points in features('buildings'):
    if key.endswith("gate"): continue
    buildings.append(dict(id=key,points=points))
    obstacles.append([0,meta["height"],points])
for key,meta,points in features("roads"):
    roads.append(dict(width=meta["width"], points=points))
for step in range(31):
    obstacles.append([0,min(4.82,.22+step*.31),rect(0,47.1-step,39.2,1)])
for x,z,w,d in [(221.5,-630,1347,.2),(221.5,488,1347,.2),(-452,-71,.2,1118),(895,-71,.2,1118)]:
    obstacles.append([0,80,rect(x,z,w,d)])
data=dict(boundary=boundary,roads=roads,buildings=buildings,obstacles=obstacles,lakes=lakes)
(Path(__file__).parent/'collision.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
