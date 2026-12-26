// Desktop walking and dream wand input share browser pointer-lock state.
const assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const read=file=>fs.readFileSync(path.join(__dirname,"../site",file),"utf8");
function events() {
  const listeners=new Map();
  return {
    addEventListener(type,fn) {
      if(!listeners.has(type))listeners.set(type,[]);
      listeners.get(type).push(fn);
    },
    emit(type,props={}) {
      const event={target:this,stopImmediatePropagation(){this.stopped=true;},
        preventDefault(){this.prevented=true;},...props};
      for(const fn of listeners.get(type)||[]) {
        fn(event);
        if(event.stopped)break;
      }
      return event;
    }
  };
}
function setup({dream=true,owner=true,touch=false,denied=false}={}) {
  const dom={}, picks=[], moves=[];
  let attempts=0;
  function element(id) {
    const classes=new Set();
    return dom[id]??={
      ...events(),attrs:{},matches:()=>false,querySelector:s=>element(id+s),
      insertAdjacentHTML(){},append(){},focus(){},
      setAttribute(k,v){this.attrs[k]=v;},
      classList:{contains:k=>classes.has(k),remove:k=>classes.delete(k),
        toggle:(k,on)=>on?classes.add(k):classes.delete(k)}
    };
  }
  const body=element("body"), button=element("mouseLook"), canvas=element("canvas");
  body.classList.toggle("walking",true);
  body.classList.toggle("touchMode",touch);
  const document={
    ...events(),body,head:element("head"),createElement:element,getElementById:element,
    querySelector:()=>null,pointerLockElement:null,
    exitPointerLock(){this.pointerLockElement=null;this.emit("pointerlockchange");}
  };
  canvas.matches=s=>s==="#stage canvas";
  canvas.requestPointerLock=()=>{
    attempts++;
    if(denied)throw Error("pointer lock unavailable");
    document.pointerLockElement=canvas;
    document.emit("pointerlockchange");
  };
  const window={
    ...events(),__campusDream:dream,__roomStudio:{available:()=>owner,show(){}},
    __dreamGuide:{hide(){},dispose(){}},__dreamWand:{point(){},setActive(){}},
    __campusHands:{weapon:"empty",cancel(){},release(){}},
    __campusWorld:{pickDreamTarget(x,y){picks.push([x,y]);return null;}}
  };
  const context={window,document,innerWidth:1280,innerHeight:720,performance,
    MutationObserver:class{observe(){}},clearTimeout,clearInterval,setInterval(){}};
  vm.runInNewContext(read("desktop-controls.js"),context);
  window.__initDesktopLook(canvas,(x,y)=>moves.push([x,y]),()=>{});
  if(dream) {
    vm.runInNewContext(read("dream-host.js"),context);
    window.__dreamHost.sync(owner?"room":null);
  }
  function tap(x,timeStamp) {
    const e={target:canvas,pointerId:1,pointerType:"mouse",button:0,clientX:x,clientY:140,timeStamp};
    window.emit("pointerdown",e);
    window.emit("pointerup",{...e,timeStamp:timeStamp+15});
  }
  return {button,canvas,desktop:window.__campusDesktop,aim:dom.wishAim,picks,moves,tap,
    key:code=>window.emit("keydown",{code}),attempts:()=>attempts,
    mouse:()=>document.emit("mousemove",{target:canvas,movementX:3,movementY:2})};
}
for(const denied of [false,true]) {
  const {key,desktop,button,aim,mouse,moves,tap,picks,attempts}=setup({denied});
  for(const k of ["KeyW","KeyA","KeyS","KeyD"]) {
    const event=key(k);
    assert(!event.prevented && !event.stopped,"walking still reaches game");
  }
  desktop.click();
  desktop.capture(); // chat, map and menu resume
  assert.equal(attempts(),0);
  assert(!desktop.locked() && aim.hidden);
  assert.match(button.textContent,/拖动环视.*双击指物/);
  mouse();
  assert.equal(moves.length,0);
  tap(210,10);
  tap(210,100);
  assert.deepEqual(picks,[[210,140]]);
  key("KeyL");
  assert.equal(attempts(),1);
  assert(desktop.locked() && !aim.hidden);
  assert.match(button.textContent,/仅限中心准星.*Esc.*\n.*双击.*Q/);
  assert(!button.textContent.includes("空手"));
  mouse();
  assert.deepEqual(moves,[[3,2]]);
  tap(210,200);
  tap(210,260);
  key("KeyQ");
  assert.deepEqual(picks.slice(1),[[640,360],[640,360]]);
  key("Escape");
  assert(!desktop.locked() && aim.hidden);
  button.emit("click");
  assert(desktop.locked() && !aim.hidden);
  button.emit("click");
  assert(!desktop.locked() && aim.hidden);
  key("KeyW");
  assert.equal(attempts(),2);
}
{
  const {button,key,desktop,aim}=setup({owner:false});
  key("KeyW");
  assert(!desktop.locked());
  key("KeyL");
  assert(desktop.locked() && aim.hidden);
  assert(!button.textContent.includes("指物"));
}
{
  const {button,key,attempts}=setup({touch:true});
  key("KeyL");
  key("KeyW");
  assert(button.hidden);
  assert.equal(attempts(),0);
}
{
  const {key,desktop,button,attempts}=setup({dream:false});
  assert.equal(button.textContent,"鼠标视角 L");
  key("KeyW");
  assert(desktop.locked());
  assert.equal(button.textContent,"空手 · Esc 释放");
  key("Escape");
  key("KeyW");
  assert(!desktop.locked(),"original one-time capture");
  desktop.click();
  assert(desktop.locked());
  key("KeyL");
  desktop.capture();
  assert(desktop.locked());
  assert.equal(attempts(),3);
}
console.log("Desktop: free dream movement, explicit lock, fallback, aim, touch and ordinary room passed");
