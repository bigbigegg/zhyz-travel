// Real bundled Three geometry, BVH queries, depth prepass and wand; stub only the render loop's browser inputs.
const assert=require("node:assert/strict"), vm=require("node:vm"), path=require("node:path");
const tour=require("node:fs").readFileSync(path.join(__dirname,"../site/tour-3c5557f5aaed.js"),"utf8");
function section(start,end) {
  const from=tour.indexOf(start), to=tour.indexOf(end,from);
  assert(from>0 && to>from);
  return tour.slice(from,to);
}
let redraws=0,checks=0;
const window={__campusDream:true,__campusWorld:{recheckFooting(){checks++}}};
const kit=vm.runInNewContext(tour.slice(0,tour.indexOf("var Vt=S2.clamp;function y9("))+
  section("var b9=Math.pow(2,-24)","var qt={")+section("function Qm(i,e){","var eg=new P7")+`
  return {cl,Qm,bindDreamBuildings,Mesh:m2,Box:o2,Group:D2,Camera:z2,Vector:C,Geo:E2,
    F32:f2,Mat:o1,DoubleSide:G2,Instance:w0,init(Y0,M0,c2,c7,h2,Wr){
      const h=new Map(),l=new Map(),t=()=>h2;
      const u7={},e3={position:new C()},Qt=false,u5=0,rc=null,x2=c7,sc={},X0=false,
        L8=true,R2=false,ec=null,lookDev=null,c5=false,document={hidden:false},
        quality={frame:()=>3,view(camera,fog,walking){camera.far=walking?165:4500;}},Y=()=>({}),escapeLight=()=>{},Xg=()=>{};
      ${section("window.__campusWorld.dreamBuilding=","window.__campusWorld.dreamCaptureSource=")}
      ${section("window.__campusWorld.pickDreamTarget=","window.__campusWorld.sightDistance=")}
      ${section("function n2(i=!1)","V1.addEventListener(")}
      return n2;
    }
  };})();`,{window,performance,be:()=>redraws++});
const {Vector:V,Mesh,Group}=kit;
const map=new Group(), scene=new Group(), player=new kit.Camera(60,1,.05,100);
const material=new kit.Mat({side:kit.DoubleSide});
const geometry=new kit.Geo();
geometry.setAttribute("position",new kit.F32([
  -2,2,-2, -2,2,2, 2,2,2, 2,2,-2, -2,0,0, 2,0,0, 2,3,0, -2,3,0
],3));
// Enough major faces for the game's opaque depth prepass.
geometry.setIndex(Array(8).fill([0,1,2,0,2,3,4,5,6,4,6,7]).flat());
geometry.computeBoundingBox();
function root(data,x) {
  const group=new Group();
  group.userData=data;
  group.add(new Mesh(geometry,material));
  group.position.x=x;
  map.add(group);
  return group;
}
window.__dreamBuildings={"27":{name:"厚德楼①",roots:["厚德楼 ①","厚德楼① · 架空停车区"]},
  "29":{name:"厚德楼②",roots:["厚德楼 ②","屋顶"]}};
const one=root({name:"厚德楼 ①",osm:"255616033"},0),two=root({name:"厚德楼 ②",osm:"255616035"},10);
const garage=root({name:"厚德楼① · 架空停车区"},20),yard=root({name:"厚德楼 · 内院及铺地"},30);
const roof=root({name:"屋顶",wing:"厚德楼 ②"},40);
garage.visible=false;
const fit=new kit.Instance(geometry,material,1);
fit.userData={name:"厚德楼 ①"};
const transform=fit.matrix.clone().makeTranslation(50,0,0);
fit.setMatrixAt(0,transform);
const secondFit=new kit.Instance(geometry,material,1);
secondFit.userData={name:"厚德楼 ②"};
const secondTransform=fit.matrix.clone().makeTranslation(60,0,0);
secondFit.setMatrixAt(0,secondTransform);
map.add(fit,secondFit);
const sunlight=Object.assign(new Group(),{isLight:true,shadow:{autoUpdate:false}});
scene.add(map,sunlight);
scene.updateMatrixWorld(true);
const renderer={shadowMap:{},domElement:{getBoundingClientRect:()=>({left:0,top:0,width:400,height:400})},
  render(_,camera){assert.equal(camera,frustumCamera);}};
kit.bindDreamBuildings(map,renderer);
const depth=kit.Qm(map,scene);
assert.equal(depth.children.length,5);
const solid=[one,two,garage,yard,roof].map(group=>{
  const o=group.children[0];
  return {o,box:geometry.boundingBox.clone().applyMatrix4(o.matrixWorld),solidIndices:geometry.index.count};
});
const world=kit.cl({solid,plants:new Map([
  [1,{bed:true,near:{instances:[fit]},items:[transform]}],
  [2,{bed:true,near:{instances:[secondFit]},items:[secondTransform]}]
])},-6);
player.position.set(0,1,5);
player.updateMatrixWorld();
let frustumCamera;
const actor={camera:player,view:()=>player,world};
const render=kit.init(map,scene,renderer,player,actor,camera=>{frustumCamera=camera;});
const {dreamBuilding,dreamView,pickDreamTarget}=window.__campusWorld;
assert.equal(dreamBuilding("28"),null);
assert.equal(dreamBuilding(27),null);
const a=dreamBuilding("27"),b=dreamBuilding("29");
assert.equal(a.roots.length,2);
assert.equal(a.roots[0],one);
assert.equal(a.roots[1],garage);
assert.equal(b.roots[1],roof);
function check(x,hidden) {
  const start=new V(x,1,3),direction=new V(0,0,-1);
  assert.equal(world.distance(start,direction,6,true),hidden?6:3,"camera");
  assert.equal(world.distance(start,direction,6),hidden?6:3,"line of sight");
  assert.equal(world.ceiling(start.clone().setZ(1),1,5),hidden?6:2,"ceiling");
  assert.equal(world.ground(new V(x,3,1)),hidden?3.315-70:2,"floor");
  const from=new V(x,0,.35),to=new V(x,0,.1);
  world.slide(from,to,false,{stepUp:.23,radius:.25,height:1.8,headInset:.1});
  assert(Math.abs(to.z-(hidden?.1:.25))<1e-6,"wall");
}
check(0,false);
check(50,false);
assert.equal(pickDreamTarget(200,200).building,"27");
a.setHidden(true);
a.setHidden(true);
assert.equal(checks,1);
assert.equal(redraws,1);
assert(renderer.shadowMap.needsUpdate);
assert(sunlight.shadow.needsUpdate);
assert(!one.visible && !garage.visible && !fit.visible && !depth.children[0].visible);
assert(two.visible && yard.visible && depth.children[1].visible);
assert.equal(pickDreamTarget(200,200),null);
check(0,true);
check(20,true);
check(50,true);
check(60,false);
check(10,false);
check(30,false);
b.setHidden(true);
check(10,true);
check(60,true);
a.setHidden(false);
assert(one.visible && !garage.visible && fit.visible && depth.children[0].visible);
check(0,false);
check(50,false);
check(40,true);
check(60,true);
assert(!secondFit.visible);
b.setHidden(false);
check(60,false);
check(10,false);
check(40,false);
assert.equal(checks,4);
// One footing and shadow update per snapshot, with independent collisions.
const updates=new Set();
a.setHidden(true,updates);
b.setHidden(true,updates);
assert.equal(updates.size,1);
assert.equal(checks,4);
check(50,true);
check(60,true);
for(const refresh of updates)refresh();
assert.equal(checks,5);
updates.clear();
a.setHidden(false,updates);
b.setHidden(false,updates);
for(const refresh of updates)refresh();
assert.equal(checks,6);
check(50,false);
check(60,false);
assert(fit.visible && secondFit.visible);
const origin=player.position.clone(), facing=player.quaternion.clone();
assert(dreamView([10,1,5],[10,1,0]));
render();
assert.notEqual(frustumCamera,player);
assert.equal(frustumCamera.far,4500,"cinematic camera must not clip the ascending robot at low FPS");
assert.equal(pickDreamTarget(200,200).building,"29");
player.aspect=1.5;
render();
assert.equal(frustumCamera.aspect,1.5);
assert(player.position.equals(origin) && player.quaternion.equals(facing));
assert.equal(dreamView([0,NaN,3],[0,1,0]),false);
assert(dreamView([30,1,5],[30,1,0]));
render();
assert(!("building" in pickDreamTarget(200,200)),"leave the shared courtyard untagged");
dreamView(null);
render();
assert.equal(frustumCamera,player);
assert.equal(frustumCamera.far,165,"normal walking resumes its original view distance");
window.__campusDream=false;
assert.equal(dreamBuilding("27"),null);
assert.equal(dreamView([10,1,5],[10,1,0]),false);
assert.equal(pickDreamTarget(200,200),null);
console.log("Dream buildings: BVH, furniture, depth, wand, follow camera and restoration passed");
