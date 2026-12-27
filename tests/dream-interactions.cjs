const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const elements={},events={},sent=[];
function node(){
  const selectors={};
  return {style:{setProperty(k,v){this[k]=v;}},append(child){elements[child.id]=child;this.last=child;},
    querySelector:k=>selectors[k] ||= node(),replaceChildren(){this.last=null;},remove(){},before(el){this.append(el);},
    setPointerCapture(){}};
}
const document={head:node(),getElementById:node,createElement:node,querySelector:()=>null,
  addEventListener:(name,fn)=>events[name]=fn};
const window={addEventListener:document.addEventListener,__campusWorld:{isWalking:()=>true}};
let renew;
vm.runInNewContext(fs.readFileSync(__dirname+"/../site/dream-interactions.js","utf8"),
  {document,window,setInterval:f=>(renew=f,1),clearInterval:()=>renew=null});
const ui=window.__dreamInteractions;
const net={send:s=>sent.push(JSON.parse(s))};
const game={rounds:true,factions:[{id:"紫",capacity:3,respawn:false}],interactions:{拾取:1}};
const frame={activity:{round:1,running:true,fallen:[],items:{书:["loose",null,[2,0,3]]},
  offers:{8:[["拾取",2,3,true,.5]]}},teams:{8:"紫"},players:[[8,1,3,100]]};
ui.sync({instance:"i",revision:2,scene:game},net);
ui.frame(frame,game,8);
const bar=elements.dreamActions;
const status=elements.dreamActivity;
assert.equal(bar.last.style["--progress"],"50%");
const key={code:"KeyG",preventDefault(){}};
events.keydown(key);renew();events.keyup(key);
assert.deepEqual(sent[0],["ext_interact","i",2,{round:1,id:"拾取"}]);
assert.deepEqual(sent[0],sent[1]);
assert.equal(sent[2][3].id,null);
assert.equal(renew,null);
const finger={button:0,pointerId:1,preventDefault(){}};
bar.last.onpointerdown(finger);bar.last.onpointercancel(finger);
assert.equal(sent[4][3].id,null);
events.keydown(key);events.blur();
assert.equal(renew,null);
document.querySelector=()=>true;
events.keydown(key);assert.equal(renew,null);
document.querySelector=()=>null;
events.keydown(key);
frame.activity.round=2;
ui.frame(frame,game,8);
assert.equal(renew,null);
assert.equal(sent.at(-1)[3].round,1);
events.keydown(key);
frame.activity.offers={};
frame.activity.items={书:["carried",8,null]};
ui.frame(frame,game,8);
assert.match(status.textContent,/携带 书/);
assert.equal(renew,null);
frame.activity.fallen=[8];
frame.activity.items={};
ui.frame(frame,game,8);
assert.match(status.textContent,/等待下一回合/);
ui.sync(null,null);
assert.equal(status.textContent,"");
console.log("Dream interactions: hold, renew, release, dialog, touch, round, custody, death and cleanup passed");
