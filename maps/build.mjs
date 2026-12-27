// Bake exactly the same obstacles for server LOS/pathing and client physics.
import {writeFileSync,readFileSync} from 'node:fs'
import {build} from 'esbuild'
import {map,segments,pondBanks,fieldBridge,arcadeHeight,hallClearance,courtHall} from './zh2z/layout.js'
import {buildingLevel,openFloor,libraryHill} from './zh2z/hill.js'
import {architecture} from './zh2z/buildings.js'
import {garden} from './zh2z/garden.js'
import {ground} from './zh2z/ground.js'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const obstacles=[],stub=new Proxy({},{get:()=>()=>{}})
// Preserve the actual mesh planes, including level treads and the rear incline.
// The grass mesh sits 32 mm below the walking surface in upstream libraryHill.
const terrain=[],steps=[]
libraryHill((points,_,height)=>terrain.push([points,points.map(p=>height(...p)+.032)]))
const world={
  addStep(points,height){steps.push([points,points.map(p=>typeof height==='function'?height(...p):height)])},
  post(x,z,r,h=2){obstacles.push([0,h,x,z,r])},
  wall(a,b,h=30,base=0){
    const dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz)
    if(l<.001)return
    const corner=([x,z],s)=>[x+s*dz*.07/l,z-s*dx*.07/l]
    obstacles.push([base,h,[corner(a,1),corner(b,1),corner(b,-1),corner(a,-1)]])
  }
}
for(const [a,b] of segments(map.boundary))world.wall(a,b,60)
for(const b of map.buildings){
  const level=buildingLevel(b),hall=courtHall(b),arc=b.kind==='arc'
  const raised=arc||hall||b.kind==='bridge'||openFloor(b)
  const storey=arc?3.18:['stadium','gym'].includes(b.kind)?4.45:3.44
  const base=hall?hallClearance:arc?arcadeHeight:raised?storey:0
  obstacles.push([raised?level+base:0,level+base+storey*(b.floors-Number(raised))+.55,b.points])
}
// The new footbridge crosses the old solid pond. Keep the water off-limits
// on both sides without blocking either end of the bridge.
for(const [a,b] of pondBanks)world.wall(a,b,1.1)
for(const side of [-1,1]){
  const {west,east,z,width}=fieldBridge,edge=z+side*width/2
  world.wall([west,edge],[east,edge],1.1)
  const bank=[]
  for(const [a,b] of segments(map.pond)){
    if((a[1]-edge)*side>=0)bank.push(a)
    if((a[1]-edge)*(b[1]-edge)<0)bank.push([a[0]+(b[0]-a[0])*(edge-a[1])/(b[1]-a[1]),edge])
  }
  obstacles.push([0,.65,bank])
}
ground(stub,world,null)
architecture(stub,world)
garden(stub,world,stub)
const data=JSON.stringify({boundary:map.boundary,obstacles,terrain,steps})
writeFileSync('zh2z/collision.json',data+'\n')
const campuses=JSON.parse(readFileSync('catalog.json','utf8'))
for(const id of Object.keys(campuses)){
if(id==='zhyz'||(process.argv[2] && id!==process.argv[2]))continue
const {outputFiles}=await build({write:false,absWorkingDir:process.cwd(),entryPoints:[id+'/entry.js'],bundle:true,format:'esm',minify:true,
  banner:{js:'/*! '+readFileSync('node_modules/three/LICENSE','utf8')+'*/'},
  outfile:'../site/maps/'+id+'.js'})
writeFileSync('../site/maps/'+id+'.js',outputFiles[0].text.replace(/[ \t]+$/gm,''))
}
