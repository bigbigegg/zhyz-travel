// Exercise the production geometry, animation clock and scene lifecycle offline.
const assert=require("node:assert/strict");
const fs=require("node:fs"), vm=require("node:vm"), path=require("node:path");
const frames=new Map();
let frame=0, renders=0;
const window={
  requestAnimationFrame(fn){frames.set(++frame,fn);return frame;},
  cancelAnimationFrame(id){assert(frames.delete(id));},
  __campusRequestRender(){renders++;}
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../site/dream-props.js"),"utf8"),{window});
const {sync}=window.__dreamProps;
const statue={id:"小旋风",kind:"poop",height:5,bubbles:true,x:2,y:3,z:-9};
assert.equal(sync([statue]),0,"a missing renderer cannot report success");

class Disposable {
  dispose(){assert(!this.disposed);this.disposed=true;}
}
class Node {
  children=[];
  add(mesh){mesh.parent=this;this.children.push(mesh);}
  removeFromParent(){this.parent.children.splice(this.parent.children.indexOf(this),1);this.parent=null;}
}
const scene=new Node();
window.__campusMobKit={
  scene, F32:Float32Array,
  BufferGeo:class extends Disposable {
    setAttribute(name,array){this[name]=array;}
    setIndex(indices){this.indices=indices;}
    computeVertexNormals(){this.smooth=true;}
  },
  Shader:class extends Disposable {constructor(options){super();Object.assign(this,options);}},
  Mesh:class extends Node {
    constructor(geometry,material){super();this.geometry=geometry;this.material=material;}
    position={set(x,y,z){Object.assign(this,{x,y,z});}}
  }
};

function checkShape(mesh,height) {
  const {position,fold,indices,smooth}=mesh.geometry;
  assert(smooth && position.every(Number.isFinite));
  const ys=position.filter((_,i)=>i%3===1);
  assert.equal(Math.min(...ys),0);
  assert.equal(Math.max(...ys),height);
  assert.equal(fold.length,ys.length);
  assert(Math.max(...fold)>.9 && Math.min(...fold)===0);
  // Every directed edge has a reversed neighbour, including at the seam, base and tip.
  const edges=new Set();
  for(let i=0;i<indices.length;i++) {
    const a=indices[i], b=indices[i%3===2 ? i-2 : i+1];
    assert(a!==b && a>=0 && a<ys.length);
    const key=a+":"+b;
    assert(!edges.has(key));
    edges.add(key);
  }
  for(const edge of edges)assert(edges.has(edge.split(":").reverse().join(":")));
}
function disposed(mesh) {
  assert(!mesh.parent && mesh.geometry.disposed && mesh.material.disposed);
}
assert.equal(sync([statue]),1);
const [body]=scene.children, [bubbles]=body.children;
assert.equal(body.name,"DreamProp-小旋风");
assert.deepEqual([body.position.x,body.position.y,body.position.z],[2,3,-9]);
checkShape(body,5);
assert(bubbles.material.transparent && !bubbles.material.depthWrite);
const hits=[];
bubbles.raycast({},hits);
assert.equal(hits.length,0);
const before=renders;
assert.equal(sync([{...statue}]),1);
assert.equal(renders,before);
assert.equal(scene.children[0],body);
assert.equal(frames.size,1);
const tint=()=>Array.from(body.material.uniforms.bodyTint.value);
assert.deepEqual(tint(),[0,0,0,0],"legacy shader palette");
const purple={...statue,color:"#A855F7"};
sync([purple]);
assert.equal(renders,before+1);
assert.equal(scene.children[0],body,"hot repaint preserves geometry");
assert.equal(body.children[0],bubbles);
const [red,green,blue,enabled]=tint();
assert.equal(enabled,1);
assert(blue>red && red>green && Math.abs(green-.09084)<.0001,"sRGB purple converted to linear RGB");
sync([purple]);
assert.equal(renders,before+1,"unchanged paint does not redraw");
sync([{...statue,color:"#000000"}]);
assert.deepEqual(tint(),[0,0,0,1]);
sync([statue]);
assert.deepEqual(tint(),[0,0,0,0],"rollback restores default brown");
assert.equal(body.children[0],bubbles);
const animate=frames.get(frame);
frames.clear();
animate(1250);
assert.equal(bubbles.material.uniforms.time.value,1.25);
assert.equal(frames.size,1);
assert(renders>before);

const moved={...statue,x:42,bubbles:false};
assert.equal(sync([moved]),1);
assert.equal(body.position.x,42);
assert.equal(body.children.length,0);
disposed(bubbles);
assert.equal(frames.size,0);
assert.equal(sync([{...moved,height:12,color:"#ffffff"},{...statue,id:"tiny",height:1}]),2);
disposed(body);
const [tall,tiny]=scene.children, [foam]=tiny.children;
checkShape(tall,12);
checkShape(tiny,1);
assert.deepEqual(Array.from(tall.material.uniforms.bodyTint.value),[1,1,1,1]);
assert.deepEqual(Array.from(tiny.material.uniforms.bodyTint.value),[0,0,0,0]);
assert.equal(sync([{...statue,kind:"unknown"},{...statue,id:"bad",height:NaN}]),0);
for(const mesh of [tall,tiny,foam])disposed(mesh);
assert.equal(sync([statue,{...statue,id:"other"}]),2);
assert.equal(frames.size,1);
assert.equal(sync([]),0);
assert.equal(scene.children.length,0);
assert.equal(frames.size,0);
console.log("Dream props: metre bounds, closed spiral, bubbles, sync, resize and disposal passed");

// Use the actual bundled Three.js scene graph for the model and wand tests.
const read=file=>fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
const tour=read("tour-3c5557f5aaed.js");
const kit=vm.runInNewContext(tour.slice(0,tour.indexOf("var Vt=S2.clamp;function y9("))+`
  return {scene:new O5(),Raycaster:L3,Vector3:C,Mesh:m2,Shader:a1,F32:f2,BufferGeo:E2};})();`);
window.__campusMobKit=kit;
vm.runInNewContext(read("dream-model.js"),{window});
const part={shape:"box",color:"#66ccff",at:[0,0,0],size:[1,2,1]};
const model={kind:"model",id:"星环",height:4,x:0,y:0,z:0,parts:[part]};
const close=(a,b)=>assert(Math.abs(a-b)<1e-5,a+" differs from "+b);
const V=kit.Vector3;
function bounds(mesh) {
  mesh.geometry.computeBoundingBox();
  return mesh.geometry.boundingBox;
}
function ray(x,y) {
  kit.scene.updateMatrixWorld();
  return new kit.Raycaster(new V(x,y,30),new V(0,0,-1)).intersectObjects(kit.scene.children,true);
}
function checkTriangles(mesh) {
  const {attributes:{position,normal,paint},index}=mesh.geometry;
  assert(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite));
  assert.equal(paint.count,normal.count);
  assert.equal(position.count,normal.count);
  const point=i=>new V().fromBufferAttribute(position,i);
  const direction=i=>new V().fromBufferAttribute(normal,i);
  for(let i=0;i<index.count;i+=3) {
    const [a,b,c]=index.array.subarray(i,i+3);
    const cross=point(b).sub(point(a)).cross(point(c).sub(point(a)));
    assert(cross.lengthSq()>0,"no zero-area triangles");
    for(const k of [a,b,c]) {
      const n=direction(k);
      close(n.length(),1);
      assert(cross.dot(n)>0,"surface faces outwards");
    }
  }
}
for(const shape of ["box","sphere","torus","cone","cylinder","diamond"]) {
  assert.equal(sync([{...model,parts:[{...part,shape}]}]),1);
  const [mesh]=kit.scene.children;
  const {min,max}=bounds(mesh);
  close(min.y,0);close(max.y,4);
  close(min.x,-1);close(max.x,1);close(min.z,-1);close(max.z,1);
  assert.equal(mesh.name,"DreamProp-星环");
  checkTriangles(mesh);
  if(shape==="torus") {
    assert.equal(ray(0,2).length,0,"the central hole is really open");
    assert.equal(ray(.75,2)[0].object,mesh);
  } else assert.equal(ray(0,1.6)[0].object,mesh);
}
const mixed={...model,parts:[
  {...part,finish:"metal",rotate:[0,0,90],at:[0,-3,0]},
  {...part,finish:"glass",shape:"sphere",size:[1,1,1],at:[0,0,0]},
  {...part,finish:"glow",shape:"diamond",size:[.5,.5,.5],at:[0,-1,2],radial:4}
]};
sync([mixed]);
const [base]=kit.scene.children, [glass]=base.children;
assert.equal(kit.scene.children.length,1);
assert.equal(base.children.length,1);
assert(!base.material.transparent && glass.material.transparent && !glass.material.depthWrite);
assert.equal(glass.name,base.name);
assert.equal(ray(0,3.6)[0].object,glass);
close(bounds(base).min.y,0);
close(bounds(glass).max.y,4);
close(bounds(base).min.x,-2.25);
close(bounds(base).max.z,2.25);
assert.equal(base.geometry.attributes.paint.count,96+4*24);
checkTriangles(base);
checkTriangles(glass);
const updates=renders;
sync([JSON.parse(JSON.stringify(mixed))]);
assert.equal(renders,updates);
const moving={...mixed,x:6,y:3,z:2,yaw:90,motion:"floatSpin",bubbles:true};
sync([moving]);
assert.equal(kit.scene.children[0],base,"animation and movement reuse geometry");
assert.equal(frames.size,1);
const tick=frames.get(frame);
frames.clear();
tick(2500);
close(base.rotation.y,Math.PI);
assert(base.position.y>=3 && base.position.y<=3.6);
close(base.position.y,3+.3*(1-Math.cos(2.5*1.8)));
close(base.children[1].material.uniforms.time.value,2.5);
sync([{...moving,motion:"none",bubbles:false}]);
close(base.position.y,3);
close(base.rotation.y,Math.PI/2);
assert.equal(frames.size,0);
let frees=0;
for(const m of [base,glass])for(const asset of [m.geometry,m.material])
  asset.addEventListener("dispose",()=>frees++);
sync([{...model,parts:[{...part,shape:"cylinder",finish:"glass",size:[100,.2,100]}]}]);
assert.equal(frees,4);
const [wide]=kit.scene.children;
assert(wide.material.transparent && !wide.children.length);
close(bounds(wide).max.y,4);
close(bounds(wide).max.x,8);
checkTriangles(wide);
const rotated={...model,height:.2,parts:[{...part,finish:"glass",rotate:[32,61,-17],at:[1,-9,2]}]};
sync([rotated]);
close(bounds(kit.scene.children[0]).max.y,.2);
checkTriangles(kit.scene.children[0]);
const max={...model,parts:Array.from({length:4},()=>({...part,radial:16}))};
assert.equal(sync([1,2,3,4].map(i=>({...max,id:"test"+i}))),3);
for(const invalid of [[{...part,radial:17}],Array(33).fill(part),[...max.parts,part],[],
   [{...part,shape:"script"}],[{...part,color:"invalid"}],[{...part,at:[1,NaN,2]}]]) {
  assert.equal(sync([{...model,parts:invalid}]),0);
}
sync([model]);
sync([{...statue,id:model.id,bubbles:false}]);
assert(kit.scene.children[0].geometry.attributes.fold,"changing kind replaces the mesh");
sync([]);
assert.equal(kit.scene.children.length,0);
assert.equal(frames.size,0);
console.log("Dream model: six solids, winding, fitting, ray hits, batching, animation and limits passed");

// Use the server's real preset and route, including the same alternating hooves
// the browser shader draws. No renderer or provider secrets are needed.
const {execFileSync}=require("node:child_process");
const pig=JSON.parse(execFileSync("python3",["-B","-c",`
import json
from server.extensions import characters, logic
plan = logic.compile_script(characters.walking_pig("fountain"))
state = logic.State()
logic.dispatch(plan, state, [("room.start", None, None, None, None)], 0)
print(json.dumps(logic.snapshot(plan, state, 1.25)["props"][0]))
`],{cwd:path.join(__dirname,".."),encoding:"utf8"}));
let clock=10000;
window.performance={now:()=>clock};
assert.equal(sync([{...pig,walk:null}]),0);
assert.equal(sync([pig]),1);
const [pet]=kit.scene.children, [x,y,z]=[pig.walk.x,pig.y,pig.walk.z];
assert.equal(pet.material.defines.WALKING,1);
const signs=pet.geometry.attributes.diagonal.array;
assert(signs.includes(-1) && signs.includes(1) && signs.includes(0));
close(pet.position.x,x+1.25);
close(pet.position.y,y);
close(pet.rotation.y,Math.PI/2);
function advance(elapsed) {
  clock=10000+elapsed-1250;
  const fn=frames.get(frame);
  frames.clear();
  fn(clock);
  close(pet.position.z,z);
  close(pet.position.y,y);
}
const gait=pet.material.uniforms.gait.value;
advance(1400);
assert(gait[1]===0 && gait[2]>0);
advance(1708);
assert(gait[1]>0 && gait[2]===0);
advance(6350);
close(pet.position.x,x+6);
close(pet.rotation.y,Math.PI);
advance(8700);
close(pet.position.x,x+4);
close(window.__dreamProps.position(pig.id)[0],x+4);
close(pet.rotation.y,Math.PI*1.5);
sync([{...pig,walk:{...pig.walk,elapsedMs:8700}}]);
assert.equal(kit.scene.children[0],pet);
close(pet.position.x,x+4);
advance(13400);
close(pet.position.x,x);
sync([]);
assert.equal(frames.size,0);
console.log("Dream walk: shared piglet, diagonal gait, timed turns and late join passed");

// A nested rigid arm on a rotating base. Use the live Three buffers for picking.
const arm={...model,height:2,elapsedMs:1000,parts:[
  {...part,at:[0,1,0],size:[.1,2,.1],joint:"base"},
  {...part,at:[1,1,0],size:[.2,.2,.2],joint:"hand",finish:"glass"}],
  animation:{seconds:2,tracks:[
    {id:"hand",parent:"base",pivot:[0,1,0],keys:[[0,0,0,0],[1,0,0,90]]},
    {id:"base",pivot:[0,0,0],keys:[[0,0,0,0],[1,0,0,90]]}]}};
sync([arm]);
const armMesh=kit.scene.children[0],hand=armMesh.children[0];
const centerOf=m=>bounds(m).getCenter(new V());
close(centerOf(armMesh).x,-1);
close(centerOf(hand).x,-2);
close(centerOf(hand).y,0);
assert.equal(ray(-2,0)[0].object,hand);
const posedHand=hand.geometry.attributes.position.array.slice();
function poseAfter(dt) {
  clock+=dt;
  const fn=frames.get(frame);
  frames.clear();
  fn(clock);
}
poseAfter(1000);
close(centerOf(hand).x,1);
close(centerOf(hand).y,1);
assert.equal(ray(-2,0).length,0);
poseAfter(1000);
assert.deepEqual(hand.geometry.attributes.position.array,posedHand,"rotation uses the rest mesh without drift");
sync([{...arm,animation:{...arm.animation,loop:false},elapsedMs:0}]);
poseAfter(2500);
assert.equal(frames.size,0,"one-shot clip stops requesting renders");
sync([]);
assert.equal(kit.scene.children.length,0);
console.log("Dream animation: parent transforms, glass, picking, late joins, loops and cleanup passed");

const rhythm={beats:8,bpm:120,tracks:[
  {id:"hand",pivot:[0,1,0],keys:[[0,0,0,0],[1,0,0,60],[2,0,0,0]],
   limits:[[0,0],[0,0],[0,120]],blend:[[0,0,0,0],[.5,0,0,120],[0,0,0,0]]},
  {id:"base",pivot:[0,0,0],keys:[[0,0,0,0],[1,0,0,0]]}]};
const trio=[0,.5,1].map((delay,id)=>({...arm,id:"act"+id,elapsedMs:500,animation:{...rhythm,delay}}));
assert.equal(window.__dreamModel.duration(rhythm),4);
assert.equal(sync(trio),3);
function checkHands(activeIndex){
  for(const [i,mesh] of kit.scene.children.entries()){
    const p=centerOf(mesh.children[0]);
    close(p.x,i===activeIndex?0:1);
    close(p.y,i===activeIndex?2:1);
  }
}
checkHands(0);
poseAfter(500);
checkHands(1);
poseAfter(500);
checkHands(2);
poseAfter(3000);
checkHands(0);
sync(trio.map(item=>({...item,elapsedMs:5500})));
checkHands(2);
sync([]);
assert.equal(frames.size,0);
console.log("Dream rhythm: blended poses, three offsets, shared beat, resync and loop passed");
