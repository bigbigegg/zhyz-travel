"""Bake the original campus colliders from the scene export (Shapely 2).
Usage: python maps/zju/layout.py scene.json
Source: ZJU-LAPUTA/zju-laputa-campus 73a3a4e, OSM contributors (ODbL).
"""
import json
from math import sin,cos
from pathlib import Path
import sys
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union

scene=json.loads(Path(sys.argv[1]).read_text())
obstacles=[]
bounds=scene['bounds']
def points(coords):
    return [[round(x,3),round(y,3)] for x,y in coords]

for c in scene['colliders']:
    base,top=c.get('minY') or 0,c['h']
    if top<=max(.22,base):
        continue
    path=c.get('footprint')
    if not path:
        if c.get('circleRadius'):
            obstacles.append([base,top,c['x'],c['z'],c['circleRadius']])
            continue
        t=c.get('rot') or 0
        path=[[c['x']+x*cos(t)-y*sin(t),c['z']+x*sin(t)+y*cos(t)]
             for x in (-c['w']/2,c['w']/2)
             for y in (-c['d']/2,c['d']/2)]
        path[2],path[3]=path[3],path[2]
    obstacles.append([round(base,3),round(top,3),points(path)])
# Include scenery beyond the nominal bounds in the navigation domain.
xmin=bounds['x0']
zmin=bounds['z0']
boundary=points(box(xmin,zmin,bounds['x1'],bounds['z1']).exterior.coords)[:-1]
for a,b in zip(boundary,boundary[1:]+boundary[:1]):
    obstacles.append([0,80,points(LineString((a,b)).buffer(.15,cap_style=2).exterior.coords)[:-1]])
roads=[dict(width=r.get('w',4),points=points(r['p'])) for r in scene['roads'] if len(r['p'])>=2]
bridges=unary_union([LineString(r['points']).buffer(r['width']/2+.6) for r in roads])
lakes=[]
for w in scene['waters']:
    lake=Polygon(w['p'],w.get('holes')).buffer(0)
    lakes.append(points(w['p']))
    region=lake.difference(bridges)
    for poly in getattr(region,'geoms',[region]):
        if poly.area<.01:continue
        if poly.interiors or poly.area>5000 or len(poly.exterior.coords)>36:
            from shapely.ops import triangulate
            for part in triangulate(poly):
                if poly.contains(part.representative_point()):
                    obstacles.append([0,.15,points(part.exterior.coords)[:-1]])
        else:
            obstacles.append([0,.15,points(poly.exterior.coords)[:-1]])
out=dict(boundary=boundary,obstacles=obstacles,lakes=lakes,roads=roads,
         buildings=[dict(points=points(b['p'])) for b in scene['buildings']])
Path(__file__).with_name('collision.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n')
