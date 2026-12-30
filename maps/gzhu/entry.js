// RenardYu/gzhu-3d 2fab26f, original campus builders in their native metre coordinates.
import * as T from 'three'
import {collisionWorld,createRadar} from '../shared.js'
import data from './collision.json' with {type:'json'}
import bundle from './bundle.json' with {type:'json'}
import {packed,loadCachedGlbAsset} from './upstream/buildings/glbLoader'
import {createPbrMaterialLibrary} from './upstream/materials/pbrLibrary'
import {CollisionWorld} from './upstream/navigation/collisionWorld'
import {buildLandmarksAndSports} from './upstream/buildings/landmarks'
import {buildAcademicZone} from './upstream/buildings/academicZone'
import {buildLivingZone} from './upstream/buildings/livingZone'
import {buildTerrainWaterAndRoads} from './upstream/environment/terrainAndRoads'
import {buildSubtropicalVegetationAndFurniture} from './upstream/environment/vegetation'
import {batchCampus} from './upstream/engine/batch'

export const spawn=[[-2.8,.08,93.5],-2.78]
export const places=[
  ['图书馆南广场',-2.8,93.5,175],['广州大学正门',38,481,0],['校训塔',-62,92,270],
  ['博雅桥',-84,-5,270],['何世杰体育馆',58,-286,270],['北区田径场',0,-400,0],
  ['至善湖',-85,-5,270],['理科楼群',-290,110,270],['文科楼群',255,232,90],
  ['菊苑',367,-192,0],['梅苑食堂',748,25,90],['演艺中心',550,400,0],
  ['行政楼',10,250,90],['菊兰步桥',393,-228,130],['北区商业中心',194,-42,90]
]
export function locationName(x,z){
  let name='', distance=Infinity
  for(const [label,a,b] of places){
    const d=(a-x)**2+(b-z)**2
    if(d<distance){name=label;distance=d}
  }
  return name
}
const labels=[['图书馆',-55,27],['文科楼',64,81],['理科楼',-103,46],['正门',-32,123],
  ['田径场',-32,-99],['体育馆',-32,-50],['至善湖',-80,0],['菊苑',53,-65],['梅苑',140,13]]
export const radar=createRadar(data,labels,.233,-34,14)
export async function download(){
  const req=await fetch(window.__DEPLOY_CONFIG__.assetUrls?.[bundle.uri]||bundle.uri)
  if(!req.ok)throw Error('广州大学地标下载失败 '+req.status)
  const bytes=await (window.__campusLoad?.read(req,'campus')??req.arrayBuffer())
  const all=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  for(const [name,[a,b]] of Object.entries(bundle.ranges))packed.set(name,all.slice(a,b))
}
export async function build(){
  const scene=new T.Group(),pbr=createPbrMaterialLibrary(),world=new CollisionWorld()
  const pick=[],lods=[]
  await Promise.all([...packed.keys()].map(k=>loadCachedGlbAsset(k,pbr)))
  packed.clear()
  const env=buildTerrainWaterAndRoads(scene,pbr,pick,world)
  buildLandmarksAndSports(scene,pbr,world,pick,lods)
  buildAcademicZone(scene,pbr,world,pick,lods)
  const roofs=buildLivingZone(scene,pbr,world,pick,lods)
  const leaves=buildSubtropicalVegetationAndFurniture(scene,pbr,env.carriagewaySamples,roofs)
  await Promise.resolve()
  batchCampus(scene,new Set([...env.swans.map(s=>s.group),...env.traffic.map(v=>v.mesh)]),pick)
  const lake=scene.getObjectByName('Zhishan')
  scene.updateMatrixWorld(true)
  for(const lod of lods)if(lod.levels[1])lod.levels[1].distance=2200
  const update=(camera,_,tier)=>{
    const elapsed=performance.now()*.001
    for(const lod of lods)lod.update(camera)
    if(lake)lake.material.uniforms.seconds.value=elapsed
    leaves(camera.position,tier>=2?100:275,elapsed)
  }
  return {scene,geometry:collisionWorld(data),update}
}
