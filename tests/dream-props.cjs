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
assert.equal(sync([{...moved,height:12},{...statue,id:"tiny",height:1}]),2);
disposed(body);
const [tall,tiny]=scene.children, [foam]=tiny.children;
checkShape(tall,12);
checkShape(tiny,1);
assert.equal(sync([{...statue,kind:"unknown"},{...statue,id:"bad",height:NaN}]),0);
for(const mesh of [tall,tiny,foam])disposed(mesh);
assert.equal(sync([statue,{...statue,id:"other"}]),2);
assert.equal(frames.size,1);
assert.equal(sync([]),0);
assert.equal(scene.children.length,0);
assert.equal(frames.size,0);
console.log("Dream props: metre bounds, closed spiral, bubbles, sync, resize and disposal passed");
