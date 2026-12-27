// Project real frame shapes through the entity view without a GPU.
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const canvas=new Proxy({},{get:()=>()=>{}});
const element=()=>{
  const children={};
  return {style:{},append(){},replaceChildren(){},before(){},getContext:()=>canvas,
    querySelector:key=>children[key] ||= element(),querySelectorAll:()=>[element(),element()]};
};
const document={head:element(),getElementById:element,createElement:element};
const meshes=new Set(),moves=[],frames=new Map();
let serial=0,disposed=0;
const window={__campusMobKit:{scene:{add(mesh){meshes.add(mesh);}}},
  __campusWorld:{isWalking:()=>true,getPlayer:()=>({position:[0,0,0]}),project:()=>null,
    teleportPlayer:(...args)=>moves.push(args)},
  __dreamModel:{build(kit,def){
    return {mesh:{position:{set(x,y,z){Object.assign(this,{x,y,z});}},rotation:{},
      geometry:{dispose(){disposed++;}},material:{dispose(){},uniforms:{gait:{value:new Float32Array(4)}}},
      removeFromParent(){meshes.delete(this);}}};
  }}};
vm.runInNewContext(fs.readFileSync(__dirname+"/../site/dream-entities.js","utf8"),
  {document,window,innerWidth:1280,innerHeight:720,performance,
   requestAnimationFrame:f=>{frames.set(++serial,f);return serial;},cancelAnimationFrame:id=>frames.delete(id)});
function animate(){
  assert.equal(frames.size,1);
  const [[id,fn]]=frames;
  frames.delete(id);
  fn(performance.now());
}
const view=window.__dreamEntities;
const game={run:1,paths:[[[0,0],[10,10]]],teams:{7:"blue",8:"red"},
  factions:[{id:"blue",capacity:1,color:"#0000ff"},{id:"red",capacity:1,color:"#ff0000"}],
  types:[{id:"tower",faction:"blue",appearance:"crystal",hp:650,limit:1},
    {id:"bot",faction:"red",hp:50,limit:4,speed:5}],
  spawns:{blue:[[1,1]],red:[[9,9]]},units:[[12,"tower",1,2,0,650],[13,"bot",8,9,0,50]]};
view.sync({instance:"aa",scene:game},8);
animate();
assert.deepEqual(moves[0].slice(0,2),[9,9]);
assert.equal(meshes.size,2);
view.frame({...game,units:game.units.slice(1)});
animate();
assert.equal(meshes.size,1);
assert.equal(moves.length,1);
view.health(0);
view.health(100);
animate();
assert.equal(moves.length,2);
view.sync({instance:"aa",scene:{...game,units:[]},finished:true},8);
view.frame(game);
animate();
assert.equal(meshes.size,0);
view.sync({instance:"aa",scene:{...game,run:2}},8);
animate();
assert.equal(moves.length,3);
view.sync({instance:"ab",scene:{...game,teams:{},factions:[],paths:[],spawns:{},
  types:[{id:"bird",hp:1,limit:1,appearance:{parts:[]}}],units:[[1,"bird",0,0,0,1]]}},8);
animate();
assert.equal(moves.length,3);
assert.equal(meshes.size,1);
view.sync(null,8);
assert.equal(frames.size,0);
assert.equal(meshes.size,0);
assert.equal(disposed,5);
console.log("Dream entities: movement, health, finish, replay, neutral model and cleanup passed");
