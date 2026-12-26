// Use the bundled Three cameras, matrices and scene graph. Stub only WebGL and JPEG encoding.
const assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const read=file=>fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
const tour=read("tour-3c5557f5aaed.js");
const end=tour.indexOf("var Vt=S2.clamp;function y9(");
assert(end>0);
const kit=vm.runInNewContext(tour.slice(0,end)+`
  return {RenderTarget:P0,Scene:O5,PerspectiveCamera:z2,Group:D2,Sprite:z5,
    Vector3:C,SRGB:U2,scene:new O5(),camera:new z2()};})();`);
const group=name=>Object.assign(new kit.Group(),{name});
const map=group("map"), npc=group("npc"), player=group("player"), other=group("remote");
const avatar=group("avatar"), tag=new kit.Sprite(), hiddenTag=new kit.Sprite();
hiddenTag.visible=false;
npc.add(tag,hiddenTag);
// Protect players both under the map and when a descendant is also listed as a root.
player.add(avatar);
map.add(player);
other.add(group("chat"));
const prop=group("DreamProp-a"), foam=group("bubbles");
prop.add(foam);
kit.scene.add(map,npc,other,group("Dream guide"),group("Dream Wand"),group("unrelated"),
  group("DreamWeather"),group("DreamTerrain-b"),prop);
const original=kit.scene.children.slice(), origin=kit.camera.position.clone();
const focus={x:31,y:2,z:-27,height:5}, saved={};
const views=[], seen=[], rows=[], cameras=[];
let target=saved, face=2, mip=3, disposed=0, failAt=-1;
const renderer={
  shadowMap:{autoUpdate:true,needsUpdate:true},
  getContext:()=>({isContextLost:()=>false}),
  getRenderTarget:()=>target, getActiveCubeFace:()=>face, getActiveMipmapLevel:()=>mip,
  setRenderTarget(next,f=0,m=0) {
    target=next; face=f; mip=m;
    if(next!==saved)next.addEventListener("dispose",()=>disposed++);
  },
  clear(){assert.notEqual(target,saved);},
  render(scene,camera) {
    assert.notEqual(camera,kit.camera);
    assert.notEqual(scene,kit.scene);
    assert.equal(target.texture.colorSpace,kit.SRGB);
    assert(camera.layers.isEnabled(1));
    camera.updateMatrixWorld();
    cameras.push(camera.clone());
    views.push([...camera.position.toArray(),...camera.up.toArray()]);
    for(const dy of [0,focus.height]) {
      const pt=new kit.Vector3(focus.x,focus.y+dy,focus.z).project(camera);
      assert(Math.abs(pt.x)<.01 && Math.abs(pt.y)<.9 && Math.abs(pt.z)<1);
    }
    const names=[];
    scene.traverseVisible(obj=>{if(obj!==scene)names.push(obj.name);});
    seen.push(names.sort());
    if(views.length===failAt)throw Error("injected render failure");
  },
  readRenderTargetPixels(rt,x,y,w,h,data) {
    assert.equal(rt,target);
    assert.deepEqual([x,y,w,h],[0,0,480,300]);
    data[0]=11;
    data[4*w*(h-1)]=31;
  }
};
const window={__campusDream:true,__campusMobKit:kit,__campusWorld:{}};
const source=tour.slice(tour.indexOf("window.__campusWorld.dreamCaptureSource="),
                        tour.indexOf("window.__campusWorld.pickDreamTarget="));
vm.runInNewContext(source,{
  window,Y0:map,e3:null,at:null,t:()=>({root:player}),c2:renderer,
  h:new Map([[1,{group:other}],[2,{group:npc}],[3,{group:avatar}]]),
  l:new Map([[1,{kind:"player"}],[2,{kind:"extension"}],[3,{kind:"extension"}]])
});
const document={body:{dataset:{}},createElement(name){
  assert.equal(name,"canvas");
  return {
    getContext:()=>({
      createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
      putImageData({data}){rows.push([data[0],data[data.length-480*4]]);}
    }),
    toBlob(done,type,quality){
      assert.deepEqual([this.width,this.height],[480,300]);
      // Force an oversized first encoding to exercise the bounded retry.
      queueMicrotask(()=>done(new Blob([new Uint8Array(quality>.8 ? 140*1024 : 3000)],{type})));
    }
  };
}};
vm.runInNewContext(read("dream-cameras.js"),{window,document});
const {capture}=window.__dreamCameras;
function restored(count) {
  assert.equal(target,saved);
  assert.deepEqual([face,mip,disposed],[2,3,count]);
  assert.deepEqual(renderer.shadowMap,{autoUpdate:true,needsUpdate:true});
  assert(player.visible && tag.visible && !hiddenTag.visible && other.visible);
  assert(kit.camera.position.equals(origin));
  assert(original.every((node,i)=>kit.scene.children[i]===node && node.parent===kit.scene));
}
(async()=>{
  const before=capture(focus);
  assert.equal(views.length,3,"all renders complete before the first await");
  restored(1);
  prop.visible=false;
  const after=capture(focus);
  restored(2);
  assert.deepEqual(views.slice(0,3),views.slice(3));
  const [front,side,top]=views;
  assert(front[0]===focus.x && front[2]>focus.z);
  assert(side[2]===focus.z && side[0]>focus.x);
  assert(top[0]===focus.x && top[2]===focus.z && top[1]>focus.y+focus.height);
  assert.deepEqual(top.slice(3),[0,0,-1]);
  for(const [i,names] of seen.entries()) {
    const allowed=["map","npc","DreamTerrain-b","DreamWeather"];
    if(i<3)allowed.push("DreamProp-a","bubbles");
    assert.deepEqual(names,allowed.sort());
  }
  for(const photos of await Promise.all([before,after])) {
    assert.equal(photos.length,3);
    assert(photos.every(blob=>blob.type==="image/jpeg" && blob.size===3000));
  }
  assert.deepEqual(rows,Array(6).fill([31,11]));
  // A non-square envelope at an oblique heading exercises all three depth
  // contributions to the near plane, with a different depth on each view.
  const half=[2,2.5,1], yaw=30;
  assert.equal((await capture({...focus,half,yaw})).length,3);
  restored(3);
  const centre=new kit.Vector3(focus.x,focus.y+focus.height/2,focus.z);
  const [forward,right,overhead]=cameras.slice(-3);
  const offset=camera=>camera.position.clone().sub(centre).setY(0).normalize();
  const a=yaw*Math.PI/180;
  assert(offset(forward).distanceTo(new kit.Vector3(Math.sin(a),0,Math.cos(a)))<1e-8);
  assert(offset(right).distanceTo(new kit.Vector3(Math.cos(a),0,-Math.sin(a)))<1e-8);
  assert.deepEqual([...overhead.up.toArray()],[0,0,-1]);
  for(const camera of [forward,right,overhead]) {
    let nearest=Infinity;
    for(const x of [-half[0],half[0]])for(const y of [-half[1],half[1]])for(const z of [-half[2],half[2]]) {
      const corner=new kit.Vector3(x,y,z).add(centre);
      nearest=Math.min(nearest,-corner.clone().applyMatrix4(camera.matrixWorldInverse).z);
      assert(corner.project(camera).toArray().every(v=>Math.abs(v)<1),"all corners survive clipping");
    }
    assert(Math.abs(nearest-camera.near-focus.height*.08)<1e-8,"clip foreground just before the nearest corner");
  }
  failAt=views.length+2;
  assert.equal((await capture(focus)).length,0);
  restored(4);
  assert.equal((await capture({...focus,y:NaN})).length,0);
  window.__campusWorld.dreamCaptureSource=()=>({renderer,roots:[map]});
  assert.equal((await capture(focus)).length,0,"never capture without a private actor list");
  window.__campusDream=false;
  assert.equal((await capture(focus)).length,0);
  assert.equal(views.length,failAt);
  console.log("Dream cameras: three immediate views, yaw, near clipping, privacy, JPEG bounds and render recovery passed");
})().catch(err=>{console.error(err);process.exitCode=1;});
