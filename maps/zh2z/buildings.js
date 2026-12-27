import {map,segments,places,plazaSteps,arcadeHeight,courtHall,hallClearance,fieldBridge} from './layout.js'
import {buildNorthGate} from './gate.js'
import {buildingLevel,hillHeight,raisedKit,seniorBuilding,gradeTwo,gradeOne,openFloor} from './hill.js'
import {rng} from './draw.js'

// Only the plaza edge recedes on each rise. The arcade is a level landing.
function entranceSteps(k,world,outline){
  const edge=outline.slice(3,12)
  const normals=edge.slice(1).map(([x,z],i)=>{
    const dx=x-edge[i][0],dz=z-edge[i][1],length=Math.hypot(dx,dz)
    return [-dz/length,dx/length]
  })
  // Intersect consecutive offset edges so adjoining treads meet without gaps.
  const offset=edge.map(([x,z],i)=>{
    const a=normals[i-1]??normals[0],b=normals[i]??a
    const scale=1+a[0]*b[0]+a[1]*b[1]
    return d=>[x+d*(a[0]+b[0])/scale,z+d*(a[1]+b[1])/scale]
  })
  const {count,rise,run,landingAt,landingDepth}=plazaSteps
  // The landing replaces the tenth tread without adding a twenty-first rise.
  const topEdge=1.1
  const distance=i=>topEdge+(count-1-i)*run+(i<landingAt?landingDepth-run:0)
  const back=offset.map(at=>at(-9.5))
  for(let i=0;i<count;i++){
    const front=offset.map(at=>at(distance(i)))
    const footprint=[...front,...back.slice().reverse()],top=(i+1)*rise
    k.surface(footprint,i+1===landingAt?0xe7c6a7:0xd5a492,i*rise,rise)
    world.addStep(footprint,top)
    for(let j=1;j<front.length;j++){
      k.strip(0xb47b69,front[j-1],front[j],top-rise/2,.024,rise)
      k.strip(0xe8c1aa,front[j-1],front[j],top+.004,.064,.009)
    }
  }
  // Blend the outside paving into the lower campus grade beyond the arcade.
  const transition=5.25
  const end=offset.map(at=>at(-9.5-transition))
  for(let j=0;j<normals.length;j++){
    const [x,z]=back[j],[nx,nz]=normals[j]
    const height=(u,v)=>count*rise*Math.max(0,Math.min(1,1+((u-x)*nx+(v-z)*nz)/transition))
    const paving=[back[j],back[j+1],end[j+1],end[j]]
    k.surface(paving,0xe0d9cc,height)
    world.addStep(paving,height)
  }
  // Keep the landing clear across the inner lanes.
  for(const j of [0,2,6,8]){
    const at=offset[j]
    const outer=j===0||j===8
    if(outer)world.wall(at(topEdge),at(-9.5),count*rise)
    for(let i=0;i<count;i++){
      if(!outer&&i+1===landingAt)continue
      const a=at(distance(i)),b=at(distance(i+1)),y=(i+1)*rise
      world.wall(a,b,y+.65)
      k.strip(0xd8d4c8,a,b,y+.1,1.04,.29,true)
      const n=i+1===landingAt?Math.ceil(landingDepth/run):1
      for(let m=0;m<n;m++){
        const t=(m+.5)/n
        k.stamp('crown',i%2?0x47783e:0x568b43,a[0]+t*(b[0]-a[0]),y+.36,a[1]+t*(b[1]-a[1]),.59,.29,.5)
      }
    }
  }
}

// Faceted stair tower at the south end of the curved wing.
function observatory({stamp,box,label,beam},world,H){
  const x=26,z=15.8,r=3.65,wall=0xe9edf1,frame=0x344254
  const [,px,pz]=places[0],front=Math.atan2(px-x,pz-z)
  const drum=(color,y,radius,h)=>stamp('disc',color,x,y,z,radius,h,radius)
  world.post(x,z,r+.16,H+4.7)
  drum(wall,H/2,r-.15,H)
  for(let i=0;i<12;i++){
    const a=front+i*Math.PI/6,s=Math.sin(a),c=Math.cos(a)
    const at=(y,d)=>[x+s*d,y,z+c*d]
    box(wall,...at(H/2,r-.13),1.97,H,.28,a)
    if(!i){
      label('让勤奋成为二中人的习惯',...at(H/2,r+.035),1.68,H-1.4,a,'#272535','','KaiTi',800,true)
      continue
    }
    box(frame,...at(H/2,r+.025),1.15,H-1,.07,a)
    for(let j=0;j<10;j++){
      const h=(H-1.1)/10
      stamp('window',j%3?0x748ca1:0x92abbb,...at(.55+(j+.5)*h,r+.07),1.01,h-.085,.04,a,false)
    }
  }
  drum(0xc7d0da,H+.08,4.23,.36)
  drum(0x80a4ab,H+.78,4.05,1.1)
  for(let i=0;i<40;i++){
    const a=i*Math.PI/20
    box(wall,x+4.06*Math.sin(a),H+.78,z+4.06*Math.cos(a),.085,1.12,.1,a)
  }
  drum(wall,H+1.4,4.22,.25)
  drum(0xc6cfd7,H+1.68,3.48,.38)
  stamp('dome',0xf1f3f6,x,H+1.83,z,3.37,2.94,3.37)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    const pt=t=>[x+3.38*Math.cos(t)*Math.sin(a),H+1.83+2.95*Math.sin(t),z+3.38*Math.cos(t)*Math.cos(a)]
    for(let j=0;j<10;j++)beam(0xabb8c3,pt(j*Math.PI/20),pt((j+1)*Math.PI/20),.026)
  }
}

// North-facing curtain wall between the pond and the central path.
function glassFront({box,stamp,label},world,H){
  const wall=0xe7eaee,frame=0x293f51,z=23.54
  box(wall,-2,H/2,z,14.4,H,.94)
  box(wall,3.64,H/2+.43,z-.39,3.1,H+.86,.92)
  world.wall([-9.2,z-.47],[5.2,z-.47],H)
  world.wall([2.09,z-.85],[5.19,z-.85],H+.86)
  label('做一个有高度责任感的人',3.64,H/2+.48,z-.88,1.46,H-1,Math.PI,'#791f2c','','KaiTi',800,true)
  box(frame,-3.51,H/2+.26,z-.56,10.78,H-1.46,.22)
  const glass=[0x7696ab,0x91aabd,0x668598,0x869fb6,0x58768b]
  const w=10.7/9,h=(H-1.55)/8
  for(let i=0;i<9;i++)for(let j=0;j<8;j++){
    const u=-3.51+(i-4)*w,y=H/2+.26+(j-3.5)*h
    stamp((i+j)%4?'box':'window',glass[(i*i+3*j+j*i)%5],u,y,z-.7,w-.069,h-.083,.075,0,false)
    if(j%2)box(frame,u,y+.24*h,z-.75,w,.041,.034,0,false)
  }
}

// Follow the inward curve from left to right as seen from the square.
function courtFacade({box,stamp,label},p,H){
  const path=p.slice(1,11).reverse(),base=hallClearance
  const spans=path.slice(1).map(([x,z],i)=>Math.hypot(x-path[i][0],z-path[i][1]))
  const motto='现代化、开放式、高质量、有特色'
  const total=spans.reduce((a,b)=>a+b,0),pitch=1.64
  let distance=0
  for(const [i,len] of spans.entries()){
    const [x,z]=path[i],dx=(path[i+1][0]-x)/len,dz=(path[i+1][1]-z)/len
    const angle=Math.atan2(-dz,dx)
    const at=(u,y,v)=>[x+u*dx-v*dz,y,z+u*dz+v*dx]
    const panel=(c,u,y,v,w,h,d)=>box(c,...at(u,y,v),w,h,d,angle,false)
    const white=0xe8ebed,frame=0x243444,mid=len/2
    const n=Math.round(len/2.2),bay=len/n,storey=(H-base)/3
    panel(frame,mid,(H+base)/2,.09,len+.12,H-base,.2)
    for(let j=0;j<n;j++){
      const u=bay*(j+.5)
      for(let f=0;f<3;f++){
        const y=base+storey*(f+.5)
        stamp('window',[0x435869,0x526b7c,0x708698][(f+j+i)%3],...at(u,y,.22),bay-.16,storey-.44,.1,angle,false)
        panel(frame,u,y,.3,.075,storey,.09)
        for(const t of [-.77,.77])panel(frame,u,y+t,.3,bay,.07,.09)
      }
      panel(white,j*bay,(base+H)/2,.36,.19,H-base,.32)
    }
    for(let f=0;f<=3;f++)panel(white,mid,base+f*storey,.38,len+.24,.32,.37)
    panel(0xc5cdd2,mid,base-.19,.18,len+.28,.52,.94)
    panel(white,mid,base+storey,.62,len+.38,1.54,.28)
    for(let j=0;j<motto.length;j++){
      const u=(total-(motto.length-1)*pitch)/2+j*pitch-distance
      if(u>=0&&u<len)label(motto[j],...at(u,base+storey,.84),1.54,1.54,angle,'#b21c22','','Microsoft YaHei',900)
    }
    // Open roof trellis and recessed planting strip.
    panel(0x526e48,mid,H+.87,-1.25,len+.1,.64,1.22)
    panel(white,mid,H+2.56,-.34,len+.18,.39,.56)
    panel(white,mid,H+2.56,-3.5,len+.85,.39,.52)
    panel(white,mid,H+1.5,-.42,.26,2.1,.32)
    for(let j=0;j<n;j++)panel(white,j*bay,H+2.52,-1.92,.23,.34,3.85)
    distance+=len
  }
}

// Two parking spaces per column span, leaving the courtyard side open.
function parking(k,world,elevation){
  const [,a,b]=seniorBuilding.points
  const length=Math.hypot(b[0]-a[0],b[1]-a[1])
  const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length,angle=Math.atan2(-dz,dx)
  const at=(u,v)=>[a[0]+u*dx+v*dz,a[1]+u*dz-v*dx]
  const part=(color,u,v,y,w,h,d)=>{
    const [x,z]=at(u,v)
    k.box(color,x,y+elevation,z,w,h,d,angle,false)
  }
  k.surface(seniorBuilding.points,0x777f82,elevation+.008)
  const spaces=2*Math.round(length/6),bay=length/spaces
  for(let i=2;i<=spaces-2;i++)part(0xfff9de,i*bay,3,.02,.085,.015,4.9)
  part(0xfff9de,length/2,.55,.02,length-4*bay,.015,.09)
  for(let i=6;i<length;i+=6)part(0xffd067,i,8.3,.02,2,.015,.12)
  for(const i of [3,4,8,14,21,24,25,31]){
    const u=(i+.5)*bay,color=[0xe5e7e6,0x46728d,0x39434d,0xb7c5cb][i%4]
    part(color,u,3,.64,1.83,.78,4.28)
    part(0x344756,u,2.85,1.21,1.65,.46,2.56)
    part(color,u,2.85,1.47,1.68,.09,2.55)
    for(const s of [-1,1]){
      part(0xfff3cc,u+s*.58,5.15,.75,.45,.17,.05)
      part(0xc63228,u+s*.58,.85,.75,.45,.17,.05)
      for(const v of [1.6,4.4]){
        const [x,z]=at(u+s*.85,v)
        k.stamp('cylinder',0x242930,x,elevation+.32,z,.32,.22,.32,angle,false,Math.PI/2)
      }
    }
    const outline=[at(u-.93,.85),at(u+.93,.85),at(u+.93,5.15),at(u-.93,5.15)]
    for(const [a,b] of segments(outline))world.wall(a,b,elevation+1.52)
  }
}

export function architecture(k,world){
  const {box}=k,rand=rng(451)
  const chalk=0xfff6e5
  for(const b of map.buildings){
    const {kind,points:p,floors}=b
    const garage=b===seniorBuilding
    const name=garage?'高三楼':gradeTwo.includes(b)?'高二楼':b===gradeOne?'高一楼':b.name
    const elevation=buildingLevel(b)
    const {box,stamp,surface,label}=raisedKit(k,elevation)
    if(elevation&&kind!=='bridge')k.surface(p,0xabb4ac,-.04,elevation+.04)
    if(garage)parking(k,world,elevation)
    const hall=courtHall(b),curved=kind==='arc',raised=kind==='bridge'||curved||openFloor(b)||hall
    const sports=kind==='stadium'||kind==='gym'
    const storey=curved?3.18:sports?4.45:3.44
    const base=hall?hallClearance:curved?arcadeHeight:raised?storey:0
    const H=base+storey*(floors-Number(raised))
    const plaza=curved||kind==='pond'||kind==='gym'
    const chalk=plaza?0xe3e7ed:0xfff6e5,porcelain=plaza?0xf4f6f9:0xfffdf4
    const warm=plaza?0xcbd2da:0xf2d6ab,tile=plaza?0xb8c1cf:0xc86c4c,blue=plaza?0x253748:0x416577
    const shell=plaza?0xd9dfe6:kind==='hall'?0xda9c77:0xf6e6ce
    surface(p,shell,base,H-base)
    surface(p,porcelain,H,.46)
    surface(p,0xb5c4c6,H+.46,.09)
    const edges=segments(p)
    const flip=edges.reduce((a,[u,v])=>a+u[0]*v[1]-u[1]*v[0],0)>0
    for(let idx=0;idx<edges.length;idx++){
      const [a,d]=flip?[edges[idx][1],edges[idx][0]]:edges[idx]
      const length=Math.hypot(d[0]-a[0],d[1]-a[1])
      if(length<.08)continue
      const dx=(d[0]-a[0])/length,dz=(d[1]-a[1])/length,angle=Math.atan2(-dz,dx)
      const at=(u,y,offset)=>[a[0]+u*dx-offset*dz,y,a[1]+u*dz+offset*dx]
      const part=(c,u,y,offset,w,h,t,shadow=false)=>box(c,...at(u,y,offset),w,h,t,angle,shadow)
      const mid=length/2
      const front=curved&&idx<12
      const long=length>22
      const gallery=long&&!sports&&kind==='block'&&dz<.5&&dx<0
      const wide=front?.87:.38
      part(porcelain,mid,H+.26,.11,length+.28,.58,wide*2,true)
      part(plaza?0x687888:0x77a3a3,mid,H-.08,.06,length+.1,.18,wide*1.4)
      if(kind==='pond' && (idx===10||idx===11))continue
      if(raised){
        const n=openFloor(b)&&length<15?1:Math.max(1,Math.round(length/6))
        for(let j=0;j<n;j++){
          // Keep the bridge supports clear of the cross street.
          const inset=kind==='bridge'&&name==='中庭'&&j===0&&a[1]>36&&a[1]<40?3.5:0
          const [x,,z]=at(j*length/n+inset,0,-.4)
          if(hall&&Math.abs(z-fieldBridge.z)<fieldBridge.width/2+.42)continue
          const foot=curved?0:hillHeight(x,z)-elevation
          stamp('cylinder',chalk,x,(base+foot)/2,z,.37,base-foot,.37)
          stamp('cylinder',0x8a988f,x,foot+.27,z,.43,.54,.43)
          stamp('cylinder',warm,x,base-.23,z,.52,.46,.52)
          world.post(x,z,.42,base+elevation)
        }
      } else part(0x929a94,mid,.24,.06,length,.48,.18)
      if(kind==='pond'&&idx>=1&&idx<=9)continue
      const n=Math.max(1,Math.round(length/(sports?4.6:3.65))),bay=length/n
      if(garage?(idx===0||idx===5):openFloor(b)&&long){
        part(0x226169,mid,base+.24,.45,5.9,.86,.21,true)
        label(name,...at(mid,base+.24,.57),5.4,.74,angle)
      }
      if(garage&&(idx===0||idx===5)){
        label('P  停车区',...at(mid,base-.48,.18),3.2,.55,angle)
        part(0x315e89,mid,base-.48,.08,3.45,.62,.16)
      }
      const lobby=(kind==='library'&&idx===1)||(name==='学生饭堂'&&idx===21)
      const entrance=lobby||long&&!raised
      // A downhill entrance can be one level below the uphill foundation.
      const [doorX,,doorZ]=at(mid,0,.18)
      const sill=entrance?hillHeight(doorX,doorZ)-elevation:0
      for(let f=raised?1:0;f<floors;f++){
        const y=base+(f-Number(raised))*storey
        const glassH=curved?2.24:sports?3.28:1.95
        const cy=y+storey*.55
        if(front||long||kind==='pond'||kind==='library'){
          part(chalk,mid,y+.26,.12,length+.24,.56,wide*1.65,true)
          part(0x95a7a6,mid,y+.62,.11,length+.12,.09,wide*1.52)
        }
        if(length<1.1)continue
        for(let j=0;j<n;j++){
          const u=(j+.5)*bay
          const door=entrance&&f===0&&Math.abs(u-mid)<3.4
          const gw=bay*(curved?.965:sports?.68:long?.8:.67)
          const glass=plaza?[0x547085,0x668399,0x7893a7,0x466078]:[0x477383,0x65949d,0x538497,0x365b70]
          const pane=glass[Math.floor(rand()*glass.length)]
          const h=door?2.9:glassH,center=door?sill+1.45:cy
          part(blue,u,center,.052,gw+.14,h+.13,.108)
          const lit=(f>0&&(idx+j*7+f*5)%5<2)||door
          stamp(lit?'window':'box',pane,...at(u,center,.135),gw,h,.075,angle,false)
          part(plaza?0x91a9bc:0x8ec8cf,u,center+h*.337,.18,gw,h*.29,.025)
          part(0x355466,u,center+h*.19,.207,gw,.065,.044)
          part(plaza?blue:0xd5e7dd,u,center,.211,.062,h,.056)
          if(door){
            for(const s of [-1,1])part(warm,u+s*.15,sill+1.25,.24,.055,.68,.05)
          }
          if(front||sports){
            part(porcelain,u-bay*.5,y+storey/2,.24,sports?.56:.23,storey,.55,true)
            for(const s of [-1,1])part(blue,u+s*gw*.25,center,.198,.05,h,.035)
          }
          if(!curved && j%4===0&&long&&!sports){
            part(tile,u-bay*.5,y+storey/2,.14,.48,storey,.32,true)
          }
        }
        if(gallery && f>0){
          part(porcelain,mid,y+.18,.8,length,.35,1.95,true)
          part(0xc0d2c8,mid,y+.69,1.68,length,.71,.13)
          part(0x43878d,mid,y+1.15,1.68,length,.09,.17)
          for(let j=0;j<=n;j+=2)part(chalk,bay*j,y+1.7,1.56,.3,3.45,.32,true)
        }
      }
      if(entrance) {
        part(0xf9efda,mid,sill+3.16,1.15,8.8,.42,2.6,true)
        part(0x226169,mid,sill+3.24,2.5,8.9,.79,.21,true)
        if(name)label(name,...at(mid,sill+3.23,2.62),5.8,.77,angle)
        if(lobby){
          for(const s of [-1,1]){
            const [x,,z]=at(mid+3.48*s,0,2.04)
            const foot=hillHeight(x,z)-elevation
            stamp('cylinder',porcelain,x,(foot+sill+3.1)/2,z,.186,sill+3.1-foot,.186)
            world.post(x,z,.2,sill+3.23+elevation)
          }
        }
      }
      if(long) for(let j=4;j<length;j+=14) {
        part(0xd5d9d0,j,H+.96,-2.7,3,1,1.9,true)
        part(0x889999,j,H+1,-1.7,2.42,.58,.05)
      }
    }
    if(curved){
      observatory(k,world,H)
      entranceSteps(k,world,p)
      // A broad entrance canopy wrapping around the pilotis.
      for(const [a,d] of edges.slice(3,9)){
        const dx=d[0]-a[0],dz=d[1]-a[1],len=Math.hypot(dx,dz),ang=Math.atan2(-dz,dx)
        for(const [off,w,c,y,h] of [[1.3,3.35,porcelain,base+.2,.45],[2.85,.23,tile,base+.22,.31]]){
          box(c,(a[0]+d[0])/2-dz/len*off,y,(a[1]+d[1])/2+dx/len*off,len+.23,h,w,ang)
        }
      }
    }
    if(kind==='pond'){
      glassFront(k,world,H)
      courtFacade(k,p,H)
    }
    if(kind==='library'){
      stamp('cylinder',0xeff5ef,48,H+1,82,4.9,1.2,4.9)
      stamp('ball',0x80b7ba,48,H+1.58,82,4.78,3.45,4.78)
    }
  }
  buildNorthGate(k,world)
  for(const [a,d] of segments(map.boundary)){
    const n=Math.ceil(Math.hypot(a[0]-d[0],a[1]-d[1])/5)
    for(let i=0;i<n;i++){
      const x=a[0]+(d[0]-a[0])*i/n,z=a[1]+(d[1]-a[1])*i/n
      if(Math.hypot(x+51,z+116)<7)continue
      const ex=x+(d[0]-a[0])/n,ez=z+(d[1]-a[1])/n
      const start=hillHeight(x,z),end=hillHeight(ex,ez),mid=(start+end)/2
      k.strip(0xede1c9,[x,z],[ex,ez],mid+.47,.32,.95+Math.abs(end-start),true)
      k.beam(0x34676a,[x,start+1.27,z],[ex,end+1.27,ez],.075)
      box(chalk,x,start+.76,z,.48,1.53,.48)
    }
  }
}
