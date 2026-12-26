// Exercise the real owner input handlers with deterministic PointerEvent timestamps.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const script = fs.readFileSync(path.join(__dirname, "../site/dream-host.js"), "utf8");
const canvas = {matches: selector => selector === "#stage canvas"};

function setup({locked = false, hit = true} = {}) {
  const picks = [], shows = [], cues = [], handlers = {}, dom = {};
  let timer;
  const on = (name, fn) => (handlers[name] ??= []).push(fn);
  const element = id => dom[id] ??= {
    hidden:true, insertAdjacentHTML(){}, querySelector: selector => element(id + selector)
  };
  const document = {
    head:{append(){}}, body:{classList:{contains:key=>key==="walking"}}, createElement:element, getElementById:element,
    querySelector:()=>null, addEventListener:on
  };
  const window = {
    addEventListener:on, __campusDream:true, __campusDesktop:{locked:()=>locked,release(){}},
    __dreamVoice:{cue:key=>cues.push(key)},
    __dreamGuide:{hide(){}, dispose(){}, show(){}}, __dreamWand:{setActive(){}, point(){}},
    __campusWorld:{getPlayer:()=>({}),pickDreamTarget(x, y) {
      picks.push([x,y]);
      return hit ? {point:[1,2,3], label:"内院", terrain:null, npc:null} : null;
    }},
    __roomStudio:{show: contextual => shows.push(contextual)}
  };
  vm.runInNewContext(script, {window, document, innerWidth:1280, innerHeight:720,
    setInterval(fn){return timer=fn;}, clearInterval(fn){if(timer===fn)timer=null;}}, {filename:"dream-host.js"});
  const host = window.__dreamHost;
  host.sync("owner-room");
  function emit(type, timeStamp, fields = {}) {
    const event = {target:canvas, timeStamp, button:0, isPrimary:true, pointerId:1,
      pointerType:"mouse", clientX:100, clientY:120,
      stopImmediatePropagation(){}, preventDefault(){}, ...fields};
    for (const fn of handlers[type] || []) fn(event);
  }
  function tap(at, fields = {}, duration = 40) {
    emit("pointerdown", at, fields);
    emit("pointerup", at + duration, fields);
  }
  function expect(coords) {
    assert.deepEqual(picks, coords ? [coords] : []);
    assert.deepEqual(shows, coords && hit ? [true] : []);
    assert.equal(host.target?.label, coords && hit ? "内院" : undefined);
  }
  return {tap, emit, expect, host, cues, tick:()=>timer?.()};
}

{
  const {host, cues, tick} = setup();
  tick();
  host.sync("owner-room");
  tick();
  assert.deepEqual(cues, ["welcome"]);
  host.dismiss();
  host.sync("another-room");
  host.sync(null);
  tick(); // Leaving before the next greeting must cancel it.
  assert.deepEqual(cues, ["welcome", null]);
}
{
  const {tap, emit, expect} = setup();
  tap(0);
  expect();
  emit("pointerdown", 400, {clientX:112});
  emit("pointerup", 440, {clientX:119});
  expect([112,120]);
  tap(500);
  expect([112,120]); // a third click starts a new pair
}
for (const [time, fields] of [
  [401, {}], [100, {clientY:133}], [100, {button:2}], [100, {isPrimary:false}],
  [100, {target:{}}], [100, {pointerType:"touch"}]
]) {
  const {tap, expect} = setup();
  tap(0);
  tap(time, fields);
  expect();
}
{
  const {tap, expect} = setup();
  tap(0, {}, 401);
  tap(500);
  expect();
}
for (const offset of [26, 27]) {
  const {tap, emit, expect} = setup();
  tap(0, {pointerType:"touch", pointerId:5});
  const next = {pointerType:"touch", pointerId:6, clientX:100 + offset};
  emit("pointerdown", 100, next);
  emit("pointerup", 140, {...next, clientY:134});
  expect(offset === 26 ? [126,120] : undefined);
}
for (const [pointerType, distance] of [["mouse",8], ["touch",15]]) {
  const {tap, emit, expect} = setup();
  tap(0, {pointerType});
  emit("pointerdown", 100, {pointerType});
  emit("pointermove", 110, {pointerType, clientX:100 + distance});
  emit("pointermove", 120, {pointerType, clientX:100});
  emit("pointerup", 140, {pointerType});
  tap(200, {pointerType});
  expect(); // even a drag ending at its starting point cancels both taps
}
for (const reset of ["pointercancel", "blur", "pointerlockchange", "room"]) {
  const {tap, emit, expect, host} = setup();
  tap(0);
  if (reset === "room") host.sync("other-room");
  else emit(reset, 60);
  tap(100);
  expect();
}
{
  const {tap, emit, expect} = setup({locked:true});
  tap(0);
  emit("pointerdown", 100);
  emit("pointermove", 110, {movementX:4});
  emit("pointermove", 120, {movementX:4});
  emit("pointerup", 140);
  expect();
  tap(200);
  expect();
  tap(300);
  expect([640,360]);
}
{
  const {tap, emit, expect, host} = setup();
  const q = fields => emit("keydown", 0, {code:"KeyQ", ...fields});
  host.sync(null);
  q();
  tap(10);
  tap(110);
  host.sync("owner-room");
  q({target:{matches: selector => selector.split(",").includes("input")}});
  q({repeat:true});
  q({isComposing:true});
  q({ctrlKey:true});
  q({altKey:true});
  q({metaKey:true});
  expect();
  q();
  expect([640,360]);
}
{
  const {tap, expect} = setup({hit:false});
  tap(0);
  tap(100);
  expect([100,120]);
}
console.log("Dream host: welcome, double taps, gesture cancellation, pointer lock and Q selection passed");
