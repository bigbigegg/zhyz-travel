// Original University Town mesh by Geezer565, CC BY 4.0. See README.md.
import * as T from 'three'
import data from './collision.json' with {type:'json'}
import town from './town.json' with {type:'json'}
import {createRadar} from '../shared.js'
import {campusMaterial} from './surface.js'

// Translate, never scale, to fit the complete town into the multiplayer grid.
export const spawn=[[-188,.08,175],3.14]
export const places=[
  ['中心广场',0,164,0],['正南门',-21,-214,-22],['校名石',-29,-201.52,0],
  ['棕榈大道',0,-133,0],['图书馆',0,238,0],['图书馆西塔',-53.5,246.9,-8],
  ['A1 教学楼',131,287,-4],['韵湖',218,334,123],['学术大讲堂',142,117,9],
  ['运动场',-246.66,346.01,47],['博学桥',235.112,306.242,-112],['琴湖',477,351,108],
  ['北区宿舍',-120,654,90],['北区东路',335,653,0],['西区路口',-300,504,0],
].map(([name,x,y,yaw])=>[name,x-188,351-y,yaw])
export function locationName(x,z){
  let label='',best=Infinity
  for(const [name,a,b] of places){
    const d=(a-x)**2+(b-z)**2
    if(d<best){label=name;best=d}
  }
  return label
}
const plan={...data,buildings:data.buildings.map(points=>({points}))}
const markers=[1,8,9,4,7,3,0,11,12,13].map(i=>{
  const [name,x,z]=places[i]
  return [name,x*.23+30,z*.23+17+(i===4?-9:i===0?6:0)]
})
export const radar=createRadar(plan,markers,.23,30,17)

let source
export async function download(){
  const response=await fetch(window.__DEPLOY_CONFIG__.assetUrls?.[town.uri]||town.uri)
  if(!response.ok)throw Error('华工大学城地图下载失败 '+response.status)
  const bytes=await (window.__campusLoad?.read(response,'campus')??response.arrayBuffer())
  if(bytes.byteLength!==town.total)throw Error('华工地图分包大小异常')
  source=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}

// Share collision BVHs for the lossless run-length encoding of the
// original 0.5 m navigation mask. The game indexes these world boxes in cells.
function collision(){
  const dimensions=new Map()
  const solid=[]
  function add([lo,hi,[[x,z],,[a,b]]]){
    const size=[Math.abs(a-x),hi-lo,Math.abs(b-z)]
    const key=size.join()
    let geometry=dimensions.get(key)
    if(!geometry){
      geometry=new T.BoxGeometry(...size)
      geometry.computeBoundingBox()
      dimensions.set(key,geometry)
    }
    const matrixWorld=new T.Matrix4().makeTranslation((x+a)/2,(hi+lo)/2,(z+b)/2)
    solid.push({o:{geometry,matrixWorld},box:geometry.boundingBox.clone().applyMatrix4(matrixWorld)})
  }
  add([-.5,.08,data.boundary])
  data.obstacles.forEach(add)
  return {solid,plants:new Map()}
}

function readGeometry(buffer,ranges,local=false){
  const count=ranges.reduce((n,[,len])=>n+len,0)
  const xyz=new Float32Array(count*3),rgba=new Uint8Array(count*4)
  const floats=new Float32Array(buffer),bytes=new Uint8Array(buffer)
  let offset=0
  for(const [start,length] of ranges){
    for(let i=start*4,end=(start+length)*4;i<end;i+=4){
      const p=offset*3,c=offset*4,b=i*4+12
      xyz[p]=floats[i]-(local?0:188)
      xyz[p+1]=floats[i+2]
      xyz[p+2]=(local?0:351)-floats[i+1]
      rgba[c]=bytes[b];rgba[c+1]=bytes[b+1];rgba[c+2]=bytes[b+2];rgba[c+3]=bytes[b+3]
      offset++
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(xyz,3))
  g.setAttribute('townMat',new T.BufferAttribute(rgba,4))
  g.computeBoundingSphere()
  return g
}

function vegetation(scene,buffer,material){
  const bins=new Map(),batches=new Map()
  for(const [name,[offset,count]] of Object.entries(town.pos)){
    const index=name.slice(-1),tree=name.startsWith('tree')||name.startsWith('grove')
    const levels=tree?['tree'+index+'1','tree'+index+'2','grove'+index+'2','far'+index]:[name+'1',name+'2']
    const records=new Float32Array(buffer,offset,count*6)
    for(let i=0;i<records.length;i+=6){
      const x=records[i]-188,z=351-records[i+1],y=records[i+2],scale=records[i+3]
      const c=records[i+4]*scale,s=records[i+5]*scale
      const key=Math.floor(x/32)*4096+Math.floor(z/32)
      if(!bins.has(key))bins.set(key,{x:Math.floor(x/32)*32+16,z:Math.floor(z/32)*32+16,items:[]})
      bins.get(key).items.push({x,y,z,scale,levels,matrix:new T.Matrix4().set(
        c,0,s,x, 0,scale,0,y, -s,0,c,z, 0,0,0,1)})
    }
    for(const key of levels){
      let b=batches.get(key)
      if(!b)batches.set(key,b={size:0})
      b.size+=count
    }
  }
  for(const [key,b] of batches){
    const geometry=readGeometry(buffer,[town.trees[key]],true)
    const mesh=new T.InstancedMesh(geometry,material,b.size)
    mesh.name=key
    mesh.count=0
    mesh.frustumCulled=false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.receiveShadow=true
    scene.add(mesh)
    b.mesh=mesh
  }
  const frustum=new T.Frustum(),vp=new T.Matrix4(),bounds=new T.Sphere(new T.Vector3(),1)
  return camera=>{
    const eye=camera.position
    // Original distance bands, in apparent tree heights. Small bushes use
    // the same visibility limits as the upstream renderer.
    const limit=eye.y>325?3400:eye.y>40?1380:670
    camera.updateMatrixWorld()
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    frustum.setFromProjectionMatrix(vp)
    for(const {mesh} of batches.values())mesh.count=0
    for(const cell of bins.values()){
      bounds.center.set(cell.x,7,cell.z)
      bounds.radius=45
      if(!frustum.intersectsSphere(bounds))continue
      for(const item of cell.items){
        const {x,y,z,scale,levels}=item
        bounds.center.set(x,y+5*scale,z)
        bounds.radius=9*scale
        if(!frustum.intersectsSphere(bounds))continue
        const d=bounds.center.distanceTo(eye)/Math.max(scale,.32)
        if(d>limit||(d>520&&levels[0].startsWith('bush')))continue
        const level=levels.length===2?+(d>=32):d<25?0:d<76?1:d<175?2:3
        const mesh=batches.get(levels[level]).mesh
        mesh.setMatrixAt(mesh.count++,item.matrix)
      }
    }
    for(const {mesh} of batches.values()){
      mesh.visible=mesh.count>0
      if(mesh.visible){
        mesh.instanceMatrix.clearUpdateRanges()
        mesh.instanceMatrix.addUpdateRange(0,16*mesh.count)
        mesh.instanceMatrix.needsUpdate=true
      }
    }
  }
}

export async function build(){
  const scene=new T.Group(),material=campusMaterial(),cells=new Map()
  // Keep every triangle of every source tile. Only the GPU's view-frustum
  // selection is coarser, to keep draw calls low while walking.
  for(const range of town.world){
    const [,,x,y,,radius]=range
    const key=radius>200?'base':Math.floor(x/110)*4096+Math.floor(y/110)
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(range)
  }
  for(const [key,tiles] of cells){
    const obj=new T.Mesh(readGeometry(source,tiles),material)
    obj.name='SCUT '+key
    obj.receiveShadow=true
    scene.add(obj)
  }
  const update=vegetation(scene,source,material)
  source=null
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  return {scene,geometry:collision(),update}
}
