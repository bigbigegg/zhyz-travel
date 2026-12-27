import {confuciusSquare} from './square.js'
import {courtAngle,courtCenters,courtFence} from './courts.js'
import {libraryHill,climb,roadEdge} from './hill.js'
import {map,square,northGate,gateAngle,trackCenter,pondBanks,fieldBridge,courtHall} from './layout.js'
import {paving,rng} from './draw.js'
const pi=Math.PI
export function ground(k,world,tiles=paving()){
  const {surface,box,stamp,strip,beam,ring}=k,rand=rng(89)
  const onHill=libraryHill(surface)
  const walk=(points,width,mat,y)=>{
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i],angle=Math.atan2(v-z,u-x)
      const dx=width*.5*Math.sin(angle),dz=width*.5*Math.cos(angle)
      const quad=[[x+dx,z-dz],[x-dx,z+dz],[u-dx,v+dz],[u+dx,v-dz]]
      surface(quad,mat,y)
      onHill(quad,mat,y)
      if(x>0&&z>-45){
        onHill(Array.from({length:20},(_,j)=>[x+width*.5*Math.cos(j*pi/10),z+width*.5*Math.sin(j*pi/10)]),mat,y-.002)
      }
      stamp('disc',mat===tiles?0xdcd7cb:mat,x,y-.023,z,width*.5,.042,width*.5,0,false)
    }
  }
  box(0x80ba70,0,-.34,0,1500,.5,1500,0,false)
  surface(map.boundary,0x9dcc74,-.035)
  for(const [i,r] of map.roads.entries()){
    if(i===2)continue
    walk(r.points,r.width+1.3,0xeedbbf,-.026)
    walk(r.points,r.width,i===0?tiles:r.width>5?0xadb6b4:0xe3d8c5,-.019)
  }
  for(const [p,w] of [
    [[[-11,-29],[-40,-24],[-69,-31],[-79,-30]],5],
    [[[7,14],[-16,26],[-43,21],[-42,-21]],4],
    [[[21,16],[42,30],[56,31]],8],
    [[[28,10],[32,1],[50,-6]],6],
    [[[-42,57],[-68,61],[-81,56]],5],
    [[[17,40],[13,70],[37,92],[39,129],[65,140]],4],
    [[[50,-5],[51,-21]],5],
    [[[23,47],[24,68],[40.5,79]],5],
    [[[59.8,118.7],[68,111],[70,104]],5]
  ])walk(p,w,tiles,-.011)
  // Paved approaches through gaps between the columns and parking bays.
  walk([[71.3,71.9],[69.5,56]],4.5,0xadb6b4,-.009)
  walk([[86,35.4],[79.5,23.4]],3.2,tiles,-.009)
  walk([[142,43.8],[136,27.6]],3.2,tiles,-.009)
  for(const {points,kind} of map.buildings){
    if(kind==='arc'||kind==='bridge')surface(points,tiles,-.006)
    else surface(points,0xbdb9ae,-.007)
  }
  surface(map.plaza,tiles,.007)
  for(const side of [-1,1])for(let i=1;i<climb.length;i++){
    const a=side*3.27,b=side*3.37
    onHill([roadEdge(i-1,a),roadEdge(i,a),roadEdge(i,b),roadEdge(i-1,b)],0xfffae9,.006)
  }
  surface([[-12,-31],[6,-38],[19,-35],[36,-23],[42,-14],[41,12],[30,22],[18,26],[7,17],[-13,10],[-12,-6]],tiles,.003)
  const circle=(x,z,r,n=96)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*pi/n),z+r*Math.sin(i*2*pi/n)])
  surface(circle(1.9,-.2,15.8),tiles,.01)
  for(const [r,w,c] of [[15.75,.38,0xb09074],[15,.11,0xcfad87],[10.1,.3,0xe6b86c],[9.6,.09,0xb19c7d]])ring(1.9,-.2,r,w,c,.024)
  for(const r of [24,24.7,31])ring(5,-4,r,.17,0xc19576,.019,-1.89,.98)
  confuciusSquare(k,world,tiles)
  const drive=(d,u=0)=>[square.x-d*Math.sin(gateAngle)+u*Math.cos(gateAngle),square.z-d*Math.cos(gateAngle)-u*Math.sin(gateAngle)]
  const gateDist=Math.hypot(northGate.x-square.x,northGate.z-square.z)
  strip(0x535e6c,drive(11.6),drive(gateDist),.029,7,.015)
  for(const side of [-1,1])strip(0xedeff1,drive(12,side*3.34),drive(gateDist,side*3.34),.042,.09,.008)
  for(let d=12.7;d<gateDist-2;d+=4.25)strip(0xffce58,drive(d),drive(d+2),.044,.17,.009)
  surface(map.pond,0x51bcbc,.025)
  for(const [a,d] of pondBanks){
    strip(0xe4e2cc,a,d,.155,.33,.32,true)
    strip(0x79553a,a,d,.83,.103,.11)
    stamp('cylinder',0x956646,a[0],.54,a[1],.126,1.07,.126)
  }
  const {west,east,z:crossing,width}=fieldBridge
  box(0xdad4c7,(west+east)/2,.025,crossing,east-west,.09,width)
  for(const s of [-1,1]){
    const z=crossing+s*width/2
    for(const y of [.27,.67,1.02])box(0xf3eee2,(west+east)/2,y,z,east-west,.12,.16)
    for(let x=west;x<=east;x+=2)box(0xeee9dc,x,.57,z,.24,1.14,.24)
  }
  for(const b of map.buildings.filter(courtHall))surface(b.points,0x508c82,.028)
  for(const [x,u] of [[-79,-71.5],[-45,-40],[-26,-22],[-12,-8]])
    strip(0xdad4c7,[x,crossing],[u,crossing],.036,width,.018)
  for(let i=0;i<140;i++){
    const t=rand()*2.48+.66,r=18+rand()*3
    const x=1+Math.cos(t)*r,z=-1+Math.sin(t)*r
    if(x<-.3)box(0x9de0d1,x,.034,z,.32+rand()*.26,.005,.067,0,false)
  }
  const white=0xfaf4e3
  // The real west field is just under 180 m end to end.
  const {x:fieldX,z:fieldZ}=trackCenter
  function stadium(r,y,c){
    const path=[]
    for(const s of [-1,1])for(let i=0;i<=60;i++){
      let t=pi*i/60
      path.push([fieldX+s*r*Math.cos(t),fieldZ+s*(43.2+r*Math.sin(t))])
    }
    surface(path,c,y)
  }
  stadium(46,.013,0xca6349)
  for(let i=0;i<=8;i++){
    const r=45.6-1.17*i
    for(const s of [-1,1]){
      ring(fieldX,fieldZ+s*43.2,r,.075,white,.036,s===1?0:pi,s===1?pi:2*pi,48)
      box(white,fieldX+s*(r-.035),.035,fieldZ,.075,.01,86.5,0,false)
    }
  }
  stadium(36,.021,0x4aa583)
  for(let i=0;i<16;i++)box(i%2?0x6eb955:0x78c15e,fieldX,.025,fieldZ-53.6+6.7*(i+.5),68,.01,6.7,0,false)
  function outline(x,z,w,d){
    for(const s of [-1,1]){
      box(white,x+s*w/2,.044,z,.13,.015,d,0,false)
      box(white,x,.044,z+s*d/2,w,.015,.13,0,false)
    }
  }
  outline(fieldX,fieldZ,68,107.2)
  box(white,fieldX,.044,fieldZ,68,.013,.13,0,false)
  ring(fieldX,fieldZ,9.15,.14,white,.05)
  for(const s of [-1,1]){
    const z=fieldZ+s*53.6
    outline(fieldX,z-s*8.25,40.3,16.5)
    outline(fieldX,z-s*2.75,18.3,5.5)
    for(const end of [-1,1]){
      const x=fieldX+end*3.66
      box(white,x,1.24,z,.14,2.48,.14);world.post(x,z,.08,2.44)
      beam(white,[x,2.45,z],[x,0,z+s*1.85],.06)
    }
    box(white,fieldX,2.47,z,7.46,.14,.14)
    for(let j=0;j<=26;j++){
      const x=fieldX-3.66+j*7.32/26
      beam(0xefe6d4,[x,2.44,z],[x,0,z+s*1.85],.014,.014,false)
    }
    for(let j=0;j<10;j++)box(0xefe6d4,fieldX,j*.244,z+s*1.85*(1-j/10),7.3,.023,.023,0,false)
    for(const x of [-156.8,-85.8]){
      stamp('cylinder',0x536477,x,10,z,.155,20,.155)
      box(0x415661,x,20,z,4,2,.37)
      for(const e of [-1,1])for(let i=0;i<5;i++)box(white,x-1.6+i*.8,20+e*.43,z-s*.22,.67,.72,.12)
    }
  }
  courtFence(k,world)
  function basketball(cx,cz,angle,length=30.9,breadth=14.5){
    const sx=length/30.9,sz=breadth/14.5
    const at=(x,z)=>[cx+Math.cos(angle)*x*sx+Math.sin(angle)*z*sz,cz-Math.sin(angle)*x*sx+Math.cos(angle)*z*sz]
    const tile=(x,z,w,d,c,y)=>{const [u,v]=at(x,z);box(c,u,y,v,w*sx,.012,d*sz,angle,false)}
    tile(0,0,30.9,14.5,0x3a9083,.046)
    tile(0,0,27,13.2,0xda8160,.054)
    tile(0,0,.09,13.2,white,.065)
    ring(cx,cz,1.75*sz,.082,white,.073,0,2*pi,32)
    for(const s of [-1,1]){
      tile(s*11,0,5,4.6,0x49aaa3,.063)
      tile(s*13.5,0,.1,13.2,white,.075);tile(0,6.6*s,27,.1,white,.075)
      ring(...at(8.6*s,0),1.75*sz,.08,white,.078,0,2*pi,32)
      const start=(s>0?pi:0)-angle-pi/2
      ring(...at(12*s,0),6*sz,.08,white,.078,start,start+pi,36)
      for(const side of [-1,1])tile(12.75*s,side*6,1.5,.08,white,.078)
      const [x,z]=at(s*14.4,0),[u,v]=at(s*12.4,0)
      beam(0x287672,[x,0,z],[x,3.2,z],.111);beam(0x287672,[x,3.2,z],[u,3.6,v],.094)
      world.post(x,z,.13,3)
      box(white,u,3.62,v,.14,1.12,1.86,angle)
      const [rimX,rimZ]=at(s*(12.4-.4/sx),0)
      ring(rimX,rimZ,.26,.064,0xc54c25,3.08,0,pi*2,26)
      for(let j=0;j<10;j++){
        const t=pi*j/5,dx=Math.cos(t),dz=Math.sin(t)
        beam(white,[rimX+dx*.226,3.08,rimZ+dz*.226],[rimX+dx*.16,2.67,rimZ+dz*.16],.013)
      }
    }
  }
  for(const [i,points] of map.courts.entries()){
    const center=courtCenters[i]??points.reduce(([x,z],p)=>[x+p[0]/points.length,z+p[1]/points.length],[0,0])
    basketball(...center,i<courtCenters.length?courtAngle:0)
  }
  basketball(-32.8,-.45,pi/2,24,11.6)
  basketball(-24,21.6,-.72,18,9)
  for(const z of [-19,-3.8,14.7,30.5,46.3])basketball(-58.2,z,0,24.6,14)
}
