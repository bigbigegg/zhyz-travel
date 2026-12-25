"""Compile the reduced-detail Xiaoguwei perimeter, © OpenStreetMap contributors.
ODbL https://www.openstreetmap.org/copyright . Requires Shapely 2 to rebake.

Overpass query for the second input:
[out:json][timeout:32];(way[building](23.034,113.36,23.076,113.41);
way[highway~"^(primary|secondary|tertiary|unclassified|residential)$"](23.034,113.36,23.076,113.41);
way[natural=water](23.034,113.36,23.076,113.41);
rel[name~"小谷围|星海音乐"](23.034,113.36,23.076,113.41););out geom;
"""
import json
from pathlib import Path
from shapely.geometry import Point, LineString, Polygon, MultiLineString
from shapely.ops import linemerge, nearest_points
from shapely import get_parts, union_all

# OSM university relation centres. The teleport snaps to a nearby street.
CAMPUSES = [
    ('华南师范大学',113.3748452,23.055293),('星海音乐学院',113.375751,23.059409),
    ('中山大学',113.3849604,23.0672985),('广东外语外贸大学',113.3929313,23.0665834),
    ('广州中医药大学',113.3984044,23.0606614),('广东药科大学',113.4012834,23.0579785),
    ('华南理工大学',113.399832,23.0500563),('广东工业大学',113.3878194,23.0417149),
    ('广州美术学院',113.3772347,23.041452),
]


def project(lon, lat):
    def fit(v,lo,hi):
        c=min(hi,max(lo,v))
        return c*.4+(v-c)*.102
    return fit((lon-113.36487)*102600,-530,950),fit((23.0431269-lat)*110800-100,-785,460)


def ring(shape):
    return [[round(x,1),round(z,1)] for x,z in list(shape.exterior.coords)[:-1]]


def compile_island(source, core, obstacles, roads, lakes):
    entries = json.loads(Path(source).read_text())['elements']

    def coords(item):
        return [project(p['lon'],p['lat']) for p in item['geometry']]

    outer = next(f for f in entries if f['id']==6900823)['members']
    coastline = linemerge(MultiLineString([coords(f) for f in outer if f['role']=='outer']))
    main = Polygon(core)
    island = Polygon(coastline).union(main).buffer(6).simplify(5)
    area = island.buffer(-3).difference(main.buffer(3))
    ways, blocks, paths = [], [], []
    for f in entries:
        if f['type']!='way':
            continue
        pts=coords(f)
        tags=f['tags']
        if 'highway' in tags:
            road=LineString(pts).intersection(island.buffer(-1).difference(main.buffer(-8)))
            for line in get_parts(road):
                if line.length < 4:
                    continue
                width=3 if tags['highway'] in ('primary','secondary') else 1.7
                ways.append(line)
                paths.append([width,[[round(x,1),round(z,1)] for x,z in line.simplify(1).coords]])
        elif pts[0]==pts[-1] and len(pts)>=4:
            shape=Polygon(pts).buffer(0).simplify(.55)
            if shape.geom_type!='Polygon' or not area.contains(shape):
                continue
            if tags.get('natural')=='water' and shape.area>120:
                lakes.append(ring(shape.simplify(1)))
            elif 'building' in tags and shape.area>=14:
                blocks.append((shape,tags.get('building:levels','')))
    streets=union_all(ways)
    kept=[]
    for shape,levels in sorted(blocks,key=lambda b:-b[0].area):
        if streets.intersects(shape) or shape.length>220:
            continue
        if any(shape.intersects(s) for s in kept):
            continue
        kept.append(shape)
        height=min(15,max(3,float(levels)*1.15 if levels.isdigit() else shape.area**.48))
        obstacles.append([0,round(height,1),ring(shape)])
    stops=[]
    for name,lon,lat in CAMPUSES:
        p=Point(project(lon,lat))
        x,z=nearest_points(p,streets.difference(union_all(kept).buffer(2)))[1].coords[0]
        stops.append([name,round(x,1),round(z,1),0])
    return ring(island),paths,stops
