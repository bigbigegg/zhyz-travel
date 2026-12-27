import {rng} from './draw.js'
import {places,gateAngle,square} from './layout.js'

export function confuciusSquare(k,world,tiles){
  const {box,stamp,beam,ring,label}=k
  const {x,z}=square,tau=Math.PI*2,rand=rng(511)
  const sn=Math.sin(gateAngle),cs=Math.cos(gateAngle),face=Math.PI+gateAngle
  const at=(u,y,d)=>[x-u*cs-d*sn,y,z+u*sn-d*cs]
  const plan=(u,d)=>{const [a,,b]=at(u,0,d);return [a,b]}
  const stone=0xf5f4ed,shade=0xd3d5d2,trim=0xb4bab9,gold=0xd2aa62
  const ball=(c,u,y,d,w,h,r,tilt=0)=>stamp('ball',c,...at(u,y,d),w,h,r,gateAngle,true,tilt)
  const line=(c,a,b,r)=>beam(c,at(...a),at(...b),r)
  const disc=(c,y,r,h)=>stamp('disc',c,x,y,z,r,h,r,0,false)

  // Road, white edge line, granite kerb and two bands of rose paving.
  ring(x,z,12.2,3.1,0x515962,.033)
  ring(x,z,9.61,.085,0xfffbee,.043)
  disc(0xc7c5b9,.053,9.32,.078)
  ring(x,z,9.18,9.17,tiles,.096)
  for(const [r,w] of [[9.16,1.15],[7.55,.12],[5.95,.32],[3.7,.12]])ring(x,z,r,w,0xdab39b,.103)
  for(let i=0;i<72;i++){
    const a=tau*i/72
    box(0xaa9180,x+8.58*Math.sin(a),.107,z+8.58*Math.cos(a),.022,.006,1.16,a,false)
  }
  disc(0xf4efe2,.215,3.25,.25)
  disc(0x675337,.32,3.12,.08)
  world.post(x,z,3.25,.88)
  world.post(x,z,1.05,5.32)
  for(const [r,n,h,c] of [[2.92,61,.43,0xe2c932],[2.47,52,.5,0xa24a32],[2,41,.56,0x932e35],[1.52,32,.57,0x779632]]){
    for(let i=0;i<n;i++){
      const a=tau*i/n,u=r*Math.sin(a),v=r*Math.cos(a)
      stamp('crown',0x748634,...at(u,h,v),.36,.23,.34,a)
      for(let j=0;j<3;j++)stamp('leaf',c,...at(u+rand()*.33-.16,h+.18+rand()*.1,v+rand()*.33-.16),.15,.12,.14,a,false)
    }
  }
  for(const s of [-1,1]){
    stamp('cone',0x99583c,...at(s*2.56,.32,1.98),.35,.42,.35,0,true,Math.PI)
    stamp('crown',0x87923c,...at(s*2.56,.94,1.98),.41,.68,.4)
    const u=s*5.4,d=-11.5
    world.post(...plan(u,d),.21,5)
    line(stone,[u,0,d],[u,4.49,d],.078)
    stamp('cone',shade,...at(u,.42,d),.21,.84,.21)
    for(const j of [-1,0,1]){
      const h=j?4.24:4.7
      line(stone,[u,3.94,d],[u+j*.39,h,d],.043)
      stamp('lamp',0xffedc3,...at(u+j*.39,h+.13,d),.139,.27,.139)
      if(j)for(let t=0;t<4;t++)ball(0xb42323,u+j*.37,3.98-t*.137,d,.061,.079,.061)
    }
  }

  // Stepped pedestal and long, pleated ceremonial robe.
  for(const [y,w,h,d,c] of [[.65,1.94,.64,1.6,trim],[1,2.04,.13,1.72,stone],[1.23,1.68,.34,1.38,shade],[1.44,1.8,.1,1.5,stone]]){
    box(c,x,y,z,w,h,d,gateAngle)
  }
  label('孔 子',...at(0,1.23,.702),1.26,.37,face,'#902c22','','KaiTi')
  stamp('cone',stone,x,2.6,z,.76,2.24,.54,gateAngle)
  ball(stone,0,3.67,0,.71,.63,.4)
  for(let j=-6;j<=6;j++){
    const a=j*.42
    line(shade,[.72*Math.sin(a),1.53,.51*Math.cos(a)],[.46*Math.sin(a),3.49,.32*Math.cos(a)],.042)
  }
  for(const s of [-1,1]){
    ball(shade,s*.36,1.56,.36,.21,.108,.26)
    line(shade,[s*.27,4.17,.17],[-s*.23,3.64,.414],.086)
    // Deep sleeves, turned cuffs and clasped hands.
    ball(stone,s*.605,3.36,.07,.247,.76,.345,-s*.16)
    ball(shade,s*.54,3.04,.255,.265,.66,.24,s*.08)
    line(stone,[s*.72,3.28,.18],[s*.28,3.71,.55],.215)
    line(shade,[s*.4,3.59,.48],[s*.31,3.68,.55],.244)
    ball(stone,s*.139,3.78,.625,.129,.242,.106,-s*.76)
    for(let j=0;j<3;j++)line(shade,[s*.22,3.65+j*.043,.715],[s*.031,3.82+j*.043,.715],.014)
    // Embroidered edging down the front panels.
    line(shade,[s*.42,2,.46],[s*.33,3.53,.43],.105)
    for(let i=0;i<8;i++){
      const u=s*(.42-i*.011),y=2.06+i*.174,d=.563-i*.003
      line(trim,[u-.055,y,d],[u+.055,y,d],.015)
      line(trim,[u+.055,y,d],[u+.055,y+.093,d],.015)
      line(trim,[u+.055,y+.093,d],[u,y+.093,d],.015)
    }
  }
  // Topknot, brow, moustache and tapered beard in the same pale stone.
  ball(shade,0,4.28,0,.23,.3,.21)
  ball(stone,0,4.59,.06,.305,.393,.303)
  ball(shade,0,4.84,0,.318,.204,.304)
  ball(stone,0,5.065,-.04,.164,.129,.161)
  ball(stone,0,4.54,.355,.052,.114,.065)
  for(const s of [-1,1]){
    ball(stone,s*.29,4.56,.045,.059,.104,.063)
    ball(0x90979a,s*.113,4.63,.34,.065,.019,.018)
    ball(shade,s*.119,4.68,.34,.115,.032,.036,-s*.14)
    ball(shade,s*.084,4.413,.359,.112,.043,.052,-s*.42)
  }
  for(let i=-3;i<=3;i++){
    const h=.293-Math.abs(i)*.041
    ball(i%2?stone:shade,i*.049,4.38-h,.32,.057,h,.094)
  }

  // Bronze scroll at the near edge of the paved island.
  const front=8.62
  box(0x4b3229,...at(0,.345,front),2.88,.5,.79,gateAngle)
  box(0x71503a,...at(0,.14,front),3.02,.094,.9,gateAngle)
  box(0xb49a70,...at(0,.73,front),3.14,.097,1.03,gateAngle,true,0,-.32)
  for(const s of [-1,1]){
    line(gold,[s*1.55,.59,front+.5],[s*1.55,.92,front-.5],.132)
    ball(0x89663e,s*1.55,.59,front+.51,.094,.094,.042)
  }
  for(let i=-10;i<=10;i++)line(0x947956,[i*.135,.666,front+.37],[i*.135,.905,front-.35],.009)
  label([...places[0][0]].join(' '),...at(0,.369,front+.407),2.71,.426,face,'#ffe1a1','','KaiTi')
  for(const d of [front-.36,front,front+.36])world.wall(plan(-1.6,d),plan(1.6,d),1.05)
}
