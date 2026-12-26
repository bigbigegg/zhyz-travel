// Real bundled Three, panel clipping, articulated rig and controller. The campus
// fixture is 18 disjoint faces; dream-panels.cjs separately covers the full GLB.
const assert=require("node:assert/strict");
const fs=require("node:fs"), vm=require("node:vm"), path=require("node:path");
const read=file=>fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
const tour=read("tour-3c5557f5aaed.js"), stop=tour.indexOf("var Vt=S2.clamp;function y9(");
assert(stop>0);
const K=vm.runInNewContext(tour.slice(0,stop)+`
  return {scene:new O5(),Group:D2,Mesh:m2,Vector3:C,Camera:z2,BufferGeo:E2,F32:f2,Basic:o1,DoubleSide:G2,Shader:a1};})();`);

function element() {
  const set=new Set();
  const classList={add:k=>set.add(k),remove:k=>set.delete(k),contains:k=>set.has(k),
    toggle:(k,on)=>on?set.add(k):set.delete(k)};
  return {classList,hidden:false,textContent:"",blur(){},replaceChildren(...nodes){this.options=nodes;}};
}
const ui={dreamHUD:element(),flightBar:element()};
ui.dreamHUD.insertAdjacentHTML=(_,html)=>{
  for(const [,id] of html.matchAll(/id="([^"]+)"/g)) {
    assert(!Object.hasOwn(ui,id),"duplicate campus HUD ID "+id);
    ui[id]=element();
  }
};
const document={body:element(),createElement:element,head:{append(){}},getElementById:id=>ui[id]};
let now=0,serial=0,ready=true,reduced=false,view=null,releases=0;
const frames=new Map(), timers=new Map(), listeners={};
function advance(ms) {
  now+=ms;
  for(const [id,{fn,end}] of timers)if(now>=end){timers.delete(id);fn();}
  assert(frames.size<=1,"only one animation loop per room");
  for(const [id,fn] of [...frames]){frames.delete(id);fn(now);}
  K.scene.updateMatrixWorld(true);
}

let mapDisposals=0;
function wing({pivot,yaw,size,sparse}) {
  const vertices=[], indices=[];
  for(const a of [-18,0,18])for(const b of [-8,0,8])for(const c of [-6,6]) {
    if(sparse && (!a || !b))continue;
    const n=vertices.length/3;
    vertices.push(a-3,b-2,c-2, a+3,b-2,c-2, a,b+2,c+2);
    indices.push(n,n+1,n+2);
  }
  const geometry=new K.BufferGeo(), material=new K.Basic();
  geometry.setAttribute("position",new K.F32(vertices,3));
  geometry.setIndex(indices);
  const map=new K.Mesh(geometry,material);
  map.position.fromArray(pivot);
  map.scale.set(size[0]/42,size[1]/20,size[2]/16);
  map.rotation.y=yaw;
  map.updateMatrixWorld(true);
  map.matrixAutoUpdate=map.matrixWorldAutoUpdate=false;
  for(const resource of [geometry,material])resource.addEventListener("dispose",()=>mapDisposals++);
  return {map,roots:[map],count:indices.length/3,setHidden(hidden){map.visible=!hidden;}};
}
const catalog=JSON.parse(read("dream-buildings.json"));
const blocks={...catalog,
  tower:{name:"高塔",pivot:[-40,57,180],yaw:2.4,size:[12,106,9],sparse:true},
  hall:{name:"展厅",pivot:[50,5,119],yaw:-1.2,size:[162,9,77]},
  gatehouse:{name:"小门房",pivot:[4,2.6,-19],yaw:0,size:[5,4,4],sparse:true}
};
const wings=Object.fromEntries(Object.entries(blocks).map(([id,block])=>[id,wing(block)]));
const {27:one,29:two}=wings;
const window={__campusDream:true,__campusMobKit:K,__dreamBuildings:blocks,
  __campusWorld:{
    dreamBuilding:id=>ready?wings[id]:null,
    dreamView(eye,aim) {
      if(eye===null){view=null;return;}
      assert([...eye,...aim].every(Number.isFinite));
      assert(Math.hypot(...eye.map((v,i)=>v-aim[i]))>1);
      view={eye,aim};
    }},
  __campusDesktop:{release(){releases++;}},
  addEventListener:(key,fn)=>listeners[key]=fn,matchMedia:()=>({matches:reduced})};
const context=vm.createContext({window,document,innerWidth:1200,innerHeight:800,console,
  performance:{now:()=>now},requestAnimationFrame:fn=>{frames.set(++serial,fn);return serial;},
  cancelAnimationFrame:id=>frames.delete(id),setTimeout:(fn,ms)=>{timers.set(++serial,{fn,end:now+ms});return serial;},
  clearTimeout:id=>timers.delete(id)});
for(const file of ["dream-model.js","dream-panels.js","dream-mech.js","dream-flight.js"])
  vm.runInContext(read(file),context,{filename:file});
const flight=window.__dreamFlight;
const sync=(building,elapsedMs,instance="A")=>flight.sync({instance,buildingFlight:{building,elapsedMs}});
const bar=ui.dreamFlightBar;
assert(bar);
function tracking(on) {
  assert.equal(flight.tracking,on);
  assert.equal(document.body.classList.contains("dreamTracking"),on);
  assert.equal(!!view,on);
  assert.equal(ui.flightBar.hidden,false,"the campus flight HUD stays independent");
}
function observe(wing,initial=false) {
  const [root]=K.scene.children;
  assert.equal(K.scene.children.length,1);
  assert.equal(root.name,"DreamFlight");
  assert(!wing.map.visible);
  K.scene.updateMatrixWorld(true);
  const panels=[], resources=new Map();
  root.traverse(node=>{
    if(!node.isMesh)return;
    const panel=node.material===wing.map.material;
    if(panel) {
      panels.push(node);
      if(initial)assert(node.matrixWorld.elements.every((v,i)=>Math.abs(v-wing.map.matrixWorld.elements[i])<1e-8),
                        "the unassembled shell must coincide with the original campus");
    }
    for(const r of panel?[node.geometry]:[node.geometry,node.material]) {
      if(resources.has(r))continue;
      resources.set(r,0);
      r.addEventListener("dispose",()=>resources.set(r,resources.get(r)+1));
    }
  });
  assert.equal(panels.length,wing.count);
  assert(resources.size>panels.length,"the rig must own armour materials and geometry");
  function disposed() {
    assert.equal(root.parent,null);
    assert([...resources.values()].every(n=>n===1),"release all owned resources exactly once");
    assert.equal(mapDisposals,0);
  }
  return {root,panels,disposed};
}
function restored() {
  tracking(false);
  assert(Object.values(wings).every(w=>w.map.visible) && bar.hidden);
  assert.equal(K.scene.children.length+frames.size+timers.size+mapDisposals,0);
}

// A stale repeated snapshot must neither rewind the owner clock nor allocate a second rig.
sync("27",0);
const first=observe(one,true), eye0=[...view.eye];
tracking(true);
assert(!bar.hidden && two.map.visible);
assert.equal(ui.flightProgress.value,0);
assert.equal(releases,1);
advance(4000);
assert.notDeepEqual([...view.eye],eye0);
assert(first.panels.every(n=>n.parent.position.y>10));
sync("27",500);
advance(4000);
assert.equal(K.scene.children[0],first.root);
assert.equal(ui.flightProgress.value,8);
assert(first.panels.every(n=>n.matrixWorld.elements.every(Number.isFinite)));
advance(6000);
assert(first.panels.every(n=>n.getWorldPosition(new K.Vector3()).y>100),"all 18 panels lift with the rig");
advance(1000);
assert.deepEqual([...view.aim],[one.map.position.x,1,one.map.position.z]);
assert(ui.flightStage.textContent.includes("回看原址"));
advance(1000);
tracking(false);
first.disposed();
assert.equal(ui.flightProgress.value,16);
assert(!one.map.visible && two.map.visible && !bar.hidden);
assert.equal(frames.size,0);
advance(3200);
sync("27",16000);
sync("27",4500);
assert(bar.hidden && !one.map.visible && !K.scene.children.length,"no automatic reconstruction after takeoff");
flight.sync({instance:"A"});
restored();

// Joining mid-flight starts at the reported pose. Releasing the camera does not recall.
sync("29",9600);
const second=observe(two);
tracking(true);
assert(Math.abs(ui.flightProgress.value-9.6)<1e-6);
assert(one.map.visible);
listeners.keydown({code:"KeyW"});
tracking(false);
assert(!bar.hidden && !ui.flightView.hidden);
assert.equal(ui.flightView.textContent,"跟拍起飞");
advance(1000);
assert(!two.map.visible && second.root.parent===K.scene);
ui.flightView.onclick();
advance(10);
tracking(true);
ui.flightView.onclick();
tracking(false);
sync("29",12000);
advance(0);
assert.equal(ui.flightProgress.value,12);
tracking(false);
// A new room with the same building still gets a distinct rig and restores zero pose.
sync("29",0,"B");
second.disposed();
const third=observe(two,true);
tracking(true);
ui.flightView.onclick();
tracking(false);
flight.sync(null);
third.disposed();
restored();

// A late map never restarts the animation. The final state skips mesh creation altogether.
ready=false;
sync("27",14800);
assert(one.map.visible && frames.size===1 && !K.scene.children.length);
ready=true;
advance(1400);
assert(!one.map.visible && !K.scene.children.length && frames.size===0);
sync("29",16000,"C");
assert(bar.hidden && one.map.visible && !two.map.visible && !K.scene.children.length);
flight.sync(null);
restored();

function checkFraming(id,t) {
  const camera=new K.Camera(58,context.innerWidth/context.innerHeight,.045,4500);
  camera.position.fromArray(view.eye);
  camera.lookAt(...view.aim);
  camera.updateMatrixWorld(true);
  const p=new K.Vector3();
  let edge=0;
  K.scene.traverseVisible(mesh=>{
    // Ground shockwaves stay at the launch site as the camera ascends.
    if(!mesh.isMesh || mesh.name==="DreamFlightShockwave")return;
    const pos=mesh.geometry.attributes.position;
    for(let i=0;i<pos.count;i++) {
      p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld).project(camera);
      assert(p.z<1 && p.z>-1);
      edge=Math.max(edge,Math.abs(p.x),Math.abs(p.y));
    }
  });
  assert(edge<1 && edge>.1,id+" at "+t+"ms projected edge "+edge);
}
// Exercise the real pivots, scales and headings of every catalog entry.
for(const [id,block] of Object.entries(catalog)) {
  sync(id,0);
  const rig=observe(wings[id],true);
  assert(ui.flightStage.textContent.startsWith(block.name));
  checkFraming(id,0);
  advance(6500);
  checkFraming(id,6500);
  flight.sync(null);
  rig.disposed();
  restored();
}
for(const id of ["tower","hall","gatehouse"])for(const [w,h] of [[1600,900],[375,820]]) {
  context.innerWidth=w;
  context.innerHeight=h;
  sync(id,0);
  const rig=observe(wings[id],true);
  assert(ui.flightStage.textContent.startsWith(blocks[id].name));
  const focus=flight.focus(id);
  assert.equal(focus.y+focus.height/2,blocks[id].pivot[1]);
  let last=0;
  for(const t of [0,1800,3750,4800,6400,8000,10000,11200,12600,14000]) {
    advance(t-last);
    checkFraming(id,t);
    last=t;
  }
  sync(id,16000);
  assert(!wings[id].map.visible && !frames.size);
  rig.disposed();
  flight.sync(null);
  restored();
}
assert.equal(flight.focus("constructor"),null);
sync("missing",0);
restored();

// Failed builds must not erase the map or claim that takeoff succeeded.
const warnings=[];
context.console={warn:(...args)=>warnings.push(args)};
const roots=wings.tower.roots;
wings.tower.roots=[];
sync("tower",0);
tracking(false);
assert(wings.tower.map.visible && !K.scene.children.length && !frames.size);
assert(!bar.hidden && ui.flightStage.textContent.includes("未能加载"));
assert.equal(ui.flightProgress.value,0);
wings.tower.roots=roots;
flight.sync(null);
restored();
const rigid=window.__dreamModel.rigid;
let allocated=0,freed=0;
window.__dreamModel.rigid=(...args)=>{
  if(allocated===3)throw new Error("interrupted rig");
  const part=rigid(...args);
  allocated++;
  for(const r of [part.geometry,part.material])r.addEventListener("dispose",()=>freed++);
  return part;
};
sync("hall",3500);
window.__dreamModel.rigid=rigid;
assert.equal(freed,6);
assert(wings.hall.map.visible && !frames.size);
flight.sync(null);
restored();
const dreamView=window.__campusWorld.dreamView;
sync("tower",3600);
const interrupted=observe(wings.tower);
window.__campusWorld.dreamView=eye=>{
  if(eye)throw new Error("lost spectator camera");
  dreamView(null);
};
advance(100);
window.__campusWorld.dreamView=dreamView;
interrupted.disposed();
tracking(false);
assert(wings.tower.map.visible && !frames.size && !bar.hidden);
assert(ui.flightStage.textContent.includes("未能加载"));
flight.sync(null);
restored();
assert.equal(warnings.length,3);

// Every launch in one snapshot gets one pose time and a single room loop.
const batch=(ids,elapsedMs=0,instance="group")=>flight.sync({instance,
  buildingFlights:ids.map(id=>typeof id==="string"?{building:id,elapsedMs,durationMs:16000}:id),
  buildingFlight:{building:"17",elapsedMs:0}});
const trio=["27","28","29"];
batch(trio);
tracking(true);
assert.equal(K.scene.children.length,3);
const target=ui.flightTarget;
assert.equal(target.hidden,false);
assert.equal(target.options.length,4);
assert.equal(target.value,"");
const original=[...K.scene.children];
advance(8500);
checkFraming("trio",8500);
const angle=Math.atan2(view.eye[0]-view.aim[0],view.eye[2]-view.aim[2]);
const horizontal=trio.map(id=>{
  const [x,,z]=blocks[id].pivot;
  return x*Math.cos(angle)-z*Math.sin(angle);
}).sort((a,b)=>a-b);
assert(horizontal.slice(1).every((x,i)=>x-horizontal[i]>29),"avoid hiding the library behind the tower");
target.value="29";
target.onchange();
assert.deepEqual(original.map(root=>root.visible),[false,false,true]);
advance(0);
assert(ui.flightStage.textContent.startsWith(blocks["29"].name));
assert.equal(view.aim[0],blocks["29"].pivot[0]);
let shared;
original[0].traverse(o=>{if(o.isMesh && !shared)shared=o.geometry;});
let disposed=0;
shared.addEventListener("dispose",()=>disposed++);
batch(["28","27"],250);
assert.equal(target.value,"","selected building recalled, switch back to panorama");
assert(K.scene.children.every(root=>root.visible));
assert(two.map.visible && !one.map.visible && !wings["28"].map.visible);
assert.equal(K.scene.children.length,2);
assert.equal(K.scene.children[0],original[0]);
assert.equal(ui.flightProgress.value,8.5);
assert.equal(disposed,0);
listeners.keydown({code:"KeyW"});
batch(["28","27","29","29"]);
advance(500);
tracking(false);
assert.equal(K.scene.children.length,3);
assert.equal(ui.flightProgress.value,.5);
assert.equal(K.scene.children[0],original[0]);
assert.notEqual(K.scene.children[2],original[2]);
batch(["29"]);
assert.equal(target.hidden,true);
assert(one.map.visible && !two.map.visible);
assert.equal(disposed,0);
batch([]);
restored();
assert.equal(disposed,1);

const all=Object.keys(catalog);
context.innerWidth=1360; context.innerHeight=820;
batch(all);
advance(0);
assert.equal(K.scene.children.length,35);
assert.equal(target.options.length,36);
assert(all.every(id=>!wings[id].map.visible));
const library=K.scene.children[all.indexOf("28")];
const neighbour=K.scene.children[all.indexOf("27")].children[0];
const beforeSolo=neighbour.position.clone();
target.value="28";
target.onchange();
assert(K.scene.children.every(root=>root.visible===(root===library)));
advance(8500);
assert(!neighbour.position.equals(beforeSolo),"hidden rigs continue animating");
assert(K.scene.children.every(root=>root.visible===(root===library)));
assert(all.every(id=>!wings[id].map.visible));
checkFraming("library solo",8500);
ui.flightView.onclick();
assert(K.scene.children.every(root=>root.visible),"player view immediately restores all rigs");
ui.flightView.onclick();
assert(K.scene.children.every(root=>root.visible===(root===library)));
target.value="";
target.onchange();
assert(K.scene.children.every(root=>root.visible),"panorama immediately restores all rigs");
batch([]);
restored();
batch(all);
for(const delta of [0,6500,5000,2500]){
  advance(delta);
  checkFraming("35 buildings",ui.flightProgress.value*1000);
}
batch(all,16000);
assert.equal(K.scene.children.length,0);
assert.equal(frames.size,0);
tracking(false);
assert(all.every(id=>!wings[id].map.visible));
batch(all.slice(1),16000);
assert(wings[all[0]].map.visible && all.slice(1).every(id=>!wings[id].map.visible));
batch([]);
restored();
batch(trio);
assert.equal(target.hidden,false);
batch([]);
restored();
batch([{building:"27",elapsedMs:2000,durationMs:8000},{building:"29",elapsedMs:17000}]);
assert.equal(ui.flightProgress.value,4);
assert(!one.map.visible && !two.map.visible);
assert.equal(K.scene.children.length,1);
advance(6000);
assert.equal(K.scene.children.length,0);
batch([]);
restored();
wings.tower.roots=[];
batch(["27","tower","29"]);
assert.equal(K.scene.children.length,2);
assert(wings.tower.map.visible && !one.map.visible && !two.map.visible);
assert.equal(warnings.length,4);
advance(16000);
assert(ui.flightStage.textContent.includes("未能加载"));
wings.tower.roots=roots;
batch([]);
restored();

// A slow client keeps the original campus in view while the next batch
// is built. Already prepared rigs can be recalled before the next frame.
const build=window.__dreamPanels.build;
window.__dreamPanels.build=(...args)=>{now+=17;return build(...args);};
batch(all);
assert.equal(K.scene.children.length,1);
assert.equal(target.options.length,36);
assert(wings[all[1]].map.visible && !wings[all[0]].map.visible);
batch(all.slice(1));
assert(wings[all[0]].map.visible && !wings[all[1]].map.visible);
advance(1500);
assert.equal(K.scene.children.length,34);
window.__dreamPanels.build=build;
batch([]);
restored();

// The same launch controller must fit extreme silhouettes without humanoid plates.
const form={name:"星轨",parts:[
  {shape:"box",at:[1,3,-24],size:[.4,1,2],color:"#3F8798",mirrorX:true,row:{count:4,step:[0,0,16]},rotate:[18,36,54]},
  {shape:"sphere",at:[0,3,0],size:[2,1,51],color:"#74ADCA",finish:"glass"}
]};
const wideForm={name:"浮翼",parts:[{shape:"box",at:[-10,0,0],size:[70,1,22],color:"#7723CC"}]};
const flightItem=(appearance,elapsedMs=0)=>({building:"27",elapsedMs,appearance});
const style=window.__dreamModel;
assert.equal(style.cost(form.parts,true),9);
assert.equal(style.cost(form.parts),0);
assert.equal(style.cost([{...form.parts[0],radial:10}],true),0);
for (const appearance of [form,wideForm])for(const [w,h] of [[1360,820],[375,812]]){
  context.innerWidth=w;context.innerHeight=h;
  batch([flightItem(appearance)]);
  const custom=observe(one,true);
  let last=0;
  for(const t of [0,1600,2900,3700,5200,6400,8100,9700,11200,12000,13200,14000]){
    advance(t-last);
    checkFraming(appearance.name,t);
    last=t;
  }
  const meshes=[];
  custom.root.traverseVisible(node=>{if(node.isMesh)meshes.push(node.name);});
  assert(meshes.includes("DreamFlightBody"));
  assert(!meshes.includes("DreamFlightArmor"));
  assert(ui.flightStage.textContent.includes(appearance.name));
  batch([]);
  custom.disposed();
  restored();
}
context.innerWidth=1360;context.innerHeight=820;
batch([flightItem(form,8000),"29"]);
const [firstBody,secondBody]=K.scene.children;
advance(0);
checkFraming("mixed",8000);
batch([flightItem({parts:form.parts,name:form.name},8500),"29"]);
assert.equal(K.scene.children[0],firstBody,"key order is not a design change");
batch([flightItem(wideForm),"29"]);
assert(!one.map.visible && !two.map.visible && !firstBody.parent);
assert(K.scene.children.includes(secondBody));
batch([flightItem(wideForm,16000)]);
assert(!one.map.visible && two.map.visible);
batch([flightItem(form)]);
assert(!one.map.visible && K.scene.children.length===1);
batch([]);
restored();

reduced=true;
sync("27",0);
const quiet=observe(one,true);
tracking(false);
window.__campusDream=false;
advance(50);
quiet.disposed();
restored();
console.log("Dream flight:",Object.keys(catalog).length,
  "catalog frames, synchronized fleets, selective recall, slow preparation, camera and disposal passed");
