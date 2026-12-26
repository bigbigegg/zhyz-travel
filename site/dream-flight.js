// A single authoritative room clock drives both the split and the optional spectator view.
// Only these baked zh1z roots can be removed. The map file and the player pose never move.
(() => {
  "use strict";
  const blocks={
    "27":{name:"厚德楼①",pivot:[-138.4875,12.25,-181.4554],yaw:.402791},
    "29":{name:"厚德楼②",pivot:[-78.2824,12.25,-227.65],yaw:.402791+Math.PI/2}
  };
  const $=id=>document.getElementById(id);
  const style=document.createElement("style");
  style.textContent=`
    #dreamHUD #dreamFlightBar{bottom:max(4%,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:14px;
      max-width:90vw;padding:10px 14px;background:#0b192be8;border:1px solid #a8f7f54d;border-radius:14px;
      color:#ddfbff;backdrop-filter:blur(10px);box-shadow:0 8px 35px #05172c33;font-size:13px}
    #dreamHUD #dreamFlightBar.complete{bottom:auto;top:10%}
    #dreamFlightBar span{display:block;font-size:12px;color:#a6ccdb}#dreamFlightBar progress{display:block;
      width:100%;min-width:154px;height:5px;accent-color:#82f7d5;margin:5px auto 0}
    #dreamHUD #flightView{color:#9cf9dd;background:#153642;border:1px solid #8bdcca70;
      border-radius:9px;padding:6px 10px;font-size:12px;white-space:nowrap}
    body.dreamTracking #dreamHUD :is(#extHint,#wishTarget,#wishAim,#wishHello){display:none!important}
    body.dreamTracking :is(#dreamPin,#dreamTask,#tourBox,#touchBar,#extOpen,#extHint,#characterActions,#dreamChoices,#wishTarget,#wishAim){display:none!important}
    @media(orientation:portrait){#dreamHUD #dreamFlightBar{bottom:12%;width:max-content;gap:8px}}
  `;
  document.head.append(style);
  $("dreamHUD").insertAdjacentHTML("beforeend",`
    <div id="dreamFlightBar" hidden><div><b id="flightStage" role="status"></b><span id="flightNote"></span>
      <progress id="flightProgress" max="16" aria-label="变形起飞进度"></progress></div>
      <button id="flightView" type="button">回到玩家视角</button></div>`);
  const bar=$("dreamFlightBar"), label=$("flightStage"), note=$("flightNote"), button=$("flightView");
  let active, frame, timer;
  const ease=(a,b,t)=>{const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x);};
  function follow(on) {
    if(!active)return;
    active.tracking=on;
    document.body.classList.toggle("dreamTracking",on);
    button.textContent=on?"回到玩家视角":"跟拍起飞";
    note.textContent=on?"回到玩家视角后，变形仍会继续":"变形仍在进行，可随时跟拍";
    if(!on)window.__campusWorld?.dreamView?.(null);
    if(on)window.__campusDesktop?.release?.();
  }
  button.onclick=()=>{if(active)follow(!active.tracking);button.blur();};
  // Walking or opening the studio always releases the cinematic view.
  window.addEventListener("keydown",e=>{
    if(active?.tracking && ["KeyW","KeyS","KeyA","KeyD","Space","Escape","F2"].includes(e.code)){
      follow(false);
      if(e.code==="Escape"){e.stopImmediatePropagation();e.preventDefault();}
    }
  },true);
  function clear() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    bar.hidden=true;
    if(!active)return;
    follow(false);
    active.mech?.dispose();
    active.wing?.setHidden(false);
    active=null;
  }
  function camera(block,time,rise) {
    const [x,,z]=block.pivot;
    const turn=ease(0,9.8,time), backing=ease(10.2,14.3,time);
    const angle=block.yaw-.38+.64*turn;
    const distance=(84-10*turn+34*backing)*Math.max(1,1.13*innerHeight/innerWidth);
    const chase=Math.max(0,time-11.12)**2*6;
    const y=13+20*ease(1.4,5.8,time)+rise*(.93-.44*ease(13.1,14.8,time));
    const px=x-Math.sin(block.yaw)*chase, pz=z-Math.cos(block.yaw)*chase;
    const eye=[px+Math.sin(angle)*distance,48-17*turn+rise*.63,pz+Math.cos(angle)*distance];
    window.__campusWorld.dreamView(eye,[px,y,pz]);
  }
  function progress(t,stage) {
    const heading=active.block.name+" · "+stage;
    if(label.textContent!==heading)label.textContent=heading;
    $("flightProgress").value=t;
  }
  function landed(message) {
    const showResult=active.showResult;
    follow(false);
    active.mech?.dispose();
    active.mech=null;
    active.gone=true;
    button.hidden=true;
    progress(16,message);
    note.textContent="原址保持空地 · 房主可用小愿召回";
    bar.hidden=!showResult;
    bar.classList.add("complete");
    timer=setTimeout(()=>{bar.hidden=true;},3100);
    window.__campusRequestRender?.();
  }
  function tick() {
    if(!active || active.gone)return;
    if(!window.__campusDream)return clear();
    const {id,block,started}=active, world=window.__campusWorld, K=window.__campusMobKit;
    const t=Math.max(0,(performance.now()-started)*.001);
    if(!active.wing) {
      active.wing=world?.dreamBuilding?.(id);
      if(!active.wing || !K) {
        active.wing=null;
        if(t>20)progress(0,"场景未加载，请重新进入");
        frame=requestAnimationFrame(tick);
        return;
      }
      active.wing.setHidden(true);
      if(t<16) {
        let panels;
        try {
          panels=window.__dreamPanels.build(K,active.wing.roots,block.pivot,block.yaw);
          active.mech=window.__dreamMech.build(K,panels,block.pivot,block.yaw);
          K.scene.add(active.mech.root);
        } catch(error) {
          panels?.dispose();
          console.warn("Dream flight rendering failed",error.name);
          return landed("动画未能加载");
        }
      }
    }
    if(t>=16)return landed("已飞离校园");
    const rise=active.mech.update(t);
    if(active.tracking) {
      if (t>14.65) {
        const [x,,z]=block.pivot;
        // Cut back to the former site, then restore the unchanged player camera.
        world.dreamView([x+Math.sin(block.yaw)*44,63,z+Math.cos(block.yaw)*44],[x,1,z]);
      } else camera(block,t,rise);
    }
    progress(t,t<1.5?"准备变形":t<4.5?"楼体展开":t<7.9?"机甲组装中":t<10.8?"引擎蓄能":t<12?"点火":"正在升空");
    window.__campusRequestRender?.();
    frame=requestAnimationFrame(tick);
  }
  function sync(state) {
    const flight=state?.buildingFlight;
    if(!flight || !Object.hasOwn(blocks,flight.building))return clear();
    const id=flight.building, started=performance.now()-flight.elapsedMs;
    if(active && active.room===state.instance && id===active.id) {
      if(!active.gone)active.started=Math.min(active.started,started);
      return;
    }
    clear();
    active={room:state.instance,id,block:blocks[id],started,showResult:flight.elapsedMs<16000};
    bar.classList.remove("complete");
    bar.hidden=button.hidden=false;
    follow(flight.elapsedMs<13000 && !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
    tick();
  }
  function focus(id){
    if(!Object.hasOwn(blocks,id))return null;
    const {pivot:[x,,z],yaw}=blocks[id];
    return {x,y:0,z,height:42,yaw:yaw*180/Math.PI,half:[34,21,23]};
  }
  window.__dreamFlight={sync,focus,get tracking(){return !!active?.tracking;}};
})();
