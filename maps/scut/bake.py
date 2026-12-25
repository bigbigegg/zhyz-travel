"""Adapt Geezer565's University Town mesh (CC BY 4.0) for the campus game."""
import gzip
import hashlib
import json
import math
from pathlib import Path
import struct
import sys
from collections import defaultdict

import cv2
import numpy as np

here = Path(__file__).parent
docs = Path(sys.argv[1]) / 'docs'
meta = json.loads((docs/'geometry.js').read_text().split('=', 1)[1].strip().rstrip(';'))[1]
source = (docs/'town.bin').read_bytes()
assert hashlib.sha256(source).hexdigest() == '693f175d5713e733930caa42a1311feb4b3deb0adfff5f9138be92ee2dc294bd'
raw = gzip.decompress(source)
vertices = np.frombuffer(raw, dtype=[('xyz','<3f4'),('rgb','u1',3),('tag','u1')], count=meta['pos']['tree2'][0]//16)
boundary = [(-320,-210),(211,-210),(211,83),(322,145),(322,415),(-320,415)]
def project(poly):
    return [[round(float(x),2),round(170-float(y),2)] for x,y in poly]

def make_model():
    payload = bytearray()
    scene = dict(asset=dict(version="2.0", copyright="Geezer565, CC BY 4.0 / © OpenStreetMap contributors"),
                 nodes=[], meshes=[], bufferViews=[], accessors=[], scenes=[dict(nodes=[])], scene=0)

    def attribute(arr, bounds=False):
        view = len(scene['bufferViews'])
        colors = arr.dtype == np.uint8
        scene['bufferViews'].append(dict(buffer=0, byteOffset=len(payload), byteLength=arr.nbytes))
        payload.extend(arr.tobytes())
        info = dict(bufferView=view, componentType=5121 if colors else 5126, count=len(arr),
                    type='VEC4' if colors else 'VEC3')
        if colors:
            info['normalized'] = True
        if bounds:
            info.update(min=arr.min(axis=0).tolist(),max=arr.max(axis=0).tolist())
        scene['accessors'].append(info)
        return len(scene['accessors'])-1

    srgb = np.arange(256)/255
    linear = np.rint(255*np.where(srgb<=.04045,srgb/12.92,((srgb+.055)/1.055)**2.4)).astype('u1')

    def mesh(name, parts, instances=None):
        v = np.concatenate(parts)
        xyz = v['xyz'][:,[0,2,1]].copy()
        xyz[:,2] = (170 if instances is None else 0) - xyz[:,2]
        rgba = np.full((len(v),4),255,'u1')
        rgba[:,:3] = linear[v['rgb']]
        node = dict(mesh=len(scene['meshes']), name=name)
        if instances is not None:
            node['extras'] = dict(instances=instances)
        scene['scenes'][0]['nodes'].append(len(scene['nodes']))
        scene['nodes'].append(node)
        attrs = dict(POSITION=attribute(xyz,True), COLOR_0=attribute(rgba))
        scene['meshes'].append(dict(primitives=[dict(attributes=attrs)]))

    # Group nearby buildings, keep peripheral skyline at a lower triangle budget.
    tiles = defaultdict(list)
    for first,total,x,y,_,radius,far,mid,near,detail,_ in meta['world']:
        if abs(x)>440+radius or abs(y-100)>433+radius:
            continue
        count = mid if abs(x)>325 or abs(y-100)>330 else detail if abs(x)<95 and abs(y-165)<140 else near
        if count:
            tiles[(math.floor(x/84), math.floor(y/84))].append(vertices[first:first+count])
    for i,parts in enumerate(tiles.values()):
        mesh('Campus'+str(i),parts)
    plants = defaultdict(list)
    for kind, (offset,n) in meta['pos'].items():
        key = kind+'2'
        if kind.startswith('grove'):
            key = 'far'+kind[-1]
        if kind.startswith('tree'):
            key = 'grove'+kind[-1]+'2'
        for x,y,h,size,c,s in np.frombuffer(raw,'<f4',count=n*6,offset=offset).reshape(n,6).tolist():
            if abs(x)<390 and abs(y-100)<378:
                plants[key].append([round(a,3) for a in (x,h,170-y,size,math.atan2(s,c))])
    for key, transforms in plants.items():
        start,n = meta['trees'][key]
        mesh(key,[vertices[start:start+n]],transforms)
    scene['buffers'] = [dict(byteLength=len(payload))]
    header = json.dumps(scene,separators=(',',':')).encode()
    header += b' ' * (-len(header)%4)
    glb = struct.pack('<4sIIII',b'glTF',2,len(header)+len(payload)+28,len(header),0x4e4f534a)
    glb += header+struct.pack('<II',len(payload),0x004e4942)+payload
    packed = gzip.compress(glb,compresslevel=6,mtime=0)
    dest = here.parents[1]/'site'/'maps'/('scut-'+hashlib.sha256(packed).hexdigest()[:16]+'.bin')
    dest.write_bytes(packed)
    print(dest,len(packed),'bytes',len(payload)//48,'triangles',len(tiles),'tiles')

def make_collision():
    # Local 0.5 metre raster indexed east/north, trimmed to the playable district.
    grid = np.unpackbits(np.frombuffer(raw,'u1',offset=meta['obstacles'])).reshape(-1,4800)
    area = grid[580:1831,1760:3045].copy()
    cv2.fillPoly(area,[np.array([[1062,0],[1284,0],[1284,710],[1062,586]],np.int32)],0)
    heights = np.zeros(area.shape,'f4')
    x,y,h = vertices['xyz'][:meta['trees']['grove02'][0]].T
    i,j = np.rint((x+320)*2).astype(int),np.rint((y+210)*2).astype(int)
    valid = (i>=0)&(i<area.shape[1])&(j>=0)&(j<area.shape[0])
    np.maximum.at(heights,(j[valid],i[valid]),h[valid])
    heights = cv2.dilate(heights,np.ones((3,3),'u1'))
    obstacles, buildings, lakes, roads = [],[],[],[]
    for contour in cv2.findContours(area,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)[0]:
        a,b,w,d = cv2.boundingRect(contour)
        top = max(.72,round(float(heights[b:b+d,a:a+w].max()),2))
        if max(w,d)<=6:
            obstacles.append([0,min(7,top) if top>1 else 4,(a+(w-1)/2)/2-320,380-(b+(d-1)/2)/2,round(max(.18,max(w,d)*.18),2)])
            continue
        points = cv2.approxPolyDP(contour,1.3,True).reshape(-1,2)
        if len(points)<3:
            points = cv2.boxPoints(cv2.minAreaRect(contour))
        poly = project(points*.5-[320,210])
        if cv2.contourArea(contour)>1400:
            # The two connected water basins share the raster with solid walls.
            if (860<a<880 and 890<b<905) or (1090<a<1110 and 980<b<1000):
                top=.65
                lakes.append(poly)
            else:
                buildings.append(poly)
        obstacles.append([0,top,poly])
    border = project(boundary)
    for (x,z),(u,v) in zip(border,border[1:]+border[:1]):
        r = .12/math.hypot(u-x,v-z)
        dx,dz = (z-v)*r,(u-x)*r
        obstacles.append([0,65,[[round(a+t*dx,2),round(b+t*dz,2)] for a,b,t in [(x,z,1),(u,v,1),(u,v,-1),(x,z,-1)]]])
    def road(w,points):
        roads.append(dict(width=w,points=project(points)))
    road(25, [(0,-208),(0,118)])
    road(10, [(-201,-208),(-201,205),(-243,205),(-300,220),(-286,350),(-258,415)])
    road(10, [(-59,-208),(-59,30),(-62,90),(-98,157),(-100,415)])
    road(10, [(69,-208),(69,83),(96,148),(96,245)])
    road(10, [(-320,125),(-81,125)])
    road(10, [(-201,205),(-98,205)])
    road(10, [(69,127),(96,127),(178,119),(205,92),(213,114),(259,143),(304,181)])
    road(10, [(96,225),(121,225),(149,254)])
    road(10, [(-100,411),(-22,385),(25,378),(25,415)])
    for y in (-98,-20,58):
        road(6,[(-245,y),(-60,y)])
        road(6,[(70,y),(203,y)])
    road(8,[(106,258),(130,275),(212,332),(226,341),(310,394)])
    road(5,[(83,242),(103,252),(131,287),(178,317),(216,347),(287,389)])
    road(66,[(47*math.cos(i*math.pi/28),193+47*math.sin(i*math.pi/28)) for i in range(57)])
    result = dict(boundary=border,obstacles=obstacles,buildings=buildings,roads=roads,lakes=lakes)
    (here/'collision.json').write_text(json.dumps(result,separators=(',',':'))+'\n')
    print(len(obstacles),'obstacles',len(buildings),'buildings',len(lakes),'lakes')

make_collision()
if '--collision' not in sys.argv:
    make_model()
