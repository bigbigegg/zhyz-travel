// Exercise the presentation layer using the same SDK 2 snapshots that arrive over the room socket.
const assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const code=fs.readFileSync(path.join(__dirname,"../site/dream-world.js"),"utf8");
const dom={}, actors=[], moves=[], roots=[];
function element() {
  const children={};
  return {style:{},hidden:true,click(){},append(){},replaceChildren(){},toggleAttribute(){},blur(){},
    insertAdjacentHTML(){},querySelector(key){return children[key] ||= element();}};
}
const document={body:{classList:{contains:()=>false},dataset:{}},head:element(),
  getElementById:id=>dom[id] ||= element(),createElement:element};
let position=[0,0,0], walking=true, permitted=true, tick, sent=0, rendered=0;
const window={addEventListener(){},__dreamProps:{sync:props=>props.length},__dreamActors:{sync:rows=>actors.push(rows)},
  __campusRequestRender:()=>rendered++,__campusWorld:{
    getPlayer:()=>({position}),project:()=>({visible:true,x:400,y:200}),isWalking:()=>walking,
    teleportPlayer(...args){moves.push(args);return permitted;},
    getActorRoot:()=>({position:{set(...args){roots.push(args);position=args;}}}),syncMovement:()=>sent++}};
const frames=new Map();
let serial=0;
function advance(time) {
  assert.equal(frames.size,1,"only one weather animation loop");
  const [[id,fn]]=frames;
  frames.delete(id);
  fn(time);
}
vm.runInNewContext(code,{document,window,performance,clearTimeout,
  requestAnimationFrame(fn){frames.set(++serial,fn);return serial;},
  cancelAnimationFrame(id){frames.delete(id);},
  setInterval(fn){tick=fn;return 1;},clearInterval(){tick=null;},innerWidth:800,innerHeight:600});
const {sync}=window.__roomDream;
const {dreamTask:task,dreamApproach:go,dreamNext:next,dreamPin:pin}=dom;
const label=task.querySelector("span"), distance=task.querySelector("small");
const base={sdk:"2",instance:"a",revision:1,title:"梦境",timers:{},props:[],options:[]};
const guard={id:61000,name:"保安01",origin:"canteen2",place:"二饭堂门廊",x:-60.409,y:.26,z:-141.127,
  approach:[-66.184,.105,-141.777,1.46],appearance:{height:1.9}};
const indoor={id:61001,name:"小明02",building:"27",place:"厚德楼① 1 层 · 办公室 3",
  x:14,y:4,z:3,approach:[10,4,6,0]};
const field={id:61002,name:"向导",origin:"here",place:"房主选定的前方",x:0,y:0,z:6};

sync(null);
assert.equal(actors.at(-1).length,0);
const only={...base,npcLocations:[guard]};
sync(only);
assert.equal(actors.at(-1),only.npcLocations);
assert.equal(task.hidden,false);
assert.match(label.textContent,/保安01.*二饭堂门廊/);
assert.match(distance.textContent,/北 154 m/);
assert.match(pin.textContent,/角色 154 m/);
assert.equal(go.hidden,false);
assert.match(go.textContent,/前往二饭堂门廊/);
assert.equal(next.hidden,true);
assert.equal(moves.length,0,"never auto-teleport");
walking=false;
go.onclick();
assert.equal(moves.length,0);
walking=true;
go.onclick();
const [x,y,z]=guard.approach;
assert.deepEqual(moves[0],[x,z,y,Math.atan2(guard.x-x,guard.z-z)]);
assert.deepEqual(roots[0],[x,y,z]);
assert.equal(sent,1);
assert.equal(rendered,1);
tick();
assert.equal(pin.hidden,true,"keep faces unobstructed at talking distance");
assert.match(distance.textContent,/东 6 m/);

const group={...base,npcLocations:[guard,indoor,field]};
sync(group);
assert.match(next.textContent,/1\/3.*切换角色/);
next.onclick();
assert.match(label.textContent,/小明02.*厚德楼①.*办公室 3/);
assert.match(go.textContent,/前往角色门外/);
permitted=false;
go.onclick();
assert.equal(sent,1);
assert.equal(go.hidden,false);
permitted=true;
go.onclick();
assert.deepEqual(moves.at(-1),[10,6,4,Math.atan2(4,-3)]);
assert.deepEqual(roots.at(-1),[10,4,6]);
sync({...group,npcLocations:[field,guard,indoor]});
assert.match(label.textContent,/小明02/,"retain focus by id across snapshots");
next.onclick();
assert.match(label.textContent,/向导/);
assert.equal(go.hidden,true);
go.onclick();
assert.equal(sent,2,"no fallback teleport without a server pose");

position=[0,0,0];
const quest={...group,entry:[10,0,0],entries:[[10,0,0],[0,0,3]],approach:[9,0,0,1.1],
  questStatus:"inactive",visited:[],goal:2,objective:"探索"};
sync(quest);
assert.match(go.textContent,/前往任务楼层的门外/);
assert.match(distance.textContent,/南 3 m/,"nearest eligible quest entrance");
assert.match(next.textContent,/切换目标/);
go.onclick();
assert.deepEqual(moves.at(-1),[9,0,0,1.1]);
next.onclick();
assert.match(label.textContent,/探索.*保安01/);
assert.match(distance.textContent,/北 158 m/);
assert.match(go.textContent,/前往二饭堂门廊/);
sync({...group,instance:"b",npcLocations:[field,guard]});
assert.match(label.textContent,/向导/,"reset focus when changing rooms");

const prop={id:"one",name:"灯",height:2,x:3,y:0,z:0};
sync({...base,props:[prop,{...prop,id:"two",name:"椅子"}]});
assert.equal(actors.at(-1).length,0);
assert.match(next.textContent,/切换造物/);
next.onclick();
assert.match(label.textContent,/椅子/);
sync({...base,revision:2,props:[{...prop,height:4},{...prop,id:"two",name:"椅子"}]});
assert.match(label.textContent,/灯.*4 米/);
position=[0,0,0];
let current=[-5,0,0];
window.__dreamProps.position=id=>id==="pig" ? current : null;
const pig={...prop,id:"pig",name:"小猪",motion:"walk",walk:{x:3,z:0,dx:6,dz:0,legMs:6000,turnMs:700,elapsedMs:0}};
sync({...base,revision:3,props:[pig]});
assert.match(distance.textContent,/西 5 m/);
current=[0,0,2];
tick();
assert.match(distance.textContent,/南 2 m/,"follow the moving prop between server updates");
assert.match(pin.textContent,/2 m/);
current=null;
tick();
assert.match(distance.textContent,/东 3 m/,"use snapshot position before the renderer is available");
const walkingPig={...pig,x:5,walk:{...pig.walk,elapsedMs:2000}};
sync({...base,revision:4,props:[walkingPig,prop]});
assert.match(label.textContent,/灯/,"publishing another creation focuses the new prop");
sync({...base,revision:5,props:[{...walkingPig,x:8,walk:{...pig.walk,elapsedMs:5000}},prop]});
assert.match(label.textContent,/灯/,"a clock advance on the same route preserves focus");
const movedPig={...walkingPig,z:4,walk:{...walkingPig.walk,z:4}};
sync({...base,revision:6,props:[movedPig,prop]});
assert.match(label.textContent,/小猪/,"moving the actual route focuses the relocated pig");
sync({...base,revision:7,props:[{...movedPig,height:1},prop,{...prop,id:"third",name:"风筝"}]});
assert.match(label.textContent,/风筝/,"new creations take priority over edits to older ones");
sync(only);
sync(null);
assert.equal(actors.at(-1).length,0,"release skins when leaving");
assert.equal(task.hidden,true);
assert.equal(pin.hidden,true);
assert.equal(tick,null);
go.onclick();
assert.equal(sent,3);
sync(only);
sync({sdk:"1"});
assert.equal(actors.at(-1).length,0);
// Use the real Three material and geometry bundled with the campus renderer.
const tour=fs.readFileSync(path.join(__dirname,"../site/tour-3c5557f5aaed.js"),"utf8");
const stop=tour.indexOf("var Vt=S2.clamp;function y9(");
assert(stop>0);
const kit=vm.runInNewContext(tour.slice(0,stop)+`
  return {scene:new O5(),Mesh:m2,BufferGeo:E2,F32:f2,Shader:a1};})();`);
function observeWeather(count) {
  assert.equal(kit.scene.children.length,1);
  const [mesh]=kit.scene.children;
  assert.equal(mesh.name,"DreamWeather");
  assert.equal(mesh.geometry.index.count,count*6);
  assert.equal(mesh.geometry.attributes.position.count,count*4);
  assert.equal(mesh.material.depthWrite,false);
  assert.equal(mesh.material.depthTest,true);
  assert(mesh.material.transparent);
  const disposed=[0,0];
  [mesh.geometry,mesh.material].forEach((r,i)=>r.addEventListener("dispose",()=>disposed[i]++));
  return {mesh,uniforms:mesh.material.uniforms,disposed() {
    assert.equal(mesh.parent,null);
    assert.deepEqual(disposed,[1,1],"dispose geometry and material exactly once");
  }};
}
const stars={...base,weather:"stars"}, heart={shape:"heart",color:"#FF528F",size:1.4};
sync({...stars,particle:heart});
assert.equal(document.body.dataset.authoredColors,"true");
advance(120);
sync({...stars,particle:{...heart,color:"#ff0000"}});
window.__campusMobKit=kit;
advance(600);
const custom=observeWeather(760);
assert.equal(custom.uniforms.time.value,.6);
assert.equal(custom.uniforms.shape.value,0);
assert.equal(custom.uniforms.particleSize.value,1.4);
assert.deepEqual([...custom.uniforms.tint.value],[1,0,0],"apply latest snapshot when scene becomes ready");
sync({...stars,particle:heart});
assert(custom.uniforms.tint.value[1]>.08 && custom.uniforms.tint.value[1]<.09,"linear tint");
assert(custom.uniforms.tint.value[2]>.27 && custom.uniforms.tint.value[2]<.28);
const positions=custom.mesh.geometry.attributes.position;
for(const [i,shape] of ["heart","star","diamond","circle","petal"].entries()) {
  const particle={shape,color:"#12aBef",size:.5+i*.625};
  sync({...stars,particle});
  assert.equal(custom.uniforms.shape.value,i);
  assert.equal(custom.uniforms.particleSize.value,particle.size);
  const tint=custom.uniforms.tint.value;
  sync({...stars,particle:{...particle,color:"#12ABEF"}});
  advance(1500+i*1000);
  assert.equal(custom.uniforms.time.value,i+1.5);
  assert.equal(kit.scene.children[0],custom.mesh,"change uniforms without reseeding particles");
  assert.equal(custom.mesh.geometry.attributes.position,positions);
  assert.equal(custom.uniforms.tint.value,tint,"no update for identical style");
}
const originalSource=custom.mesh.material.fragmentShader;
const points=[[0,1],[.25,-.5],[1,-1],[0,-.75],[-1,-1],[-.25,-.5]];
const polygon={...heart,shape:"polygon",points};
sync({...stars,particle:polygon});
const buffer=custom.uniforms.points.value;
assert.equal(custom.uniforms.shape.value,5);
assert.equal(custom.uniforms.pointCount.value,6);
assert.equal(buffer.length,32,"fixed uniform capacity");
assert.deepEqual([...buffer.slice(0,12)],points.flat(),"local coordinates preserve upward Y");
const sameTint=custom.uniforms.tint.value;
sync({...stars,particle:{...polygon,points:points.map(p=>[...p])}});
assert.equal(custom.uniforms.tint.value,sameTint,"identical contours do not touch material state");
points[0][1]=.8125;
assert.equal(buffer[1],1,"a snapshot cannot mutate GPU inputs behind the renderer");
sync({...stars,particle:polygon});
assert.equal(buffer[1],.8125,"a single changed vertex updates the active shape");
const ring=Array.from({length:16},(_,i)=>[Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)]);
sync({...stars,particle:{...polygon,points:ring}});
assert.equal(custom.uniforms.pointCount.value,16);
assert.deepEqual([...buffer],ring.flat().map(Math.fround));
sync({...stars,particle:{...polygon,points:[[0,1],[1,-1],[-1,-1]]}});
assert.equal(custom.uniforms.pointCount.value,3);
assert.deepEqual([...buffer.slice(0,6)],[0,1,1,-1,-1,-1]);
assert(buffer.slice(6).every(v=>v===0),"shorter shapes clear unused vertices");
advance(6500);
assert.equal(custom.uniforms.time.value,6.5);
assert.equal(custom.uniforms.points.value,buffer);
assert.equal(custom.mesh.material.fragmentShader,originalSource,"points are data, never generated shader code");
assert.equal(custom.mesh.geometry.attributes.position,positions);
assert.equal(kit.scene.children[0],custom.mesh,"contour changes retain the meteor field");
sync({...stars,particle:heart});
assert.equal(custom.uniforms.pointCount.value,0);
assert(buffer.every(v=>v===0));
sync(stars);
custom.disposed();
const legacy=observeWeather(1150);
assert.deepEqual(Object.keys(legacy.uniforms),["time"]);
const invalidContours=[null,undefined,{},[],[[1,0],[0,-1]],ring.concat([[0,0]]),
  ...[[0],[-1,0,1],[0,1.01],[-1.01,0],[NaN,0],[0,Infinity],["0",0],[true,0],
      ["discard;",0],null].map(point=>[[0,1],[1,-1],point])];
for(const particle of [{...heart,shape:"unsupported"},{...heart,color:"#fff"},{...heart,points},
  ...invalidContours.map(points=>({...polygon,points})),
  {...heart,size:3.01},{...heart,size:.49},{...heart,size:NaN},{shape:"heart"}]) {
  sync({...stars,particle});
  assert.equal(kit.scene.children[0],legacy.mesh,"invalid style uses original star field");
}
sync({...stars,particle:heart});
legacy.disposed();
const restored=observeWeather(760);
sync({...base,weather:"rain",particle:heart});
restored.disposed();
const rain=observeWeather(2100);
assert.deepEqual(Object.keys(rain.uniforms),["time"]);
sync({...base,weather:"clear"});
rain.disposed();
assert.equal(frames.size,0);
assert.equal(kit.scene.children.length,0);
sync({...stars,particle:heart});
const final=observeWeather(760);
sync(null);
final.disposed();
assert.equal(frames.size,0);
assert.equal(kit.scene.children.length,0);
console.log("dream-world navigation, meteor styles, live changes and disposal tests passed");

sync({...base,light:"dream",props:[{...prop,color:"#8A2BE2"}]});
assert.equal(document.body.dataset.authoredColors,"true");
sync({...base,light:"dream"});
assert.equal(document.body.dataset.authoredColors,undefined);
