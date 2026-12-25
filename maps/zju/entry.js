// Zijingang west campus. OSM © OpenStreetMap contributors, ODbL.
// Derived plan via ZJU-LAPUTA/zju-laputa-campus. Original procedural architecture.
import * as T from 'three'
import data from './collision.json' with {type:'json'}
import {kit,paving,rng} from '../zh2z/draw.js'
import {collisionWorld,createRadar} from '../shared.js'

export const spawn=[[0,.08,-6],3.14]
export const places=[
  ['主图书馆南广场',0,-15,180],['宜山路西口',-171,-140,93],['海洋试验大厅',219,-21,271],
  ['湖畔步道',77,166,352],['求是大讲堂',-74,6,180],['基础交叉研究院',44,10,180],
  ['建工试验大厅',155,84,90],['中心湖',-116,114,180],['图书馆西路',-66,-88,180],['宜山路',13,-139,180]
]
export function locationName(x,z){
  let name='',dist=Infinity
  for(const [label,a,b] of places){
    const d=(a-x)**2+(b-z)**2
    if(d<dist){dist=d;name=label}
  }
  return name
}
export const radar=createRadar(data,[
  ['宜山路西口',-115,-100],['海洋试验大厅',156,-32],['湖畔步道',73,147],
  ['主图书馆',16,-38],['求是大讲堂',-44,50],['中心湖',-50,134],['建工试验大厅',158,63],['宜山路',21,-105]
],.78,16,12)

function landscape({box,stamp,surface,strip,ring}){
  const rand=rng(1897)
  box(0x719b60,0,-.38,0,1500,.55,1500,0,false)
  surface(data.boundary,0x94b570,0)
  for(const lake of data.lakes){
    surface(lake,0x529fa7,.025)
    for(let i=0;i<lake.length;i++){
      const a=lake[i],b=lake[(i+1)%lake.length]
      strip(0xb2ad91,a,b,.12,.48,.25)
      if(Math.hypot(...a)<180&&i%2===0){
        stamp('leaf',0x6e9a55,a[0],.34,a[1],1.2,.65,.95,rand()*6,false)
      }
    }
  }
  for(const {points,width} of data.roads){
    const asphalt=width>=6
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      strip(0xd2cbb4,a,b,.018,width+.8,.024)
      strip(asphalt?0x879295:0xcfb999,a,b,.039,width,.012)
      if(asphalt)strip(0xc6c7b5,a,b,.049,.14,.004)
    }
    for(const [x,z] of points)stamp('cylinder',asphalt?0x879295:0xcfb999,x,.021,z,width/2,.043,width/2,0,false)
  }
  surface([[-57,-24],[57,-24],[57,15],[-57,15]],paving(),.056)
  for(const z of [-17,-16.6,12,12.4])box(0x838b8b,0,.061,z,112,.006,.16,0,false)
  for(const x of [-54,-44,-16,16,44,54])box(0x838b8b,x,.061,-3, .25,.006,38,0,false)
  for(const r of [7,7.3,8.5,9])ring(0,0,r,.14,0xaa855b,.065)
  for(const [x,z] of data.trees){
    const r=1.85+rand()*1.6,pine=rand()<.18
    const color=pine?0x46785c:[0x669148,0x789f45,0x799c61,0x53805a,0x6b9849,0xe1a541][Math.floor(rand()*6)]
    stamp('cylinder',0x79543f,x,1.93,z,.21,3.86,.21)
    stamp('leaf',color,x,3.25+r*.55,z,r,pine?1.6*r:r,r,rand()*6)
    stamp('leaf',pine?0x588762:0x9ebb63,x+r*.18,3.65+r,z-r*.22,r*.69,pine?1.3*r:r*.65,r*.73,rand()*6)
  }
  for(const side of [-1,1]){
    for(const n of [21,37,51]){
      const x=n*side,z=-13
      box(0x536066,x,2.7,z,.14,5.4,.14)
      box(0x47585b,x,5.4,z+.35,.46,.15,1.1)
      box(0xffe8b1,x,5.29,z+.51,.4,.08,.73)
      box(0x928879,x,.26,z,4.3,.52,1.6)
      for(let j=-2;j<=2;j++)stamp('leaf',j%2?0x729549:0x678b44,x+j*.73,.71,z,.78,.6,.67,j)
    }
    for(let i=0;i<42;i++)stamp('leaf',i%3?0x547540:0x769844,side*(13.5+i*.95),.68,-21.8,.92,.82,.86,rand())
  }
  // The perimeter hedgerow follows the playable boundary.
  for(let i=0;i<data.boundary.length;i++){
    const a=data.boundary[i],b=data.boundary[(i+1)%data.boundary.length]
    strip(0x466b46,a,b,.95,1.2,1.9)
    strip(0x6f954e,a,b,1.92,1.25,.27)
  }
}

function library({box,stamp,label}){
  const stone=0xd3c5af,metal=0x405261,wood=0x956449,trim=0xe6d9c0
  box(0x987d69,0,14.55,-72,108,29,98)
  // Two stepped folded roofs, with exposed purlins and a narrow ridge light.
  for(const z of [-96.5,-47.5]){
    for(const s of [-1,1]){
      const angle=s*.274
      box(metal,0,32.3,z+s*12.5,114,1.08,26.6,0,true,0,angle)
      box(0x303b46,0,28.5,z+s*25,114,.63,.48)
      box(wood,0,27.95,z+s*24.8,113,.58,.56)
      for(let i=-54;i<=54;i+=3){
        box(0x647887,i,32.91,z+s*12.5,.14,.12,26.4,0,false,0,angle)
        box(0x71503b,i,27.55,z+s*24.15,.39,.49,2.6,0,false,0,angle)
      }
      for(let i=0;i<12;i++){
        const h=6.7-i*.56
        box(stone,0,29+h/2,z+s*(1+i*2),108,h,2.03)
      }
    }
    box(0x3b4854,0,36.09,z,114,.76,1.39)
  }
  for(const sign of [-1,1]){
    const z=-72+sign*49
    for(let i=-8;i<=8;i++){
      if(Math.abs(i)<2&&sign===1)continue
      const x=i*6
      box(stone,x,14,z+sign*.13,5.93,27.9,.5)
      box(metal,x,14,z+sign*.44,4.6,24,.15)
      for(let j=0;j<5;j++){
        stamp('window',j%2?0x527383:0x6d90a0,x,4.3+4.8*j,z+sign*.55,4.25,3.75,.18,0,false)
        box(trim,x,2.21+4.8*j,z+sign*.67,4.7,.26,.48,0,false)
      }
      for(const dx of [-1.08,0,1.08])stamp('window',metal,x+dx,14,z+sign*.72,.115,24,.16,0,false)
      box(trim,x+2.94,13.75,z+sign*.84,.73,27.5,1.62)
    }
    for(let i=-7;i<=7;i++){
      const x=sign*54,cz=-72+i*6.4
      box(stone,x,14,cz,.64,28,6.32)
      box(0x506f7a,x+sign*.35,14,cz,.17,24.5,4.85)
      for(let j=0;j<5;j++)stamp('window',trim,x+sign*.51,1.85+j*4.8,cz,.46,.67,5.06,0,false)
      box(trim,x+sign*.58,13.85,cz+3.1,1.26,27.7,.8)
    }
    box(metal,0,.54,z+sign*.52,108,1.08,1.38)
  }
  box(0x335465,0,13.8,-22.86,18.3,27.4,.78)
  for(let i=-4;i<=4;i++)box(0x788f92,i*2.12,13.8,-22.38,.19,27.2,.27)
  for(let j=1;j<10;j++)box(metal,0,2.75*j,-22.25,18.4,.16,.29)
  for(const s of [-1,1]){
    box(trim,s*10,13.85,-22,1.8,27.7,2.7)
    box(wood,s*8.9,4.6,-20.96,.7,9.2,.73)
    for(let i=0;i<4;i++)box(0xb89e6f,s*(.25+2.12*i),1.59,-22,.061,1.13,.12)
  }
  box(wood,0,8.86,-21.14,24,.78,4.1)
  box(metal,0,9.44,-21.14,24.7,.48,4.45)
  box(0x594132,0,7.29,-21.5,17.9,2.56,1.75)
  label('浙 江 大 学 图 书 馆',0,7.39,-20.59,15.8,2.1,0,'#ffe5a1','','STKaiti')
  label('ZHEJIANG UNIVERSITY LIBRARY',0,6.5,-20.58,11,.46,0,'#edcb9c')
}

function buildings(k){
  const {box,surface,strip,label,stamp}=k
  for(const {name,base,top,points} of data.buildings){
    if(name==='主图书馆'){library(k);continue}
    const hall=name==='求是大讲堂'
    surface(points,hall?0xab6347:base?0x455965:0xd1bca0,base,top-base)
    surface(points,0x536572,top,.16)
    for(let j=0;j<points.length;j++){
      const a=points[j],b=points[(j+1)%points.length]
      const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
      if(length<1.5)continue
      strip(0x6f6358,a,b,base+.36,.44,.72)
      strip(0xebe2cf,a,b,top-.24,.62,.48)
      for(let y=base+2.8;y<top-.7;y+=4){
        strip(base?0x7699a4:0x496878,a,b,y,.17,2.36)
        strip(0xf3e5ce,a,b,y-1.28,.43,.23)
      }
      const steps=Math.ceil(length/(hall?2.34:4.4))
      for(let i=0;i<steps;i++)stamp('window',hall?0xe3b587:0xf2e3cd,a[0]+dx*i/steps,(top+base)/2,a[1]+dz*i/steps,.44,top-base,.48,Math.atan2(-dz,dx),false)
    }
  }
  box(0x48494b,-74,6.2,10.1,29,.65,2.8)
  label('求 是 大 讲 堂',-74,7.7,10.52,17,2.15,Math.PI,'#ffdc94','#693c2d')
  label('基础交叉研究院',42,5.7,14.96,12,1.45,Math.PI,'#f8efda','#4c5253')
}

export function build(){
  const scene=new T.Group(),k=kit(scene)
  landscape(k)
  buildings(k)
  k.finish()
  const detail=scene.children.filter(o=>o.userData.detail)
  for(const mesh of detail)mesh.computeBoundingSphere()
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  function update(camera,_,tier){
    const distance=tier===3?62:tier===2?110:195
    for(const mesh of detail){
      const b=mesh.boundingSphere
      mesh.visible=b.center.distanceToSquared(camera.position)<(distance+b.radius)**2
    }
  }
  return {scene,geometry:collisionWorld(data),update}
}
