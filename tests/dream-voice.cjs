// Browser and transport doubles. No audio service, disk cache, credentials or microphone.
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const source=fs.readFileSync(path.join(__dirname,"../site/dream-voice.js"),"utf8");
const state={instance:"aa33",revision:3,voiceEnabled:true};
const line={type:"voice.say",name:"小云",text:"<清晨>，一起来看日出。",voice:"young"};
const second={...line,name:"向导",text:"四周的云散开了。",voice:"elder"};
const tick=()=>new Promise(resolve=>setImmediate(resolve));

class Node {
  constructor(tag){this.tag=tag;this.children=[];this.events={};}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=nodes;}
  setAttribute(k,v){this[k]=v;}
  toggleAttribute(k,v){this[k]=v;}
  addEventListener(k,fn){this.events[k]=fn;}
  get content(){return [this.textContent,...this.children.map(n=>n.content)].join(" ");}
  button(label) {
    if(this.tag==="button" && !this.hidden && this.textContent===label)return this;
    for(const child of this.children) {
      const found=child.button(label);
      if(found)return found;
    }
  }
}
function setup() {
  const dom={dreamHUD:new Node("div"),extVoices:new Node("div"),extEditor:new Node("dialog"),
    extVoiceToggle:new Node("button"),wishVoiceToggle:new Node("button")};
  const document={head:new Node("head"),createElement:tag=>new Node(tag),getElementById:id=>dom[id]};
  const requests=[],players=[],urls=new Set(),timers=new Map(),errors=[];
  let seq=0;
  function fetch(path,init) {
    return new Promise((resolve,reject)=>{
      requests.push({path,init,respond:(status=200,blob={size:80,type:"audio/wav"})=>
        resolve({ok:status===200,status,blob:async()=>blob}),reject});
    });
  }
  class Audio {
    constructor(){this.count=0;players.push(this);}
    play(){
      this.count++;
      const error=errors.shift();
      return error instanceof Promise ? error : error ? Promise.reject({name:error}) : Promise.resolve();
    }
    pause(){this.paused=true;}
    removeAttribute(k){delete this[k];}
    load(){this.cleared=true;}
  }
  const URL={
    createObjectURL(){const url="blob:"+ ++seq;urls.add(url);return url;},
    revokeObjectURL(url){assert(urls.delete(url),"one release per WAV");}
  };
  const window={};
  vm.runInNewContext(source,{document,window,Audio,URL,fetch,AbortController,
    setTimeout(fn,ms){timers.set(++seq,{fn,ms});return seq;},clearTimeout:id=>timers.delete(id)});
  function advance() {
    assert.equal(timers.size,1);
    const [[id,timer]]=timers;
    timers.delete(id);
    timer.fn();
  }
  const voice=window.__dreamVoice;
  voice.sync(123456,state);
  return {voice,requests,players,urls,errors,advance,timers,host:dom.extVoices,
    editor:dom.extEditor,hud:dom.dreamHUD,welcome:dom.wishVoiceToggle,studio:dom.extVoiceToggle,
    get caption(){return dom.dreamHUD.children[0];}};
}
function checkRequest(req,action,preview=false) {
  const {init,path}=req;
  assert.equal(path,"/api/admin/dream-voice/123456/aa33/3");
  assert.equal(init.method,"POST");
  assert.equal(init.cache,"no-store");
  assert.equal(init.mode,"same-origin");
  assert.equal(init.credentials,"same-origin");
  assert.equal(init.redirect,"error");
  assert.deepEqual({...init.headers},{"X-Dream-Voice":"1","Content-Type":"application/json"});
  const {name,text,voice}=action;
  assert.deepEqual(JSON.parse(init.body),{name,text,voice,preview});
}

(async()=>{
  {
    const {voice,players,requests,welcome,studio,errors,hud}=setup();
    // Fixed local clips work without a TTS provider.
    voice.sync(123456,{...state,voiceEnabled:false});
    voice.cue("../invalid");
    voice.cue("other");
    assert.equal(players.length,0);
    errors.push("NotAllowedError");
    voice.cue("welcome");
    await tick();
    assert.equal(players[0].src,"/audio/dream/welcome.m4a");
    assert.match(welcome.textContent,/播放开场白/);
    assert.equal(studio.textContent,"声音开");
    welcome.onclick();
    assert.equal(players[0].count,2,"retry synchronously in the trusted click");
    assert.equal(welcome.textContent,"声音开");
    for(const id of ["listen","wish","clarify","draft","publish","rollback","failure"]) {
      const old=players.at(-1), end=old.onended;
      voice.cue(id);
      assert(old.paused && old.cleared);
      end();
      assert.equal(players.at(-1).src,"/audio/dream/"+id+".m4a");
    }
    voice.cue(null);
    assert(players.at(-1).paused);
    assert(!requests.length && !hud.children.length,"guide clips never synthesize or add subtitles");
  }
  {
    const {voice,players,requests,welcome,errors,host,editor}=setup();
    let deny;
    errors.push(new Promise((_,reject)=>{deny=reject;}));
    voice.cue("welcome");
    voice.play([line]);
    deny({name:"NotAllowedError"});
    await tick();
    assert.equal(welcome.textContent,"声音开","stale autoplay rejection ignored");
    assert(players[0].paused);
    voice.cue("draft");
    assert.equal(players.length,1,"generation has priority");
    requests[0].respond();
    await tick();
    voice.cue("publish");
    assert.equal(players.length,2,"live speech has priority");
    voice.cue(null);
    assert(!players[1].paused);
    players[1].onended();
    voice.cue("draft");
    voice.preview([line]);
    host.button("试听").onclick();
    assert(players[2].paused);
    requests[1].respond();
    await tick();
    voice.cue("listen");
    assert.equal(players.length,4,"audition has priority");
    voice.play([second]);
    assert.equal(requests.length,2);
    editor.events.close();
    assert(players[3].paused);
    checkRequest(requests[2],second);
    voice.sync(123456,{...state,revision:4});
    voice.cue("clarify");
    editor.events.close();
    assert(players.at(-1).paused);
    voice.cue("listen");
    voice.sync(123456,{...state,revision:5});
    assert(players.at(-1).paused);
    voice.cue("welcome");
    voice.sync(null,null);
    assert(players.at(-1).paused);
    voice.cue("welcome");
    assert(players.at(-1).paused,"no playback after leaving");
  }
  {
    const app=setup(),{voice,welcome,studio,players,requests,host,advance}=app;
    voice.cue("welcome");
    studio.onclick();
    assert(players[0].paused);
    assert.equal(welcome.textContent,"声音关");
    assert.equal(studio.textContent,"声音关");
    voice.cue("listen");
    assert.equal(players.length,1);
    voice.preview([line]);
    host.button("试听").onclick();
    assert.match(host.content,/已静音/);
    voice.play([line,second]);
    assert.match(app.caption.content,/已静音.*<清晨>/);
    advance();
    assert.match(app.caption.content,/已静音.*四周的云/);
    assert(!requests.length);
    welcome.onclick();
    assert.equal(studio.textContent,"声音开");
    checkRequest(requests[0],second);
    app.caption.button("静音").onclick();
    assert(requests[0].init.signal.aborted);
    requests[0].respond();
    await tick();
    assert.equal(players.length,1);
    assert.equal(studio.textContent,"声音关");
    advance();
    studio.onclick();
    host.button("试听").onclick();
    studio.onclick();
    assert(requests[1].init.signal.aborted);
  }
  {
    const app=setup(),{voice,advance,timers}=app;
    voice.sync(123456,{...state,voiceEnabled:false});
    voice.play(Array.from({length:8},(_,i)=>({...line,text:"句"+i})));
    voice.play(Array.from({length:50},(_,i)=>({...line,text:"句"+(i+8)})));
    for(let i=0;i<16;i++) {
      assert.equal(app.caption.children[1].textContent,"句"+i);
      advance();
    }
    assert(!timers.size && app.caption.hidden,"bounded backlog");
  }
  {
    const app=setup(), {voice,requests,players,urls,timers}=app;
    voice.play([line,second]);
    assert.equal(requests.length,1);
    checkRequest(requests[0],line);
    assert.match(app.caption.content,/小云 · 青年.*正在生成语音.*<清晨>/);
    voice.sync(123456,{...state});
    assert(!requests[0].init.signal.aborted);
    requests[0].respond();
    await tick();
    assert.equal(players.length,1);
    assert.equal(urls.size,1);
    assert.match(app.caption.content,/正在播放/);
    players[0].onended();
    assert(players[0].paused && players[0].cleared && !urls.size);
    assert.match(app.caption.content,/向导 · 长者/);
    checkRequest(requests[1],second);
    requests[1].respond();
    await tick();
    players[1].onended();
    assert(app.caption.hidden && !urls.size && !timers.size);
  }
  {
    const app=setup(), {voice,host,requests,players,urls,editor,errors}=app;
    voice.preview(["young","female","male","elder","child"].map(voice=>({...line,voice})));
    assert.equal(requests.length,0,"draft must not request generated audio on its own");
    assert.match(host.content,/青年.*女声.*男声.*长者.*童声/);
    const old=host.button("试听");
    old.onclick();
    checkRequest(requests[0],line,true);
    assert.match(host.content,/正在生成语音/);
    assert.doesNotMatch(source,/Qwen|百炼/i);
    errors.push("NotAllowedError");
    requests[0].respond();
    await tick();
    assert.match(host.content,/手动播放/);
    host.button("▶ 播放").onclick();
    await tick();
    assert.equal(requests.length,1);
    assert.equal(players[0].count,2);
    voice.preview([second]);
    assert(!urls.size && players[0].paused);
    old.onclick();
    assert.equal(requests.length,1,"stale draft controls cannot send requests");
    host.button("试听").onclick();
    editor.events.close();
    assert(requests[1].init.signal.aborted);
    requests[1].respond();
    await tick();
    assert.equal(players.length,1);
    voice.preview([]);
    assert(host.hidden && !host.children.length);
  }
  {
    const app=setup(), {voice,requests,players,errors,urls,advance}=app;
    errors.push("NotAllowedError");
    voice.play([line,second]);
    requests[0].respond();
    await tick();
    assert.match(app.caption.content,/手动播放/);
    app.caption.button("▶ 播放").onclick();
    await tick();
    assert.equal(players[0].count,2);
    app.caption.button("静音").onclick();
    assert(!urls.size && players[0].paused);
    assert.match(app.caption.content,/已静音/);
    advance();
    assert.equal(requests.length,1,"no requests for muted dialogue");
    assert.match(app.caption.content,/向导/);
    app.caption.button("开启声音").onclick();
    checkRequest(requests[1],second);
    requests[1].respond(503);
    await tick();
    assert.match(app.caption.content,/生成失败.*四周的云/);
    advance();
    assert(app.caption.hidden);
  }
  for(const [room,next] of [[123456,{...state,revision:4}],[123456,{...state,instance:"bb"}],
                            [222222,state],[null,null]]) {
    const app=setup(), {voice,requests,players,timers}=app;
    voice.play([line,second]);
    voice.sync(room,next);
    assert(requests[0].init.signal.aborted);
    requests[0].respond();
    await tick();
    assert.equal(requests.length,1);
    assert(app.caption.hidden && !players.length && !timers.size);
  }
  {
    const app=setup(),{voice,requests,advance,players,urls}=app;
    voice.play([line,second]);
    requests[0].reject(Error("connection unavailable"));
    await tick();
    assert.match(app.caption.content,/语音生成失败.*<清晨>/);
    advance();
    requests[1].respond();
    await tick();
    players[0].onerror();
    assert.match(app.caption.content,/语音播放失败.*四周的云/);
    assert.equal(urls.size,0);
    advance();
    assert(app.caption.hidden);
  }
  {
    const app=setup(),{voice,requests,players,urls,timers,advance}=app;
    voice.play([line,second]);
    advance();
    assert.match(app.caption.content,/超时/);
    advance();
    requests[1].respond();
    await tick();
    assert.equal(players.length,1);
    voice.sync(null,null);
    assert(!urls.size && !timers.size && players[0].paused);
    voice.play([line]);
    assert.equal(requests.length,2);
  }
  {
    const app=setup(),{voice,requests,advance,host}=app;
    voice.sync(123456,{...state,voiceEnabled:false});
    voice.preview([line]);
    assert(!host.button("试听"));
    voice.play([{...line,voice:"unknown"},line,second]);
    assert.match(app.caption.content,/未启用语音.*<清晨>/);
    advance();
    assert.match(app.caption.content,/向导/);
    assert.equal(requests.length,0);
  }
  console.log("Dream voices: cue priority, switches, bounded queue, captions, previews, autoplay and session cleanup passed");
})().catch(err=>{console.error(err);process.exitCode=1;});
