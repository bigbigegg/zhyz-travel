"""Adapt Geezer565's University Town mesh (CC BY 4.0) for the campus game."""
import gzip
import hashlib
import json
import math
from pathlib import Path
import sys

import cv2
import numpy as np

here = Path(__file__).parent
docs = Path(sys.argv[1]) / 'docs'
meta = json.loads((docs/'geometry.js').read_text().split('=', 1)[1].strip().rstrip(';'))[1]
source = (docs/'town.bin').read_bytes()
assert hashlib.sha256(source).hexdigest() == '693f175d5713e733930caa42a1311feb4b3deb0adfff5f9138be92ee2dc294bd'
raw = gzip.decompress(source)
vertices = np.frombuffer(raw, dtype=[('xyz','<3f4'),('rgb','u1',3),('tag','u1')], count=meta['pos']['tree2'][0]//16)

# Coordinates in metres. Translate the upstream walking rectangle about its
# centre so both axes fit inside signed 16-bit multiplayer packets at 50 units/m.
boundary = [(-424,-263),(800,-263),(800,965),(-424,965)]
def project(poly):
    return [[round(float(x)-188,3),round(351-float(y),3)] for x,y in poly]

def save(path, data):
    path.write_text(json.dumps(data, separators=(',',':'))+'\n')

def make_model():
    # Keep all the source's static vertices, material tags and vegetation levels.
    dest = here.parents[1]/'site'/'maps'/('scut-'+hashlib.sha256(source).hexdigest()[:16]+'.bin')
    dest.write_bytes(source)
    save(here/'town.json',dict(uri='/maps/'+dest.name,**meta))
    print(dest,len(source),'bytes')

def make_collision():
    grid = np.unpackbits(np.frombuffer(raw,'u1',offset=meta['obstacles'])).reshape(-1,4800)
    # The original player is constrained to these inclusive grid endpoints.
    area = grid[474:2931,1552:4001].copy()
    heights = np.zeros(area.shape,'f4')
    x,y,h = vertices['xyz'][:meta['trees']['grove02'][0]].T
    i,j = np.rint((x+424)*2).astype(int),np.rint((y+263)*2).astype(int)
    valid = (i>=0)&(i<area.shape[1])&(j>=0)&(j<area.shape[0])
    np.maximum.at(heights,(j[valid],i[valid]),h[valid])
    heights = cv2.dilate(heights,np.ones((3,3),'u1'))
    obstacles, buildings, lakes, roads = [],[],[],[]
    n,labels,stats,_ = cv2.connectedComponentsWithStats(area,connectivity=8)
    tops = np.zeros(n,'f4')
    np.maximum.at(tops, labels, heights)
    survey = json.loads((docs.parent/'modeling/south/town-map.json').read_text())
    for water in survey['water'].values():
        lakes.append(project(water['xy']))
    water_ids = set()
    # The bridge and islands are clear pixels inside the lake outlines.
    for poly in lakes:
        mask = np.zeros(area.shape, 'u1')
        cv2.fillPoly(mask,[np.rint((np.array(poly)*[1,-1]+[612,614])*2).astype('i')],1)
        hits=np.bincount(labels[mask.astype(bool)], minlength=n)
        water_ids.update(int(k) for k in np.flatnonzero(hits>stats[:,4]*.68))
    for k in range(1,n):
        a,b,w,d,size = stats[k]
        if size<600 or k in water_ids:
            continue
        footprint = (labels[b:b+d,a:a+w]==k).astype('u1')
        for ring in cv2.findContours(footprint,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)[0]:
            buildings.append(project((ring.reshape(-1,2)+[a,b])*.5-[424,263]))
    # Run-length rectangles preserve every blocked cell (including courtyards).
    # Bounds are the half-cell edges used by the original round-to-nearest lookup.
    pending = {}
    def emit(lo,hi,start,end):
        k = labels[start,lo]
        x0,x1,z0,z1=lo*.5-612.25,hi*.5-612.25,614.25-end*.5,614.25-start*.5
        height = round(float(tops[k]),2)
        if k in water_ids:
            height=.65
        elif stats[k,4] < 35 and height<1:
            height=4
        obstacles.append([0,max(.65,height),[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]])
    for j in range(len(area)+1):
        runs = set() if j==len(area) else set(map(tuple,np.flatnonzero(
            np.diff(area[j],prepend=0,append=0)).reshape(-1,2).tolist()))
        for key in sorted(pending.keys()-runs):
            emit(*key,pending.pop(key),j)
        for key in runs:
            pending.setdefault(key,j)
    # Verify that the passability mask survives the rectangle encoding losslessly.
    restored = np.zeros_like(area)
    for _,_,((x0,z0),_,(x1,z1),_) in obstacles:
        restored[round(2*(614.25-z1)):round(2*(614.25-z0)),
                 round(2*(x0+612.25)):round(2*(x1+612.25))] = 1
    assert np.array_equal(area, restored)
    # The inflated footprint includes the top step. Restore the doorway
    # plane at y=290 (z=61), keeping the same ground-level blocked cells.
    for _,height,points in obstacles:
        if points[0][0] < -188 < points[1][0] and points[0][1] < 61 < points[2][1]:
            points[2][1] = points[3][1] = 61
    # Library entrance. Upstream has 22 steps over a 19 m run, rising 3.18 m.
    for i in range(22):
        z0,z1 = (round(80-19*t/22,4) for t in (i,i+1))
        obstacles.append([0,round((i+1)*3.18/22,4),
                          [[-199.5,z1],[-176.5,z1],[-176.5,z0],[-199.5,z0]]])
    border = project(boundary)
    # Invisible boundary is outside the last reachable grid coordinate.
    obstacles.extend([[0,65,[[x,z],[a,z],[a,b],[x,b]]] for x,z,a,b in
                      ((-613,-615,-612,615),(612,-615,613,615),
                       (-612,-615,612,-614),(-612,614,612,615))])
    def road(w,points):
        roads.append(dict(width=w,points=project(points)))
    for feature in survey['roads'].values():
        road(4 if feature['type']=='footway' else 10,feature['xy'])
    road(25, [(0,-208),(0,118)])
    for y in (-98,-20,58):
        road(6,[(-245,y),(-60,y)])
        road(6,[(70,y),(203,y)])
    for side in (-1,1):
        road(5,[(31*side,-171),(31*side,121)])
    links = [
        [(-348, -216), (-348, 7), (-243, 206), (-304, 219), (-301, 261), (-285, 351), (-249, 437), (-244, 443), (-244, 505)],
        [(-201, -216), (-201, 125), (-201, 206)],
        [(-59, -216), (-59, 30), (-62, 90), (-98, 157), (-100, 353), (-100, 443)],
        [(69, -216), (69, 83), (96, 148), (96, 213), (96, 245)],
        [(-243, 205), (-98, 205)],
        [(-348, 125), (-81, 125)],
        [(69, 127), (96, 127), (178, 119), (205, 92), (206, 32)],
        [(96, 225), (121, 225), (149, 254)],
        [(-244, 443), (-100, 443), (-22, 385), (25, 378), (25, 495), (35, 519)],
        [(74, 373), (305, 519), (350, 525)],
        [(35, 519), (35, 587), (151, 587), (181, 601), (259, 601), (335, 556), (350, 525)],
        [(176, 126), (213, 114), (259, 143), (304, 181), (363, 209), (402, 218)],
        [(-334, 504), (-244, 504), (-110, 512), (35, 519)],
        [(-320, 504), (-319, 792), (3, 793), (386, 767), (513, 753)],
        [(-319, 654), (1, 654)],
        [(-120, 513), (-120, 790)],
        [(-20, 523), (-20, 792)],
        [(0, 793), (0, 587), (126, 587), (128, 792)],
        [(128, 652), (335, 653), (422, 679), (541, 703)],
        [(335, 653), (335, 556)],
        [(224, 653), (224, 772)],
        [(417, 677), (417, 742)],
        [(-318, 834), (262, 834), (398, 797)],
    ]
    for path in links:
        road(10,path)
    road(66,[(47*math.cos(i*math.pi/28),193+47*math.sin(i*math.pi/28)) for i in range(57)])
    result = dict(boundary=border,obstacles=obstacles,buildings=buildings,roads=roads,lakes=lakes)
    save(here/'collision.json', result)
    print(len(obstacles),'obstacles',len(buildings),'buildings',len(lakes),'lakes')

make_collision()
if '--collision' not in sys.argv:
    make_model()
