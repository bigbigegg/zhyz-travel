import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export function rng(seed){
  return ()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
}
export function canvasTexture(w,h,draw){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const tex = new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  return tex
}
export function paving(){
  const rand=rng(173)
  const tex=canvasTexture(1024,1024,(c,w,h)=>{
    c.fillStyle='#abaeac';c.fillRect(0,0,w,h)
    for(let i=0;i<8;i++)for(let j=-1;j<8;j++){
      let n=Math.floor(rand()*15)
      c.fillStyle='rgb('+(220+n)+','+(213+n)+','+(200+n)+')'
      c.fillRect(i*128+1,j*128+1+64*(i%2),126,126)
    }
    for(let i=0;i<52000;i++){
      c.fillStyle=rand()<.5?'#ffffff38':'#6e607320'
      c.fillRect(rand()*1024,rand()*1024,rand()*3,rand()*3)
    }
  })
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.repeat.set(1/6.4,1/6.4)
  return new T.MeshLambertMaterial({map:tex})
}
function chainLinkMaterial(){
  // One repeating diamond mesh texture for every fence panel and gate leaf.
  const size=64,pixels=new Uint8Array(size*size*4).fill(255)
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const a=(x+y)%size,b=(x-y+size)%size
    pixels[(y*size+x)*4+3]=Math.min(a,b,size-a,size-b)<3?255:0
  }
  const tex=new T.DataTexture(pixels,size,size)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.repeat.set(14,21);tex.generateMipmaps=true
  tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true
  return new T.MeshLambertMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide})
}
export function kit(scene){
  const shapes = {
    chainLink:new T.PlaneGeometry(),
    canopy:new T.CylinderGeometry(1,1,1,24,1,true,Math.PI/2,Math.PI).rotateX(Math.PI/2),
    dome:new T.SphereGeometry(1,36,12,0,Math.PI*2,0,Math.PI/2),
    box:new T.BoxGeometry(), window:new T.BoxGeometry(), lamp:new T.CylinderGeometry(1,1,1,12), ball:new T.SphereGeometry(1,10,7), crown:new T.DodecahedronGeometry(1,0),
    leaf:new T.IcosahedronGeometry(1,0), cylinder:new T.CylinderGeometry(1,1,1,10),
    disc:new T.CylinderGeometry(1,1,1,56), cone:new T.CylinderGeometry(.6,1,1,8)
  }
  const batches=new Map(),polys=new Map(),dummy=new T.Object3D()
  const white = new T.MeshLambertMaterial(),windows=white.clone()
  const color = new T.Color()
  const materials = new Map()
  function mat(c){
    if(typeof c==='object')return c
    if(!materials.has(c))materials.set(c,new T.MeshLambertMaterial({color:c}))
    return materials.get(c)
  }
  function stamp(shape,c,x,y,z,w,h,d,rot=0,shadow=true,rz=0,rx=0){
    const cell = ['crown','leaf','cone','box','cylinder','window'].includes(shape)
      ? Math.floor(x/88)+','+Math.floor(z/88) : ''
    const key=shape+(shadow?'s':'-')+cell
    if(!batches.has(key))batches.set(key,{shape,shadow,parts:[]})
    dummy.position.set(x,y,z);dummy.rotation.set(rx,rot,rz,'YXZ');dummy.scale.set(w,h,d);dummy.updateMatrix()
    batches.get(key).parts.push([dummy.matrix.clone(),color.set(c).clone()])
  }
  function box(c,x,y,z,w,h,d,rot=0,shadow=true,rz=0,rx=0){
    stamp('box',c,x,y,z,w,h,d,rot,shadow,rz,rx)
  }
  function beam(c,a,b,r,s=r,shadow=true){
    const from=new T.Vector3(...a),to=new T.Vector3(...b)
    const dir=to.clone().sub(from)
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize())
    const e=new T.Euler().setFromQuaternion(q,'YXZ')
    stamp('cylinder',c,...from.lerp(to,.5).toArray(),r,dir.length(),s,e.y,shadow,e.z,e.x)
  }
  function strip(c,a,b,y,width,height=.035,shadow=false){
    const x=b[0]-a[0],z=b[1]-a[1]
    box(c,(a[0]+b[0])/2,y,(a[1]+b[1])/2,Math.hypot(x,z)+.03,height,width,Math.atan2(-z,x),shadow)
  }
  function surface(points,c,y=0,height=0,shadow=true){
    const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
    const g=height?new T.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false}):new T.ShapeGeometry(shape)
    g.rotateX(-Math.PI/2)
    if(typeof y==='function'){
      const p=g.attributes.position
      for(let i=0;i<p.count;i++)p.setY(i,y(p.getX(i),p.getZ(i)))
      g.computeVertexNormals()
    }else g.translate(0,y,0)
    const m=mat(c),key=m.uuid+!!height+shadow
    if(!polys.has(key))polys.set(key,{m,shadow:!!height&&shadow,parts:[]})
    polys.get(key).parts.push(g)
  }
  function ring(x,z,r,w,c,y=.04,start=0,end=2*Math.PI,steps=80){
    const path=[],inside=[]
    for(let i=0;i<=steps;i++){
      const a=start+i*(end-start-.0001)/steps
      path.push([x+r*Math.cos(a),z+r*Math.sin(a)])
      inside.push([x+(r-w)*Math.cos(a),z+(r-w)*Math.sin(a)])
    }
    surface([...path,...inside.reverse()],c,y)
  }
  function label(str,x,y,z,w,h,rot,c='#ffffff',bg='',font='Microsoft YaHei',weight=800,vertical=false,raised=false){
    const tex=canvasTexture(vertical?160:Math.max(128,Math.round(128*w/h)),vertical?128*str.length:128,(ctx,W,H)=>{
      if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,W,H)}
      ctx.fillStyle=c;ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.font=weight+' 100px "'+font+'", sans-serif'
      if(raised){
        ctx.shadowColor='#493413';ctx.shadowBlur=5;ctx.shadowOffsetX=3;ctx.shadowOffsetY=5
        const metal=ctx.createLinearGradient(28,0,W-28,0)
        metal.addColorStop(0,'#bb8027');metal.addColorStop(.38,'#ffed9e')
        metal.addColorStop(.68,c);metal.addColorStop(1,'#b4791a')
        ctx.fillStyle=metal
      }
      if(vertical)[...str].forEach((char,i)=>ctx.fillText(char,W*.5,128*(i+.53),W*.95))
      else ctx.fillText(str,W*.5,H*.53,W*.95)
    })
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
    mesh.position.set(x,y,z);mesh.rotation.y=rot;scene.add(mesh)
    return mesh
  }
  function finish(){
    for(const {shape,shadow,parts} of batches.values()){
      const material=shape==='chainLink'?chainLinkMaterial():shape==='canopy'
        ? new T.MeshLambertMaterial({transparent:true,opacity:.39,depthWrite:false,side:T.DoubleSide})
        : ['window','lamp'].includes(shape)?windows:white
      const mesh=new T.InstancedMesh(shapes[shape],material,parts.length)
      parts.forEach(([matrix,tint],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,tint)})
      mesh.castShadow=shadow;mesh.receiveShadow=true;scene.add(mesh)
    }
    for(const {m,shadow,parts} of polys.values()){
      const mesh=new T.Mesh(mergeGeometries(parts),m)
      mesh.receiveShadow=true;mesh.castShadow=shadow;scene.add(mesh)
      parts.forEach(p=>p.dispose())
    }
    batches.clear();polys.clear()
  }
  return {box,stamp,strip,surface,beam,ring,label,finish,windows}
}
