// Read-only catalogue with real DOM event handlers and no network, key or model.
const assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const code=fs.readFileSync(path.join(__dirname,"../site/dream-inventory.js"),"utf8");
const dom={}, copied=[], inputs=[], roles=[];
let calls=0, denied=false, chat=true;
function element(tag) {
  return {tag,children:[],attrs:{},textContent:"",classList:{add(){},remove(){}},
    setAttribute(key,value){ this.attrs[key]=String(value); },
    append(...nodes){this.children.push(...nodes);},replaceChildren(...nodes){this.children=nodes;},
    focus(){roles.push(this);},select(){this.selected=true;}};
}
const content=node=>[node.textContent,...node.children.map(content)].join(" ");
const document={createElement:element,head:element("head"),getElementById:id=>dom[id] ||= element(id)};
const window={},panel=element("dialog");
const navigator={clipboard:{writeText:async text=>{if(denied)throw Error("unavailable");copied.push(text);}}};
vm.runInNewContext(code,{window,document,navigator,setTimeout,clearTimeout});
const api=window.__dreamInventory.mount(panel,{
  chat:()=>chat,busy:()=>false,request:()=>++calls,fill:value=>inputs.push(value),
  locationOf:item=>item.building ? "厚德楼① "+item.floor+" 层" : "",
  describeRule:r=>r.when+(r.timer || "")+(r.if?.[0].quest || ""),
  describe:a=>a.type+" "+(a.name || a.text || a.id || a.group || a.timer || "")
});
const switchTo=i=>dom.invCategories.children[i].onclick();
const source=seconds=>({format:"dream.world/v1",worldId:"outbreak",version:seconds===60?1:2,
  metadata:{title:"追踪"},modules:{outbreak:{enabled:true,
    schedulers:{wave:{type:"interval",seconds}},entities:{mob:{name:"感染者"}}}}});
const compiled=seconds=>({sdk:"2",title:"追踪",vars:{waves:0},rules:[
  {id:"arrival",when:"building.enter",building:"27",floor:1,actions:[
    {type:"quest.start",building:"27",floor:1,count:3},
    {type:"timer.interval",timer:"wave",seconds}]},
  {id:"spawn",when:"timer",timer:"wave",if:[{quest:"active"}],actions:[{
    type:"wave.spawn",name:"感染者",group:"mob",counter:"waves",speedMps:1.5,
    lifetimeSeconds:110,damage:5,cooldownSeconds:2,count:5,building:"27",floor:1}]},
  {id:"end",when:"quest.complete",actions:[{type:"timer.cancel",timer:"wave"},
    {type:"wave.clear",group:"mob"},{type:"ui.broadcast",text:"完成"}]}]});
const snapshot={version:1,revision:5,instance:"here",enemies:5,questStatus:"active",goal:3,visited:[1],
  timers:{wave:42},vars:{waves:1}};
(async()=>{
  assert.equal(dom.invCategories.children.length,10);
  assert.equal(dom.invSelect.children.length,10);
  dom.extInventory.onclick();
  assert.equal(api.open(),false);
  api.sync(snapshot);
  assert.equal(calls,0);
  dom.extInventory.onclick();
  assert.equal(calls,1);
  assert.equal(dom.invDraft.disabled,true);
  api.receive("there",5,source(60),compiled(60));
  api.receive("here",4,source(60),compiled(60));
  assert.equal(dom.invCopy.disabled,true);
  api.receive("here",5,source(60),compiled(60));
  assert.match(content(dom.invRows),/感染者/);
  assert.match(content(dom.invActive),/1\/3.*存活 5/);
  assert.match(content(dom.invRows),/end/);
  switchTo(3);
  assert.match(content(dom.invActive),/42 秒/);
  assert.match(content(dom.invRows),/spawn.*wave.spawn/);
  switchTo(4);
  assert.match(content(dom.invRows),/同室追逐.*扣 5 血/);
  dom.invSelect.value="7";
  dom.invSelect.onchange();
  assert.match(content(dom.invActive),/waves = 1/);
  api.sync({...snapshot,vars:{waves:2}});
  assert.match(content(dom.invActive),/waves = 2/);
  api.back();
  api.setDraft(source(30),compiled(30));
  assert.equal(calls,1,"active revision is cached");
  assert.match(content(dom.extDiff),/1 项变更.*60 → 30 秒/);
  dom.extInspect.onclick();
  assert.match(dom.invVersion.textContent,/未发布.*世界 v2/);
  assert.equal(dom.invActive.textContent,"");
  await dom.invCopy.onclick();
  assert.deepEqual(JSON.parse(copied[0]),source(30));
  dom.invLive.onclick();
  denied=true;
  await dom.invCopy.onclick();
  assert.deepEqual(JSON.parse(dom.invSource.value),source(60));
  assert(dom.invSource.selected);
  dom.invDraft.onclick();
  assert.equal(dom.invSource.value,"");
  dom.invExample.onclick();
  assert.equal(api.open(),false);
  assert.match(inputs[0],/加 1 分/);
  dom.extInventory.onclick();
  dom.invImport.onclick();
  assert.equal(inputs[1],null);
  assert.equal(api.open(),false);
  api.sync({...snapshot,revision:6});
  dom.extInventory.onclick();
  assert.equal(calls,2);
  api.receive("here",6,null);
  assert.match(content(dom.invRows),/无法核对/);
  dom.invRows.children.at(-1).onclick();
  assert.equal(calls,3);
  const unsafe='<img src=x onerror=bad()>';
  const sdk={sdk:"2",title:unsafe,vars:{},rules:[{when:"room.start",actions:[
    {type:"object.create",name:unsafe,id:"花",motion:"spin"},{type:"terrain.create",id:"桥"}]},
    {when:"object.near",object:"花",distance:5,actions:[{type:"voice.say",text:"你好"}]}]};
  api.receive("here",6,sdk);
  assert.match(content(dom.invRows),/onerror.*object.near/s);
  assert(!dom.invRows.children[0].children.some(el=>el.innerHTML));
  api.back();
  api.setDraft({sdk:"1",building:"27",floor:1,rules:[{when:"building.enter",actions:[
    {type:"npc.spawn",count:5},{type:"quest.create",count:3}]}]});
  assert.match(content(dom.extDiff),/移除.*onerror.*移除.*桥/);
  assert.equal(dom.extDiff.children[0].open,true);
  chat=false;
  dom.extInspect.onclick();
  switchTo(1);
  assert.match(content(dom.invRows),/厚德楼①/);
  switchTo(4);
  assert.match(content(dom.invRows),/原地待机/);
  assert.match(content(dom.invHint),/本地对话/);
  api.sync(null);
  assert.equal(api.open(),false);
  assert.equal(dom.invRows.children.length,0);
  assert.equal(dom.extDiff.children.length,0);
  assert.equal(dom.invVersion.textContent,"");
  console.log("Dream inventory: ten categories, dependencies, versioned requests, diff, safe copy, import and reset passed");
})().catch(error=>{console.error(error);process.exitCode=1;});
