import {map,segments} from './layout.js'
import {rng} from './draw.js'

export function architecture(k,world){
  const {box,stamp,surface,label}=k,rand=rng(451)
  const chalk=0xfff6e5, porcelain=0xfffdf4, warm=0xf2d6ab, tile=0xc86c4c, blue=0x416577
  for(const b of map.buildings){
    const {kind,points:p,floors,name}=b
    const curved=kind==='arc',raised=kind==='bridge'||curved
    const sports=kind==='stadium'||kind==='gym'
    const storey=curved?3.18:sports?4.45:3.44
    const H=storey*floors,base=raised?storey:0
    const shell=curved?0x6399a9:kind==='hall'?0xda9c77:kind==='pond'?0xffeac9:0xf6e6ce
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
      part(front?0xb9784a:0x77a3a3,mid,H-.08,.06,length+.1,.18,wide*1.4)
      if(raised){
        const n=Math.max(1,Math.round(length/6))
        for(let j=0;j<n;j++){
          const [x,,z]=at(j*length/n,0,-.4)
          stamp('cylinder',chalk,x,storey/2,z,.37,storey,.37)
          stamp('cylinder',0x8a988f,x,.27,z,.43,.54,.43)
          stamp('cylinder',warm,x,storey-.23,z,.52,.46,.52)
          world.post(x,z,.42,storey)
        }
      } else part(0x929a94,mid,.24,.06,length,.48,.18)
      const n=Math.max(1,Math.round(length/(sports?4.6:3.65))),bay=length/n
      const lobby=(kind==='library'&&idx===1)||(name==='学生饭堂'&&idx===21)
      const entrance=lobby||long&&!raised
      for(let f=raised?1:0;f<floors;f++){
        const y=f*storey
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
          const glass=front?[0x3e8699,0x518fa2,0x4b8ca4]:[0x477383,0x65949d,0x538497,0x365b70]
          const pane=glass[Math.floor(rand()*glass.length)]
          const h=door?2.9:glassH,center=door?1.45:cy
          part(blue,u,center,.052,gw+.14,h+.13,.108)
          const lit=(f>0&&(idx+j*7+f*5)%5<2)||door
          stamp(lit?'window':'box',pane,...at(u,center,.135),gw,h,.075,angle,false)
          part(0x8ec8cf,u,center+h*.337,.18,gw,h*.29,.025)
          part(0x355466,u,center+h*.19,.207,gw,.065,.044)
          part(0xd5e7dd,u,center,.211,.062,h,.056)
          if(door){
            for(const s of [-1,1])part(warm,u+s*.15,1.25,.24,.055,.68,.05)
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
        part(0xf9efda,mid,3.16,1.15,8.8,.42,2.6,true)
        part(0x226169,mid,3.24,2.5,8.9,.79,.21,true)
        if(name)label(name,...at(mid,3.23,2.62),5.8,.77,angle)
        if(lobby){
          for(const s of [-1,1]){
            const [x,,z]=at(mid+3.48*s,0,2.04)
            stamp('cylinder',porcelain,x,1.55,z,.186,3.1,.186)
            world.post(x,z,.2,3.23)
          }
        }
      }
      if(long) for(let j=4;j<length;j+=14) {
        part(0xd5d9d0,j,H+.96,-2.7,3,1,1.9,true)
        part(0x889999,j,H+1,-1.7,2.42,.58,.05)
      }
    }
    if(curved){
      const chars=[...'珠海市第二中学']
      chars.forEach((s,i)=>{
        const z=-15.4+i*2.62
        const [a,d]=edges.slice(0,12).find(([a,d])=>a[1]<=z&&d[1]>=z)
        const face=a[0]+(d[0]-a[0])*(z-a[1])/(d[1]-a[1])
        const angle=Math.atan2(a[1]-d[1],d[0]-a[0])
        const x=face-.32
        box(0x7a7463,x,H+.86,z,.1,1.1,.09,angle)
        label(s,x-.13,H+1.53,z,2.62,2.73,angle,'#8e3927','','KaiTi')
        label(s,x-.17,H+1.59,z,2.62,2.73,angle,'#e44623','','KaiTi')
      })
      // A broad entrance canopy wrapping around the pilotis.
      for(const [a,d] of edges.slice(3,9)){
        const dx=d[0]-a[0],dz=d[1]-a[1],len=Math.hypot(dx,dz),ang=Math.atan2(-dz,dx)
        for(const [off,w,c,y,h] of [[1.3,3.35,porcelain,3.38,.45],[2.85,.23,tile,3.4,.31]]){
          box(c,(a[0]+d[0])/2-dz/len*off,y,(a[1]+d[1])/2+dx/len*off,len+.23,h,w,ang)
        }
      }
    }
    if(kind==='library'){
      stamp('cylinder',0xeff5ef,48,H+1,82,4.9,1.2,4.9)
      stamp('ball',0x80b7ba,48,H+1.58,82,4.78,3.45,4.78)
    }
  }
  // Northern gateway spans the entrance drive, perpendicular to its axis.
  const heading=.44
  const gate=(x,y,z)=>[-47.8+x*Math.cos(heading)+z*Math.sin(heading),y,-109.5-x*Math.sin(heading)+z*Math.cos(heading)]
  for(const side of [-1,1]){
    const [x,,z]=gate(5.8*side,0,0)
    box(0xbf694f,x,2.65,z,1.38,5.3,2.1,heading)
    box(chalk,x,4.95,z,1.94,.5,2.65,heading)
    world.post(x,z,1.12,5)
  }
  box(chalk,...gate(0,5.62,0),17.9,1.32,2.75,heading)
  box(0x277879,...gate(0,6.39,0),18.5,.24,3.15,heading)
  for(const s of [-1,1])label('珠 海 市 第 二 中 学',...gate(0,5.6,s*1.39),12.2,1.48,heading+(s<0?Math.PI:0),'#bb3924','','KaiTi')
  for(const [a,d] of segments(map.boundary)){
    const n=Math.ceil(Math.hypot(a[0]-d[0],a[1]-d[1])/5)
    for(let i=0;i<n;i++){
      const x=a[0]+(d[0]-a[0])*i/n,z=a[1]+(d[1]-a[1])*i/n
      if(Math.hypot(x+51,z+116)<7)continue
      const ex=x+(d[0]-a[0])/n,ez=z+(d[1]-a[1])/n
      k.strip(0xede1c9,[x,z],[ex,ez],.47,.32,.95,true)
      k.strip(0x34676a,[x,z],[ex,ez],1.27,.14,.12)
      box(chalk,x,.76,z,.48,1.53,.48)
    }
  }
}
