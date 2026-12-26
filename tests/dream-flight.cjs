// Real bundled Three, panel clipping, articulated rig and controller. The campus
// fixture is 18 disjoint faces; dream-panels.cjs separately covers the full GLB.
const assert=require("node:assert/strict");
const fs=require("node:fs"), vm=require("node:vm"), path=require("node:path");
const read=file=>fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
const tour=read("tour-3c5557f5aaed.js"), stop=tour.indexOf("var Vt=S2.clamp;function y9(");
assert(stop>0);
const K=vm.runInNewContext(tour.slice(0,stop)+`
  return {scene:new O5(),Group:D2,Mesh:m2,Vector3:C,BufferGeo:E2,F32:f2,Basic:o1,Shader:a1};})();`);

function element() {
  const set=new Set();
  const classList={add:k=>set.add(k),remove:k=>set.delete(k),contains:k=>set.has(k),
    toggle:(k,on)=>on?set.add(k):set.delete(k)};
  return {classList,hidden:false,textContent:"",blur(){}};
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
function wing(x,z,yaw) {
  const vertices=[], indices=[];
  for(const a of [-18,0,18])for(const b of [-8,0,8])for(const c of [-6,6]) {
    const n=vertices.length/3;
    vertices.push(a-3,b-2,c-2, a+3,b-2,c-2, a,b+2,c+2);
    indices.push(n,n+1,n+2);
  }
  const geometry=new K.BufferGeo(), material=new K.Basic();
  geometry.setAttribute("position",new K.F32(vertices,3));
  geometry.setIndex(indices);
  const map=new K.Mesh(geometry,material);
  map.position.set(x,12.25,z);
  map.rotation.y=yaw;
  map.updateMatrixWorld(true);
  map.matrixAutoUpdate=map.matrixWorldAutoUpdate=false;
  for(const resource of [geometry,material])resource.addEventListener("dispose",()=>mapDisposals++);
  return {map,roots:[map],setHidden(hidden){map.visible=!hidden;}};
}
const one=wing(-138.4875,-181.4554,.402791),two=wing(-78.2824,-227.65,.402791+Math.PI/2);
const window={__campusDream:true,__campusMobKit:K,
  __campusWorld:{
    dreamBuilding:id=>ready?({"27":one,"29":two})[id]:null,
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
  assert.equal(panels.length,18);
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
  assert(one.map.visible && two.map.visible && bar.hidden);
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

reduced=true;
sync("27",0);
const quiet=observe(one,true);
tracking(false);
window.__campusDream=false;
advance(50);
quiet.disposed();
restored();
console.log("Dream flight: reconstruction, lift, persistent vacancy, room changes, camera and disposal passed");
