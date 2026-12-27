import * as T from 'three'
import {rng} from './draw.js'
import {hillHeight,raisedKit} from './hill.js'
import {map,inside,trackCenter} from './layout.js'

export function garden(k,world,scene){
  const rand=rng(22),pick=arr=>arr[Math.floor(rand()*arr.length)],tau=Math.PI*2
  const {box,beam,stamp,label}=k
  const greens=[0x3b9464,0x74b347,0x519d52,0x91bc42,0x83b93d]
  const flowers=[0xfc5d66,0xff967e,0xffdf4e,0xfff3d0]
  const fronds=[],colors=[]
  function triangle(a,b,c,color){
    fronds.push(...a,...b,...c)
    const tint=new T.Color(color)
    for(let i=0;i<3;i++)colors.push(tint.r,tint.g,tint.b)
  }
  function palm(x,z,h){
    const base=hillHeight(x,z),{stamp}=raisedKit(k,base)
    world.post(x,z,.235,h+base)
    const lean=rand()-.5
    for(let i=0;i<10;i++){
      const y=h*i/10,r=.264-i*.008
      stamp('cone',i%2?0x967854:0xa58965,x+lean*i/10,y+h*.051,z,r,h*.115,r,0,true,-lean/h)
    }
    stamp('ball',0x66843e,x+lean,h-.25,z,.34,.77,.34)
    for(let i=0;i<18;i++){
      const a=i*2.4,s=Math.sin(a),c=Math.cos(a)
      const up=i/18,extent=(2.7+rand()*1.5)*(1-.39*up)
      const tint=pick(up<.33?[0x27784b,0x377b41]:[0x68a633,0x529639,0x91b83c,0x81b64b])
      const pt=(t,u,dy)=>[x+lean+t*extent*c-u*s,base+h+(3.6+up*2)*t-(5.65-2.4*up)*t*t+dy,z+t*extent*s+u*c]
      for(let j=0;j<14;j++){
        const t=j/14,half=.43*Math.pow(Math.sin(t*3.05),.59)
        const n=(j+1)/14
        for(const sign of [-1,1]){
          const p=pt(t,0,0),q=pt(t+.07,sign*half,-half*.72),r=pt(n+.054,sign*half,-half*.85)
          triangle(p,q,r,tint);triangle(p,r,pt(n,0,0),tint)
        }
      }
    }
  }
  function tree(x,z,h){
    const base=hillHeight(x,z),{stamp,beam}=raisedKit(k,base)
    const r=h*.036,shade=pick([0x37774d,0x4b9346,0x498047])
    world.post(x,z,r,h+base)
    stamp('cone',0x80533a,x,h*.32,z,r,h*.66,r)
    for(let j=0;j<5;j++){
      const a=j*tau/5+rand()*.5
      const u=x+Math.cos(a)*h*.22,v=z+Math.sin(a)*h*.22,y=h*(.64+rand()*.22)
      beam(0x795237,[x,h*.32,z],[u,y,v],r*.45)
      stamp('crown',shade,u,y,v,h*.222,h*.217,h*.232,a)
      for(let i=0;i<3;i++){
        const size=h*(.128+rand()*.082)
        stamp('crown',pick(greens),u+(rand()-.5)*h*.37,y+rand()*h*.19,v+(rand()-.5)*h*.36,size,size*.93,size*1.14,rand()*6)
      }
    }
    stamp('crown',pick(greens),x,h,z,h*.29,h*.235,h*.25)
  }
  function planter(x,z,r,bloom=true){
    const base=hillHeight(x,z),{stamp}=raisedKit(k,base)
    world.post(x,z,r,.6+base)
    for(const [s,y,h,c] of [[1,.194,.42,0xd7b996],[1.05,.45,.11,0xffefd2],[.94,.51,.08,0x608e44]]){
      stamp('disc',c,x,y,z,r*s,h,r*s)
    }
    for(let i=0;i<r*19;i++){
      const a=rand()*tau,rad=Math.sqrt(rand())*r*.92
      const u=x+rad*Math.cos(a),v=z+rad*Math.sin(a),y=.6+rand()*.15
      stamp('crown',pick(greens),u,y,v,.42,.32,.44,a)
      if(bloom)for(let j=0;j<3;j++)stamp('leaf',pick(flowers),u+rand()*.41-.2,y+.27,v+rand()*.41-.2,.13,.107,.129,a,false)
    }
  }
  function bench(x,z,angle){
    const base=hillHeight(x,z),{box}=raisedKit(k,base)
    const at=(u,y,v)=>[x+u*Math.cos(angle)+v*Math.sin(angle),y,z-u*Math.sin(angle)+v*Math.cos(angle)]
    for(const j of [-1,0,1]){
      box(0xc97a3c,...at(0,.52,j*.165),2.48,.085,.141,angle)
      box(0xba6733,...at(0,.86+j*.157,-.24),2.48,.13,.07,angle)
    }
    for(const s of [-1,1]){
      box(0x2a5b62,...at(s*.98,.28,0),.1,.54,.45,angle)
      box(0x2a5b62,...at(s*.98,.7,-.27),.105,.86,.087,angle)
    }
    const a=at(-1.2,0,0),b=at(1.2,0,0)
    world.wall([a[0],a[2]],[b[0],b[2]],1.1+base)
  }
  function lamp(x,z){
    const base=hillHeight(x,z),{stamp}=raisedKit(k,base)
    world.post(x,z,.155,4.7+base)
    stamp('cylinder',0x24485a,x,2.15,z,.077,4.3,.077)
    stamp('cylinder',0x264353,x,.32,z,.17,.65,.17)
    stamp('lamp',0xffe4a5,x,4.25,z,.222,.64,.222)
    stamp('cone',0x294756,x,4.65,z,.41,.22,.41)
    stamp('ball',0xd49a4a,x,4.84,z,.086,.15,.086)
  }
  // Hedges frame the view into the arc without blocking the avenue.
  for(const [x,z,h] of [[-2,-30,8.4],[6,-32,8],[15,-28,8.6],[24,-22.5,8],[18,20,7.8],[5,18,7.3],[-31,-18,7.5]]){
    palm(x,z,h)
    planter(x,z,1.67)
  }
  for(const [x,z,h] of [[1,-31,6.3],[10,-32.8,6.2],[22,22,6],[-3,14.5,5.8],[-10,-11,6.6],[-24,-6,6.4],[-15,-21,6.6],[39,31,6.3],[51,36,7.2],[-33,-20,6],[28,62,7],[41,85,7]]){
    tree(x,z,h)
  }
  for(const [x,z] of [[5,-25],[16,-21],[20,6],[14,10],[-10,-17],[32,26],[37,48],[-31,-27],[10.8,33],[25,61]])lamp(x,z)
  for(const [x,z,a] of [[7.7,-26,.13],[18,-24,-.65],[19,10,-2.6],[11,12,-2.65],[-12,-3,1.55],[34,34,1.5],[25,56,1.5]])bench(x,z,a)
  for(let j=0;j<7;j++){
    const x=-15-j*4.5,z=-36-j*10
    for(const s of [-1,1]){
      const u=x+s*5.3, v=z-s*2.4
      palm(u,v,7.6+rand()*1.65)
      if(j%2===0)lamp(u+1.2,v+3.2)
    }
  }
  for(let j=0;j<11;j++){
    const x=55+j*10
    for(const z of [-8.8+(x-51)*.15,26.8+(x-53)*.144,63.5+(x-53)*.14]){
      if(x>96&&x<114)continue
      tree(x,z,5+rand()*2.7)
      if(j%3===0)lamp(x+3,z)
    }
  }
  for(let j=0;j<6;j++)tree(22+j*2.4,30+j*6,6.2+rand()*2)
  // Direction signs face pedestrians on both sides of the walk.
  function sign(x,z,rot){
    const base=hillHeight(x,z),{stamp,box,label}=raisedKit(k,base)
    world.post(x,z,.26,2.73+base)
    stamp('cylinder',0x304854,x,1.42,z,.094,2.84,.094)
    stamp('ball',0xffc55a,x,2.85,z,.123,.123,.123)
    // Align the top board's local +X axis with the actual track centre.
    const trackRot=Math.atan2(z-trackCenter.z,trackCenter.x-x)
    const boards=[
      [trackRot,'田 径 场  →','←  田 径 场'],
      [rot,'←  教 学 区','教 学 区  →'],
      [rot,'图 书 馆  ↗','图 书 馆  ↖']
    ]
    for(const [i,[angle,front,back]] of boards.entries()){
      const y=2.46-i*.45
      box(i===0?0x147d7a:0x275766,x,y,z,2.12,.404,.144,angle)
      for(const s of [-1,1])label(s>0?front:back,x+s*.1*Math.sin(angle),y,z+s*.1*Math.cos(angle),1.89,.326,angle+(s<0?Math.PI:0))
    }
  }
  sign(9.5,-12.8,-2.4);sign(24,28,-2.7)
  for(const [x,z,r] of [[30,76,1.5],[36,71,1.7],[63,113,1.24],[68,124,1.5],[61,1.2,1.24],[92,6,1.24],[126,11,1.4],[-21,-31,1.8],[20,-28,1.73]]){
    planter(x,z,r)
  }
  for(const [x,z] of [[31,78],[37,72],[67,124],[61,111],[89,6.5],[124,10]])lamp(x,z)
  for(let i=0;i<32;i++){
    tree(-178-rand()*5,-83+i*6.4,7+rand()*6)
    tree(-166+i*6.3,116+rand()*4,7+rand()*8)
  }
  for(let i=0;i<17;i++){
    const x=-216-rand()*32,z=i*15-122,h=16+rand()*32
    box(pick([0xdac6ab,0xc5d8dd,0xe5e6de]),x,h/2,z,18,h,14,0,false)
    for(let j=3;j<h-1;j+=3.3)box(0x7d9caa,x+9.1,j,z,.21,1.51,12,0,false)
  }
  // Tree belts, city silhouettes, and wooded hills south of campus.
  for(let j=0;j<215;j++){
    const x=rand()*404-178,z=rand()*285-125
    if(inside(x,z,map.boundary)||Math.hypot(x+51,z+116)<12)continue
    if(x>-160&&x<165&&z>126||z< -60||z>0)tree(x,z,6+rand()*9)
  }
  for(let i=0;i<46;i++){
    const x=rand()*670-300,z=rand()*66-225,h=19+rand()*61,w=12+rand()*20
    box(pick([0x9ab4c1,0xcac9bf,0xb9c9cf]),x,h/2,z,w,h,24,0,false)
    for(let j=0;j<h-3;j+=4)box(0x6e96a7,x,j+1,z+12.1,w*.87,1.75,.3,0,false)
  }
  for(let i=0;i<35;i++){
    const t=rand()*3.68-.32,x=25+Math.cos(t)*(390+rand()*107),z=Math.sin(t)*(358+rand()*102)
    stamp('crown',pick([0x5e996e,0x6e9b73,0x639e78,0x538d68]),x,-33,z,98+rand()*47,69+rand()*67,102+rand()*30,rand()*6,false)
  }
  const leaves=new T.BufferGeometry()
  leaves.setAttribute('position',new T.Float32BufferAttribute(fronds,3))
  leaves.setAttribute('color',new T.Float32BufferAttribute(colors,3));leaves.computeVertexNormals()
  const palms=new T.Mesh(leaves,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
  palms.castShadow=true;palms.receiveShadow=true;scene.add(palms)
}
