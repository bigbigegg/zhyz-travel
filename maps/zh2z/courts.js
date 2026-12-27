// Local U points towards the auditorium. V runs along the avenue.
export const courtAngle=.423
const c=Math.cos(courtAngle),s=Math.sin(courtAngle)
export const courtPoint=(u,v)=>[-59+c*u+s*v,-49-s*u+c*v]
export const courtCenters=[[3,-19.4],[3,-4.2],[6.7,11]].map(p=>courtPoint(...p))
export const courtOutlines=courtCenters.map(([x,z])=>
  [[-15.45,-7.25],[15.45,-7.25],[15.45,7.25],[-15.45,7.25]].map(([a,b])=>[x+c*a+s*b,z-s*a+c*b]))

const east=23.8,gate=3.4,half=1.65
// This open polyline ends at the gateposts. The chamfer clears the gym.
export const fenceLine=[[east,gate+half],[east,19.35],[-7,19.35],[-14.6,15.8],
  [-14.6,-28.5],[east,-28.5],[east,gate-half]].map(p=>courtPoint(...p))
export const courtPath=[courtPoint(east-1,gate),courtPoint(35.1,gate)]

export function courtFence(k,world){
  const steel=0x12604f,cap=0x2b9476,high=4.2
  const post=([x,z],r=.065)=>{
    k.stamp('cylinder',steel,x,high/2,z,r,high,r)
    k.stamp('cylinder',cap,x,high+.035,z,r*1.2,.08,r*1.2)
    k.stamp('cylinder',0x9baea5,x,.12,z,r*1.7,.24,r*1.7)
  }
  function panel(a,b,h,n){
    const [x,z]=a,dx=b[0]-x,dz=b[1]-z
    const width=Math.hypot(dx,dz)/n,angle=Math.atan2(-dz,dx)
    world.wall(a,b,h)
    for(const y of [.16,h/2,h-.07])k.strip(steel,a,b,y,.062,.068)
    for(let i=0;i<n;i++){
      const t=(i+.5)/n
      k.stamp('chainLink',0x226c59,x+dx*t,h/2+.045,z+dz*t,width,h-.21,1,angle,false)
      if(i>0)post([x+dx*i/n,z+dz*i/n])
    }
  }
  for(let i=1;i<fenceLine.length;i++){
    const a=fenceLine[i-1],b=fenceLine[i]
    panel(a,b,high,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.8))
    post(a,i===1?.113:.079)
  }
  post(fenceLine.at(-1),.113)
  const facing=courtAngle+Math.PI/2
  const [x,z]=courtPoint(east,gate)
  k.box(steel,x,3.25,z,half*2,.57,.18,facing)
  world.wall(fenceLine[0],fenceLine.at(-1),3.54,2.965)
  for(const side of [-1,1]){
    const [u,v]=courtPoint(east+.105*side,gate)
    k.label('篮 球 场',u,3.25,v,2.36,.43,facing+(side<0?Math.PI:0))
    const a=courtPoint(east,gate+side*half)
    const b=courtPoint(east+1.52,gate+side*(half+.54))
    panel(a,b,2.65,1)
    k.stamp('cylinder',steel,b[0],1.34,b[1],.046,2.68,.046)
    k.stamp('cylinder',0xf9bb4e,b[0],1.19,b[1],.056,.36,.056)
  }
  k.strip(0xe1d8c5,...courtPath,.014,3.24,.035)
  k.strip(0x379285,fenceLine[0],fenceLine.at(-1),.035,.26,.021)
}
