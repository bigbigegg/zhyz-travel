// North Gate and Library modelled by xy3xy3/sysueast-blender (002cc58).
import * as T from 'three'
import data from './collision.json' with {type:'json'}
import {kit,paving,rng} from '../zh2z/draw.js'
import {collisionWorld,createRadar} from '../shared.js'

export const spawn=[[0,.08,-65],3.14]
export const places=[
  ['图书馆前广场',0,-89,180],['北门牌坊',0,-498,180],['逸仙大道',0,-384,180],
  ['纪念广场',0,-249,180],['公共教学楼',50,-204,90],['行政会议中心',-50,-208,270],
  ['兰园',-50,-400,270],['图书馆南侧',0,75,0],['东林道',177,-66,0]
]
export function locationName(x,z){
  let name='',distance=Infinity
  for(const [title,a,b] of places){
    const d=(x-a)**2+(z-b)**2
    if(d<distance){distance=d;name=title}
  }
  return name
}
export const radar=createRadar(data,[['北门',20,-112],['教学楼',82,20],['行政中心',-32,14],
  ['兰园',-37,-68],['纪念广场',18,-12],['图书馆',20,106],['逸仙大道',20,-63]],.44,20,104)

const uri='/maps/east-72afa1d4f6f47cce.bin'
let source
export async function download(){
  const response=await fetch(window.__DEPLOY_CONFIG__.ossUrls?.[uri]||uri)
  if(!response.ok)throw Error('中大东校园地标下载失败 '+response.status)
  const bytes=await (window.__campusLoad?.read(response,'campus')??response.arrayBuffer())
  source=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}

function campus(scene){
  const {box,stamp,surface,strip,ring,finish}=kit(scene)
  const rand=rng(474)
  // Keep all playable ground near the physics plane at +0.08 m.
  surface(data.boundary,0x86ab62,.012)
  for(const points of data.lakes)surface(points,0x4f9faa,.02)
  for(const {points,width} of data.roads){
    if(width>20)continue
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      strip(0xd3cec2,a,b,.017,width+3,.025)
      strip(width>15?0xc4ae91:0x7f8584,a,b,.034,width,.025)
    }
  }
  const tile=paving()
  for(const [x,z,w,d] of [[0,-75,74,41],[0,-249,95,30],[0,-475,62,64],[0,66,92,20]]){
    surface([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],tile,.056)
    for(const s of [-1,1]){
      box(0x987465,x+s*(w/2-1),.06,z,.62,.012,d,0,false)
      box(0x987465,x,.06,z+s*(d/2-1),w,.012,.62,0,false)
    }
  }
  for(const [z,r] of [[-249,13],[-73,12]]){
    ring(0,z,r,.55,0x806555,.07)
    ring(0,z,r-.86,.27,0xba8d6d,.07)
    ring(0,z,r-1.34,.13,0xa16f49,.07)
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12
      box(0xc6a071,(r-2.5)*Math.sin(a),.066,z+(r-2.5)*Math.cos(a),.21,.012,i%3 ? .7 : 1.45,a,false)
    }
  }
  for(const s of [-1,1]){
    for(const [z,length] of [[-298,22],[-189,34],[-114,22],[-389,32]]){
      box(0x87b653,s*26,.037,z,21,.03,length,0,false)
    }
    for(let z=-437;z<-100;z+=8){
      if([-346,-279,-249,-217,-143].some(n=>Math.abs(z-n)<9))continue
      box(0xf3dfb1,s*9,.056,z,.23,.008,6,0,false)
    }
    // A low bridge over the canal, with horizontal rails off the central route.
    for(const x of [-50,0,50]){
      const side=x+s*(x===0?10.6:6.6)
      box(0xd9d4c3,side,.54,-322,.29,.98,34)
      box(0x927969,side,1.09,-322,.43,.11,34)
      for(let z=-339;z<=-305;z+=3.4)box(0xf4eee2,side,.65,z,.62,1.25,.62)
    }
  }
  // The massing model retains the parallel lecture blocks and their sun shades.
  for(const {x,z,w,d,levels} of data.buildings){
    if(!levels)continue
    const h=levels*3.8
    box(0xa2654f,x,h/2,z,w,h,d)
    box(0xdfd5bd,x,h+.28,z,w+1.5,.56,d+1.5)
    box(0x9e9990,x,h+.62,z,w-1,.06,d-1)
    box(0xe7ddc5,x,h+1.72,z,Math.min(w/3,13),2.1,5.7)
    for(const s of [-1,1]){
      for(let i=0;i<levels;i++){
        const y=2+i*3.8
        box(0x4c6872,x,y,z+s*(d/2+.06),w-1.8,2.15,.14)
        box(0xe5d4b6,x,y+1.22,z+s*(d/2+.36),w+.42,.21,1.24)
        box(0x617b82,x+s*(w/2+.06),y,z,.14,1.98,d-3)
      }
      for(let i=-w/2+1;i<w/2;i+=3.6)
        box(0xe4d7bb,x+i,h/2,z+s*(d/2+.21),.39,h,.42)
      for(let i=-d/2+1;i<d/2;i+=4)
        box(0x944936,x+s*(w/2+.17),h/2,z+i,.38,h,.82)
    }
  }
  const colors=[0x56844d,0x77a550,0x43764a,0x92b550,0x689745]
  for(const [x,z,h] of data.trees){
    stamp('cylinder',0x725545,x,h*.33,z,.19,h*.66,.19)
    stamp('crown',colors[Math.floor(rand()*5)],x,h*.71,z,h*.37,h*.34,h*.36,rand()*3)
    stamp('leaf',0x87b758,x+.42,h*.86,z-.31,h*.28,h*.29,h*.32,rand()*3)
    stamp('cylinder',0x608548,x,.043,z,1.21,.06,1.21,0,false)
  }
  finish()
}

export async function build(parse){
  const {scene}=await parse(source)
  source=null
  const landmarks=[],detail=[]
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  scene.traverse(o=>{
    if(!o.isMesh)return
    o.material=material
    o.receiveShadow=true
    landmarks.push(o)
  })
  campus(scene)
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    o.matrixAutoUpdate=false
    if(o.isInstancedMesh&&o.userData.detail){
      o.computeBoundingSphere()
      detail.push(o)
    }
  })
  function update(camera,_,tier){
    const far=tier===3?70:tier===2?106:160
    for(const o of detail){
      const {center,radius}=o.boundingSphere
      o.visible=center.distanceToSquared(camera.position)<(far+radius)**2
    }
    for(const o of landmarks){
      const reach=far+120+(o.name==='Library'?45:0)
      o.visible=o.position.distanceToSquared(camera.position)<reach**2
    }
  }
  return {scene,geometry:collisionWorld(data),update}
}
