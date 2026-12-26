// Run the real remote pose, removal, capture and wand paths on the bundled Three scene graph.
const assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const read=file=>fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
const tour=read("tour-3c5557f5aaed.js");
function section(start,end) {
  const from=tour.indexOf(start), to=tour.indexOf(end,from);
  assert(from>0 && to>from);
  return tour.slice(from,to);
}
const kit=vm.runInNewContext(tour.slice(0,tour.indexOf("var Vt=S2.clamp;function y9("))+`
  return {scene:new O5(),camera:new z2(60,1,.04,200),Group:D2,Vector3:C,Raycaster:L3,Sprite:z5,
    Mesh:m2,Shader:a1,F32:f2,BufferGeo:E2};})();`);
const {Vector3:V,Group,scene,camera}=kit;
const window={__campusDream:true,__campusWorld:{},__campusRequestRender(){}};
for(const file of ["dream-model.js","dream-actors.js"])vm.runInNewContext(read(file),{window});
const actors=window.__dreamActors;
const location={id:61000,name:"保安01",x:0,y:0,z:0,appearance:{
  height:2,parts:[
    {shape:"box",size:[1,2,1],at:[0,1,0],color:"#14253a"},
    {shape:"box",size:[.6,.4,.12],at:[0,1.6,.55],color:"#76dcf1",finish:"glass"}
  ]}};
const second={...location,id:61001,x:5};
actors.sync([location,second]);
assert.equal(actors.loaded(),0,"renderer not installed yet");
window.__campusMobKit=kit;
assert.equal(actors.loaded(),2);
const root=new Group(), map=new Group();
root.position.set(0,0,3);
scene.add(root,map);
const h=new Map(), l=new Map();
let ms=0;
function entry(id,kind,x) {
  l.set(id,{kind,name:"保安01",target:new V(x,0,0),color:0,yaw:0});
}
entry(location.id,"extension",0);
entry(second.id,"extension",5);
entry(13,"player",7);
entry(64001,"zombie",-6);
let hideSecond=true;
const ctx=vm.createContext({
  window,h,l,t:()=>({camera,root}),i:scene,T:1,G:0,x:0,__kit:null,__lastKit:null,
  d:{setFromProjectionMatrix(){}},f:{multiplyMatrices(){}},Ht:[["",""]],S2:{lerp:(a,b,s)=>a+s*(b-a)},
  e:()=>true,y:p=>p.x!==5 || !hideSecond,n(){},Ie(){},D2:Group,C:V,L3:kit.Raycaster,
  Y0:map,M0:scene,e3:null,at:null,c2:{domElement:{getBoundingClientRect:()=>({left:0,top:0,width:500,height:500})}},
  H4:()=>({root:new Group(),pose(){this.root.visible=true},tint(){},light(){}}),
  cm:()=>{const sprite=new kit.Sprite();sprite.position.y=1.59;return {sprite,draw(){}};},
  __zc:{j9:()=>false},performance:{now:()=>ms+=50}
});
const tick=vm.runInContext("(()=>{"+section("let C7=0;return function(m7)","}var hm=i=>")+"})()",ctx);
vm.runInContext(section("window.__campusWorld.dreamCaptureSource=","window.__campusWorld.sightDistance="),ctx);
vm.runInContext(section("function s7(P){let m7=h.get(P)","function b7(){"),ctx);
tick();
const actor=h.get(location.id), {group,label}=actor, skin=group.children[2];
assert(skin.isMesh && !actor.actor.root.visible && label.sprite.visible);
assert.equal(label.sprite.position.y,2+.28);
assert.equal(group.children.length,3);
assert.equal(h.get(13).group.children.length,2);
assert.equal(h.get(64001).group.children.length,2);
assert(!h.has(second.id));
for(let i=0;i<4;i++)tick();
assert(!actor.actor.root.visible,"the core visibility refresh must not unhide the native body");
assert.equal(group.children[2],skin);
function hit(y) {
  camera.position.set(0,y,4);
  camera.lookAt(0,y,0);
  camera.updateMatrixWorld();
  scene.updateMatrixWorld();
  return window.__campusWorld.pickDreamTarget(250,250);
}
for(const y of [.8,1.6]) {
  const result=hit(y);
  assert.equal(result.label,"保安01");
  assert.equal(result.npc,61000);
  assert(!result.object);
  assert.equal(result.point[2],y===.8 ? .5 : .61);
}
root.position.set(.3,0,0);
for(let i=0;i<20;i++)tick();
assert(group.position.equals(l.get(location.id).target),"no near-player displacement");
assert(Math.abs(skin.rotation.y-Math.PI/2)<.01);
const source=window.__campusWorld.dreamCaptureSource();
const subjects=source.roots.filter(o=>o.name==="DreamActor");
assert.equal(subjects.length,2,"diagnostics include the offscreen NPC");
assert(!source.roots.includes(group));
assert(source.privateRoots.includes(h.get(13).group));
assert(source.privateRoots.includes(h.get(64001).group));
assert.equal(subjects[0].rotation.y,0);
assert.equal(subjects[1].position.x,5);
assert.equal(subjects[0].geometry,skin.geometry);
assert.equal(skin.parent,group);

let disposed=0;
skin.traverse(node=>{
  for(const resource of [node.geometry,node.material])resource.addEventListener("dispose",()=>disposed++);
});
hideSecond=false;
actors.sync(JSON.parse(JSON.stringify([location,second])));
tick();
const twin=h.get(second.id).group.children[2];
assert.equal(group.children[2],skin,"unchanged revisions reuse attached instances");
assert.notEqual(twin,skin);
assert.equal(twin.geometry,skin.geometry);
assert.equal(twin.material,skin.material);
ctx.s7(second.id);
assert.equal(twin.parent,null);
assert.equal(disposed,0,"generic cleanup cannot dispose another actor's shared assets");
l.delete(second.id);
// The new roster arrives before ext_state. The "before" view still needs
// the previous extension snapshot, even after the live remote is gone.
const capturedActors=()=>window.__campusWorld.dreamCaptureSource().roots.filter(o=>o.name==="DreamActor");
assert.equal(capturedActors().length,2);
assert.equal(capturedActors()[1].position.x,5);
entry(second.id,"player",5);
assert.equal(capturedActors().length,1,"a known private actor must never be captured");
l.delete(second.id);
actors.sync([{...location,appearance:{...location.appearance,height:1.6}}]);
assert.equal(capturedActors().length,1,"removed actor is absent from the after view");
assert.equal(disposed,4);
assert.equal(skin.parent,null);
tick();
assert(!actor.actor.root.visible);
assert.equal(label.sprite.position.y,1.6+.28);
actors.sync([{...location,appearance:null}]);
assert(actor.actor.root.visible);
assert.equal(label.sprite.position.y,1.59);
assert.equal(group.children.length,2);
actors.sync([location]);
tick();
assert(!actor.actor.root.visible);
actors.sync([]);
assert(actor.actor.root.visible);
assert.equal(group.children.length,2);
assert.equal(actors.loaded(),0);
assert.equal(actors.captureRoots().size,0);
const box=location.appearance.parts[0], repeat={...box,radial:16};
const look=parts=>({...location,appearance:{height:2,parts}});
actors.sync(Array.from({length:8},(_,i)=>({...look([repeat,repeat]),id:61000+i})));
assert.equal(actors.loaded(),6,"192 expanded parts per room");
actors.sync([look([repeat,repeat,box]),{...second,id:64000},{...second,id:12},
  {...location,id:61003,appearance:{height:4,parts:[box]}}]);
assert.equal(actors.loaded(),0);
window.__campusDream=false;
actors.sync([location]);
tick();
assert.equal(actors.loaded(),0);
assert(actor.actor.root.visible);
console.log("Dream actors: pose, picking, private views, shared assets, fallback and cleanup passed");
