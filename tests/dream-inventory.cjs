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
const buildings = JSON.parse(fs.readFileSync(path.join(__dirname,"../site/dream-buildings.json"),"utf8"));
const window={__dreamBuildings:buildings},panel=element("dialog");
const navigator={clipboard:{writeText:async text=>{if(denied)throw Error("unavailable");copied.push(text);}}};
vm.runInNewContext(code,{window,document,navigator,setTimeout,clearTimeout});
const api=window.__dreamInventory.mount(panel,{
  chat:()=>chat,busy:()=>false,request:()=>++calls,fill:value=>inputs.push(value),
  flightNotice:()=>"图书馆、体育馆 · 正在变形起飞",
  flightLook:a=>a.appearance ? "自定义机甲「"+a.appearance.name+"」" : "默认人形机甲",
  locationOf:item=>item.type==="building.transform" ? buildings[item.building].name : item.building ? "厚德楼① "+item.floor+" 层" :
    item.origin==="here" ? "房主身前约 4 米" : item.origin==="target" ? "魔杖命中点" :
    item.origin==="canteen2" ? "二饭堂门廊" : "",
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
  const npc={type:"npc.spawn",name:"保安",count:1,group:"guards",origin:"here",
    appearance:{height:1.8,parts:[{shape:"sphere",size:[1,1,1],at:[0,0,0],color:"#FEFEFE"}]}};
  const actors={sdk:"2",title:"值班",vars:{},rules:[
    {when:"room.start",actions:[npc,{type:"npc.spawn",name:"向导",group:"guide",count:1,origin:"target"},
      {type:"npc.spawn",name:"门卫",group:"gate",count:1,origin:"canteen2"}]},
    {when:"npc.near",group:"gate",distance:4,actions:[{type:"voice.say",text:"欢迎光临"}]},
    {when:"player.leave",actions:[{type:"npc.remove",group:"guards"}]}]};
  const actual={...snapshot,revision:7,npcLocations:[
    {name:"保安01",place:"厚德楼① 1 层 · 办公室 1",building:"27",zone:1,floor:1},
    {name:"向导01",place:"魔杖命中点"}]};
  api.sync(actual);
  dom.extInventory.onclick();
  api.receive("here",7,actors);
  assert.match(content(dom.invRows),/保安.*player.leave/s);
  assert.match(content(dom.invRows),/门卫.*npc.near.*欢迎光临/s);
  assert.match(content(dom.invActive),/办公室 1\n向导01.*魔杖命中点\n.*前往角色门外/);
  switchTo(1);
  assert.match(content(dom.invRows),/身前约 4 米.*魔杖命中点.*二饭堂门廊/s);
  switchTo(4);
  assert.match(content(dom.invRows),/保安.*自定义造型.*1.8 米/s);
  assert.match(content(dom.invRows),/向导.*魔杖命中点/s);
  assert.match(content(dom.invRows),/门卫.*二饭堂门廊.*npc.near.*欢迎光临/s);
  api.sync({...actual,npcLocations:[{name:"向导01",x:1.7,y:0,z:5}]});
  assert.doesNotMatch(content(dom.invActive),/保安|前往角色门外/);
  assert.match(content(dom.invActive),/向导01.*导航/s);
  api.sync({...actual,npcLocations:[]});
  assert.equal(api.npcNotice(),"");
  const flight={sdk:"2",title:"机甲",vars:{},rules:[{when:"room.start",actions:[
    {type:"building.transform",building:"28",form:"robot",motion:"takeoff",appearance:{name:"鳄鱼机器人",parts:[]}},
    {type:"building.transform",building:"17",form:"robot",motion:"takeoff"},
    {type:"object.create",id:"pig",name:"小猪",motion:"walk"}]}]};
  const launch={version:1,revision:8,instance:"here",buildingFlights:["28","17"].map(building=>
    ({building,elapsedMs:0,durationMs:16000}))};
  api.sync(launch);
  dom.extInventory.onclick();
  api.receive("here",8,flight);
  switchTo(1);
  assert.match(content(dom.invRows),/building.transform/);
  assert.doesNotMatch(content(dom.invRows),/undefined|已标注室内空间/);
  assert(dom.invAllowed.textContent.includes(Object.keys(buildings).length+" 栋独立建筑"));
  assert.match(dom.invAllowed.textContent,/独立建筑.*空地.*召回/);
  assert.match(dom.invLimits.textContent,/多栋同时起飞.*单栋或全部召回/);
  assert.match(dom.invActive.textContent,/图书馆、体育馆.*正在变形起飞/);
  switchTo(4);
  assert.match(content(dom.invRows),/图书馆.*机器人起飞.*召回.*体育馆.*机器人起飞.*小猪.*来回走动/s);
  assert.match(content(dom.invRows),/图书馆.*自定义机甲「鳄鱼机器人」.*体育馆.*默认人形机甲/s);
  assert.doesNotMatch(dom.invActive.textContent,/小猪/,"a declared walk alone is not a live object");
  api.sync({...launch,props:[{id:"pig",name:"小猪",walk:{elapsedMs:220}}]});
  assert.match(dom.invActive.textContent,/小猪.*来回走动/);
  api.setDraft({...flight,rules:[{when:"room.start",actions:flight.rules[0].actions.slice(1)}]});
  assert.match(content(dom.extDiff),/移除 building.transform/);
  assert.doesNotMatch(content(dom.extDiff),/修改 building.transform/);
  api.sync(null);
  assert.equal(api.open(),false);
  assert.equal(dom.invRows.children.length,0);
  assert.equal(dom.extDiff.children.length,0);
  assert.equal(dom.invVersion.textContent,"");
  console.log("Dream inventory: ten categories, dependencies, versioned requests, diff, safe copy, import and reset passed");
})().catch(error=>{console.error(error);process.exitCode=1;});
