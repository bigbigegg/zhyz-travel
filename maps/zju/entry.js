// Upstream scene maps directly to campus metres. Nothing is mounted on window.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js'
import {bundle,load} from './campus.js'
import {collisionWorld,createRadar} from '../shared.js'
import data from './collision.json' with {type:'json'}

let archive
export async function download(){
  const res=await fetch(window.__DEPLOY_CONFIG__?.assetUrls?.[bundle]||bundle)
  if(!res.ok)throw Error('浙大地图下载失败 '+res.status)
  const bytes=await (window.__campusLoad?.read(res,'campus')??res.arrayBuffer())
  archive=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}

function unpack(){
  const decoder=new TextDecoder(),start=4+new DataView(archive).getUint32(0,true)
  const files=JSON.parse(decoder.decode(new Uint8Array(archive,4,start-4)))
  const urls=new Map()
  const types={jpg:'image/jpeg',png:'image/png',webp:'image/webp',glb:'model/gltf-binary',json:'application/json',wasm:'application/wasm',js:'text/javascript'}
  function resolve(url){
    if(url.startsWith('blob:')||url.startsWith('data:'))return url
    const name=url.split('?')[0].replace(/^\.?\//,'')
    if(!urls.has(name))throw Error('缺少浙大资源 '+name)
    return urls.get(name)
  }
  for(const [name,[i,n]] of Object.entries(files)){
    if(name.startsWith('data/'))continue
    const type=types[name.split('.').at(-1)]||'application/octet-stream'
    urls.set(name,URL.createObjectURL(new Blob([new Uint8Array(archive,start+i,n)],{type})))
  }
  const manager=new T.LoadingManager()
  manager.setURLModifier(resolve)
  const THREE={...T,
    GLTFLoader:class extends GLTFLoader{constructor(){super(manager)}},
    DRACOLoader:class extends DRACOLoader{constructor(){super(manager)}},
    TextureLoader:class extends T.TextureLoader{constructor(){super(manager)}}
  }
  function Image(){
    const img=new window.Image()
    const src=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src')
    Object.defineProperty(img,'src',{get(){return src.get.call(this)},set(url){src.set.call(this,resolve(url))}})
    return img
  }
  const scope={THREE,console,document,Image,performance,crypto,DecompressionStream,requestAnimationFrame,
    fetch:(url,options)=>fetch(resolve(url),options)}
  load(scope,name=>{
    const [i,n]=files[name]
    return JSON.parse(decoder.decode(new Uint8Array(archive,start+i,n)))
  })
  archive=null
  return scope
}

export async function build(parse,renderer){
  const scope=unpack(),U=scope.ZJU,scene=new T.Group()
  const ctx=U.Campus.build(scene,{skipBuildingsAt:U.LUX3DHERO.planSkip()})
  const landmarks=U.LUX3DHERO.create(scene,ctx,{}).then(async hero=>{
    await hero.loadDetail('library_main')
    return hero
  })
  // Decode landmark meshes while the scene generator assembles the garden.
  await new Promise(resolve=>setTimeout(resolve,0))
  ctx.foliage=U.FOLIAGE.create(scene,ctx,{seed:20261029,maxBroad:1500,maxConif:900,maxStreet:700,maxCards:420,chunkCount:2})
  U.FOLIAGE.hideCampusTrees(ctx)
  ctx.vegetationAssets=U.VegetationAssets.create(scene,ctx)
  const trees=ctx.vegetationAssets.preload()
  await new Promise(resolve=>setTimeout(resolve,0))
  const skipFamilies=U.LUX3DPROPS.skipFamilies()
  ctx.props=U.PROPS.create(scene,ctx,{seed:20261029,skipFamilies})
  ctx.roofDetail=U.ROOFDETAIL.create(scene,ctx,{seed:20261029,skipFamilies})
  ctx.luxProps=U.LUX3DPROPS.create(scene,ctx,{propsApi:ctx.props,roofApi:ctx.roofDetail,tier:'high'})
  const water=U.WATER.create(scene,ctx,{})
  // Geometry has no dependency on the in-flight textures and GLB assets.
  const geometry=collisionWorld(data)
  const [hero]=await Promise.all([landmarks,trees,...(ctx.architecturalAssetPromises||[]),
    ctx.luxProps.ready,U.CampusSurfaces.ready()])
  if(renderer)await U.CampusGlazing.prepare(renderer,scene)
  // r180 requires every preprocessor directive at the start of a GLSL line.
  scene.traverse(o=>{
    if(!o.material)return
    for(const m of [o.material].flat()){
      if(m.userData.zjuShader)continue
      m.userData.zjuShader=true
      const before=m.onBeforeCompile, key=m.customProgramCacheKey()
      m.customProgramCacheKey=()=>key
      m.onBeforeCompile=function(shader,renderer){
        before.call(this,shader,renderer)
        for(const type of ['fragmentShader','vertexShader'])shader[type]=shader[type].replace(/([^\n\r\t ])#/g,'$1\n#')
      }
    }
  })
  scene.updateMatrixWorld(true)
  const cull=visibility(scene)
  let last=performance.now()
  function update(camera,_,tier){
    const t=performance.now(),dt=Math.min(.2,(t-last)*.001)
    last=t
    const quality=tier===3?'low':tier===2?'medium':'high'
    hero.update(camera)
    ctx.luxProps.cullUpdate(camera)
    ctx.campusDetails?.update(camera)
    for(const layer of [ctx.campusAquatics,ctx.groundDetail,ctx.groundLayout,ctx.photoDetails,ctx.photoRebuilds,ctx.westAdditions,ctx.vegetationAssets])
      layer?.update?.(camera,quality,dt)
    U.PlantLeaves.update(t*.001)
    ctx.foliage.cullUpdate(camera,dt)
    water.update(dt,camera)
    cull(camera)
  }
  return {scene,geometry,update}
}

// Mesh visibility is independent of the collision world and the scene graph.
// Keep the original LOD controls. Only skip drawing a complete batch when
// every vertex is behind opaque fog, or beyond the camera's clipping plane.
function visibility(scene){
  const bounded=[],instances=[]
  scene.traverse(o=>{
    if(!o.isMesh || !o.geometry || o.isSkinnedMesh)return
    if(o.isInstancedMesh){
      // Immutable roof/detail batches cover the entire campus in the source.
      // Use a private matrix copy so every instance can be restored on teleport.
      if(/^roof_rail_|^ground_scattered_stones$/.test(o.name)&&o.count>200){
        instances.push({o,source:o.instanceMatrix.array.slice(),colors:o.instanceColor?.array.slice(),n:o.count})
      }
      return
    }
    const g=o.geometry
    if(!g.boundingSphere)g.computeBoundingSphere()
    const sphere=g.boundingSphere.clone().applyMatrix4(o.matrixWorld)
    bounded.push({o,sphere,mask:o.layers.mask})
  })
  const previous=new T.Vector3(Infinity,0,0)
  let range=0
  return camera=>{
    const density=scene.parent?.fog?.density
    const radius=Math.min(camera.far,density?2.5/density:Infinity)
    const at=camera.position
    if(radius===range&&previous.distanceToSquared(at)<16)return
    range=radius
    previous.copy(at)
    for(const {o,sphere,mask} of bounded){
      o.layers.mask=sphere.center.distanceToSquared(at)>(radius+sphere.radius+6)**2?0:mask
    }
    for(const {o,source,colors,n} of instances){
      const matrix=o.instanceMatrix.array,col=o.instanceColor?.array
      let count=0
      for(let i=0;i<n;i++){
        const j=i*16
        if((source[j+12]-at.x)**2+(source[j+14]-at.z)**2>(radius+30)**2)continue
        matrix.set(source.subarray(j,j+16),count*16)
        if(colors)col.set(colors.subarray(i*3,i*3+3),count*3)
        count++
      }
      o.count=count
      o.instanceMatrix.needsUpdate=true
      if(colors)o.instanceColor.needsUpdate=true
    }
  }
}

export const spawn=[[-673,.08,-62],3.14]
export const places=[
  ['主图书馆南广场',-673,-62,0],['宜山路西口',-844,-196,93],['海洋试验大厅',-454,-77,271],
  ['湖畔步道',-596,110,352],['求是大讲堂',-747,-50,180],['求是馆',-629,-46,180],
  ['建工试验大厅',-518,28,90],['中心湖',-789,58,180],['图书馆西路',-739,-144,180],['宜山路',-660,-195,180],
  ['艺术与考古博物馆',-1530,525,0],['玉湖餐厅',-1444,235,0],['南大门',-540,710,180],
  ['东大门',410,-330,90],['东教学区',155,-112,180],['基础图书馆',92,-167,0],
  ['农医图书馆',8,550,180],['游泳馆',145,-600,0],['体育馆',185,-410,0],
  ['北教学区',-1020,-259,0],['西教学区',-240,123,0],['试验田',-800,-485,0],['古籍图书馆',-784,490,0]
]
export function locationName(x,z){
  let name='',dist=Infinity
  for(const [label,a,b] of places){
    const d=(a-x)**2+(b-z)**2
    if(d<dist){dist=d;name=label}
  }
  return name
}
const local=createRadar(data,[
  ['宜山路西口',-115,-100],['海洋试验大厅',156,-32],['湖畔步道',73,147],
  ['主图书馆',16,-38],['求是大讲堂',-44,50],['中心湖',-50,134],['建工试验大厅',158,63],['宜山路',21,-105]
],.78,.78*673+16,.78*56+12)
const all=createRadar(data,[
  ['主馆',28,1],['东区',76,15],['玉湖',-13,31],['南大门',35,60],['体育馆',79,-13],['博物馆',-18,47]
],.056,57,22)
export function radar(ctx,player,yaw,config,state,large){
  const near=Math.abs(player[0]+673)<170&&Math.abs(-player[1]+56)<150
  return (near&&!large?local:all)(ctx,player,yaw,config,state,large)
}
