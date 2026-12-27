import data from './campus.json' with {type:'json'}
import {buildingLevel,hillHeight,seniorBuilding,gradeTwo,gradeOne,openFloor} from './hill.js'
import {fenceLine} from './courts.js'
export const map = data
export const northGate={x:-47.8,z:-109.5}
export const square={x:1.9,z:-.25}
export const trackCenter={x:-121.3,z:11.6}
export const hallClearance=6.2
export const courtHall=b=>b.kind==='pond'||b.kind==='stadium'
export const fieldBridge={west:-22,east:-12,z:5.4,width:4.4}
export const plazaSteps={count:20,rise:.175,run:.44,landingAt:10,landingDepth:2.2}
export const arcadeHeight=plazaSteps.count*plazaSteps.rise+2.45
export const gateAngle=Math.atan2(square.x-northGate.x,square.z-northGate.z)
const approach=180-gateAngle*180/Math.PI
// Right-handed world in metres. X is east and Z is south. Headings are clockwise from north.
export const places = [
  ['孔子德广场',-8,-22,approach],['北校门',-48,-112,approach-9],['教学区',49,-6,99],
  ['田径场',-162,-20,137],['篮球场',-48,-45,246],['图书馆',39,73,167],
  ['学生饭堂',69,110,218],['鱼塘',-11,9,300]
]
export function locationName(x,z){
  if(x<-27&&z<-23&&inside(x,z,fenceLine))return '篮球场'
  if(x<-75 && z>-80) return '田径场'
  if(z<-85) return '北校门'
  if(x<0&&x>-73&&map.buildings.some(b=>courtHall(b)&&inside(x,z,b.points)))return '架空篮球场'
  if(x<-32 && z<-27) return '篮球场'
  if(x<-32 || (x<8 && z>33)) return '体育馆'
  if(x<0 && z>-14 && z<24 && x<-9) return '鱼塘'
  if(z<-39 && x<34) return '礼堂'
  if(z>104 && x<71) return '学生饭堂'
  if(z>80 && x>=71 || x>160 && z>64) return '宿舍区'
  if(z>69 && x<71) return '图书馆'
  if(z>35&&z<78&&x>40&&x<165&&segments(seniorBuilding.points).some(([a,b])=>gap(x,z,a,b)<7))return '高三楼'
  if(x>49&&x<115&&z<0&&segments(gradeOne.points).some(([a,b])=>gap(x,z,a,b)<7))return '高一楼'
  if(x>43&&x<165&&z>0&&z<38&&gradeTwo.some(b=>inside(x,z,b.points)||segments(b.points).some(([a,b])=>gap(x,z,a,b)<7)))return '高二楼'
  if(x>42 || (x>30 && z>25)) return '教学区'
  if(z<-29) return '林荫大道'
  return places[0][0]
}
export const segments = points => points.map((p,i)=>[p,points[(i+1)%points.length]])
// Interrupt the pond railings and their collision walls at both bridge ends.
export const pondBanks=segments(map.pond).flatMap(([a,b])=>{
  const {z,width}=fieldBridge
  const cuts=[0,1]
  for(const edge of [z-width/2,z+width/2]){
    const t=(edge-a[1])/(b[1]-a[1])
    if(t>0&&t<1)cuts.push(t)
  }
  cuts.sort((u,v)=>u-v)
  const at=t=>a.map((v,i)=>v+t*(b[i]-v))
  return cuts.slice(1).flatMap((t,i)=>Math.abs(at((cuts[i]+t)/2)[1]-z)<width/2?[]:[[at(cuts[i]),at(t)]])
})
export function inside(x,z,poly){
  let yes=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [a,b]=poly[i], [c,d]=poly[j]
    if((b>z)!==(d>z) && x < (c-a)*(z-b)/(d-b)+a) yes=!yes
  }
  return yes
}
export function gap(x,z,[a,b],[c,d]){
  const dx=c-a,dz=d-b
  const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
  return Math.hypot(x-a-t*dx,z-b-t*dz)
}
export function createWorld(){
  const steps=[]
  let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity
  function addStep(points,height){
    for(const [x,z] of points){
      minX=Math.min(minX,x);maxX=Math.max(maxX,x)
      minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z)
    }
    steps.push({points,height})
  }
  function groundHeight(x,z){
    if(x<minX||x>maxX||z<minZ||z>maxZ)return hillHeight(x,z)
    for(let i=steps.length-1;i>=0;i--){
      const {points,height}=steps[i]
      if(inside(x,z,points))return Math.max(hillHeight(x,z),typeof height==='function'?height(x,z):height)
    }
    return hillHeight(x,z)
  }
  const grid=new Map(), key=(x,z)=>Math.floor(x/8)*1024+Math.floor(z/8)
  function insert(item,x,z,u,v){
    for(let i=Math.floor((x-1)/8);i<=Math.floor((u+1)/8);i++){
      for(let j=Math.floor((z-1)/8);j<=Math.floor((v+1)/8);j++){
        const k=i*1024+j
        if(!grid.has(k))grid.set(k,[])
        grid.get(k).push(item)
      }
    }
  }
  function post(x,z,r,h=2){
    insert({x,z,r,h},x-r,z-r,x+r,z+r)
  }
  function wall(a,b,h=30,base=0){
    insert({a,b,h,base},Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]))
  }
  function blocked(x,z,r=.32,y=0,camera=false){
    for(const o of grid.get(key(x,z))||[]){
      if(camera ? y>o.h || y<o.base : o.base>2)continue
      if(o.a ? gap(x,z,o.a,o.b)<r : (o.x-x)**2+(o.z-z)**2 < (o.r+r)**2) return true
    }
    return false
  }
  for (const [a,b] of segments(map.boundary))wall(a,b,2.2+Math.max(hillHeight(...a),hillHeight(...b)))
  for (const [a,b] of pondBanks)wall(a,b,3)
  for(const s of [-1,1]){
    const {west,east,z,width}=fieldBridge
    wall([west,z+s*width/2],[east,z+s*width/2],1.1)
  }
  for(const building of map.buildings) {
    const {points,kind}=building
    const elevation=buildingLevel(building)
    const base=courtHall(building)?hallClearance:kind==='arc'?arcadeHeight:(kind==='bridge'||openFloor(building))?elevation+3.44:0
    for(const [a,b] of segments(points))wall(a,b,elevation+30,base)
  }
  function move(pos,dx,dz){
    const steps=Math.ceil(Math.hypot(dx,dz)/.13)
    for(let i=0;i<steps;i++){
      const x=pos.x+dx/steps,z=pos.z+dz/steps
      if(!blocked(x,z,.34,pos.y)) {pos.x=x;pos.z=z;continue}
      if(!blocked(x,pos.z,.34,pos.y))pos.x=x
      if(!blocked(pos.x,z,.34,pos.y))pos.z=z
    }
  }
  return {post,wall,move,blocked,addStep,groundHeight}
}
