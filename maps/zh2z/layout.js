import data from './campus.json' with {type:'json'}
export const map = data
// Right-handed world in metres. X is east and Z is south. Headings are clockwise from north.
export const places = [
  ['中心广场',-5,-22,110],['北校门',-42,-98,155],['教学区',49,-6,99],
  ['田径场',-162,-20,137],['篮球场',-48,-45,246],['图书馆',25,70,121],
  ['学生饭堂',69,110,218],['鱼塘',-11,9,300]
]
export function locationName(x,z){
  if(x<-75 && z>-80) return '田径场'
  if(z<-85) return '北校门'
  if(x<-32 && z<-27) return '篮球场'
  if(x<-32 || (x<8 && z>33)) return '体育馆'
  if(x<0 && z>-14 && z<24 && x<-9) return '鱼塘'
  if(z<-39 && x<34) return '礼堂'
  if(z>104 && x<71) return '学生饭堂'
  if(z>80 && x>=71 || x>160 && z>64) return '宿舍区'
  if(z>69 && x<71) return '图书馆'
  if(x>42 || (x>30 && z>25)) return '教学区'
  if(z<-29) return '林荫大道'
  return '中心广场'
}
export const segments = points => points.map((p,i)=>[p,points[(i+1)%points.length]])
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
  for (const [a,b] of segments(map.boundary))wall(a,b,2.2)
  for (const [a,b] of segments(map.pond))wall(a,b,3)
  for(const {points,kind} of map.buildings) {
    for(const [a,b] of segments(points))wall(a,b,30,kind==='bridge'||kind==='arc'?3.2:0)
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
  return {post,wall,move,blocked}
}
