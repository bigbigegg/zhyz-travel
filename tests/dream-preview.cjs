// Real Three geometry and camera transforms, with local-only renderer and DOM stubs.
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=file=>fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
const tour=read("tour-3c5557f5aaed.js");
const kit=vm.runInNewContext(tour.slice(0,tour.indexOf("var Vt=S2.clamp;function y9("))+`
  return {scene:new O5(),camera:new z2(),PerspectiveCamera:z2,Vector3:C,Mesh:m2,Shader:a1,
    F32:f2,BufferGeo:E2,RenderTarget:P0,Scene:O5,SRGB:U2};})();`);
let liveTarget={},target=liveTarget,face=2,mip=4,disposals=0,resources=0,fail=false,reads=0;
const views=[], photos=[], tints=[], flightBounds=[];
const renderer={
  shadowMap:{autoUpdate:true,needsUpdate:true},
  getRenderTarget:()=>target,getActiveCubeFace:()=>face,getActiveMipmapLevel:()=>mip,
  getContext:()=>({isContextLost:()=>false}),
  setRenderTarget(rt,f=0,m=0) {
    target=rt;face=f;mip=m;
    if(rt!==liveTarget)watch(rt);
  },
  clear(){assert.notEqual(target,liveTarget);},
  render(scene,camera){
    assert.notEqual(camera,kit.camera);
    assert.notEqual(scene,kit.scene);
    assert.equal(kit.scene.children.length,0);
    assert.equal(renderer.shadowMap.needsUpdate,false);
    assert.equal(renderer.shadowMap.autoUpdate,false);
    const [model,backdrop]=scene.children;
    assert(model.name.startsWith("DreamProp-"));
    if(model.material.uniforms.bodyTint)tints.push(Array.from(model.material.uniforms.bodyTint.value));
    assert(backdrop.isMesh);
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    if(model.name==="DreamProp-flight_28"){
      const min=new kit.Vector3(Infinity,Infinity,Infinity), max=min.clone().negate();
      model.traverse(node=>{
        const p=node.geometry.attributes.position;
        for(let i=0;i<p.count;i++){
          const point=new kit.Vector3().fromBufferAttribute(p,i);
          min.min(point);max.max(point);
        }
      });
      flightBounds.push({span:max.clone().sub(min),center:min.add(max).multiplyScalar(.5)});
    }
    scene.traverse(obj=>{
      if(obj.isMesh) {watch(obj.geometry);watch(obj.material);}
    });
    model.traverse(node=>{
      const p=node.geometry.attributes.position;
      for(let i=0;i<p.count;i++) {
        const vertex=new kit.Vector3().fromBufferAttribute(p,i).applyMatrix4(node.matrixWorld).project(camera);
        assert(Math.abs(vertex.x)<1 && Math.abs(vertex.y)<1 && Math.abs(vertex.z)<1,"entire model fits");
      }
    });
    views.push(camera.getWorldDirection(new kit.Vector3()));
    if(fail)throw Error("render interrupted");
  },
  readRenderTargetPixels(rt,x,y,w,h,pixels) {
    assert.equal(rt,target);
    assert.deepEqual([x,y,w,h],[0,0,640,400]);
    pixels[pixels.length-4*w]=41;
    pixels[0]=83;
    reads++;
  }
};
function watch(asset) {
  resources++;
  asset.addEventListener("dispose",()=>disposals++);
}
class Element {
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=nodes;}
  setAttribute(k,v){this.attrs[k]=v;}
  getContext(){
    assert.equal(this.tag,"canvas");
    return {
      createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
      putImageData:({data})=>photos.push([data[0],data[data.length-this.width*4]])
    };
  }
}
let host=null;
const document={createElement:tag=>new Element(tag),getElementById:id=>id==="extModels" ? host : null};
const window={__campusMobKit:kit,__campusWorld:{dreamCaptureSource:()=>({renderer})}};
for(const file of ["dream-model.js","dream-props.js","dream-preview.js"])vm.runInNewContext(read(file),{window,document});
const {show}=window.__dreamPreview;
const item={id:"天灯",kind:"model",height:7,parts:[
  {shape:"box",size:[2,2,2],at:[1,2,1],color:"#f04319"},
  {shape:"cone",size:[3,1,3],at:[1,3,1],finish:"glass",color:"#fffaad"}
]};
const side={...item,id:"轮",yaw:90,height:.2,parts:[
  {shape:"torus",at:[12,0,2],size:[20,1,.03],color:"#cc7411",finish:"metal"}
]};
function restored() {
  assert.equal(resources,disposals);
  assert.equal(target,liveTarget);
  assert.deepEqual([face,mip],[2,4]);
  assert.deepEqual(renderer.shadowMap,{autoUpdate:true,needsUpdate:true});
  assert.equal(kit.scene.children.length,0);
  assert(kit.camera.position.equals(new kit.Vector3()));
}
show([item]);
assert.equal(views.length,0,"no container yet");
host=new Element("div");
show([]);
assert(host.hidden);
assert.equal(show([{kind:"poop"},item,side]),item,"report the first displayable model after filtering");
const [,header,canvas,note,footer]=host.children;
const [title,nav]=header.children, [prev,count,next]=nav.children;
const [stats,angles]=footer.children, [front,angle,back]=angles.children;
assert(!host.hidden && !canvas.hidden && note.hidden);
assert(title.textContent.includes("天灯") && stats.textContent.includes("7 米"));
assert.equal(count.textContent,"1 / 2");
assert.equal(front.attrs["aria-pressed"],"true");
front.onclick();
assert.equal(views.length,1,"static view remains cached on canvas");
angle.onclick();
back.onclick();
assert(Math.abs(views[0].x)<.001 && views[0].z<-.9);
assert(views[1].x<-.5 && views[1].z<-.5);
assert(views[2].z>.9);
next.onclick();
assert.equal(count.textContent,"2 / 2");
assert(title.textContent.includes("轮") && stats.textContent.includes("0.2 米"));
angle.onclick();
front.onclick();
prev.onclick();
assert.equal(views.length,7);
assert.equal(reads,7);
assert.deepEqual(photos,Array(7).fill([41,83]));
restored();
fail=true;
next.onclick();
assert(canvas.hidden && !note.hidden);
restored();
fail=false;
front.onclick();
assert(!canvas.hidden && note.hidden);
show([item]);
assert(host.children[1].children[1].hidden);
show([{kind:"poop"},null,{...item,parts:[]}]);
assert(host.hidden && !host.children.length);
const statue={kind:"poop",id:"气泡",height:4,bubbles:true};
show([{...statue,color:"#A855F7"},statue]);
const [,purpleHead,purpleCanvas,,purpleFoot]=host.children;
assert(!host.hidden && !purpleCanvas.hidden);
assert.match(purpleFoot.children[0].textContent,/4 米.*便便.*#A855F7/);
const [,sideView,backView]=purpleFoot.children[1].children;
sideView.onclick();
backView.onclick();
assert.equal(tints.length,3);
for(const color of tints) {
  assert.deepEqual(color,tints[0]);
  assert(color[2]>color[0] && color[0]>color[1] && color[3]===1);
}
purpleHead.children[1].children[2].onclick();
assert.deepEqual(tints.at(-1),[0,0,0,0]);
assert.match(purpleFoot.children[0].textContent,/默认棕色/);
restored();
// The cockpit and long tail share one uniform scale despite different material batches.
const mech={kind:"flight",id:"flight_28",buildingName:"图书馆",name:"鳄鱼机器人",parts:[
  {shape:"box",size:[1,1,14],at:[2,3,0],color:"#007741",finish:"metal"},
  {shape:"box",size:[1,1,2],at:[2,3,8],color:"#34FEAB",finish:"glass"},
  {shape:"box",size:[.2,.3,.4],at:[.5,3,0],radial:4,color:"#BBFF22"}
]};
assert.equal(show([mech,item]),mech);
const [,mechHead,mechCanvas,,mechFoot]=host.children;
assert.match(mechHead.children[0].textContent,/图书馆.*鳄鱼机器人/);
assert.match(mechFoot.children[0].textContent,/自定义机甲 · 6 个部件/);
assert.doesNotMatch(mechFoot.children[0].textContent,/米|undefined/);
assert(!mechCanvas.hidden && views.at(-1).x<-.75);
assert.match(mechCanvas.attrs["aria-label"],/图书馆.*鳄鱼机器人.*斜侧/);
const [fore,oblique,aft]=mechFoot.children[1].children;
assert.equal(oblique.attrs["aria-pressed"],"true");
fore.onclick();
aft.onclick();
assert.equal(flightBounds.length,3);
for(const {span,center} of flightBounds) {
  assert(center.length()<.0001,"center the whole body including glass");
  assert(Math.abs(span.z-5)<.0001 && Math.abs(span.z/span.y-16)<.0001,"long body stays proportional");
}
mechHead.children[1].children[2].onclick();
assert.match(mechFoot.children[0].textContent,/高 7 米/);
mechHead.children[1].children[0].onclick();
assert.equal(oblique.attrs["aria-pressed"],"true");
restored();
show([item]);
show([]);
assert(host.hidden && !host.children.length);
restored();
console.log("Dream draft preview: three angles, selection, bounds, clear, recovery and disposal passed");

const sample={...item,parts:[{...item.parts[0],joint:"rim"}],
  animation:{bpm:120,beats:8,delay:1,tracks:[{id:"rim",pivot:[0,1,0],keys:[[0,0,0,0],[4,0,0,45]]}]}};
show([sample]);
const [, ,motionCanvas,,motionFoot,timeline]=host.children;
assert(!motionCanvas.hidden && !timeline.hidden);
assert.match(motionFoot.children[0].textContent,/120 BPM.*8 拍.*4 秒.*延迟 1 秒/);
const [,slider,stamp]=timeline.children;
assert.match(stamp.textContent,/等待/);
slider.value=600;
slider.oninput();
assert.match(stamp.textContent,/3.00 \/ 5 秒.*4.0 拍/);
assert(!motionCanvas.hidden);
restored();
show([]);
