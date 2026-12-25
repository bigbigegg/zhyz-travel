"""Extract walkable obstacles from the author's actual mesh sections."""
import json, sys
from pathlib import Path
import numpy as np
import shapely as sh
from shapely.geometry import Polygon,box
from collections import defaultdict
root = Path(sys.argv[1])
coords = np.memmap(root/'triangles.bin','<f4',mode='r').reshape(-1,3,3)
ranges=defaultdict(list)
names={}
roads=[]
lakes=[]
obstacles=[]
buildings=[]
pos=0
west,north,east,south=-940,-646,740,1096
field=box(west,north,east,south)
def polylist(g):
 if g.geom_type=='Polygon':yield g
 elif g.geom_type in ('MultiPolygon','GeometryCollection'):
  for p in g.geoms:yield from polylist(p)
def add(parts,top,base=0,footprint=False):
 for p in polylist(parts.intersection(field)):
  if p.area<.08:continue
  q=p.simplify(.14)
  if q.is_empty or q.geom_type!='Polygon':continue
  pts=list(q.exterior.coords)[:-1]
  if len(pts)<3:continue
  if footprint and p.area>32:buildings.append(len(obstacles))
  obstacles.append((base,top,pts))
for i,name,mat,n in json.loads((root/'triangles.json').read_text()):
 points=coords[pos:pos+n];pos+=n
 names[i]=name
 if i==0 and mat.endswith('pond'):
  water=sh.union_all(sh.polygons(points[:,:,[0,2]])).intersection(field)
  for p in polylist(water):lakes.append(list(p.simplify(.6).exterior.coords)[:-1])
 if i in (0,2,4,6,7,8,14,32,163,181,205,211,218,234,235,236,237,254) or '北门 |' in name or i>254:continue
 y=points[:,:,1]
 a=points[(y.min(axis=1)<1.05)&(y.max(axis=1)>1.05)]
 if len(a):ranges[i].append(a)
for i,chunk in ranges.items():
 t=np.concatenate(chunk)
 y=t[:,:,1]
 a,b=np.where((y>1.05)!=(np.roll(y,-1,axis=1)>1.05))
 p=t[a,b];v=t[a,(b+1)%3]-p
 pts=p+v*((1.05-p[:,1])/v[:,1])[:,None]
 lines=pts[:,[0,2]].reshape(-1,2,2)
 lines=lines[((lines[:,:,0]>west)&(lines[:,:,0]<east)&(lines[:,:,1]>north)&(lines[:,:,1]<south)).any(axis=1)]
 if len(lines)==0:continue
 z=sh.linestrings(np.round(lines.astype(float),3))
 walls=sh.get_parts(sh.polygonize(z))
 if not len(walls):continue
 walls=sh.union_all(sh.buffer(walls,0))
 walls=walls.buffer(.26,quad_segs=1,join_style=2).buffer(-.26,quad_segs=1,join_style=2)
 h=max(1.1,float(y.max()))
 if i==1:h=1.45
 if i==5:h=1.34
 if i==196:h=4.7
 if i in (207,208,253):h=15
 add(walls,h,footprint=True)
 print(i,names[i],len(obstacles),round(walls.area),round(h,2))
for s in [-1,1]:
 for x in [3.5,8.6,12.7]:
  for dz in [-2.5,2.5]:add(box(s*x-.69,-474+dz-.69,s*x+.69,-474+dz+.69),9)
 z=-54.5
 for i in range(1,37):
  d=.38+(1.835 if i in (12,24) else 0)
  add(box(s*6.805-4.125,z,s*6.805+4.125,z+d),.035+4.915*i/36)
  z+=d
add(box(-2.62,-54.5,2.62,-37.15),4.95)
add(box(-34.8,-37.15,34.8,-24.55),4.95)
for i in range(1,5):add(box(-16+.65*i,-481.5+.55*i,16-.65*i,-466.5-.55*i),i*.16)
add(box(-15.5,-478,15.5,-470),12,7.9)
inst=np.fromfile(root/'instances.bin','<f4')
for g in json.loads((root/'instances.json').read_text())['groups']:
 if g['category'] not in ['roadside_trees','woodland_trees','traffic','lights'] and '大王椰' not in g['protoName']:continue
 off=g['floatOffset']
 for m in inst[off:off+12*g['count']].reshape(-1,3,4):
  x,y,z=m[:,3]
  if not (west<x<east and north<z<south) or y>2:continue
  if g['category']=='traffic':
   corners=np.array([[-1,0,-2.1,1],[-1,0,2.1,1],[1,0,2.1,1],[1,0,-2.1,1]])@m.T
   add(Polygon(corners[:,[0,2]]),1.55)
  else:obstacles.append([0,5,float(x),float(z),.19 if 'tree' in g['category'] else .12])
for x in (west,east):add(box(x-.14,north,x+.14,south),78)
for z in (north,south):add(box(west,z-.14,east,z+.14),78)
print('finished',len(obstacles),len(buildings),len(lakes))
# Store physics separately from the full-resolution game geometry.
scale=.73
def loc(x,z):return [round((x+100)*scale,3),round((z-225)*scale,3)]
def local(points):return [loc(x,z) for x,z in points]
def convert(o):
 a,b,*p=o
 return [round(a*scale,3),round(b*scale,3),local(p[0])] if len(p)==1 else [0,round(b*scale,3),*loc(p[0],p[1]),round(p[2]*scale,3)]
network=[
 (18,[(0,-620),(0,-287),(-18,-267),(-18,-232),(0,-212),(0,-73)]),
 (10,[(0,-287),(18,-267),(18,-232),(0,-212)]),
 (9,[(-43,-344),(-43,-75),(-55,-40),(-55,83),(54,83),(54,-82),(54,-291)]),
 (10,[(-136,-291),(156,-291),(200,-270)]),(10,[(-150,-135),(-43,-135)]),
 (12,[(-100,-77),(171,-77),(306,-358)]),(9,[(59,-247),(60,-88)]),
 (12,[(-530,-21),(-160,-284),(-35,-335),(41,-341),(190,-298)]),
 (14,[(-300,-346),(-31,-553),(40,-594),(279,-606),(433,-551),(511,-417),(515,-158),(281,205)]),
 (12,[(28,-457),(74,-486),(287,-486),(410,-392)]),
 (14,[(-820,354),(-505,130),(-168,-95)]),(14,[(-750,377),(-450,152),(-222,-14),(-105,-77)]),
 (10,[(-410,209),(-347,158),(-79,81),(107,78)]),
 (12,[(-368,219),(-257,145),(-119,204),(39,250),(246,250)]),
 (16,[(-437,476),(-271,386),(-97,314),(0,285),(263,284)]),
 (9,[(-290,540),(-173,459),(-62,404)]),(8,[(-444,616),(-280,589),(-41,572)]),
 (12,[(-355,757),(-215,652),(-54,619),(193,618)]),(14,[(-55,328),(-49,646),(-68,983)]),
 (10,[(80,656),(146,990)]),(8,[(-52,749),(131,740)]),(9,[(-44,851),(135,841)]),
 (8,[(-55,923),(154,917)]),(9,[(-217,890),(-68,840)]),
 (8,[(-270,810),(-266,912),(-129,1032)]),
]
roads=[dict(width=round(w*scale,2),points=local(points)) for w,points in network]
add(box(-22.7,-258.5,22.7,-239.5),.9)
add(box(-4,-220,4,-216),1.15)
add(box(-4,-253,4,-245),4.1)
add(box(-34,-25,34,25),28.4)
result=dict(obstacles=[convert(o) for o in obstacles],buildings=buildings,lakes=[local(p) for p in lakes],boundary=local(field.exterior.coords[:-1]),roads=roads)
Path(__file__).with_name('collision.json').write_text(json.dumps(result,separators=(',',':'))+'\n')
