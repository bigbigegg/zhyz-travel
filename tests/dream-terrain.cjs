// Exercise the production player motor, plus mesh lifecycle with a deferred renderer.
const assert=require("node:assert/strict");
const vm=require("node:vm"), fs=require("node:fs"), path=require("node:path");
const read=file=>fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
let frame=null, checks=0;
const window={
  requestAnimationFrame(fn){frame=fn;return 1;},
  cancelAnimationFrame(){frame=null;},
  __campusDream:true,
  __campusWorld:{recheckFooting(){checks++;}}
};
const context={window};
vm.runInNewContext(read("dream-terrain.js"),context);
const terrain=window.__dreamTerrain;
const ramp={id:"a",shape:"ramp",material:"ice",x:0,y:0,z:0,dx:.6,dz:.8,length:9,width:4,rise:3};
const at=d=>({x:ramp.dx*d,z:ramp.dz*d});
const bridge={...ramp,...at(9),id:"b",y:3,rise:0,shape:"bridge",material:"glass",length:4};
const island={...bridge,...at(13),id:"c",shape:"island",material:"grass",width:8};
const scene=[ramp,bridge,island];
terrain.sync(scene);
assert(frame,"wait for late renderer");
assert.equal(terrain.ground(at(6),10,0),2);
assert.equal(terrain.ground(at(6),1.8,.8),.8);
assert.equal(terrain.ground(at(6),10,2.4),2.4);
assert.equal(terrain.ground({x:3.6-1.68,z:4.8+1.26},10,0),0);
assert.equal(terrain.ground(at(17.01),10,0),0);
terrain.sync([]);
assert.equal(frame,null);
terrain.sync(scene);
const children=new Set();
class Disposable{dispose(){assert(!this.disposed);this.disposed=true;}}
window.__campusMobKit={
  scene:{add(mesh){children.add(mesh);}},
  Mesh:class{
    constructor(geometry,material){
      this.geometry=geometry;this.material=material;
      this.position={set:(...pos)=>this.origin=pos};this.rotation={};
    }
    removeFromParent(){children.delete(this);}
  },
  BufferGeo:class extends Disposable {setAttribute(name,a){this[name]=a;}},
  F32:Float32Array,
  Shader:class extends Disposable {constructor(opts){super();Object.assign(this,opts);}},
  DoubleSide:2
};
frame();
assert.equal(children.size,3);
const [hill,glass,turf]=children;
assert.deepEqual(hill.origin,[0,0,0]);
assert.equal(hill.rotation.y,Math.atan2(-.8,.6));
assert.equal(glass.material.transparent,true);
for(const m of children){
  const geo=m.geometry;
  assert.equal(geo.position.length,geo.layer.length*3);
  assert(geo.position.every(Number.isFinite));
}
// All upper corners use the same start, slope and width as the support query.
assert.deepEqual([...hill.geometry.position.slice(0,9)],[0,0,-2,0,0,2,9,3,2]);
assert(Math.min(...turf.geometry.position.filter((n,i)=>i%3===1)) < -1);
const before=checks;
terrain.sync(scene.map(item=>({...item})));
assert.equal(checks,before);
assert(children.has(glass));
terrain.sync([ramp,{...bridge,material:"stone"},island]);
assert(!children.has(glass) && glass.geometry.disposed && glass.material.disposed);
assert(children.has(hill) && children.has(turf));
terrain.sync([]);
assert.equal(children.size,0);

const source=read("tour-3c5557f5aaed.js");
const start=source.indexOf("function x9(world"), end=source.indexOf(";var{sin:je",start);
const {motor,config}=vm.runInNewContext(source.slice(start,end)+";({motor:x9,config:g8})",context);
const world={killY:-3,ground:()=>0,ceiling:()=>40,slide(){}};
for(const fps of [10,30,60,120]){
  const m=motor(world,config), move=(velocity=0)=>m.step(at(velocity),1/fps);
  window.__campusWorld={recheckFooting(){m.step(at(0),0);}};
  terrain.sync(scene);
  for(const sign of [1,-1]){
    for(let i=0;i<fps*2;i++){
      move(sign*7.1);
      const d=sign===1 ? (i+1)*7.1/fps : 14.2-(i+1)*7.1/fps;
      assert(!m.state.air,"seams must stay grounded");
      assert(Math.abs(m.position.y-Math.min(3,d/3))<1e-6,"slope at "+d+"m");
    }
  }
  const deck={...bridge,y:1.2}, upper={...bridge,id:"upper",y:7};
  terrain.sync([upper,deck]);
  Object.assign(m.position,at(11),{y:0});
  move();
  assert.equal(m.position.y,0,"pass below elevated deck");
  assert(m.jump());
  for(let i=0;i<fps*2 && m.state.air;i++)move();
  assert.equal(m.position.y,1.2,"jump through and land");
  terrain.sync([upper]);
  assert(m.state.air,"removing support wakes the motor");
  for(let i=0;i<fps*2 && m.state.air;i++)move();
  assert.equal(m.position.y,0);
  terrain.sync([]);
}
console.log("Dream terrain: oriented ramps, joins, one-way decks, late renderer and disposal passed");
