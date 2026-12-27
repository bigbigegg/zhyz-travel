import {northGate,gateAngle} from './layout.js'

// Looking into campus, positive u is to the left and d follows the avenue.
export function buildNorthGate(k,world){
  const c=Math.cos(gateAngle),s=Math.sin(gateAngle)
  const at=(u,y,d)=>[northGate.x+u*c+d*s,y,northGate.z-u*s+d*c]
  const plan=(u,d)=>{const [x,,z]=at(u,0,d);return [x,z]}
  const box=(color,u,y,d,w,h,l)=>k.box(color,...at(u,y,d),w,h,l,gateAngle)
  const rod=(color,a,b,r)=>k.beam(color,at(...a),at(...b),r)
  const wall=(a,b,h,base=0)=>world.wall(plan(...a),plan(...b),h,base)
  const mark=(a,b,width,color=0xedc275)=>k.strip(color,plan(...a),plan(...b),.069,width,.008)
  const stone=0xbabbb7,steel=0x798381,dark=0x303c42,gold=0xe5b84b

  // The vertical inscription faces arriving visitors, left of the badge.
  box(0x878d8d,7.46,3.5,2.62,4.25,7,1.4)
  for(let i=0;i<3;i++)for(let j=0;j<8;j++){
    box((i+j)%3?0xbfc1bf:stone,6.08+i*1.38,.4375+j*.875,1.89,1.366,.86,.096)
  }
  const inscription=(text,u,y,w,h,vertical=true)=>
    k.label(text,...at(u,y,1.81),w,h,gateAngle+Math.PI,'#f6cf65','',vertical?'KaiTi':'Arial',800,vertical,true)
  const nameY=4.06,step=.7,smallStep=.32
  inscription('珠海市第二中学',7.65,nameY,.88,7*step)
  // The fifth character 二 is one row below the centre of the name.
  inscription('李青鲜',8.43,nameY-step-smallStep,.4,3*smallStep)
  box(dark,9.73,3.28,2.7,.36,6.56,1.25)
  box(stone,10.08,3.64,2.71,.36,7.28,1.66)
  box(stone,6.47,1.87,4.37,5.26,3.74,3.95)
  box(0xd6d7d2,6.44,3.79,4.38,5.48,.19,4.14)
  box(dark,4.6,1.9,2.37,1.4,2.6,.15)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    box(0x52717b,4.27+i*.66,1.32+j*1.24,2.28,.59,1.14,.05)
  }
  for(let i=0;i<4;i++){
    box(dark,3.82,1.96,2.95+i*.91,.09,2.21,.91)
    box(0x5b7783,3.75,1.96,2.95+i*.91,.07,2.06,.83)
  }
  for(const d of [1.85,3.34])wall([5.33,d],[10.26,d],7.28)
  for(const u of [5.33,10.26])wall([u,1.85],[u,3.34],7.28)
  for(const d of [2.28,6.35])wall([3.74,d],[9.1,d],3.9)
  for(const u of [3.74,9.1])wall([u,2.28],[u,6.35],3.9)

  // Circular blue badge with a raised gold sweep.
  rod(0x264874,[6.48,5.99,1.83],[6.48,5.99,1.69],.51)
  const curve=t=>[6.48+.46*Math.cos(t),5.99+.376*Math.sin(t)-.13*Math.cos(t),1.65]
  for(let j=0;j<23;j++)rod(gold,curve(.56+j*.199),curve(.56+(j+1)*.199),.039)
  rod(gold,curve(.56+23*.199),[6.76,5.81,1.65],.039)
  inscription('ZHUHAI NO.2',6.48,5.25,1.34,.31,false)
  inscription('MIDDLE SCHOOL',6.48,4.93,1.48,.31,false)

  // A translucent barrel vault over the pedestrian lane, open at both ends.
  const u=2.25,r=1.44,y=2.48
  k.stamp('canopy',0x8fbbb5,...at(u,y,3.35),r,1.12,6.3,gateAngle,false)
  for(let j=0;j<=6;j++){
    const d=.2+j*1.05
    const arc=i=>[u+r*Math.cos(i*Math.PI/16),y+1.12*Math.sin(i*Math.PI/16),d]
    for(let i=0;i<16;i++)rod(steel,arc(i),arc(i+1),.045)
    for(const side of [-1,1]){
      const a=u+side*r
      if(j%2===0){
        rod(steel,[a,.06,d],[a,y,d],.054)
        world.post(...plan(a,d),.078,y)
      }
    }
  }
  for(const a of [u-r,u+r]){
    for(const h of [1.05,y])rod(steel,[a,h,.2],[a,h,6.5],.048)
    wall([a,.2],[a,6.5],1.1)
  }
  for(const d of [.2,6.5])wall([u-r,d],[u+r,d],3.63,y)
  for(const a of [1.55,2.95]){
    rod(steel,[a,.05,5.9],[a,.94,5.9],.067)
    rod(gold,[a,.79,5.9],[a,.9,5.9],.071)
    world.post(...plan(a,5.9),.08,.94)
  }

  // Clipped diagonal markings on the forecourt and a grated drain.
  box(0x626464,0,.024,-.65,11.4,.068,9.7)
  for(const sign of [-1,1])for(let b=-8;b<=8;b+=2){
    const a=Math.max(-5,-2.5-b),end=Math.min(5,3.5-b)
    if(end>a)mark([a*sign,a+b],[end*sign,end+b],.102)
  }
  for(const d of [-2.5,3.5])mark([-5,d],[5,d],.115)
  for(const a of [-5,5])mark([a,-2.5],[a,3.5],.115)
  box(dark,0,.063,-3.25,10.8,.014,.34)
  for(let j=-54;j<=54;j++)box(steel,j*.098,.074,-3.25,.027,.012,.34)

  // Retracted yellow barrier and striped cones leave the centre line free.
  for(const h of [.26,.99])rod(gold,[-5.1,h,2.2],[-1.58,h,2.2],.044)
  for(let i=0;i<=12;i++){
    const a=-5.08+i*.29
    rod(gold,[a,.14,2.2],[a,1.06,2.2],.023)
    if(i%4===0)box(dark,a,.13,2.2,.14,.16,.28)
  }
  wall([-5.1,2.2],[-1.58,2.2],1.06)
  for(const side of [-1,1]){
    const path=side===1?[[4.86,-1.86],[4.43,-.8],[4.02,.28]]:[[-3.66,-1.84],[-2.84,-.61],[-2.03,.62]]
    for(const [i,[a,d]] of path.entries()){
      box(dark,a,.1,d,.41,.085,.41)
      for(let j=0;j<4;j++){
        const radius=.158*.69**j
        k.stamp('cone',j%2?0xf1eee5:0xd74955,...at(a,.21+j*.139,d),radius,.15,radius)
      }
      k.stamp('ball',dark,...at(a,.72,d),.056,.068,.056)
      if(i){
        const [b,e]=path[i-1],mid=[(a+b)/2,.5,(d+e)/2]
        rod(dark,[b,.7,e],mid,.012);rod(dark,mid,[a,.7,d],.012)
        wall([a,d],[b,e],.76)
      }
    }
  }
  for(const [a,d,w] of [[7.88,1.19,5.1],[4.66,1.69,1.55],[-7.15,1.63,3.72]]){
    box(stone,a,.24,d,w,.44,1)
    for(let i=0;i<Math.ceil(w/.52);i++){
      const t=(i+.5)/Math.ceil(w/.52)-.5
      k.stamp('crown',i%2?0x4b7334:0x618433,...at(a+w*t,.66,d),.47,.39,.51)
    }
    k.stamp('crown',0x749440,...at(a,.99,d),.65,.66,.59)
    wall([a-w/2,d],[a+w/2,d],1.27)
  }
}
