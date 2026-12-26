// The camera must bracket the mutation, never capture on ordinary ticks, and discard stale jobs.
const assert = require("node:assert/strict");
const vm = require("node:vm"), fs = require("node:fs"), path = require("node:path");
const fields = {}, calls = [], reports = [], requests = [];
const element = () => ({
  children:[], append(...args){this.children.push(...args);}, replaceChildren(){this.children=[];}
});
const document = {getElementById:id=>fields[id] ||= element(),createElement:element};
const socket = {send:v=>reports.push(JSON.parse(v))};
const nodes = [];
const window = {
  __campusMobKit:{scene:{children:nodes}},
  __dreamCameras:{async capture(focus){
    calls.push([focus.x,nodes.length]);
    return [1,2,3];
  }}
};
const context = vm.createContext({window,document,AbortController,setTimeout,clearTimeout,
  FormData:class {names=[];append(name){this.names.push(name);}},
  URL:{createObjectURL:()=>"#",revokeObjectURL(){}},
  fetch:async (url,opts)=>{requests.push([url,opts.body.names]);return {ok:true,json:async()=>({ok:true})};}
});
vm.runInContext(fs.readFileSync(path.join(__dirname,"../site/dream-debug.js"),"utf8"),context);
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
  console.log("Dream debug: before/after ordering, owner session, revision, opt-out and stale uploads passed");
})().catch(err=>{console.error(err);process.exitCode=1;});
