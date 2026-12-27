// Local DOM and socket doubles exercise the real editor and menu without a model connection.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const script = name => fs.readFileSync(path.join(__dirname,"../site", name+".js"),"utf8");
const menu = script("game-menu"), editor = script("dream-studio"), inventory = script("dream-inventory");
const buildings = JSON.parse(fs.readFileSync(path.join(__dirname,"../site/dream-buildings.json"),"utf8"));
const frames = [], hud = [], dom = {};
const cues = [], played = [];
let audition, synced, models;
const expectCues = (...expected) => assert.deepEqual(cues.splice(0), expected);
const speech = {type:"voice.say",name:"守灯人",voice:"elder",text:"天就要亮了。"};
const socket = {send(raw) { frames.push(JSON.parse(raw)); return true; }};
function element() {
  const classes=new Set();
  return {
    classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k),
      toggle(k,on=!classes.has(k)){if(on)classes.add(k);else classes.delete(k);}},
    hidden:false, open:false, children:[], value:"", textContent:"", style:{},
    get childElementCount() { return this.children.length; },
    append(...items) { this.children.push(...items); },
    replaceChildren(...items) { this.children = items; if (items.length) this.value = items[0].value; },
    addEventListener(){}, insertAdjacentHTML(){}, setAttribute(){}, matches(){return false;},
    focus(){}, close(){this.open=false;}, showModal(){this.open=true;},
    querySelector:element, querySelectorAll(){return [dom.extGenerate,dom.extPublish];}
  };
}
for (const [, id] of (menu+editor+inventory).matchAll(/id="(\w+)"/g)) dom[id] = element();
for (const key of ["df","dfRoom","dfRoomName","dfLocator"]) dom[key] = element();
const document = {
  head:element(),body:element(),getElementById:id=>dom[id],createElement:element,querySelector:()=>null,addEventListener(){}
};
document.body.classList = {contains:()=>true};
document.body.append = (...nodes)=>nodes.forEach(node=>dom[node.id]=node);
const window = {
  __dreamBuildings:buildings,
  __dreamPreview:{show:items=>{
    models=JSON.parse(JSON.stringify(items));
    dom.extModels.hidden=!items.length;
    return items[0];
  }},
  __dreamVoice:{
    cue:key=>cues.push(key),
    sync:(room,state)=>{synced=state && [room,state.revision];},
    preview:lines=>{audition=Array.from(lines,line=>({...line}));},
    play:lines=>played.push([synced,Array.from(lines,line=>({...line}))])
  },
  __dreamHost:{sync(id){this.id=id;},clear(){this.target=null;},dismiss(){}},
  addEventListener(){},__campusWorld:{}, __campusNet:{connect:() => socket},
  __campusDream:true, __defenseMenu:{prepare(){},resetConfirm(){}},
  __roomDream:{sync:(state,ws)=>{assert.equal(ws,socket);hud.push(state);}}
};
const context = vm.createContext({
  window, document, TextEncoder, performance, clearInterval(){}, setInterval(){}, setTimeout(){}, clearTimeout(){},
  Option:class { constructor(label, value) { this.textContent = label; this.value = value; } }
});
vm.runInContext(menu,context);
vm.runInContext(inventory,context);
vm.runInContext(editor,context);
const inRoom = (room, cmd, ...args) => socket.onmessage({data:JSON.stringify([cmd, room, ...args])});
const reply = (cmd, ...args) => inRoom(12,cmd,...args);
function enter(model, owner=1, room=12, instance="room") {
  socket.onmessage({data:JSON.stringify(["self",1])});
  inRoom(room,"room_info");
  inRoom(room,"room_members", "public", owner, []);
  inRoom(room,"ext_init", {instance, revision:0}, {27:{name:"厚德楼①",floors:{1:5}}}, !!model, model);
}
function press(key, fields={}) {
  let stopped = false;
  window.__gameMenu.keydown({key,code:key,target:dom.extText,preventDefault(){},
    stopImmediatePropagation(){stopped=true;}, ...fields});
  assert.equal(stopped,true);
}
const send = input => { dom.extText.value = input; dom.extGenerate.onclick(); };
const last = () => frames[frames.length-1];

// Compatibility with an old server sending a model name. Never render it.
enter("private-model-sentinel", 2);
assert.equal(dom.extOpen.hidden,true);
assert.equal(window.__dreamHost.id,null);
send("不允许发送");
assert.equal(frames.length,0);
enter("private-model-sentinel");
assert.equal(dom.extHint.hidden,false);
assert.equal(dom.extMode.value,"chat");
assert.equal(dom.extModeLabel.textContent,"小愿 · AI 对话");
assert.doesNotMatch(editor,/DeepSeek|Qwen|百炼/i);
assert.match(dom.extSharing.textContent,/近期对话/);
assert.doesNotMatch(dom.extSharing.textContent,/失败诊断|脱敏保存/);
assert.equal(dom.extPlace.hidden,true);
press("F2");
expectCues("listen");
assert.equal(dom.extEditor.open,true);
assert.equal(dom.dfMenu.open,false);
assert.equal(dom.extSuggestions.childElementCount,0,"online chat has no opening templates");
assert.equal(dom.extText.value,"");
assert(!dom.extManual.open);
const manualTools=editor.match(/<details id="extManual">([\s\S]*?)<\/details>/)[1];
assert.match(manualTools,/手动工具.*不调用对话模型/);
for(const id of ["extOutbreak","extRain","extGuard","extTakeoff","extMulti","extRecall"])
  assert(manualTools.includes('id="'+id+'"'));
assert(editor.indexOf('id="extModels"')<editor.indexOf('id="extTitle"'));
dom.extText.value="想一场星雨";
press("Enter",{isComposing:true});
press("Enter",{shiftKey:true});
press("KeyC");
assert.equal(frames.length,0);
dom.extText.value = "想一场星雨";
press("Enter");
assert.deepEqual(last(),["ext_chat","room",0,{text:"想一场星雨"}]);
assert.equal(dom.extGenerate.disabled,true);
assert.equal(dom.extActivity.hidden,false);
assert.match(dom.extElapsed.textContent,/秒/);
const questionTrace = dom.extHistory.children.at(-1);
reply("ext_progress",0,"request",{players:2,history:2,source:"live",target:{label:"内院"}});
assert.match(questionTrace.children[1].children.at(-1).textContent,/发送给小愿.*内院.*最近 2 条消息.*已发布玩法/);
press("Escape");
assert.equal(dom.extEditor.open,false);
assert.match(dom.extHintText.textContent,/等待模型/);
reply("ext_progress",0,"received",null);
assert.match(dom.extHintText.textContent,/校验/);
reply("ext_reply",0,"要倒计时吗？",["要，十秒。","不用。"],true);
expectCues("wish","clarify");
assert.match(dom.extHintText.textContent,/未完成.*确认/);
assert.equal(dom.extHintTime.textContent,"");
assert.match(questionTrace.children[0].textContent,/AI 对话.*概要.*等待确认/);
assert.doesNotMatch(JSON.stringify(questionTrace), /private-model-sentinel/);
dom.extOpen.onclick();
assert.match(dom.extStage.textContent,/等你确认/);
assert.equal(dom.extDraft.hidden,true);
assert.equal(dom.extGenerate.disabled,false);
dom.extSuggestions.children[0].onclick();
dom.extGenerate.onclick();
assert.deepEqual(last()[3],{text:"要，十秒。"});
const draftTrace = dom.extHistory.children.at(-1);
reply("ext_progress",0,"repair",null);
assert.match(dom.extStage.textContent,/请求模型修正/);
reply("ext_progress",0,"repaired",null);
assert.match(dom.extStage.textContent,/重新校验/);
const dream = {sdk:"2",title:"梦回一中",vars:{星光:0},rules:[
  {when:"room.start",actions:[{type:"atmosphere",light:"dream",weather:"stars"},
    {type:"timer.start",timer:"夜",seconds:10}]},
  {when:"timer",timer:"夜",actions:[speech,{type:"choices",options:[{id:"wake",text:"天亮"}]}]},
  {when:"player.choice",choice:"wake",if:[{var:"星光",op:"==",value:0}],actions:[{type:"finish",text:"天亮了"}]}]};
reply("ext_preview",0,"draft",{answer:"准备好了！",suggestions:[],count:0},dream);
expectCues("wish","draft");
assert.deepEqual(audition,[speech]);
assert.match(dom.extStats.textContent,/1 句台词/);
assert.equal(played.length,0);
assert.equal(dom.extDraft.hidden,false);
assert.match(dom.extHintText.textContent,/未发布/);
assert.match(draftTrace.children[0].textContent,/AI 对话.*未发布/);
assert.match(dom.extDraftLabel.textContent,/AI 对话/);
assert.match(dom.extSummary.children[0].textContent,/星雨/);
assert.match(dom.extSummary.children[2].textContent,/天亮.*星光/);
send("如果不选呢？");
reply("ext_reply",0,"会一直等到有人选择。",[]);
send("把时间延长一点");
reply("ext_error","稍后重试");
expectCues("wish","wish","failure");
assert.deepEqual(audition,[speech]);
assert.match(dom.extStage.textContent,/未完成/);
assert.equal(dom.extText.value,"把时间延长一点");
assert.match(dom.extRetryHint.textContent,/未生成新草稿.*发布.*上一稿/);
assert.match(dom.extGenerate.textContent,/重试/);
assert.equal(dom.extDraft.hidden,false);
dom.extPublish.onclick();
assert.match(dom.extStage.textContent,/正在发布/);
assert.match(draftTrace.children[0].textContent,/正在发布/);
assert.deepEqual(last(),["ext_publish","room",0,"draft"]);
reply("ext_state",{instance:"room",revision:1,version:1,sdk:"2",title:"梦回一中"},[]);
expectCues("publish");
assert.deepEqual(audition,[]);
assert.equal(dom.extActivity.hidden,true);
assert.match(draftTrace.children[0].textContent,/已发布至 v1/);
assert.equal(dom.extHintText.textContent,"找小愿");
assert(dom.extRetry.hidden && dom.extRestore.hidden);
assert.equal(dom.extDraft.hidden,true);
assert.equal(dom.extQuest.hidden,true);
assert.equal(hud.at(-1).title,"梦回一中");
assert.equal(window.__dreamHost.id,"room");
const hit = {label:"内院",point:[10,3,4],terrain:null,npc:null};
window.__dreamHost.target = hit;
send("从这里建桥");
assert.deepEqual(last()[3],{text:"从这里建桥",target:hit});
assert.match(dom.extHistory.children.at(-2).textContent,/指向 · 内院/);
assert.equal(last()[2],1);
reply("ext_preview",1,"updated",{answer:"已改",suggestions:[],count:0,preserve:false},
  {sdk:"2",title:"桥",rules:[{when:"room.start",actions:[{type:"terrain.create",shape:"bridge",
    id:"星桥",origin:"target",material:"glass",direction:"east",length:10,width:3,rise:0},speech]}]});
assert.deepEqual(audition,[speech]);
assert.match(dom.extSummary.children[0].textContent,/魔杖所指处向东建玻璃桥/);
dom.extClear.onclick();
assert.deepEqual(last(),["ext_clear","room",1,null]);
reply("ext_cleared",1);
expectCues("wish","draft");
assert.deepEqual(audition,[]);
assert.equal(window.__dreamHost.target,null);
assert.equal(dom.extHistory.childElementCount,0);
assert.equal(dom.extDraft.hidden,true);
assert.match(dom.extCurrent.textContent,/梦回一中/);

// Role lines take priority over a success cue, after syncing the new version.
const state = (revision,version) => ({instance:"room",revision,version,previous:1,sdk:"2",title:"梦回一中"});
function voicedDraft(revision) {
  send("让守灯人开口");
  reply("ext_preview",revision,"voice",{count:0},{...dream,rules:[{when:"room.start",actions:[speech]}]});
  dom.extPublish.onclick();
  expectCues("wish","draft");
}
voicedDraft(1);
reply("ext_state",state(2,2),[],[speech]);
expectCues();
assert.deepEqual(played,[[[12,2],[speech]]]);
assert.deepEqual(audition,[]);
dom.extRollback.onclick();
assert.deepEqual(last(),["ext_rollback","room",2,null]);
reply("ext_state",{...state(3,1),props:[{id:"UFO",name:"银色飞碟"}],
  overhead:[{object:"UFO",platform:"草地浮岛",lift:12}]},[]);
expectCues("rollback");
assert.match(dom.extHistory.children.at(-1).textContent,/银色飞碟.*草地浮岛.*12 米/);
assert.equal(dom.extSuggestions.childElementCount,0);
voicedDraft(3);
reply("ext_state",state(5,1),["扩展异常，已恢复上一版本"],[],"auto_rollback");
expectCues("failure");
assert.match(dom.extFeedback.textContent,/扩展异常/);
assert.deepEqual(audition,[]);
assert.equal(played.length,1);

enter("deepseek-flash");
const before = frames.length;
send("探索".repeat(550));
assert.equal(frames.length,before);
assert.match(dom.extFeedback.textContent,/1000/);
send("```json\n{\"sdk\":\"1\"}\n```");
assert.deepEqual(last()[3],{script:{sdk:"1"}});
assert.match(dom.extHistory.children.at(-1).children[0].textContent,/本地操作/);
reply("ext_error","无效脚本");
send("{");
assert.equal(frames.length,before+1);

enter("");
assert.equal(dom.extMode.value,"local");
assert(dom.extManual.open);
assert.equal(dom.extPlace.hidden,false);
send("进入后生成五名幸存者");
assert.deepEqual(last()[3],{model:false,text:"进入后生成五名幸存者",building:"27",floor:1});
reply("ext_preview",0,"manual",{count:5,suggestions:[]},
  {sdk:"1",building:"27",floor:1,rules:[{when:"building.enter",actions:[{type:"npc.spawn",count:5}]}]});
assert.match(dom.extTitle.textContent,/厚德楼/);
assert(dom.extFlightControls.hidden,"do not overwrite SDK 1 with a launch");
reply("room_kicked");
assert.deepEqual(audition,[]);
assert.equal(synced,null);
assert.equal(dom.extHistory.childElementCount,0);
assert.equal(hud.at(-1),null);

// World previews keep the original document for round trips. The compiled
// script drives the same summaries and audition controls as SDK 2.
enter("");
press("F2");
const health=[];
window.__roomDream.health=(...args)=>health.push(args);
socket.onmessage({data:JSON.stringify(["ext_health",99,90,0,10])});
reply("ext_health",95,0,5);
assert.deepEqual(health,[[95,0,5]]);
assert.match(dom.extAI.textContent,/本地对话/);
dom.extMode.value="chat";
dom.extMode.onchange();
assert.match(dom.extSharing.textContent,/未接入模型/);
dom.extSuggestions.children[0].onclick();
assert.match(dom.extText.value,/丧尸/);
press("Enter");
assert.equal(last()[0],"ext_chat");
reply("ext_reply",0,"本地对话",[]);
assert.match(dom.extHistory.children.at(-2).children[0].textContent,/本地对话.*已回复/);
dom.extOutbreak.onclick();
assert.deepEqual(last(),["ext_preview","room",0,{template:"outbreak"}]);
const doc={format:"dream.world/v1",version:1,worldId:"outbreak",modules:{},metadata:{title:"厚德楼"},
  permissions:{request:["map.read","enemy.contact"]}};
const compiled={sdk:"2",title:"厚德楼",vars:{wave:0},rules:[
  {when:"building.enter",building:"27",floor:1,actions:[
    {type:"quest.start",building:"27",floor:1,count:3,text:"探索办公室",countEntry:true},
    {type:"timer.interval",timer:"wave",seconds:60}]},
  {when:"timer",timer:"wave",repeat:true,if:[{quest:"active"}],actions:[
    {type:"wave.spawn",group:"infected",name:"感染者",count:5,maxAlive:10,damage:5,
      lifetimeSeconds:110,cooldownSeconds:2,speedMps:1.5,building:"27",floor:1}]},
  {when:"quest.complete",actions:[{type:"wave.clear",group:"infected"},{type:"timer.cancel",timer:"wave"}]}
]};
reply("ext_preview",0,"outbreak",{compiled},doc);
assert.match(dom.extDraftLabel.textContent,/本地操作/);
assert.equal(last()[0],"ext_preview");
assert(dom.extTakeoff.hidden,"a compiled world is not a plain SDK 2 draft");
assert.deepEqual(JSON.parse(dom.extScript.textContent),doc);
assert.match(dom.extPermissions.textContent,/读取室内地图.*接触扣血/);
assert.match(dom.extSummary.children[0].textContent,/厚德楼①.*探索 3 .*计入.*\n.*每 60 秒/);
assert.match(dom.extSummary.children[1].textContent,/探索进行中\n.*感染者.*扣 5 血/);
assert.match(dom.extSummary.children[2].textContent,/清除感染者/);
dom.extInspect.onclick();
assert.match(dom.invVersion.textContent,/未发布草稿/);
press("Escape");
assert.equal(dom.extEditor.open,true);
dom.extPublish.onclick();
assert.deepEqual(last(),["ext_publish","room",0,"outbreak"]);
reply("ext_state",{...state(1,1),worldVersion:1,periods:{wave:60}},[]);
assert(dom.extTakeoff.hidden,"launch controls must not overwrite WorldSpec");
dom.extInventory.onclick();
assert.deepEqual(last(),["ext_inventory","room",1,null]);
reply("ext_inventory","room",1,doc,compiled);
assert.match(dom.invVersion.textContent,/当前房间 v1.*世界 v1/);
dom.invImport.onclick();
assert.equal(dom.extMode.value,"script");
const patch={format:"dream.patch/v1",worldId:"outbreak",baseVersion:1,operations:[]};
dom.extText.value=JSON.stringify(patch);
press("Enter");
assert.equal(last()[0],"ext_inventory");
press("Enter",{ctrlKey:true});
assert.deepEqual(last(),["ext_preview","room",1,{script:JSON.stringify(patch)}]);
compiled.rules[0].actions[1].seconds=30;
reply("ext_preview",1,"patch",{compiled,preserve:true},{...doc,version:2});
assert.match(dom.extMigration.textContent,/替换当前玩法 v1.*保留当前玩法进度.*按已走比例/);
dom.extInspect.onclick();
dom.invImport.onclick();
const repeated='{"format":"dream.world/v1","worldId":"a b","worldId":"c"}';
send(repeated);
assert.equal(last()[3].script,repeated,"preserve duplicate keys for the strict server parser");
reply("ext_error","世界文档存在重复字段");
assert.equal(dom.extDraft.hidden,false);
dom.extInspect.onclick();
reply("room_members","public",2,[]);
assert.equal(dom.extEditor.open,false);
reply("ext_inventory","room",1,doc,compiled);
assert.equal(dom.invVersion.textContent,"");
const count=frames.length;
dom.extInventory.onclick();
dom.extOutbreak.onclick();
dom.extRain.onclick();
dom.extGuard.onclick();
dom.extTakeoff.onclick();
dom.extRecall.onclick();
assert.equal(frames.length,count);
enter("deepseek-flash");
assert(!dom.extManual.open);
dom.extManual.open=true;
dom.extRain.onclick();
assert.deepEqual(last(),["ext_preview","room",0,{template:"rain-night"}]);
reply("ext_error","校验失败");
assert.match(dom.extHistory.children.at(-1).children[0].textContent,/本地操作.*未完成/);
reply("ext_state",{...state(1,1),sdk:"2",questStatus:"complete",goal:3,visited:[1,2,3]},[]);
assert.equal(dom.extReplay.hidden,false);
dom.extReplay.onclick();
assert.deepEqual(last(),["ext_replay","room",1,null]);
reply("ext_state",{...state(2,2),sdk:"2",questStatus:"active",goal:3,visited:[1]},[]);
assert.equal(dom.extReplay.hidden,true);
enter("deepseek-flash");
dom.extOpen.onclick();
const appearance={height:1.8,parts:[{shape:"box",size:[1,2,1],at:[0,0,0],color:"#123456"}]};
const guard={type:"npc.spawn",group:"guards",name:"保安",count:1,appearance};
const sculpture={type:"object.create",kind:"model",id:"lamp",origin:"here",...appearance};
const guardScript=location=>({sdk:"2",title:"保安",vars:{},rules:[
  {when:"room.start",actions:[sculpture,{...guard,...location}]}]});
for(const [location,label] of [[{origin:"here"},/身前约 4 米/],[{origin:"target"},/魔杖命中点/],
    [{origin:"fountain"},/创美泉/],
    [{building:"27",floor:1,zone:1},/厚德楼① 1 层 第 1 间/]]) {
  send("放置保安");
  const source=guardScript(location);
  reply("ext_preview",0,"guard",{count:1},source);
  assert.match(dom.extSummary.children[0].textContent,label);
  assert.match(dom.extSummary.children[0].textContent,/保安.*自定义造型.*1.8 米/);
  assert.match(dom.extNpcPlan.textContent,label);
  assert.deepEqual(models,[{kind:"model",id:"npc_guards",name:"保安",...appearance},sculpture]);
  assert.match(dom.extStats.textContent,/1 件造物.*1 名 NPC/);
  assert.deepEqual(JSON.parse(dom.extScript.textContent),source);
  dom.extInspect.onclick();
  assert(dom.invRows.children.some(row=>label.test(row.children[0].textContent)));
  press("Escape");
}
assert.match(dom.extNpcPlan.textContent,/眼前.*前往角色门外/);
dom.extPublish.onclick();
const added={...state(1,1),npcLocations:[{name:"保安01",group:"guards",building:"27",floor:1,
  zone:1,place:"厚德楼① 1 层 · 办公室 1"}]};
reply("ext_state",added,[]);
assert.deepEqual(models,[]);
assert.equal(dom.extNpcLive.hidden,false);
assert.match(dom.extNpcLive.textContent,/保安01.*厚德楼① 1 层 · 办公室 1\n.*导航.*前往角色门外/);
assert.equal(dom.extHistory.children.at(-1).textContent,dom.extNpcLive.textContent);
const entries=dom.extHistory.children.length;
reply("ext_state",added,[]);
assert.equal(dom.extHistory.children.length,entries);
reply("ext_state",{...added,npcLocations:[]},[]);
assert.equal(dom.extNpcLive.hidden,true);
assert.equal(dom.extNpcLive.textContent,"");
reply("ext_state",added,[]);
assert.equal(dom.extNpcLive.hidden,false);
reply("room_kicked");
assert.equal(dom.extNpcLive.textContent,"");
enter("");
dom.extOpen.onclick();
dom.extGuard.onclick();
assert.deepEqual(last(),["ext_preview","room",0,{template:"guard"}]);
const entrance={sdk:"2",title:"二饭堂门廊保安",vars:{},rules:[
  {when:"room.start",actions:[{...guard,origin:"canteen2"}]},
  {when:"npc.near",group:"guards",distance:4,actions:[{...speech,name:"保安",text:"欢迎回来"}]}
]};
reply("ext_preview",0,"gate",{count:1},entrance);
assert.equal(last()[0],"ext_preview","guard template never publishes without confirmation");
assert.match(dom.extNpcPlan.textContent,/二饭堂门廊/);
assert.doesNotMatch(dom.extNpcPlan.textContent,/厚德楼|楼内角色/);
assert.match(dom.extSummary.children[1].textContent,/靠近角色.*保安.*4 米内\n.*欢迎回来/);
assert.equal(audition[0].text,"欢迎回来");
dom.extInspect.onclick();
assert.match(dom.invRows.children[0].children[0].textContent,/二饭堂门廊/);
assert.match(dom.invRows.children[0].children.at(-1).textContent,/靠近角色.*欢迎回来/);
reply("room_kicked");
enter("");
dom.extOpen.onclick();
assert.equal(dom.extFlightControls.hidden,false);
assert.deepEqual(dom.extWing.children.map(o=>[o.value,o.textContent]),
  Object.entries(buildings).map(([id,b])=>[id,b.name]).sort((a,b)=>a[1].localeCompare(b[1],"zh-CN",{numeric:true})));
assert.equal(dom.extWing.value,"28");
assert.equal(dom.extBuilding.children.length,1,"indoor options stay independent of takeoff options");
dom.extTakeoff.onclick();
assert.deepEqual(last(),["ext_preview","room",0,{template:"takeoff",building:"28"}]);
reply("ext_error","未能生成");
dom.extWing.value="29";
dom.extTakeoff.onclick();
assert.deepEqual(last(),["ext_preview","room",0,{template:"takeoff",building:"29"}]);
reply("room_kicked");
enter("");
const libraryHit={...hit,building:"28"};
window.__dreamHost.target=libraryHit;
window.__roomStudio.show(true);
assert.equal(dom.extMode.value,"chat");
send("让这栋楼飞走");
assert.deepEqual(last(),["ext_chat","room",0,{text:"让这栋楼飞走",target:libraryHit}]);
reply("room_kicked");
enter("deepseek-flash");
dom.extOpen.onclick();
assert.equal(dom.extWing.value,"28","new rooms start with the library");
assert.equal(dom.extSuggestions.childElementCount,0);
press("Escape");
for(const unsupported of [{},{object:"lamp"},{building:"unknown"},{building:"__proto__"},
                          {building:"28",object:"lamp"},{building:"28",npc:0},{building:"28",terrain:"bridge"}]){
  const before=frames.length;
  window.__dreamHost.target={...hit,label:"图书馆",...unsupported};
  window.__roomStudio.show(true);
  assert(dom.extFlightControls.hidden && dom.extTakeoff.hidden);
  assert.equal(dom.extSuggestions.childElementCount,0);
  dom.extTakeoff.onclick();
  dom.extExpand.onclick();
  assert(dom.extFlightControls.hidden && dom.extTakeoff.hidden);
  dom.extTakeoff.onclick();
  assert.equal(frames.length,before,"unsupported hits must not fall back to the selected building");
  press("Escape");
}
for(const [id,{name}] of Object.entries(buildings)){
  window.__dreamHost.target={...hit,building:id};
  window.__roomStudio.show(true);
  assert(!dom.extTakeoff.hidden);
  assert(dom.extTakeoff.textContent.includes(name));
  assert.equal(dom.extSuggestions.childElementCount,0);
  assert.doesNotMatch(dom.extText.placeholder,/机器人|起飞/);
  assert(!dom.extManual.hidden && !dom.extManual.open);
  dom.extManual.open=true;
  dom.extTakeoff.onclick();
  assert.deepEqual(last(),["ext_preview","room",0,{template:"takeoff",building:id}]);
  reply("ext_preview",0,"flight-"+id,{}, {sdk:"2",title:name,rules:[{when:"room.start",actions:[
    {type:"building.transform",building:id,form:"robot",motion:"takeoff"}]}]});
  assert(dom.extFlightPlan.textContent.includes(name));
  assert(dom.extSummary.children[0].textContent.includes(name));
  dom.extClear.onclick();
  reply("ext_cleared",0);
  press("Escape");
}
window.__dreamHost.target={...hit,building:"29"};
window.__roomStudio.show(true);
assert(dom.extEditor.classList.contains("pointed"));
assert.equal(dom.extWing.hidden,true);
assert.match(dom.extTakeoff.textContent,/厚德楼②.*机器人/);
assert.equal(dom.extSuggestions.childElementCount,0);
dom.extManual.open=true;
dom.extTakeoff.onclick();
assert(!dom.extEditor.classList.contains("pointed"));
assert.deepEqual(last(),["ext_preview","room",0,{template:"takeoff",building:"29"}],"wand overrides selector");
const takeoff={sdk:"2",title:"机甲起飞",vars:{},rules:[{when:"room.start",actions:[
  {type:"building.transform",building:"29",form:"robot",motion:"takeoff"}]}]};
reply("ext_preview",0,"wing",{count:0},takeoff);
assert(dom.extEditor.open);
assert(dom.extTakeoff.hidden,"already in the draft");
assert(!dom.extRecall.hidden,"draft launches can be removed before committing");
assert.match(dom.extFlightPlan.textContent,/厚德楼②.*16 秒.*原址.*空地.*召回。\n.*楼内.*楼顶/);
assert.match(dom.extSummary.children[0].textContent,/厚德楼②.*机器人起飞/);
assert.match(dom.extSummary.children[0].textContent,/默认人形机甲/);
assert(dom.extGallery.hidden,"no fabricated body for a default takeoff");
assert.doesNotMatch(dom.extSummary.children[0].textContent,/undefined|已飞离/);
dom.extPublish.onclick();
reply("ext_error","楼内还有玩家");
assert.match(dom.extFeedback.textContent,/楼内还有玩家/);
assert(dom.extEditor.open && !dom.extDraft.hidden);
dom.extPublish.onclick();
assert.deepEqual(last(),["ext_publish","room",0,"wing"]);
const flying=(n,elapsedMs)=>({...state(n,n),buildingFlight:{building:"29",durationMs:16000,elapsedMs}});
let now=0, timeout;
context.performance={now:()=>now};
context.setTimeout=(fn,ms)=>{if(ms===16001)timeout=fn;};
reply("ext_state",flying(1,0),[]);
assert.equal(dom.extEditor.open,false,"successful first takeoff resumes the game");
dom.extOpen.onclick();
assert.equal(dom.extRecall.hidden,false);
assert.equal(dom.extSuggestions.childElementCount,0);
assert.match(dom.extFlightLive.textContent,/厚德楼②.*正在变形起飞/);
assert.doesNotMatch(dom.extFlightLive.textContent,/已飞离/);
dom.extInventory.onclick();
reply("ext_inventory","room",1,takeoff,null);
assert.match(dom.invActive.textContent,/正在变形起飞/);
now=16005;
timeout();
assert.match(dom.extFlightLive.textContent,/已飞离.*空地/);
assert.match(dom.invActive.textContent,/厚德楼②.*已飞离.*空地/);
press("Escape");
send("现状如何");
reply("ext_reply",1,"原址空地",[]);
assert(dom.extEditor.open);
send("换个标题");
reply("ext_preview",1,"amend",{preserve:true},takeoff);
dom.extPublish.onclick();
reply("ext_state",flying(2,18250),[]);
assert(dom.extEditor.open,"a later edit does not close the studio");
assert.equal(dom.extTakeoff.hidden,false,"another building can be added to SDK 2");
assert(!dom.extWing.children.some(option=>option.value==="29"));
dom.extRecall.onclick();
assert.deepEqual(last(),["ext_preview","room",2,{template:"recall"}]);
const recall={sdk:"2",title:"欢迎回来",vars:{},rules:[{when:"room.start",actions:[
  {type:"ui.broadcast",text:"欢迎回来"}]}]};
reply("ext_preview",2,"return",{count:0},recall);
assert.match(dom.extFlightPlan.textContent,/召回厚德楼②.*离开原址空地/);
assert.equal(dom.extRecall.hidden,true);
dom.extPublish.onclick();
reply("ext_state",state(3,3),[]);
assert(dom.extEditor.open);
assert.equal(dom.extFlightControls.hidden,false);
assert.equal(dom.extFlightLive.textContent,"");
dom.extRollback.onclick();
reply("ext_state",flying(4,0),[]);
assert(dom.extEditor.open,"rollback is not a takeoff publication");
reply("room_kicked");

// A single batch, appending to a draft, then a second wave while the first is in flight.
enter("deepseek-flash");
window.__dreamHost.target={...hit,building:"28"};
window.__roomStudio.show(true);
assert(!dom.extManual.open);
dom.extManual.open=true;
dom.extMulti.onclick();
assert.equal(window.__dreamHost.target,null);
assert(!dom.extWingChoices.hidden && !dom.extEditor.classList.contains("pointed"));
assert.equal(dom.extWingChoices.children.length,Object.keys(buildings).length);
const toggleWing=id=>dom.extWingChoices.children.find(b=>b.value===id).onclick();
toggleWing("28");
const noChoiceCount=frames.length;
assert(dom.extTakeoff.disabled);
dom.extTakeoff.onclick();
assert.equal(frames.length,noChoiceCount);
dom.extSelectAll.onclick();
assert(dom.extTakeoff.textContent.includes(String(Object.keys(buildings).length)));
dom.extSelectAll.onclick();
assert(dom.extTakeoff.disabled);
toggleWing("28");
toggleWing("17");
dom.extTakeoff.onclick();
assert.deepEqual(last(),["ext_preview","room",0,{template:"takeoff",buildings:["28","17"]}]);
const batchScript=(...ids)=>({...takeoff,rules:[{when:"room.start",actions:ids.map(building=>
  ({type:"building.transform",building,form:"robot",motion:"takeoff"}))}]});
const flight=(building,elapsedMs)=>({building,elapsedMs,durationMs:16000});
const fleet=(rev,...buildingFlights)=>({...state(rev,rev),buildingFlights});
reply("ext_preview",0,"pair",{},batchScript("28","17"));
assert.match(dom.extFlightPlan.textContent,/图书馆、体育馆.*同时.*16 秒/);
assert(dom.extWingChoices.hidden && !dom.extRecallAll.hidden);
dom.extWing.value="27";
dom.extTakeoff.onclick();
assert.deepEqual(last(),["ext_preview","room",0,{template:"takeoff",building:"27"}]);
reply("ext_preview",0,"trio",{},batchScript("28","17","27"));
assert.match(dom.extFlightPlan.textContent,/图书馆、体育馆、厚德楼①/);
dom.extPublish.onclick();
reply("ext_state",fleet(1,flight("28",0),flight("17",0),flight("27",0)),[]);
assert(!dom.extEditor.open);
dom.extOpen.onclick();
assert.match(dom.extFlightLive.textContent,/图书馆、体育馆、厚德楼①.*正在变形起飞/);
dom.extWing.value="29";
dom.extTakeoff.onclick();
assert.deepEqual(last(),["ext_preview","room",1,{template:"takeoff",building:"29"}]);
reply("ext_preview",1,"four",{},batchScript("28","17","27","29"));
assert.match(dom.extFlightPlan.textContent,/厚德楼②将整栋.*保留图书馆、体育馆、厚德楼①/s);
const steps=[];
context.setTimeout=(fn,ms)=>steps.push({fn,ms});
dom.extPublish.onclick();
reply("ext_state",fleet(2,flight("28",8000),flight("17",8000),flight("27",8000),flight("29",0)),[]);
assert(!dom.extEditor.open,"only the added launch needs follow mode");
dom.extOpen.onclick();
assert.equal(steps.at(-1).ms,8001);
now+=8001;
steps.at(-1).fn();
assert.match(dom.extFlightLive.textContent,/厚德楼②.*正在变形起飞\n图书馆、体育馆、厚德楼①.*已飞离/);
assert.equal(steps.at(-1).ms,8000);
now+=8000;
steps.at(-1).fn();
assert.match(dom.extFlightLive.textContent,/图书馆、体育馆、厚德楼①、厚德楼②.*已飞离/);
dom.extReturnWing.value="17";
dom.extRecall.onclick();
assert.deepEqual(last(),["ext_preview","room",2,{template:"recall",buildings:["17"]}]);
reply("ext_preview",2,"three",{},batchScript("28","27","29"));
assert.match(dom.extFlightPlan.textContent,/召回体育馆.*保留图书馆、厚德楼①、厚德楼②/s);
assert(!dom.extReturnWing.children.some(o=>o.value==="17"));
dom.extPublish.onclick();
reply("ext_state",fleet(3,flight("28",25000),flight("27",25000),flight("29",17000)),[]);
assert(dom.extEditor.open,"partial recall does not retrigger follow mode");
assert.doesNotMatch(dom.extFlightLive.textContent,/体育馆/);
dom.extRecallAll.onclick();
assert.deepEqual(last(),["ext_preview","room",3,{template:"recall"}]);
reply("ext_preview",3,"all",{},recall);
assert.match(dom.extFlightPlan.textContent,/召回图书馆、厚德楼①、厚德楼②/);
assert(dom.extRecall.hidden && dom.extRecallAll.hidden);
dom.extPublish.onclick();
reply("ext_state",fleet(4),[]);
assert.equal(dom.extFlightLive.textContent,"");
assert.equal(dom.extWing.children.length,Object.keys(buildings).length);
dom.extMulti.onclick();
dom.extSelectAll.onclick();
dom.extTakeoff.onclick();
const campus=last()[3].buildings;
assert.equal(campus.length,Object.keys(buildings).length);
assert.deepEqual(new Set(campus),new Set(Object.keys(buildings)));
const campusScript={...takeoff,rules:[]};
for(let i=0;i<campus.length;i+=8)campusScript.rules.push(batchScript(...campus.slice(i,i+8)).rules[0]);
reply("ext_preview",4,"campus",{},campusScript);
assert(dom.extTakeoff.hidden && dom.extMulti.hidden && dom.extWingChoices.hidden);
assert(!dom.extRecallAll.hidden);
assert.equal(dom.extReturnWing.children.length,campus.length);
const fullCount=frames.length;
dom.extTakeoff.onclick();
assert.equal(frames.length,fullCount,"nothing left to launch");
dom.extPublish.onclick();
reply("ext_state",fleet(5,...campus.map(id=>flight(id,0))),[]);
assert(!dom.extEditor.open);
dom.extOpen.onclick();
assert(!dom.extRecallAll.hidden && dom.extTakeoff.hidden);
assert.equal(dom.extSuggestions.childElementCount,0);
reply("room_kicked");
enter("deepseek-flash");
dom.extOpen.onclick();
const pig={...sculpture,name:"粉红小猪",motion:"walk"};
for(const [origin,where] of [["here",/前方约 8 米/],["target",/魔杖命中点/],["fountain",/创美泉中心/]]) {
  send("让小猪来回走动");
  reply("ext_preview",0,"pig",{},{sdk:"2",title:"小猪",rules:[
    {when:"room.start",actions:[{...pig,origin,offset:[2,0,-3]}]}]});
  assert.match(dom.extObjectPlan.textContent,/粉红小猪.*来回走动.*起点.*东2 米.*北3 米/);
  assert.match(dom.extObjectPlan.textContent,where);
  assert.match(dom.extSummary.children[0].textContent,/来回走动/);
  assert.equal(dom.extFlightPlan.hidden,true);
}
dom.extPublish.onclick();
reply("ext_state",state(1,1),[]);
assert(dom.extEditor.open,"ordinary publication stays open");
send("再加一盏莲花灯");
reply("ext_preview",1,"lamp",{keptOrigins:[[pig.id,"target"]]}, {sdk:"2",title:"灯",rules:[
  {when:"room.start",actions:[{...pig,origin:"target"},{...sculpture,id:"灯",origin:"target",name:"莲花灯"}]}]});
assert.match(dom.extObjectPlan.textContent,/粉红小猪.*沿用原始定位点\n莲花灯.*魔杖命中点/);
assert.match(dom.extSummary.children[0].textContent,/沿用原始定位点/);

// Leaving midway through a turn must not leak the old prompt, draft, error or timeout.
const timers=[];
context.setTimeout=(fn,ms)=>timers.push({fn,ms});
const oldTag={instance:"room"}, freshTag={instance:"fresh"};
const cleanEditor=()=>{
  assert.equal(window.__roomStudio.busy,false);
  assert.equal(dom.extText.value,"");
  assert.equal(dom.extText.readOnly,false);
  assert.equal(dom.extFeedback.textContent,"");
  assert.equal(dom.extHistory.childElementCount,0);
  assert.equal(dom.extScript.textContent,"");
  assert(dom.extDraft.hidden && dom.extActivity.hidden);
  assert(dom.extRetry.hidden && dom.extRestore.hidden);
  assert.equal(dom.extRetryHint.textContent,"");
  dom.extRestore.onclick();
  assert.equal(dom.extText.value,"","old wishes cannot be restored across rooms");
  assert.equal(window.__dreamHost.target,null);
  assert.deepEqual(audition,[]);
};
dom.extText.value="上间房未发送的想法";
window.__dreamHost.target={...hit,building:"29"};
inRoom(18,"room_hint");
cleanEditor();
assert.equal(dom.extEditor.open,false);
enter("deepseek-flash",1,18,"another");
dom.extOpen.onclick();
send("上间房草稿");
inRoom(18,"ext_preview",0,"old",{},dream,[],{instance:"another"});
assert.deepEqual(audition,[speech]);
send("上间房修改中");
const priorTimeout=timers.at(-1);
assert.equal(priorTimeout.ms,90000);
enter("deepseek-flash",1,12,"fresh");
cleanEditor();
dom.extOpen.onclick();
send("本房新愿望");
const stage=dom.extStage.textContent;
const historySize=dom.extHistory.childElementCount;
priorTimeout.fn();
inRoom(18,"ext_reply",0,"上间房旧回复",[]);
inRoom(18,"ext_error","上间房旧错误");
// A reused room number can also have exactly the same revision.
reply("ext_progress",0,"request",{players:1},oldTag);
reply("ext_progress",0,"regenerate",null,oldTag);
reply("ext_reply",0,"旧追问",["旧选项"],true,oldTag);
reply("ext_reply",0,"旧讨论",[],oldTag);
reply("ext_error","旧错误",oldTag);
reply("ext_preview",0,"stale",{},dream,[],oldTag);
reply("ext_state",state(1,1),["旧广播"],[speech]);
assert(window.__roomStudio.busy);
assert.equal(dom.extStage.textContent,stage);
assert.equal(dom.extHistory.childElementCount,historySize);
assert.equal(dom.extText.value,"本房新愿望");
assert.equal(dom.extFeedback.textContent,"");
assert(dom.extDraft.hidden && dom.extToast.hidden);
reply("ext_progress",0,"request",{players:2},freshTag);
assert.match(dom.extStage.textContent,/等待模型/);
reply("ext_reply",0,"本房讨论",[],freshTag);
assert.equal(dom.extActivity.hidden,true,"a trailer is not a clarification flag");
assert.equal(dom.extHistory.children.at(-1).textContent,"本房讨论");
send("哪栋楼？");
reply("ext_reply",0,"请指定建筑",["图书馆"],true,freshTag);
assert.match(dom.extStage.textContent,/等你确认/);
send("图书馆");
reply("ext_preview",0,"library",{}, {...takeoff,rules:[{when:"room.start",actions:[
  {type:"building.transform",building:"28",form:"robot",motion:"takeoff"}]}]},[],freshTag);
assert.match(dom.extFlightPlan.textContent,/图书馆.*16 秒/);
assert.match(dom.extSummary.children[0].textContent,/图书馆.*机器人起飞/);
dom.extClear.onclick();
reply("ext_cleared",0,oldTag);
assert(window.__roomStudio.busy && !dom.extDraft.hidden);
reply("ext_cleared",0,freshTag);
assert(!window.__roomStudio.busy && dom.extDraft.hidden);

// Automatic regeneration belongs to the original turn, even while the dialog is closed.
const rawWish="  让小猪   来回走动\n  还要有星雨  ";
const countBefore=frames.length;
window.__dreamHost.target=hit;
send(rawWish);
const regenTrace=dom.extHistory.children.at(-1);
const regenTimer=timers.at(-1);
press("Escape");
reply("ext_progress",0,"regenerate",null,freshTag);
assert.match(dom.extHintText.textContent,/格式异常.*自动重新生成一次/);
assert.match(regenTrace.children[1].children.at(-1).textContent,/格式异常.*无需重复/);
assert(dom.extGenerate.disabled && dom.extText.readOnly && dom.extRetry.hidden);
dom.extGenerate.onclick();
dom.extRestore.onclick();
assert.equal(frames.length,countBefore+1,"no duplicate chat on server retry");
reply("ext_error","模型返回的格式仍有误",freshTag);
assert.match(dom.extHintText.textContent,/生成未完成.*可重试/);
assert.match(regenTrace.children[0].textContent,/未完成/);
assert(!dom.extRetry.hidden && dom.extRestore.hidden);
assert.equal(dom.extText.value,rawWish);
dom.extOpen.onclick();
assert.equal(dom.extFeedback.textContent,"模型返回的格式仍有误");
assert.match(dom.extGenerate.textContent,/重试/);
dom.extText.value="另一种想法";
dom.extText.oninput();
assert(!dom.extRestore.hidden);
assert.doesNotMatch(dom.extGenerate.textContent,/重试/);
dom.extMode.value="script";
dom.extMode.onchange();
window.__dreamHost.clear();
dom.extRestore.onclick();
assert.equal(dom.extMode.value,"chat");
assert.equal(dom.extText.value,rawWish,"recover exact whitespace and newlines");
assert.equal(frames.length,countBefore+1,"recovering text never submits it");
dom.extGenerate.onclick();
dom.extGenerate.onclick();
press("Enter");
regenTimer.fn();
assert(window.__roomStudio.busy && dom.extRetry.hidden);
assert.equal(frames.length,countBefore+2);
assert.deepEqual(last(),["ext_chat","fresh",0,{text:"让小猪 来回走动 还要有星雨"}],
  "retry uses the current target rather than the previous one");
const secondTrace=dom.extHistory.children.at(-1);
reply("ext_progress",0,"regenerate",null,freshTag);
reply("ext_progress",0,"repaired",null,freshTag);
assert.match(dom.extStage.textContent,/重新校验/);
assert.match(secondTrace.children[1].children.at(-1).textContent,/重新生成.*重新校验/);
reply("ext_reply",0,"重新生成成功",["换一个场景"],freshTag);
assert(!window.__roomStudio.busy && dom.extRetry.hidden && dom.extRestore.hidden);
dom.extRestore.onclick();
assert.equal(dom.extText.value,"");
send(rawWish);
dom.extText.value="";
timers.at(-1).fn();
assert.match(dom.extFeedback.textContent,/超时/);
assert.equal(dom.extText.value,rawWish);
dom.extSuggestions.children[0].onclick();
assert(!dom.extRestore.hidden);
assert.equal(dom.extText.value,"换一个场景");
dom.extRestore.onclick();
assert.equal(dom.extText.value,rawWish);
dom.extClear.onclick();
reply("ext_cleared",0,freshTag);
assert(dom.extRetry.hidden && dom.extRestore.hidden);
send("本轮失败后重新创作");
reply("ext_error","本房失败",freshTag);
assert.equal(dom.extFeedback.textContent,"本房失败");
send("切换实例前的请求");
reply("ext_init",{instance:"again",revision:0},{27:{name:"厚德楼①",floors:{1:5}}},true,"deepseek-flash");
cleanEditor();
send("转让房主前未完成的愿望");
reply("ext_error","模型返回格式异常",{instance:"again"});
dom.extText.value="新输入";
dom.extText.oninput();
assert(!dom.extRestore.hidden);
reply("room_members","public",2,[]);
cleanEditor();
reply("room_members","public",1,[]);
send("转交前正在生成");
reply("ext_progress",0,"regenerate",null,{instance:"again"});
assert(window.__roomStudio.busy);
reply("room_members","public",2,[]);
cleanEditor();
reply("ext_error","旧会话错误",{instance:"again"});
cleanEditor();

// Show the test server's retention notice before sending, including the compact wand editor.
const priorFrames=frames.length;
const initWithDiagnostics=(flag,model=true)=>reply("ext_init",
  {instance:"diagnostic",revision:0,dreamDiagnostics:flag,voiceEnabled:true},
  {27:{name:"厚德楼①",floors:{1:5}}},model);
const noDiagnostics=()=>{
  assert(!dom.extSharing.classList.contains("diagnostics"));
  assert.doesNotMatch(dom.extSharing.textContent,/失败诊断|脱敏保存|测试服/);
};
const warned=()=>{
  assert(dom.extSharing.classList.contains("diagnostics"));
  assert.match(dom.extSharing.textContent,/本轮原话.*近期对话.*脚本.*指向.*场景.*造梦师测试服.*模型请求失败.*模型输出.*脱敏保存.*最长 7 天.*密码.*个人隐私/);
};
enter("deepseek-flash");
initWithDiagnostics(true);
window.__dreamHost.target=hit;
window.__roomStudio.show(true);
assert(dom.extEditor.classList.contains("pointed"));
assert(editor.indexOf('id="extSharing"') < editor.indexOf('id="extGenerate"'));
assert.match(editor,/id="extGenerate" aria-describedby="extSharing"/);
warned();
assert.match(dom.extSharing.textContent,/台词将发送至外部语音合成服务/);
dom.extCapture.checked=false;
dom.extExpand.onclick();
reply("ext_state",{instance:"diagnostic",revision:1},[]);
dom.extText.oninput();
warned();
assert.equal(dom.extCapture.checked,false);
dom.extMode.value="local";
dom.extMode.onchange();
noDiagnostics();
dom.extMode.value="chat";
dom.extMode.onchange();
warned();
dom.extText.value='{"sdk":"2"}';
dom.extText.oninput();
noDiagnostics();
dom.extText.value="";
dom.extText.oninput();
warned();
initWithDiagnostics(false);
noDiagnostics();
initWithDiagnostics("true");
noDiagnostics();
initWithDiagnostics(true,false);
dom.extMode.value="chat";
dom.extMode.onchange();
noDiagnostics();
initWithDiagnostics(true);
warned();
enter("deepseek-flash",1,18,"different");
noDiagnostics();
assert.equal(frames.length,priorFrames,"displaying the notice does not itself send data");

// The preview and inventory use the same descriptions as the actual room snapshot.
enter("deepseek-flash");
dom.extOpen.onclick();
const poop={type:"object.create",kind:"poop",id:"泡泡",height:5,bubbles:true,origin:"here",color:"#A855F7"};
const particle={shape:"heart",color:"#FF69B4",size:1.5};
const shower={type:"atmosphere",weather:"stars",light:"night",particle};
const sceneWith=(prop,effect)=>({sdk:"2",title:"心愿",vars:{},rules:[{when:"room.start",actions:[prop,effect]}]});
const legacy={...poop};
delete legacy.color;
send("原来的便便");
reply("ext_preview",0,"legacy",{},sceneWith(legacy,{type:"atmosphere",weather:"stars",light:"normal"}));
assert.match(dom.extSummary.children[0].textContent,/便便.*默认棕色.*冒泡.*日光 · 星雨/s);
assert.deepEqual(models,[legacy]);
for(const [shape,label] of Object.entries({star:"星形",diamond:"菱形",circle:"圆形",petal:"花瓣",heart:"爱心"})){
  send("紫色便便和"+label+"流星雨");
  reply("ext_preview",0,"paint",{},sceneWith(poop,{...shower,particle:{...particle,shape}}));
  assert.deepEqual(models,[poop]);
  assert.match(dom.extStats.textContent,/1 件造物/);
  assert.match(dom.extObjectPlan.textContent,/紫色 #A855F7.*前方约 8 米/);
  assert.match(dom.extSummary.children[0].textContent,/便便.*紫色 #A855F7.*冒泡/);
  assert(dom.extSummary.children[0].textContent.includes(label+"流星雨 · 粉色 #FF69B4 · 大小 1.5 倍"));
}
const polygon={...particle,shape:"polygon",points:[[0,1],[-1,-1],[0,-0.4],[1,-1]]};
send("改成自己画的箭头");
reply("ext_preview",0,"polygon",{},sceneWith(poop,{...shower,particle:polygon}));
assert.match(dom.extSummary.children[0].textContent,/自绘流星雨 · 4 个顶点 · 粉色 #FF69B4 · 大小 1.5 倍/);
send("还是换回爱心");
reply("ext_preview",0,"heart",{},sceneWith(poop,shower));
dom.extPublish.onclick();
reply("ext_state",{...state(1,1),props:[poop],light:"night",weather:"stars",particle},[]);
dom.extInventory.onclick();
reply("ext_inventory","room",1,sceneWith(poop,shower),null);
assert.match(dom.invActive.textContent,/泡泡.*紫色 #A855F7/);
dom.invCategories.children[8].onclick();
assert.match(dom.invActive.textContent,/夜色.*爱心流星雨.*粉色 #FF69B4.*1.5 倍/);
assert.match(dom.invRows.children[0].children[0].textContent,/爱心流星雨/);
reply("ext_state",{...state(1,1),light:"night",weather:"stars",particle:polygon},[]);
assert.match(dom.invActive.textContent,/自绘流星雨 · 4 个顶点/);
reply("ext_state",{...state(1,1),light:"normal",weather:"stars"},[]);
assert.match(dom.invActive.textContent,/日光 · 星雨/);
assert.doesNotMatch(dom.invActive.textContent,/爱心|#FF69B4/);
// Only reorder the viewer, never the script or rule actions. Legacy previews retain actor-first ordering.
enter("deepseek-flash");
dom.extOpen.onclick();
const officer={...guard,group:"lamp",name:"值班员"};
const cast={sdk:"2",title:"新作品",rules:[{when:"room.start",actions:[guard,sculpture,officer,poop]}]};
for(const [summary,ids] of [
  [{changedProps:["泡泡","lamp"],changedGroups:[]},["泡泡","lamp","npc_guards","npc_lamp"]],
  [{changedProps:[],changedGroups:["lamp"]},["npc_lamp","npc_guards","lamp","泡泡"]],
  [{changedProps:["lamp"],changedGroups:["lamp"]},["lamp","npc_lamp","npc_guards","泡泡"]],
  [{changedProps:["removed"],changedGroups:[]},["npc_guards","npc_lamp","lamp","泡泡"]],
  [{},["npc_guards","npc_lamp","lamp","泡泡"]]
]) {
  dom.extDraft.scrollTop=dom.extSidebar.scrollTop=180;
  send("只调整本轮作品");
  reply("ext_preview",0,"cast",summary,cast);
  assert.deepEqual(models.map(m=>m.id),ids);
  assert.equal(dom.extGallery.open,summary.changedProps?.[0]!=="removed");
  assert.deepEqual(JSON.parse(dom.extScript.textContent),cast);
  assert.equal(dom.extDraft.scrollTop,0);
  assert.equal(dom.extSidebar.scrollTop,0);
}
// Narrow screens stack the draft below chat. Only reveal new models while the studio is open.
let revealed=0;
window.matchMedia=()=>({matches:true});
dom.extText.blur=()=>{};
dom.extModels.scrollIntoView=options=>{assert.equal(options.block,"center");revealed++;};
send("调整当前造物");
reply("ext_preview",0,"narrow",{changedProps:["lamp"]},cast);
assert.equal(revealed,1);
assert(dom.extGallery.open && dom.extGallery.classList.contains("featured"));
assert(dom.extBrowseModels.hidden);
const retained=()=>{
  assert(!dom.extGallery.hidden && !dom.extGallery.open);
  assert(!dom.extGallery.classList.contains("featured"));
  assert(!dom.extBrowseModels.hidden);
  assert.equal(revealed,1,"do not navigate to unchanged works");
};
send("只换天气，保留原灯");
reply("ext_preview",0,"weather",{changedModels:[],changedProps:[],changedGroups:[]},sceneWith(sculpture,shower));
retained();
assert.match(dom.extSummary.children[0].textContent,/爱心流星雨/);
dom.extGallery.open=true;
assert.deepEqual(models,[sculpture],"browse retained models without regenerating");
send("加一个没有造型的向导");
reply("ext_preview",0,"guide",{changedProps:[],changedGroups:["guide"]},
  sceneWith(sculpture,{type:"npc.spawn",name:"向导",group:"guide",origin:"here",count:1}));
retained();
assert.deepEqual(models,[sculpture]);
send("只更改已有造型以外的动作");
reply("ext_preview",0,"same",{changedModels:[],changedProps:["lamp"]},sceneWith(sculpture,shower));
retained();
send("只改规则");
reply("ext_preview",0,"empty",{changedModels:[]},dream);
assert(dom.extGallery.hidden && !dom.extGallery.open);
assert.deepEqual(models,[]);
assert.equal(revealed,1);
const phases={sdk:"2",title:"两个阶段",rules:[
  {when:"room.start",actions:[sculpture,guard,{type:"timer.start",timer:"夜晚",seconds:10}]},
  {when:"timer",timer:"夜晚",actions:[shower,{...guard,name:"夜班保安"},{...sculpture,name:"夜灯"}]}
]};
send("只改定时器触发后的造型");
reply("ext_preview",0,"phases",{changedModels:[4,5],changedProps:["lamp"],changedGroups:["guards"]},phases);
assert.equal(revealed,2);
assert(dom.extGallery.open && dom.extGallery.classList.contains("featured"));
assert.deepEqual(models.map(model=>model.name || model.id),["夜班保安","夜灯","保安","lamp"]);
assert.deepEqual(JSON.parse(dom.extScript.textContent),phases);
send("继续改造");
press("Escape");
reply("ext_preview",0,"closed",{changedProps:["lamp"]},cast);
assert.equal(revealed,2);
reply("room_kicked");
assert(dom.extGallery.hidden && !dom.extGallery.open && !dom.extGallery.classList.contains("featured"));
// A custom building transformation takes priority over other models changed this turn.
enter("deepseek-flash");
dom.extOpen.onclick();
const croc={name:"鳄鱼机器人",parts:[
  {shape:"box",at:[0,1,0],size:[2,1,12],color:"#177E42"},
  {shape:"sphere",at:[2,1,1],size:[1,1,1],radial:4,color:"#333333"}
]};
const crocDraft={sdk:"2",title:"巨鳄",rules:[{when:"room.start",actions:[
  sculpture,...batchScript("17").rules[0].actions,{...batchScript("28").rules[0].actions[0],appearance:croc}
]}]};
send("图书馆变鳄鱼机器人，体育馆按默认起飞");
reply("ext_preview",0,"croc",{changedModels:[0,2]},crocDraft);
assert(dom.extGallery.open);
assert.deepEqual(models,[{kind:"flight",id:"flight_28",buildingName:"图书馆",...croc},sculpture]);
assert.deepEqual(JSON.parse(dom.extScript.textContent),crocDraft);
assert.match(dom.extFlightPlan.textContent,/图书馆.*鳄鱼机器人.*5 个部件.*体育馆.*默认人形机甲/s);
assert.match(dom.extSummary.children[0].textContent,/图书馆.*鳄鱼机器人.*5 个部件/);
dom.extInspect.onclick();
for (const category of [1,4]) {
  dom.invCategories.children[category].onclick();
  const content=node=>[node.textContent,...node.children.map(content)].join(" ");
  assert.match(content(dom.invRows),/体育馆.*默认人形机甲.*图书馆.*鳄鱼机器人.*5 个部件/s);
}
press("Escape");
dom.extPublish.onclick();
reply("ext_state",fleet(1,flight("17",0),{...flight("28",0),appearance:croc}),[]);
assert(!dom.extEditor.open);
assert.match(dom.extFlightLive.textContent,/图书馆.*鳄鱼机器人.*5 个部件.*正在变形起飞/);
assert.match(dom.extFlightLive.textContent,/体育馆.*默认人形机甲/);
dom.extOpen.onclick();
reply("ext_state",fleet(1,flight("17",18000),{...flight("28",18000),appearance:croc}),[]);
assert.match(dom.extFlightLive.textContent,/图书馆.*鳄鱼机器人.*已飞离/);
send("换成蓝色机甲");
const blueDraft=JSON.parse(JSON.stringify(crocDraft));
const blue=blueDraft.rules[0].actions[2].appearance;
blue.parts[0].color="#0000FF";
reply("ext_preview",1,"blue",{changedModels:[2]},blueDraft);
assert.equal(models[0].parts[0].color,"#0000FF");
assert.match(dom.extFlightPlan.textContent,/图书馆将更换造型.*重新播放.*保留体育馆/s);
dom.extPublish.onclick();
reply("ext_state",fleet(2,flight("17",19000),{...flight("28",0),appearance:blue}),[]);
assert(!dom.extEditor.open,"restyled flight reopens the view for that building");
dom.extOpen.onclick();
send("只调整天气");
reply("ext_preview",2,"weatherOnly",{changedModels:[]},blueDraft);
assert(!dom.extGallery.open && !dom.extGallery.hidden);
assert.doesNotMatch(dom.extFlightPlan.textContent,/重新播放/);
dom.extPublish.onclick();
reply("ext_state",fleet(3,flight("17",21000),{...flight("28",2000),appearance:{parts:blue.parts,name:blue.name}}),[]);
assert(dom.extEditor.open,"unchanged shapes preserve the flight even if JSON field order varies");
console.log("Room studio: dialogue, voice, publication, rollback, local SDK 1, WorldSpec, owner inventory and patches passed");

// The notebook is a private response. Reject old instances and never submit note text as a wish.
enter(true);
dom.extOpen.onclick();
dom.extMemory.onclick();
assert.deepEqual(last(),["ext_memory","room",0,null]);
const notebook={brief:"温暖色调",origin:{request:"夜里点亮操场"},edits:[
  {turn:3,request:"<b>月色</b>",changes:"天气已调整"}]};
reply("ext_memory","old-room",0,notebook);
assert(dom.extNotebook.hidden);
reply("ext_memory","room",0,notebook);
assert(!dom.extNotebook.hidden);
assert.equal(dom.extBrief.value,"温暖色调");
assert.equal(dom.extJournal.children[0].textContent,"<b>月色</b>");
assert.equal(dom.extOriginText.textContent,"夜里点亮操场");
dom.extBrief.value="以合作为主";
dom.extBriefSave.onclick();
assert.deepEqual(last(),["ext_memory","room",0,{brief:"以合作为主"}]);
reply("ext_memory","room",0,{...notebook,brief:"以合作为主"});
dom.extForget.onclick();
assert(!dom.extForgetBox.hidden);
dom.extForgetConfirm.onclick();
assert.deepEqual(last(),["ext_memory","room",0,{forget:true}]);
reply("ext_memory","room",0,{brief:"",origin:null,edits:[]});
assert.equal(dom.extBrief.value,"");
assert.equal(dom.extHistory.childElementCount,0);
press("Escape");
assert(dom.extNotebook.hidden);
assert(dom.extEditor.open);
dom.extMemory.onclick();
reply("ext_memory","room",0,notebook);
reply("room_members","public",2,[]);
assert(dom.extNotebook.hidden);
assert.equal(dom.extBrief.value,"");
assert.equal(dom.extJournal.children.length,0);
console.log("World memory: owner-only view, editor controls and cleanup passed");
