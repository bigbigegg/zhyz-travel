// Bake exactly the same obstacles for server LOS/pathing and client physics.
import {writeFileSync,readFileSync} from 'node:fs'
import {build} from 'esbuild'
import {map,segments} from './zh2z/layout.js'
import {architecture} from './zh2z/buildings.js'
import {garden} from './zh2z/garden.js'
import {ground} from './zh2z/ground.js'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const obstacles=[],stub=new Proxy({},{get:()=>()=>{}})
const world={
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
  const storey=b.kind==='arc'?3.18:['stadium','gym'].includes(b.kind)?4.45:3.44
  obstacles.push([['arc','bridge'].includes(b.kind)?storey:0,storey*b.floors+.55,b.points])
}
obstacles.push([0,.65,map.pond])
ground(stub,world,null)
architecture(stub,world)
garden(stub,world,stub)
const data=JSON.stringify({boundary:map.boundary,obstacles},(_,v)=>typeof v==='number'?+v.toFixed(3):v)
writeFileSync('zh2z/collision.json',data+'\n')
const campuses=JSON.parse(readFileSync('catalog.json','utf8'))
for(const id of Object.keys(campuses)){
if(id==='zhyz')continue
const {outputFiles}=await build({write:false,absWorkingDir:process.cwd(),entryPoints:[id+'/entry.js'],bundle:true,format:'esm',minify:true,
  banner:{js:'/*! '+readFileSync('node_modules/three/LICENSE','utf8')+'*/'},
  outfile:'../site/maps/'+id+'.js'})
writeFileSync('../site/maps/'+id+'.js',outputFiles[0].text.replace(/[ \t]+$/gm,''))
}
