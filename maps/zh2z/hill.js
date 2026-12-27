import data from './campus.json' with {type:'json'}

// Measure grade along the actual bends, ending where the library path branches off.
const avenue=data.roads[1].points,turns=data.roads[3].points
const start=avenue.at(-1),junction=avenue.at(-2)
const length=Math.hypot(junction[0]-start[0],junction[1]-start[1])
const dx=(junction[0]-start[0])/length,dz=(junction[1]-start[1])/length
export const approachPoint=(d,side=0)=>[start[0]+d*dx+side*dz,start[1]+d*dz-side*dx]
export const climb=[approachPoint(10.8),...turns.slice(0,7)]
const grade=Math.tan(8*Math.PI/180)
const levels=[0]
for(let i=1;i<climb.length;i++){
  const [x,z]=climb[i-1],[u,v]=climb[i]
  levels.push(levels[i-1]+Math.hypot(u-x,v-z)*grade)
}
export const libraryLevel=levels.at(-1)
const [dormTurn,dormEntry]=data.roads[14].points
const runX=dormEntry[0]-dormTurn[0],runZ=dormEntry[1]-dormTurn[1]
export const dormLevel=libraryLevel+Math.hypot(runX,runZ)*Math.tan(5*Math.PI/180)
export const seniorBuilding=data.buildings.find(b=>b.name==='4号楼')
export const parkingLevel=libraryLevel-3
export const gradeOne=data.buildings.find(b=>b.name==='1号楼')
export const gradeTwo=data.buildings.filter(b=>['2号楼','3号楼'].includes(b.name))
export const openFloor=b=>b===seniorBuilding||b===gradeOne||gradeTwo.includes(b)

// Perpendicular sections keep the carriageway level across its width.
export function roadEdge(i,side){
  const [x,z]=climb[i]
  const normal=j=>{
    const [a,b]=climb[j],[u,v]=climb[j+1],len=Math.hypot(u-a,v-b)
    return [(v-b)/len,(a-u)/len]
  }
  const a=normal(Math.max(0,i-1)),b=normal(Math.min(i,climb.length-2))
  const m=side/(1+a[0]*b[0]+a[1]*b[1])
  return [x+(a[0]+b[0])*m,z+(a[1]+b[1])*m]
}

// The western bank meets the gym at grade. The eastern bank reaches the
// senior building's foundation, then continues at that level past the library.
const westZ=[24,40,54,61,66,70,74,78]
const eastZ=[25,39,46,51,55,58,61,63]
const eastX=[35.5,39,39,38,38,38.5,41,47]
const grid=climb.map(([x,z],i)=>{
  const h=levels[i],w=westZ[i],e=eastZ[i],base=libraryLevel
  return [[5.2,w,0],[i?11:6.5,w-.5,h],[...roadEdge(i,-4.3),h],[x,z,h],
    [...roadEdge(i,4.3),h],[eastX[i],e,i?base:0],i?[160,e+14,base]:[42,e,base],
    [206,i?e+18:e,base],[225,i?e+18:e,0]]
})
for(const [z,h] of [[93,libraryLevel],[155,libraryLevel],[173,0]]){
  grid.push([5.2,11,25,40,46,56,166,215,225].map(x=>[x,z,x===5.2||x===225?0:h]))
}
// Each terrain triangle supplies the same plane to rendering and foot placement.
const faces=[]
function triangle(a,b,c){
  if(!a[2]&&!b[2]&&!c[2])return
  const [x,z,y]=a,u=b[0]-x,v=b[1]-z,p=c[0]-x,q=c[1]-z,det=u*q-v*p
  if(det<=0)throw Error('Overlapping hill cross sections')
  const sx=((b[2]-y)*q-(c[2]-y)*v)/det,sz=((c[2]-y)*u-(b[2]-y)*p)/det
  const points=[a,b,c].map(([x,z])=>[x,z])
  const height=(X,Z)=>y+sx*(X-x)+sz*(Z-z)
  const edges=points.map(([x,z],i)=>{
    const [u,v]=points[(i+1)%3]
    return (X,Z)=>(u-x)*(Z-z)-(v-z)*(X-x)
  })
  faces.push({points,height,edges,x0:Math.min(x,b[0],c[0]),x1:Math.max(x,b[0],c[0]),
    z0:Math.min(z,b[1],c[1]),z1:Math.max(z,b[1],c[1])})
}
function joinRows(a,b,reverseCrest=false){
  for(let j=1;j<b.length;j++){
    if(reverseCrest&&j===6){
      // Keep the crest on the west side of the junction.
      triangle(a[5],a[6],b[5])
      triangle(a[6],b[6],b[5])
      continue
    }
    triangle(a[j-1],a[j],b[j])
    triangle(a[j-1],b[j],b[j-1])
  }
}
// Replace the two cells around the dormitory with a ramp and level building pad.
const top=grid[climb.length-1],middle=grid[climb.length],bottom=grid[climb.length+1]
for(let i=1;i<grid.length;i++){
  const a=grid[i-1],b=grid[i]
  if(b===middle||b===bottom){
    joinRows(a.slice(0,6),b.slice(0,6))
    joinRows(a.slice(6),b.slice(6))
  }else joinRows(a,b,i===1)
}
const L=libraryLevel,D=dormLevel
const between=(p,q,t)=>p.map((v,k)=>v+t*(q[k]-v))
const onEdge=x=>between(top[5],top[6],(x-top[5][0])/(top[6][0]-top[5][0]))
const lane=(p,side,h)=>[p[0]+side,p[1]-side*runX/runZ,h]
const rows=[
  [top[5],...[65,68,76,110,158].map(onEdge),top[6]],
  [between(top[5],middle[5],.25),[65,71,L],lane(dormTurn,-3.6,L),lane(dormTurn,3.6,L),[110,73,L],[159,79,L],between(top[6],middle[6],.25)],
  [between(top[5],middle[5],.54),[64.7,81,L],lane(dormEntry,-3.6,D),lane(dormEntry,3.6,D),[110,82.8,D],[159,89,D],between(top[6],middle[6],.8)],
  [middle[5],[63,93,L],[65,93,D],[73,93,D],[110,93,D],[159,93,D],middle[6]],
  [between(middle[5],bottom[5],.5),[63.5,124,L],[68,124,D],[72,124,D],[110,124,D],[159,124,D],between(middle[6],bottom[6],.5)],
  [bottom[5],[64,155,L],[68,155,L],[72,155,L],[110,155,L],[159,155,L],bottom[6]]
]
for(let i=1;i<rows.length;i++)joinRows(rows[i-1],rows[i])
// Level courtyard, with a separate downhill lane beside the observatory.
const H=libraryLevel, north=-40
const [, , , , ,bank,west,east,rim]=grid[0]
const left=[48,-2.9,0],right=[53.2,-2.9,0],crest=[48.6,25,H]
const foot=[42,19,0]
triangle(bank,foot,west)
// Meet the rear arcade paving before it crosses the lane.
const joinL=[47.1,2,2.15],joinR=[52.3,2,2.15]
triangle(foot,left,joinL)
triangle(foot,joinL,west)
triangle(left,right,joinR)
triangle(left,joinR,joinL)
triangle(joinL,joinR,crest)
triangle(joinL,crest,west)
const pad=[52.2,4,H],corner=[206,17,H],outer=[225,17,0]
const low=[206,10.5,0],end=[225,10.5,0]
triangle(right,pad,joinR)
triangle(joinR,pad,crest)
// Continue the courtyard through all three open floors. The transitions
// belong outside the teaching blocks, along the north and west approaches.
const P=parkingLevel
const nw=[57.5,-31,P],ne=[108,-24,P],sw=[55.5,-15,P],se=[106,-8,P]
const edgeW=[53,-31,0],edgeN=[57,north,0],edgeE=[110,-33,0]
const labW=[111.8,-10.7,0],labE=[162.1,-2.9,0],wing=[161,9,P]
triangle(edgeW,edgeN,nw)
triangle(edgeN,edgeE,ne)
triangle(edgeN,ne,nw)
triangle(edgeE,labW,ne)
triangle(ne,labW,se)
triangle(nw,ne,se)
triangle(nw,se,sw)
triangle(edgeW,nw,sw)
triangle(edgeW,sw,right)
triangle(right,sw,pad)
triangle(sw,se,pad)
triangle(se,labW,wing)
triangle(labW,labE,wing)
triangle(se,wing,pad)
triangle(labE,low,wing)
triangle(wing,low,corner)
triangle(wing,corner,east)
triangle(pad,wing,east)
triangle(pad,east,crest)
triangle(low,end,outer)
triangle(low,outer,corner)
triangle(corner,outer,rim)
triangle(corner,rim,east)
// Cut the existing terrain to a flat floor with planar approaches. Split at
// each intersection so the road mesh and walking surface share every crease.
function lowerTerrace(level,banks){
  const planes=[()=>level,...banks]
  function emit(poly,height){
    const points=poly.map(([x,z])=>[x,z,height(x,z)])
    for(let i=2;i<points.length;i++){
      const [x,z]=points[0],[u,v]=points[i-1],[a,b]=points[i]
      if((u-x)*(b-z)-(a-x)*(v-z)>1e-9)triangle(points[0],points[i-1],points[i])
    }
  }
  for(const face of faces.splice(0)){
    const {points,height}=face
    if(planes.some(p=>points.every(v=>height(...v)<=p(...v)))){
      faces.push(face)
      continue
    }
    let inner=points
    for(const p of planes){
      emit(clip(inner,(x,z)=>p(x,z)-height(x,z)),height)
      inner=clip(inner,(x,z)=>height(x,z)-p(x,z))
      if(inner.length<3)break
    }
    if(inner.length<3)continue
    for(const p of planes){
      let patch=inner
      for(const q of planes){
        if(q!==p)patch=clip(patch,(x,z)=>p(x,z)-q(x,z))
        if(patch.length<3)break
      }
      emit(patch,p)
    }
  }
}
// The library-side drive rises from the south edge of the parking slab.
lowerTerrace(parkingLevel,[
  x=>parkingLevel+(41-x)*.55,
  x=>parkingLevel+(x-162)*.55,
  (x,z)=>parkingLevel+(z-53.5-(x-48)*.134)*3/14.5,
  (x,z)=>parkingLevel+(z-54-(x-48)*.65)*.32
])
export function hillHeight(x,z){
  if(x<5.2||x>225||z<north||z>173)return 0
  for(const f of faces){
    if(x<f.x0||x>f.x1||z<f.z0||z>f.z1)continue
    if(f.edges.every(edge=>edge(x,z)>=-1e-8))return Math.max(0,f.height(x,z))
  }
  return 0
}

// Keep floor slabs horizontal. A foundation or extended columns meet the hillside.
export function buildingLevel(building){
  if(building.kind==='arc')return 0
  return Math.max(...building.points.map(([x,z])=>hillHeight(x,z)))
}

export function hillPitch(x,z,sx,cz){
  const behind=hillHeight(x-4*sx,z+4*cz)
  const ahead=hillHeight(x+2*sx,z-2*cz)
  return Math.atan2(behind-ahead,6)
}

// Split road surfaces at grade changes instead of stretching them over the crest.
function clip(poly,edge){
  const result=[]
  let a=poly.at(-1),da=edge(...a)
  for(const b of poly){
    const db=edge(...b)
    if(da*db<0){
      const t=da/(da-db)
      result.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])
    }
    if(db>=0)result.push(b)
    a=b;da=db
  }
  return result
}
export function libraryHill(surface){
  for(const {points,height} of faces)surface(points,0x8eb969,(x,z)=>height(x,z)-.032)
  return (points,material,level)=>{
    if(points.every(([x])=>x<5)||points.every(([x])=>x>225)||
       points.every(([,z])=>z<north)||points.every(([,z])=>z>173))return
    const xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
    const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs)
    for(const {edges,height,x0,x1,z0,z1} of faces){
      if(left>x1||right<x0||top>z1||bottom<z0)continue
      let polygon=points
      for(const edge of edges){
        polygon=clip(polygon,edge)
        if(polygon.length<3)break
      }
      if(polygon.length>=3)surface(polygon,material,(x,z)=>height(x,z)+level)
    }
  }
}

// Give each rigid object a single base height so windows and trunks stay upright.
export function raisedKit(k,h){
  if(!h)return k
  return {
    box:(c,x,y,z,...args)=>k.box(c,x,y+h,z,...args),
    stamp:(shape,c,x,y,z,...args)=>k.stamp(shape,c,x,y+h,z,...args),
    label:(text,x,y,z,...args)=>k.label(text,x,y+h,z,...args),
    beam:(c,[x,y,z],[u,v,w],...args)=>k.beam(c,[x,y+h,z],[u,v+h,w],...args),
    surface:(p,c,y,...args)=>k.surface(p,c,y+h,...args)
  }
}
