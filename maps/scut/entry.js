// University Town model by Geezer565, CC BY 4.0. See README.md for provenance.
import * as T from 'three'
import data from './collision.json' with {type:'json'}
import {collisionWorld,createRadar} from '../shared.js'

export const spawn=[[0,.08,-6],3.14]
export const places=[
  ['中心广场',0,6,0],['正南门',0,373,0],['棕榈大道',0,303,0],['图书馆',0,-68,0],
  ['A1 教学楼',131,-117,356],['韵湖',218,-164,123],['学术大讲堂',142,53,9],['运动场',-246.66,-176,47]
]
export function locationName(x,z){
  let label='',best=Infinity
  for(const [name,a,b] of places){
    const d=(x-a)**2+(z-b)**2
    if(d<best){label=name;best=d}
  }
  return label
}
const plan={...data,buildings:data.buildings.map(points=>({points}))}
export const radar=createRadar(plan,[['正南门',30,150],['学术大讲堂',103,2],['运动场',-80,-87],
  ['图书馆',20,-65],['韵湖',126,-80],['棕榈大道',30,94],['中心广场',14,-22]],.44,30,-10)

const uri='/maps/scut-d01a11b0083ca609.bin'
let source
export async function download(){
  const response=await fetch(window.__DEPLOY_CONFIG__.ossUrls?.[uri]||uri)
  if(!response.ok)throw Error('华工大学城地图下载失败 '+response.status)
  const bytes=await (window.__campusLoad?.read(response,'campus')??response.arrayBuffer())
  source=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
export async function build(parse){
  const {scene}=await parse(source)
  source=null
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const dummy=new T.Object3D(),batches=[]
  for(const o of [...scene.children]){
    if(!o.isMesh)continue
    o.geometry.computeVertexNormals()
    o.material=material
    o.receiveShadow=true
    const instances=o.userData.instances
    if(!instances)continue
    scene.remove(o)
    const shrub=/^(bush|flower)/.test(o.name)
    const cells=new Map()
    for(const transform of instances){
      const [x,,z]=transform,size=shrub?24:72
      const key=Math.floor(x/size)*100+Math.floor(z/size)
      if(!cells.has(key))cells.set(key,[])
      cells.get(key).push(transform)
    }
    for(const cell of cells.values()){
      const batch=new T.InstancedMesh(o.geometry,material,cell.length)
      cell.forEach(([x,y,z,size,angle],i)=>{
        dummy.position.set(x,y,z)
        dummy.scale.setScalar(size)
        dummy.rotation.y=angle
        dummy.updateMatrix()
        batch.setMatrixAt(i,dummy.matrix)
      })
      batch.computeBoundingSphere()
      scene.add(batch)
      batches.push([batch,shrub ? .32 : o.name.startsWith('far') ? 1.4 : 1])
    }
  }
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  function update(camera,_,tier){
    const distance=tier===3?65:tier===2?100:160
    for(const [batch,ratio] of batches){
      const {center,radius}=batch.boundingSphere
      batch.visible=center.distanceToSquared(camera.position)<(radius+distance*ratio)**2
    }
  }
  return {scene,geometry:collisionWorld(data),update}
}
