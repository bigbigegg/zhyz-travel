// Local DOM and socket doubles exercise the real editor and menu without a model connection.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const script = name => fs.readFileSync(path.join(__dirname,"../site", name+".js"),"utf8");
const menu = script("game-menu"), editor = script("dream-studio");
const frames = [], hud = [], dom = {};
const socket = {send(raw) { frames.push(JSON.parse(raw)); return true; }};
function element() {
  return {
    classList:{toggle(){},remove(){},contains(){return false;}},
    hidden:false, open:false, children:[], value:"", textContent:"", style:{},
    get childElementCount() { return this.children.length; },
    append(...items) { this.children.push(...items); },
    replaceChildren(...items) { this.children = items; if (items.length) this.value = items[0].value; },
    addEventListener(){}, insertAdjacentHTML(){}, setAttribute(){}, matches(){return false;},
    focus(){}, close(){this.open=false;}, showModal(){this.open=true;},
    querySelector:element, querySelectorAll(){return [dom.extGenerate,dom.extPublish];}
  };
}
for (const [, id] of (menu+editor).matchAll(/id="(\w+)"/g)) dom[id] = element();
for (const key of ["df","dfRoom","dfRoomName","dfLocator"]) dom[key] = element();
const document = {
  head:element(),body:element(),getElementById:id=>dom[id],createElement:element,querySelector:()=>null,addEventListener(){}
};
document.body.classList = {contains:()=>true};
document.body.append = (...nodes)=>nodes.forEach(node=>dom[node.id]=node);
const window = {
  __dreamHost:{sync(id){this.id=id;},clear(){this.target=null;},dismiss(){}},
  addEventListener(){},__campusWorld:{}, __campusNet:{connect:() => socket},
  __campusDream:true, __defenseMenu:{prepare(){},resetConfirm(){}},
  __roomDream:{sync:(state,ws)=>{assert.equal(ws,socket);hud.push(state);}}
};
const context = vm.createContext({
  window, document, TextEncoder, performance, clearInterval(){}, setInterval(){}, setTimeout(){}, clearTimeout(){},
  Option:class { constructor(_, value) { this.value = value; } }
});
vm.runInContext(menu,context);
vm.runInContext(editor,context);
const reply = (cmd, ...args) => socket.onmessage({data:JSON.stringify([cmd, 12, ...args])});
function enter(model, owner=1) {
  socket.onmessage({data:JSON.stringify(["self",1])});
  reply("room_info");
  reply("room_members", "public", owner, []);
  reply("ext_init", {instance:"room", revision:0}, {27:{name:"厚德楼①",floors:{1:5}}}, !!model, model);
}
function press(key, fields={}) {
  let stopped = false;
  window.__gameMenu.keydown({key,code:key,target:dom.extText,preventDefault(){},
    stopImmediatePropagation(){stopped=true;}, ...fields});
  assert.equal(stopped,true);
}
const send = input => { dom.extText.value = input; dom.extGenerate.onclick(); };
const last = () => frames[frames.length-1];

enter("deepseek-flash", 2);
assert.equal(dom.extOpen.hidden,true);
assert.equal(window.__dreamHost.id,null);
send("不允许发送");
assert.equal(frames.length,0);
enter("deepseek-flash");
assert.equal(dom.extHint.hidden,false);
assert.equal(dom.extMode.value,"chat");
assert.equal(dom.extModelName.textContent,"DeepSeek V4.1 Flash");
assert.match(dom.extSharing.textContent,/近期对话/);
assert.equal(dom.extPlace.hidden,true);
press("F2");
assert.equal(dom.extEditor.open,true);
assert.equal(dom.dfMenu.open,false);
dom.extSuggestions.children[0].onclick();
assert(dom.extText.value);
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
assert.match(questionTrace.children[1].children.at(-1).textContent,/DeepSeek.*内院.*最近 2 条消息.*已发布玩法/);
press("Escape");
assert.equal(dom.extEditor.open,false);
assert.match(dom.extHintText.textContent,/等待模型/);
reply("ext_progress",0,"received",null);
assert.match(dom.extHintText.textContent,/校验/);
reply("ext_reply",0,"要倒计时吗？",["要，十秒。","不用。"],true);
assert.match(dom.extHintText.textContent,/未完成.*确认/);
assert.equal(dom.extHintTime.textContent,"");
assert.match(questionTrace.children[0].textContent,/概要.*等待确认/);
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
  {when:"timer",timer:"夜",actions:[{type:"choices",options:[{id:"wake",text:"天亮"}]}]},
  {when:"player.choice",choice:"wake",if:[{var:"星光",op:"==",value:0}],actions:[{type:"finish",text:"天亮了"}]}]};
reply("ext_preview",0,"draft",{answer:"准备好了！",suggestions:[],count:0},dream);
assert.equal(dom.extDraft.hidden,false);
assert.match(dom.extHintText.textContent,/未发布/);
assert.match(draftTrace.children[0].textContent,/未发布/);
assert.match(dom.extSummary.children[0].textContent,/星雨/);
assert.match(dom.extSummary.children[2].textContent,/天亮.*星光/);
send("如果不选呢？");
reply("ext_reply",0,"会一直等到有人选择。",[]);
send("把时间延长一点");
reply("ext_error","稍后重试");
assert.match(dom.extStage.textContent,/未完成/);
assert.equal(dom.extText.value,"把时间延长一点");
assert.equal(dom.extDraft.hidden,false);
dom.extPublish.onclick();
assert.match(dom.extStage.textContent,/正在发布/);
assert.match(draftTrace.children[0].textContent,/正在发布/);
assert.deepEqual(last(),["ext_publish","room",0,"draft"]);
reply("ext_state",{instance:"room",revision:1,version:1,sdk:"2",title:"梦回一中"},[]);
assert.equal(dom.extActivity.hidden,true);
assert.match(draftTrace.children[0].textContent,/已发布至 v1/);
assert.equal(dom.extHintText.textContent,"找小愿");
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
    id:"星桥",origin:"target",material:"glass",direction:"east",length:10,width:3,rise:0}]}]});
assert.match(dom.extSummary.children[0].textContent,/魔杖所指处向东建玻璃桥/);
dom.extClear.onclick();
assert.deepEqual(last(),["ext_clear","room",1,null]);
reply("ext_cleared",1);
assert.equal(window.__dreamHost.target,null);
assert.equal(dom.extHistory.childElementCount,0);
assert.equal(dom.extDraft.hidden,true);
assert.match(dom.extCurrent.textContent,/梦回一中/);

enter("deepseek-flash");
const before = frames.length;
send("探索".repeat(550));
assert.equal(frames.length,before);
assert.match(dom.extFeedback.textContent,/1000/);
send("```json\n{\"sdk\":\"1\"}\n```");
assert.deepEqual(last()[3],{script:{sdk:"1"}});
reply("ext_error","无效脚本");
send("{");
assert.equal(frames.length,before+1);

enter("");
assert.equal(dom.extMode.value,"local");
assert.equal(dom.extPlace.hidden,false);
send("进入后生成五名幸存者");
assert.deepEqual(last()[3],{model:false,text:"进入后生成五名幸存者",building:"27",floor:1});
reply("ext_preview",0,"manual",{count:5,suggestions:[]},
  {sdk:"1",building:"27",floor:1,rules:[{when:"building.enter",actions:[{type:"npc.spawn",count:5}]}]});
assert.match(dom.extTitle.textContent,/厚德楼/);
reply("room_kicked");
assert.equal(dom.extHistory.childElementCount,0);
assert.equal(hud.at(-1),null);
console.log("Room studio: F2/Esc, dialogue, SDK 2 draft retention, publication, reset and local SDK 1 passed");
