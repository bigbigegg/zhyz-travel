// Exercise the presentation layer using the same SDK 2 snapshots that arrive over the room socket.
const assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const code=fs.readFileSync(path.join(__dirname,"../site/dream-world.js"),"utf8");
const dom={}, actors=[], moves=[], roots=[];
function element() {
  const children={};
  return {style:{},hidden:true,append(){},replaceChildren(){},toggleAttribute(){},blur(){},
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
vm.runInNewContext(code,{document,window,performance,clearTimeout,cancelAnimationFrame(){},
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
console.log("dream-world navigation tests passed");
