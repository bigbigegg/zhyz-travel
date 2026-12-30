// Original web release of xy3xy3/sysueast-blender, gh-pages cb77db6.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {collisionWorld,createRadar} from '../shared.js'
import data from './collision.json' with {type:'json'}

const scale=.73
const loc=(x,z)=>[+(scale*(x+100)).toFixed(3),+(scale*(z-225)).toFixed(3)]
export const spawn=[[73,.08,-211.7],3.14]
export const places=[
  ['图书馆前广场',0,-89,180],['北门牌坊',0,-498,180],['逸仙大道',0,-384,180],
  ['纪念广场',0,-269,180],['公共教学楼',50,-204,90],['行政会议中心',-50,-208,270],
  ['兰园',-50,-400,270],['图书馆南侧',0,75,0],['东林道',177,-66,0],
  ['东田径场',194,120,180],['西田径场',-310,324,180],['樱园校徽塔',-593,284,0],
  ['体育馆',49,160,270],['综合训练馆',-224,212,0],['明德园',-57,432,270],
  ['第一食堂',-46,653,270],['格致园',-310,610,180],['至善园',41,742,0],
  ['慎思园',-69,916,270],['慎思园南',-58,959,270],['电子信息学院',68,-513,90],
  ['实验楼',-374,44,270],['南学院楼',-167,-25,180]
].map(([title,x,z,heading])=>[title,...loc(x,z),heading])
export function locationName(x,z){
  let name='',distance=Infinity
  for(const [title,a,b] of places){
    const d=(x-a)**2+(z-b)**2
    if(d<distance){distance=d;name=title}
  }
  return name
}

const plan={...data,buildings:data.buildings.map(i=>({points:data.obstacles[i][2]}))}
const near=createRadar(plan,[['北门',20,-112],['教学楼',82,20],['行政中心',-32,14],
  ['兰园',-37,-68],['纪念广场',18,-12],['图书馆',20,106],['逸仙大道',20,-63]],.44/scale,-24,203)
const whole=createRadar(plan,[['北门',43,-99],['图书馆',46,-12],['生活区',20,117],['樱园',-53,20],
  ['教学楼',73,-46],['行政楼',15,-47],['格致园',-15,94],['西田径场',-8,34],['超算中心',88,-84],
  ['体育馆',51,13],['兰园',4,-79],['东田径场',84,8],['明德园',30,63]],.21,30,18)
export function radar(ctx,player,yaw,config,state,large){
  const close=!large&&Math.abs(player[0]-73)<222&&Math.abs(player[1]-302)<210
  const draw=close?near:whole
  draw(ctx,player,yaw,config,state,large)
}

const uri='/maps/east-ce83d084af5f9386.bin'
let source
export async function download(){
  const response=await fetch(window.__DEPLOY_CONFIG__.assetUrls?.[uri]||uri)
  if(!response.ok)throw Error('中大东校园地图下载失败 '+response.status)
  const bytes=await (window.__campusLoad?.read(response,'campus')??response.arrayBuffer())
  source=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}

// Keep the author's original materials and water/glass settings.
function prepare(root){
  root.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material
    if(/river|pond/.test(m.name)){
      m.roughness=Math.min(m.roughness,.16)
      m.metalness=Math.max(m.metalness,.35)
    }
    if(m.name.includes('glass')){
      m.roughness=Math.min(m.roughness,.18)
      m.metalness=Math.max(m.metalness,.45)
    }
    o.receiveShadow=true
  })
}

export async function build(){
  let offset=0
  function read(){
    const size=new DataView(source,offset,4).getUint32(0,true)
    offset+=4
    const buffer=source.slice(offset,offset+size)
    offset+=size
    return buffer
  }
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  await MeshoptDecoder.ready
  const scene=new T.Group(),batches=[]
  const first=await loader.parseAsync(read(),'')
  const second=await loader.parseAsync(read(),'')
  for(const {scene:layer} of [first,second]){
    for(const child of [...layer.children])if(/^漫步/.test(child.name))layer.remove(child)
    prepare(layer)
    scene.add(layer)
  }
  const {scene:props}=await loader.parseAsync(read(),'')
  const manifest=JSON.parse(new TextDecoder().decode(read()))
  const transforms=new Float32Array(read())
  source=null
  props.updateMatrixWorld(true)
  const matrix=new T.Matrix4()
  const prototypes=new Map(props.children.map(o=>[o.name,o]))
  for(const group of manifest.groups){
    if(group.category==='people')continue
    const proto=prototypes.get(group.protoId)
    const primitives=[]
    proto.traverse(o=>{if(o.isMesh)primitives.push(o)})
    // Reorder instances by location. A single batch per primitive, no duplicate
    // GPU geometry. Compact its visible prefix only as the player changes cells.
    const cells=new Map()
    for(let i=0,j=group.floatOffset;i<group.count;i++,j+=12){
      const cx=Math.floor(transforms[j+3]/96),cz=Math.floor(transforms[j+11]/96)
      const key=cx*10000+cz
      if(!cells.has(key))cells.set(key,{x:(cx+.5)*96,z:(cz+.5)*96,items:[]})
      cells.get(key).items.push(j)
    }
    const ranges=[]
    let start=0
    for(const cell of cells.values()){
      ranges.push({x:cell.x,z:cell.z,start,count:cell.items.length})
      start+=cell.items.length
    }
    const meshes=[]
    for(const prim of primitives){
      const mesh=new T.InstancedMesh(prim.geometry,prim.material,group.count)
      mesh.name=group.protoName
      mesh.receiveShadow=true
      mesh.frustumCulled=false
      let n=0
      for(const cell of cells.values())for(const j of cell.items){
        matrix.set(...transforms.subarray(j,j+12),0,0,0,1)
        matrix.multiply(prim.matrixWorld)
        mesh.setMatrixAt(n++,matrix)
      }
      scene.add(mesh)
      meshes.push([mesh,mesh.instanceMatrix.array.slice()])
    }
    batches.push([ranges,meshes])
  }
  scene.scale.setScalar(scale)
  scene.position.set(73,0,-164.25)
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  let last=''
  function update(camera,_,tier){
    const x=camera.position.x/scale-100,z=camera.position.z/scale+225
    const radius=Math.max((tier===3?275:tier===2?380:520),camera.position.y*4)
    const key=[Math.floor(x/24),Math.floor(z/24),Math.floor(radius/24)].join()
    if(last===key)return
    last=key
    for(const [ranges,meshes] of batches){
      let count=0
      for(const cell of ranges){
        if((cell.x-x)**2+(cell.z-z)**2>(radius+104)**2)continue
        for(const [mesh,all] of meshes){
          mesh.instanceMatrix.array.set(all.subarray(cell.start*16,(cell.start+cell.count)*16),count*16)
        }
        count+=cell.count
      }
      for(const [mesh] of meshes){
        mesh.visible=count>0
        mesh.count=count
        if(count)mesh.instanceMatrix.needsUpdate=true
      }
    }
  }
  return {scene,geometry:collisionWorld(data),update}
}
