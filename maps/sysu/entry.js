// Original campus, network and spatial partitioning by lichh53/sysu-zhuhai-3d.
import * as T from 'three'
import {water} from './water.js'
import {partition} from './spatial.js'
import data from './collision.json' with {type:'json'}
import {collisionWorld,createRadar} from '../shared.js'
export const spawn=[[-17,.08,-11],-2.28]
const scale=1.55
const origins=[
  ['教学楼草坪',802,670,235],['逸仙大道',716,633,104],['海琴楼群',934,691,283],
  ['槿园运动场',786,596,175],['若海桥',851,763,90],['隐湖',712,725,40],
  ['图书馆',770,836,0],['东校门（示意）',978,693.8,98]
]
export const places=origins.map(([name,x,z,yaw])=>[name,(x-815)*scale,(z-680)*scale,yaw])
export function locationName(x,z){
  let distance=Infinity, name=''
  for(const [label,a,b] of places){
    const d=(a-x)**2+(b-z)**2
    if(d<distance){distance=d;name=label}
  }
  return name
}
const plan={...data,buildings:data.buildings.map(points=>({points}))}
const nearRadar=createRadar(plan,[['逸仙大道',-85,-45],['海琴楼',155,-12],['槿园',21,-80],
  ['若海桥',67,101],['隐湖',-55,9],['东草坪',12,26],['图书馆',-8,153],['教学楼',-27,-3]],.53,32,17)
const allRadar=createRadar(plan,places.map(([name,x,z])=>[name,x*.31+95,z*.31+20]),.31,95,20)
export function radar(ctx,player,yaw,config,state,large){
  const near=Math.abs(player[0])<330&&Math.abs(player[1])<245
  return (near&&!large?nearRadar:allRadar)(ctx,player,yaw,config,state,large)
}
const uri='/maps/sysu-c277e5868457350e.bin'
let source
export async function download(){
  const response=await fetch(window.__DEPLOY_CONFIG__.assetUrls?.[uri]||uri)
  if(!response.ok)throw Error('中大珠海地图下载失败 '+response.status)
  const bytes=await (window.__campusLoad?.read(response,'campus')??response.arrayBuffer())
  source=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
export async function build(parse){
  const {scene}=await parse(source)
  source=null
  const trees=[],lake=water()
  scene.traverse(o=>{
    if(!o.isMesh)return
    if(o.name.startsWith('Trees'))trees.push(o)
    const mat=o.material
    if(o.isInstancedMesh||o.name==='Mountains')o.geometry.computeVertexNormals()
    o.material=new T.MeshLambertMaterial({color:o.name==='Lakes'?0x369caf:mat.color,
      side:T.DoubleSide,flatShading:!o.isInstancedMesh&&o.name!=='Mountains',
      vertexColors:!!o.geometry.attributes.color,map:mat.map||null})
    if(o.name==='Lakes')o.material=lake
    if(mat.map)mat.map.anisotropy=8
    o.receiveShadow=true
    o.castShadow=['Haiqin','Teaching','Avenue','Bay'].includes(o.name)
  })
  partition(scene,trees)
  scene.position.set(-815*scale,0,-680*scale)
  scene.scale.setScalar(scale)
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  const update=()=>{}
  return {scene,geometry:collisionWorld(data),update}
}
