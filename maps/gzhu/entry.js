// 广州大学大学城校区. See bake.py for the survey source and map projection.
import * as T from 'three'
import {kit, paving, rng} from '../zh2z/draw.js'
import {collisionWorld, createRadar} from '../shared.js'
import world from './collision.json' with {type:'json'}

const [dx,dz]=world.offset
const local=points=>points.map(([x,z])=>[x-dx,z-dz])
const roads=[...world.roads,...world.network.map(([width,points])=>({width,points}))]
const data={...world, boundary:local(world.boundary), lakes:world.lakes.map(local),
  obstacles:world.obstacles.map(([a,b,p])=>[a,b,local(p)]),
  roads:roads.map(r=>({width:r.width,points:local(r.points)}))}
export const spawn=[[-242.8,.08,183.5],-2.78]
export const places=[
  ['图书馆南广场',-2.8,-6.5,154],['广州大学正门',8.8,140,0],['校训塔',-24,-3,270],
  ['博雅桥',-49,-42,90],['何世杰体育馆',0,-132,0],['北区田径场',0,-208,0],
  ['至善湖',-63,-36,90],['理科楼群',-122,-25,0],['文科楼群',101,55,0],
  ['菊苑',94,-174,140],['竹苑',154,-27,90],['兰苑',206,-173,180],
  ['梅苑',204,-17,90],['演艺中心',220,120,0],['行政楼',4,60,90],
  ...world.stops
].map(([label,x,z,yaw])=>[label,x+dx,z+dz,yaw])
export function locationName(x,z){
  let name='', dist=Infinity
  for(const [title,a,b] of places){
    const d=(a-x)**2+(b-z)**2
    if(d<dist){name=title;dist=d}
  }
  return name
}
const buildings=data.buildings.map(({obstacle,...record})=>{
  const [,h,points]=data.obstacles[obstacle]
  return {...record,points,h}
})
const factor=.56
const labels=[['图书馆',0,-41],['文科楼',116,53],['理科楼',-135,-20],
  ['正门',9,147],['北区田径场',0,-245],['体育馆',0,-157],['至善湖',-55,-55],
  ['演艺中心',222,99],['菊苑',139,-176],['竹苑',153,-34],['兰苑',206,-127],
  ['梅苑',273,-19],['行政楼',-36,62],['校训塔',-41,-4],['商中',96,-74]]
const perimeter=data.obstacles.slice(data.outer,data.walls).map(([,h,points])=>({h,points}))
const radarMap={...world,roads,buildings:[...world.buildings.map(o=>({points:world.obstacles[o.obstacle][2]})),
  ...world.obstacles.slice(world.outer,world.walls).map(([,h,points])=>({h,points}))]}
const campus=createRadar(radarMap,labels.map(([n,x,z])=>[n,x*factor-4,z*factor+56]),factor,-4-dx*factor,56-dz*factor)
const names=['华师','星海','中大','广外','广中医','广药','华工','广工','广美']
const islandLabels=world.stops.map(([,x,z],i)=>[names[i],(x+dx)*.295+30,(z+dz)*.295+18])
islandLabels[4][1]-=8
islandLabels[5][1]+=8
const whole=createRadar(radarMap,[['广州大学',-53,58],['大学城',78,-9],['广工',114,73],
  ...islandLabels.filter(([n])=>n!=='广工'),['图书馆',-51,51],['正门',-38,122],['文科楼',-9,92],['理科楼',-81,65]],.295,30,18)
export function radar(ctx,player,yaw,config,state,large){
  const x=player[0]-dx,z=-player[1]-dz
  const nearby=!large&&x>-280&&x<370&&z>-304&&z<180
  const drawRadar=nearby?campus:whole
  drawRadar(ctx,player,yaw,config,state,large)
  ctx.save()
  ctx.resetTransform()
  ctx.fillStyle='#c6d9e8'
  ctx.font=large?'16px sans-serif':'10px sans-serif'
  ctx.fillText('© OpenStreetMap contributors',8,ctx.canvas.height-7)
  ctx.restore()
}

const glass=0x497a86, cream=0xf2dfbe, clay=0xac5138, bronze=0x71533d
function architecture(d){
  for(const {points,id,h,floors} of buildings){
    if(id==='motto-tower'||id==='dexin-pavilion')continue
    const main=id==='library-main', dorm=id.includes('dorms'), arts=id==='performing-arts'
    const sports=id==='gymnasium', trim=main?0xeac58b:dorm?0xf0bf8a:0xf0e8d5
    const color=dorm?0xb7734d:main?0xb36b50:arts?0xbe7753:sports?0x638189:0xd4bd9c
    d.surface(points,color,0,h-.24)
    d.surface(points,trim,h-.24,.24)
    const pitch=h/floors
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length]
      const span=Math.hypot(a[0]-b[0],a[1]-b[1])
      if(span<.25)continue
      const rot=Math.atan2(a[1]-b[1],b[0]-a[0])
      const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2
      for(let j=0;j<floors;j++){
        d.stamp('window',j===0?0x325560:glass,x,pitch*(j+.5),z,span*(main?.99:.89),pitch*.61,.11,rot,false)
        if(!dorm)d.stamp('window',trim,x,pitch*(j+.87),z,span,.12,main?.87:.42,rot,false)
      }
      const count=Math.ceil(span/(main?2.15:dorm?2.9:3.3))
      for(let j=0;j<count;j++){
        const t=j/count
        d.stamp('window',j%4===0&&!main?clay:trim,a[0]*(1-t)+b[0]*t,h/2,a[1]*(1-t)+b[1]*t,.26,h,.47,rot,false)
      }
      if(main)d.box(cream,x,h-.29,z,span+.2,.49,1.16,rot)
    }
  }
  // Low-detail buildings on the rest of Xiaoguwei share geometry batches.
  for(const {h,points} of perimeter){
    d.surface(points,h>8?0xb0957c:0xd5ba97,0,h-.2)
    d.surface(points,0xeee0ce,h-.2,.2)
    for(let i=0;i<points.length;i++){
      const a=points[i], b=points[(i+1)%points.length]
      const w=Math.hypot(a[0]-b[0],a[1]-b[1])
      if(w<2.4)continue
      for(let y=1.65;y<h-.3;y+=2.3)d.stamp('window',glass,(a[0]+b[0])/2,y,(a[1]+b[1])/2,w*.8,.85,.1,Math.atan2(a[1]-b[1],b[0]-a[0]),false)
    }
  }
  for(const [name,x,z] of world.stops){
    d.label(name,x,6,z,10,1.7,0,'#f3e5bb','#195065')
    d.label(name,x,6,z-.02,10,1.7,Math.PI,'#f3e5bb','#195065')
    for(const s of [-1,1])d.box(0x34414a,x+4.9*s,3,z,.1,6,.1)
  }
  // The central glazed bay sits back between the two library wings.
  for(let i=-4;i<=4;i++){
    d.box(cream,i*1.92,5.2,-32.86,.31,10.4,.72)
    d.box(0x803d29,i*1.92,5.2,-32.44,.09,10.4,.13)
  }
  d.box(0x68382b,0,11.38,-32.6,16.7,2.24,1.25)
  d.label('广州大学图书馆',0,11.48,-31.94,11.4,1.78,0,'#ffe3a0')
  d.box(bronze,0,4.2,-31.38,14,.33,3.9)
  d.box(cream,0,4.46,-31.38,14.1,.18,4.08)
  for(const x of [-6,6])d.box(cream,x,2.1,-30,.34,4.2,.34)
  for(const x of [-18,18])d.box(0xd9ac78,x,14.74,-33,13,.85,9)
  for(const x of [-2,19.6])d.box(clay,x,3,147,2,6,3)
  d.box(cream,8.8,5.6,147,24,.8,3.4)
  d.label('广 州 大 学',8.8,5.63,148.72,5.2,.75,0,'#972c1c')
  d.label('广 州 大 学',8.8,5.63,145.28,5.2,.75,Math.PI,'#972c1c')
  // Clock faces on all four elevations, with fixed hands and brass hour marks.
  const x=-32,z=-3.2
  d.box(clay,x,10,z,3.78,20,3.78)
  for(const i of [-1,1])for(const j of [-1,1])d.box(cream,x+i*1.84,10,z+j*1.84,.46,20,.46)
  for(const y of [1,15,20,21.7])d.box(cream,x,y,z,4.6,.57,4.6)
  d.box(bronze,x,21,z,3,1.4,3)
  for(let i=0;i<4;i++){
    const rot=i*Math.PI/2
    const pt=(u,v,r)=>[x+Math.cos(rot)*u+Math.sin(rot)*r,17.6+v,z-Math.sin(rot)*u+Math.cos(rot)*r]
    d.stamp('disc',bronze,...pt(0,0,1.92),1.68,.18,1.68,rot,true,0,Math.PI/2)
    d.stamp('disc',0xffedcb,...pt(0,0,2.04),1.48,.06,1.48,rot,false,0,Math.PI/2)
    for(let a=0;a<12;a++){
      const t=a*Math.PI/6
      d.box(bronze,...pt(1.27*Math.sin(t),1.27*Math.cos(t),2.1),.078,.24,.06,rot,false,-t)
    }
    d.beam(bronze,pt(0,0,2.15),pt(.87,.54,2.15),.055)
    d.beam(bronze,pt(0,0,2.15),pt(-.64,.37,2.15),.08)
  }
  d.stamp('cylinder',clay,-57,1.7,-47,1.54,3.4,1.54)
  for(const [y,r] of [[3.57,2.66],[4.8,1.92]])d.stamp('cone',0x324f5a,-57,y,-47,r,1.32,r)
}

function grounds(d){
  d.box(0x428b9f,0,-.25,0,3000,.2,3000,0,false)
  d.surface(data.boundary,0x8ab673,-.15,.21,false)
  for(const [,,points] of data.obstacles.slice(data.walls))d.surface(points,0xb4a588,.06,.92,false)
  for(const {points,width} of data.roads){
    const wide=width>=4.1
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      d.strip(wide?0x757c7d:0xc3b59c,a,b,.066,width,.02)
      if(wide)d.strip(0xeadfb2,a,b,.078,.085,.008)
    }
  }
  for(const lake of data.lakes)d.surface(lake,0x499eaf,.087)
  d.box(0xd1ac78,-48.8,.086,-42,27.2,.034,3.82,0,false)
  for(const z of [-43.84,-40.16]){
    d.box(cream,-48.8,.95,z,27.2,.13,.14)
    for(let i=-62;i<=-36;i+=2)d.box(cream,i,.55,z,.2,1,.2)
  }
  const tile=paving()
  d.surface([[-28,-26.8],[-10,-26.8],[-10,-33],[10,-33],[10,-26.8],[16,-26.8],
    [16,-7.8],[40,-7.8],[40,1.4],[11,1.4],[10,8],[-9,8],[-10,1.4],[-37,1.4],
    [-37,-10],[-26,-10],[-15,-19],[-28,-19]],tile,.094)
  d.surface([[-6,7],[6,7],[14,142],[2,142]],tile,.091)
  for(const r of [3.8,4.2,7.6,7.78])d.ring(0,0,r,.12,bronze,.109)
  for(const s of [-1,1]){
    d.strip(bronze,[s*5,8],[8+s*5,142],.103,.24,.01)
    d.strip(bronze,[s*3.7,-31],[s*3.7,-7],.103,.12,.01)
    for(let z=14;z<137;z+=12){
      const x=(z-8)*.06+s*6.5
      d.stamp('lamp',0x404841,x,2.3,z,.079,4.6,.079)
      d.stamp('lamp',0xffedb8,x,4.68,z,.22,.72,.22)
      d.box(0x536a62,x,5.09,z,.56,.14,.56)
    }
  }
  for(const side of [-1,1]){
    for(let lane=0;lane<5;lane++){
      const r=18-lane
      d.ring(0,-241+side*16,r,.1,cream,.094,side>0?0:Math.PI,side>0?Math.PI:Math.PI*2,36)
      d.box(cream,r*side,.09,-241,.1,.01,32,0,false)
    }
    d.stamp('disc',0xbb6047,0,.073,-241+side*16,18.4,.016,18.4,0,false)
    d.stamp('disc',0x62a779,0,.079,-241+side*16,13.5,.017,13.5,0,false)
  }
  d.box(0xbb6047,0,.072,-241,36.8,.016,32,0,false)
  d.box(0x62a779,0,.08,-241,27,.016,32,0,false)
  d.ring(0,-241,4,.09,cream,.098)
  d.box(cream,0,.09,-241,27,.014,.12,0,false)
  for(let i=0;i<5;i++){
    const x=40+i*8
    d.box(0x4a8791,x,.078,-230,7,.02,16,0,false)
    d.box(cream,x,.09,-230,7,.01,.12,0,false)
    d.ring(x,-230,1.32,.08,cream,.096)
  }
}

function garden(d){
  const random=rng(2026)
  function tree(x,z){
    const h=3.2+random()*2.1,r=1.27+random()*.8
    d.stamp('cylinder',0x654831,x,h*.4,z,.135,h*.8,.135,0,false)
    d.stamp('crown',random()>.25?0x397656:0x617e41,x,h,z,r,r*1.3,r,random())
    d.stamp('leaf',random()>.3?0x76ac59:0xe4a491,x+.25,h+.98,z-.26,r*.93,r,r*.97,random())
  }
  for(const s of [-1,1]){
    for(let i=0;i<15;i++)tree((i*8+12)*.06+s*10,12+8*i)
    for(let i=0;i<4;i++)tree(s*(9+4*i),-13)
    for(let i=0;i<12;i++)tree(s*25,-201-7*i)
  }
  for(const {points,width} of data.roads){
    if(width<4.1)continue
    for(let i=1;i<points.length;i++){
      const [a,b]=points[i-1],[x,z]=points[i],len=Math.hypot(x-a,z-b)
      for(let k=5;k<len;k+=10){
        const u=a+((x-a)*k+(z-b)*(2+width/2))/len,v=b+((z-b)*k-(x-a)*(2+width/2))/len
        if(Math.abs(u)<62&&v>-85&&v<165||u>342||u<-180||v< -290)continue
        tree(u,v)
      }
    }
  }
}
export function build(){
  const scene=new T.Group(),d=kit(scene)
  grounds(d)
  architecture(d)
  garden(d)
  d.finish()
  const detail=scene.children.filter(o=>o.userData.detail||o.isInstancedMesh&&o.geometry.type==='BoxGeometry'||o.material.map?.isCanvasTexture&&o.geometry.type==='PlaneGeometry')
  for(const o of detail){
    if(o.isInstancedMesh)o.computeBoundingSphere()
    else o.boundingSphere=new T.Sphere(o.position.clone(),6)
  }
  scene.position.set(dx,0,dz)
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  const localCamera=new T.Vector3()
  function update(camera,_,tier){
    localCamera.copy(camera.position).sub(scene.position)
    const limit=tier===3?54:tier===2?92:158
    for(const o of detail){
      const b=o.boundingSphere
      o.visible=b.center.distanceToSquared(localCamera)<(limit+b.radius)**2
    }
  }
  return {scene,geometry:collisionWorld(world),update}
}
