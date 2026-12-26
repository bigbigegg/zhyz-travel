// The camera must bracket the mutation, never capture on ordinary ticks, and discard stale jobs.
const assert = require("node:assert/strict");
const vm = require("node:vm"), fs = require("node:fs"), path = require("node:path");
const fields = {}, calls = [], reports = [], requests = [];
const element = () => ({
  children:[], append(...args){this.children.push(...args);}, replaceChildren(){this.children=[];}
});
const document = {getElementById:id=>fields[id] ||= element(),createElement:element};
const socket = {send:v=>reports.push(JSON.parse(v))};
const nodes = [], focuses = [];
const window = {
  __campusMobKit:{scene:{children:nodes}},
  __dreamCameras:{async capture(focus){
    calls.push([focus.x,nodes.length]);
    focuses.push(focus);
    return [1,2,3];
  }}
};
const context = vm.createContext({window,document,AbortController,setTimeout,clearTimeout,
  FormData:class {names=[];append(name){this.names.push(name);}},
  URL:{createObjectURL:()=>"#",revokeObjectURL(){}},
  fetch:async (url,opts)=>{requests.push([url,opts.body.names]);return {ok:true,json:async()=>({ok:true})};}
});
for(const script of ["dream-model.js","dream-debug.js"])
  vm.runInContext(fs.readFileSync(path.join(__dirname,"../site",script),"utf8"),context);
const api = window.__dreamDebug;
const empty = {instance:"a",revision:0}, live = {...empty,revision:1,props:[{id:"p",x:12,y:0,z:8,height:5}]};
const removed = {...empty,revision:2};
(async()=>{
  document.getElementById("extCapture").checked=true;
  assert.equal(api.begin(123456,empty,live,socket),undefined);
  api.sync("a");
  const after = api.begin(123456,empty,live,socket);
  nodes.push({name:"DreamProp-p",isMesh:true,visible:true});
  await after();
  assert.deepEqual(calls,[[12,0],[12,1]]);
  assert.deepEqual(requests,[["/api/admin/dream-capture/123456/a/1",["b0","b1","b2","a0","a1","a2"]]]);
  assert.deepEqual(reports[0],["ext_render","a",1,{props:1,terrain:0,status:"saved"}]);
  assert.equal(fields.extViews.children.length,6);
  assert.equal(api.begin(123456,live,live,socket),undefined);
  fields.extCapture.checked=false;
  const disable=api.begin(123456,live,removed,socket);
  nodes.length=0;
  await disable();
  assert.equal(reports[1][3].status,"off");
  assert.equal(calls.length,2);
  fields.extCapture.checked=true;
  const late=api.begin(123456,removed,{...live,revision:3},socket)();
  api.sync(null);
  await late;
  assert.equal(requests.length,1);
  assert.equal(reports.length,2);
  assert.equal(fields.extViews.children.length,0);

  api.sync("a");
  const flower={...live.props[0],kind:"model",height:3,yaw:35,
    parts:[{shape:"diamond",size:[1,1,1],at:[0,0,0],color:"#FFFFFF"}]};
  const tower={...flower,height:18,yaw:90};
  async function frame(before,after) {
    const n=focuses.length;
    await api.begin(123456,{...live,props:before},{...removed,props:after},socket)();
    assert.equal(focuses.length,n+2);
    assert.equal(focuses[n],focuses[n+1],"same camera framing before and after");
    return JSON.parse(JSON.stringify(focuses[n]));
  }
  const close=await frame([tower],[flower]);
  assert.deepEqual(close,{x:12,y:0,z:8,height:3,yaw:35,half:[1.5,1.5,1.5]});
  const tall=await frame([flower],[tower]);
  assert.deepEqual(tall,{x:12,y:0,z:8,height:18,yaw:90,half:[9,9,9]});
  assert.deepEqual(await frame([tower],[]),tall,"deletion still frames the old subject");
  assert.equal((await frame([{...flower,height:6}],[flower])).height,6,"keep comparable resizes");
  const flat={...flower,parts:[{...flower.parts[0],size:[4,1,4]}]};
  assert.deepEqual(await frame([flat],[flower]),close,"an old wide base cannot dominate the new frame");
  const group=await frame([tower],[flower,{...flower,id:"near",x:15,motion:"floatSpin"},
    {...flower,id:"far",x:60},{...tower,id:"huge",x:13}]);
  assert.equal(group.x,13.5);
  assert.deepEqual(group.half,[3,3*1.15/2,1.5]);
  const actor={id:61000,x:80,y:.26,z:45,appearance:{height:1.8,parts:flower.parts}};
  const cast={...live,npcLocations:[actor],props:[]};
  window.__dreamActors={loaded:()=>1};
  await api.begin(123456,empty,cast,socket)();
  const frameActor=focuses.at(-1);
  assert.equal(frameActor,focuses.at(-2));
  assert.deepEqual(JSON.parse(JSON.stringify(frameActor)),{x:80,y:.26,z:45,height:1.8,yaw:0,half:[.9,.9,.9]});
  assert.deepEqual(reports.at(-1)[3],{props:0,terrain:0,actors:1,status:"saved"});
  window.__dreamActors.loaded=()=>0;
  await api.begin(123456,empty,cast,socket)();
  assert.equal(reports.at(-1)[3].status,"render_failed");
  assert.match(fields.extViewStatus.textContent,/角色造型未全部加载/);
  console.log("Dream debug: ordering, owner session, revision, opt-out, stale uploads and model framing passed");
})().catch(err=>{console.error(err);process.exitCode=1;});
