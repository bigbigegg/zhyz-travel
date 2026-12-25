"""Build local tactical geometry from the SYSU Zhuhai plan and its pedestrian mask."""
import gzip
import json
import math
import sys
from pathlib import Path

import cv2
import numpy as np

root = Path(__file__).resolve().parent
assets = Path(sys.argv[1]) / 'docs/assets'
plan = json.loads((root/'network.json').read_text())
grid = plan['grid']
s = 1.55
def point(x, z):
    return [round((x-815)*s, 3), round((z-680)*s, 3)]

boundary = [point(x,z) for x,z in [(630,515),(819,515),(1007,617),(1007,757),(964,848),(630,848)]]
obstacles = []
def rect(x,z,w,h,t=0):
    a,b = math.cos(t),math.sin(t)
    return [point(x+i*a-j*b,z+i*b+j*a) for i,j in ((-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2))]

buildings=[]
for x,z,w,h,t in json.loads((root/'footprints.json').read_text()):
    if not (615<x<1010 and 500<z<856):continue
    poly=rect(x,z,w,h,t)
    buildings.append(poly)
    obstacles.append([0,round((9.1 if 750<x<780 else 10)*s,2),poly])
for z,w in [(603,9),(647,16),(696,10)]:
    obstacles.append([3.9*s,9.1*s,rect(764+(z-647)*.04,z,14.3,w,-.04)])
for x,z,w,d in plan['ellipses']:
    poly=[point(x+w*math.sin(t),z+d*math.cos(t)) for t in np.arange(0,6.28,.19635)]
    buildings.append(poly)
    obstacles.append([0,15,poly])
water=[]
for pts in plan['lakes']:
    if max(p[0] for p in pts)<630:continue
    poly=[point(*p) for p in pts]
    water.append(poly)
    shape=np.zeros((1332,1508),np.uint8)
    cv2.fillPoly(shape,[np.int32((np.array(pts)-[630,515])*4)],1)
    cv2.rectangle(shape,(790,986),(1030,998),0,-1)
    for ring in cv2.findContours(shape,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)[0]:
        cut=cv2.approxPolyDP(ring,1.5,True)
        if len(cut)>2:obstacles.append([0,.6,[point(630+a/4,515+b/4) for [[a,b]] in cut]])
for a,b in zip(boundary,boundary[1:]+boundary[:1]):
    x,z=a; u,v=b
    obstacles.append([0,60,rect(815+(x+u)/2/s,680+(z+v)/2/s,math.dist(a,b)/s,.18,math.atan2(v-z,u-x))])
raw=np.unpackbits(np.frombuffer(gzip.open(assets/'walk.bin').read(),dtype=np.uint8),bitorder='little')
mask=raw.reshape(grid['rows'],grid['cols'])[540:1872,1360:2868]
for ring in cv2.findContours(mask,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)[0]:
    x,z,w,h=cv2.boundingRect(ring)
    if max(w,h)>80 or max(w,h)<3:continue
    # The source mask includes a wide crown. A trunk collider keeps paths open.
    obstacles.append([0,4,*point(630+(x+w/2)/4,515+(z+h/2)/4),round(min(.48,max(.16,w*.034)),2)])
data=dict(boundary=boundary,obstacles=obstacles,buildings=buildings,lakes=water,
          roads=[dict(width=w*s,points=[point(*p) for p in pts]) for w,pts in plan['streets']])
(root/'collision.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
