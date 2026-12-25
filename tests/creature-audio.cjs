// Run with node tests/creature-audio.cjs. No audio device or Three.js required.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const starts = [];
const node = () => ({connect(next){ this.next = next; return next; }, disconnect(){ this.off = true; }});
class Device {
  state = "running";
  currentTime = 0;
  destination = {};
  createBuffer(channels, size, rate) {
    assert.equal(channels, 1);
    const data = new Float32Array(size);
    return {duration:size/rate, getChannelData:()=>data};
  }
  createBufferSource() {
    return {...node(), playbackRate:{}, start(){ starts.push(this); }, stop(){ this.stopped = true; }};
  }
  createGain(){ return {...node(), gain:{}}; }
  createStereoPanner(){ return {...node(), pan:{}}; }
}
const camera = {position:{x:0, y:1.25, z:0},rotation:{y:0}};
const creature = (id,x,type,z=0) => [x,0,z,1,id,"怪物","zombie",type];
let peers = [creature(1,3,"infected")], scans = 0;
const window = {
  AudioContext:Device, addEventListener(){},
  __campusWorld:{getRemotePlayers(){ scans++; return peers; }}
};
const document = {addEventListener(type,handler){ this[type] = handler; }};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../site/action-audio.js"),"utf8"),{window,document});
const tick = now => window.__creatureAudioTick(now,camera);
tick(0);
assert.equal(scans,0);
const ctx = window.__campusActionAudio.getContext();
ctx.state = "suspended"; tick(50);
assert.equal(scans,0);
ctx.state = "running";
peers = [[0,0,0,1,0,"同伴","human"],creature(7,-32,"infected")];
for(let i=0;i<1000;i++)tick(i);
assert.equal(scans,5);
assert.equal(starts.length,0);
peers = [creature(2,-15),creature(1,2)];
tick(1100);
const first = starts[0];
assert(first.next.next.pan.value > .8);
first.onended();
assert(first.off && first.next.off && first.next.next.off);
tick(2650);
const second = starts[1];
assert(second.next.next.pan.value < -.8);
assert(second.next.gain.value < first.next.gain.value);
assert.equal(first.buffer,second.buffer);
second.onended();
peers = [creature(7,50,"brood")];
tick(5100);
assert(starts.at(-1).playbackRate.value < .89);
starts.at(-1).onended();
const sounds = new Set([first.buffer]);
camera.rotation.y = Math.PI/2;
for(const [i,type] of ["sprinter","hound","brood","mantis","manta","oracle"].entries()){
  peers = [creature(100+i,0,type,5)];
  tick(11000+i*6000);
  const source = starts.at(-1);
  assert(source.next.next.pan.value < -.8);
  sounds.add(source.buffer);
  source.onended();
}
assert.equal(sounds.size,7);
for(const clip of sounds){
  const data = clip.getChannelData(0);
  assert(data[0]===0 && data.at(-1)===0);
  assert(Math.abs(Math.max(...data.map(Math.abs))-.86)<.001);
  const rms = Math.sqrt(data.reduce((v,x)=>v+x*x,0)/data.length);
  assert(rms>.05 && rms<.65);
}
ctx.createStereoPanner = undefined;
peers = Array.from({length:250},(_,i)=>creature(1000+i,i/20,"infected"));
const before = starts.length;
for(let i=50000;i<59000;i+=10)tick(i);
assert.equal(starts.length-before,2);
assert.equal(starts.at(-1).next.next,ctx.destination);
document.hidden = true;
document.visibilitychange();
assert(starts.at(-1).stopped && starts.at(-2).stopped);
tick(60200);
assert.equal(starts.length-before,2);
document.hidden = false;
tick(60400);
assert.equal(starts.length-before,3);
console.log("creature-audio: 7 calls, stereo direction, distance, voice cap and tab suspension passed");
