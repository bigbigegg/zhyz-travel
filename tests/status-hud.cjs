// The clock includes a delayed JS handler, backgrounding and a dropped echo.
const assert = require("node:assert/strict");
const fs = require("node:fs"), vm = require("node:vm"), path = require("node:path");
let now = 100, tick, sent, loading = false;
const listeners = {};
const element = () => ({style:{}, setAttribute(){}, append(){}, appendChild(){}, classList:{contains:()=>false}});
const socket = {readyState:1, send(data){sent = JSON.parse(data)[1];return true}};
const listen = (type, f) => {listeners[type]=f};
const window = {
  __campusNet:{connect:()=>socket}, requestAnimationFrame(){},
  setInterval(f){tick=f}, addEventListener:listen
};
const document = {addEventListener:listen, createElement:element, body:element(), head:element(),
  getElementById:()=>null,querySelector:()=>loading};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../site/status-hud.js"),"utf8"),
  {window,document,location:{protocol:"http:"},WebSocket:{OPEN:1},performance:{now:()=>now}});
const state = window.__statusHud.state;
function echo(ms) {
  const stamp = sent + ms;
  now = stamp + 50;
  socket.onmessage({data:JSON.stringify(["pong",sent]),timeStamp:stamp});
}
function advance(ms) {now+=ms;tick()}
socket.onopen();
echo(293);
assert.equal(state().ping,null);
advance(500); echo(51);
advance(500); echo(52);
assert.equal(state().ping,52);
advance(2100); echo(270);
assert.equal(state().ping,52);
advance(2100); echo(260);
assert.equal(state().ping,260);
advance(2100); advance(4100);
assert.equal(state().timedOut,true);
assert.equal(state().ping,null);
listeners["campus-room-reply"]({detail:["room_info"]});
const previous=sent;
loading=true;advance(2000);assert.equal(sent,previous);
loading=false;advance(500);assert.notEqual(sent,previous);
for (const rtt of [43, 42, 41]) {
  now = sent + 280;
  socket.onmessage({data:JSON.stringify(["pong",sent,rtt]),timeStamp:now});
  advance(500);
}
assert.equal(state().ping,42,"slow rendering should not inflate socket RTT");
document.hidden=true;
listeners.visibilitychange();
echo(27);
assert.equal(state().samples.length,0);
console.log("Room RTT, median, timeout and visibility passed");
