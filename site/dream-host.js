// Owner-only companion, selection and contextual wishes. No network calls until Send.
(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const hud=$("dreamHUD");
  hud.insertAdjacentHTML("beforeend",`
    <div id="wishHello" hidden>
      <button id="wishVoiceToggle" type="button">声音开</button>
      <strong>✦　小愿　·　你的引路人</strong>
      <p>我亲爱的上帝，您终于回来了！我是小愿。<br>在这个梦境里，您拥有至高无上的权力。<br>想让什么成真？告诉我，小愿帮您实现。</p>
      <div class="wishMouseHelp"></div>
      <div class="wishTouchHelp">拖动环视，在同一位置连点两次指向物体。</div>
      <section><button id="wishTalk">说出我的愿望</button><button id="wishLater">先四处看看</button></section>
    </div>
    <div id="wishAim" hidden></div>
    <div id="wishTarget" hidden><span></span><button aria-label="取消指向">×</button></div>`);
  $("extComposer").insertAdjacentHTML("afterbegin",'<button id="wishContext" hidden></button>');
  const style=document.createElement("style");
  style.textContent=`
    body.mode-dream #campusLive .bar button[id$="-live"],body.mode-dream #campus-hp,
    body.mode-dream #touchProps,body.mode-dream #touchWeapons{display:none!important}
    #dreamHUD #wishHello{bottom:16%;left:50%;transform:translateX(-50%);width:min(480px,92vw);
      padding:20px 25px;background:linear-gradient(112deg,#111d39f7,#212541ed);color:#edf5ff;
      border:1px solid #b1c8ff66;border-radius:17px;box-shadow:0 10px 48px #12163055;z-index:32;pointer-events:auto}
    #wishHello strong{color:#ffde9c;letter-spacing:.08em;font-size:13px}
    #dreamHUD #wishHello #wishVoiceToggle{float:right;padding:4px 10px;font-size:12px}
    #wishHello p{margin:10px 0 16px;font:500 clamp(14px,1.1vw,17px)/1.8 system-ui}
    #wishHello .wishMouseHelp,#wishHello .wishTouchHelp{margin-bottom:14px;color:#bdd3ff;font-size:13px}
    body.touchMode #wishHello .wishMouseHelp,body:not(.touchMode) #wishHello .wishTouchHelp{display:none}
    #wishHello section{display:flex;gap:8px}
    #dreamHUD #wishHello button{background:#c7ddff12;border:1px solid #d9e6ff44;border-radius:9px}
    #dreamHUD #wishHello #wishTalk{background:#ffde9c;color:#202944;border-color:#ffde9c}
    #dreamHUD:has(#wishHello:not([hidden])) #extHint{display:none}
    body:has(#extEditor[open]) #dreamHUD :is(#extHint,#wishTarget){display:none}
    #dreamHUD #wishTarget{bottom:max(20%,155px);left:50%;transform:translateX(-50%);display:flex;align-items:center;
      padding:4px 6px 4px 14px;background:#101a35e8;border:1px solid #ebd39688;color:#ffe9b7;border-radius:9px;max-width:88vw}
    #wishTarget span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #dreamHUD #wishTarget button{background:none;border:0;font-size:18px;padding-block:3px}
    #dreamHUD #wishAim{top:50%;left:50%;width:11px;height:11px;transform:translate(-50%,-50%) rotate(45deg);
      border:1px solid #fff7ca;box-shadow:0 0 8px #fedea3;background:#29165077}
    #extEditor #wishContext{color:#ffe1a3;border-color:#ffe1a35c;margin-bottom:6px;overflow-wrap:anywhere}
    @media(max-height:520px){#dreamHUD #wishHello{left:3%;transform:none;bottom:15%;max-width:52vw;padding:10px 16px}
      #wishHello p{font-size:13px;margin:6px 0}#dreamHUD #wishHello button{font-size:12px;padding:6px 9px}}
  `;
  document.head.append(style);
  const hello=$("wishHello"), card=$("wishTarget"), context=$("wishContext"), aim=$("wishAim");
  let session, target, timer, press, firstTap;
  function resetTaps(){
    press=firstTap=null;
  }
  function lookChanged(locked,aimKey="Q") {
    const hidden=!session || !locked;
    if(hidden!==aim.hidden)resetTaps();
    aim.hidden=hidden;
    hello.querySelector(".wishMouseHelp").textContent=locked ?
      "双击或按 "+aimKey+" 指向中心准星，按 Esc 恢复自由指向。" :
      "拖动环视，双击物体指向它。按 "+aimKey+" 可直接指向画面中心。";
  }
  function dismiss(){
    resetTaps();
    clearInterval(timer);
    if(!hello.hidden)window.__dreamVoice?.cue(null);
    hello.hidden=true;
    window.__dreamGuide.hide();
  }
  function select(hit){
    target=hit;
    window.__dreamWand.point(hit?.point||null);
    card.hidden=context.hidden=!hit;
    const title=hit ? "✦ 指向 · "+hit.label : "";
    card.querySelector("span").textContent=title;
    context.textContent=title+"　×";
  }
  function sync(instance){
    if(instance===session)return;
    session=instance;
    dismiss();
    select(null);
    window.__dreamGuide.dispose();
    window.__dreamWand.setActive(!!session);
    lookChanged(window.__campusDesktop?.locked());
    window.__campusDesktop?.refresh?.();
    if(!session)return;
    timer=setInterval(()=>{
      if(!document.body.classList.contains("walking")||!window.__campusWorld?.getPlayer()||
          document.querySelector('#cover,#name-prompt,dialog[open],#modeSelectModal:not([hidden])'))return;
      clearInterval(timer);
      window.__campusDesktop?.release();
      window.__dreamGuide.show();
      hello.hidden=false;
      window.__dreamVoice?.cue("welcome");
    },180);
  }
  $("wishTalk").onclick=()=>window.__roomStudio.show();
  $("wishLater").onclick=dismiss;
  card.querySelector("button").onclick=()=>select(null);
  context.onclick=()=>{
    select(null);
    $("extExpand").click();
    $("extText").oninput();
  };
  function armed(){
    return session && window.__campusDream && !window.__dreamFlight?.tracking && !window.__campusModeOpen &&
      !document.querySelector('dialog[open],#cover,#name-prompt,#liveCard:not([hidden]),#tourBox.map-expanded');
  }
  function cast(x,y){
    dismiss();
    if(window.__roomStudio.busy)return window.__roomStudio.show();
    const hit=window.__campusWorld?.pickDreamTarget(x,y);
    if(hit && !hit.object && !hit.terrain && hit.npc==null) {
      hit.label=hit.label.replace(/_·_/g," · ").replace(/_\d+$/,"").replace(/_/g," ").trim() || "校园表面";
    }
    select(hit);
    if(!hit){
      card.hidden=false;
      card.querySelector("span").textContent="没指到实物，试试附近的地面或建筑";
      return;
    }
    window.__roomStudio.show(true);
  }
  // Recognize two short taps ourselves so touch and pointer lock behave like a mouse.
  // Leave single taps and camera gestures to the game.
  window.addEventListener("pointerdown",e=>{
    if(press||e.isPrimary===false||e.button!==0||!e.target.matches?.("#stage canvas")||!armed()){
      resetTaps();
      return;
    }
    const locked=!!window.__campusDesktop?.locked();
    press={x:e.clientX,y:e.clientY,locked,id:e.pointerId,type:e.pointerType,at:e.timeStamp,
      tolerance:e.pointerType==="touch"?14:7,dx:0,dy:0};
    if(locked)e.stopImmediatePropagation();
  },true);
  window.addEventListener("pointermove",e=>{
    if(!press||e.pointerId!==press.id)return;
    press.dx+=e.movementX||0;
    press.dy+=e.movementY||0;
    const distance=press.locked ? Math.hypot(press.dx,press.dy) : Math.hypot(e.clientX-press.x,e.clientY-press.y);
    if(distance>press.tolerance)resetTaps();
  },true);
  window.addEventListener("pointercancel",resetTaps,true);
  window.addEventListener("blur",resetTaps);
  window.addEventListener("pointerup",e=>{
    const down=press;
    press=null;
    if(!down||e.pointerId!==down.id||!armed()||e.timeStamp-down.at>400||
        Math.hypot(e.clientX-down.x,e.clientY-down.y)>down.tolerance){
      resetTaps();
      return;
    }
    if(!firstTap||firstTap.type!==down.type||firstTap.locked!==down.locked||
       e.timeStamp-firstTap.at>400||
       Math.hypot(firstTap.x-down.x,firstTap.y-down.y)>(down.type==="touch"?26:12)){
      firstTap={...down,at:e.timeStamp};
      return;
    }
    cast(down.locked?innerWidth/2:down.x,down.locked?innerHeight/2:down.y);
  },true);
  window.addEventListener("keydown",e=>{
    if(e.code!=="KeyQ"||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||
        e.target?.matches?.("input,textarea,select,[contenteditable]")||!armed())return;
    e.stopImmediatePropagation();e.preventDefault();
    if(!e.repeat)cast(innerWidth/2,innerHeight/2);
  },true);
  document.addEventListener("pointerlockchange",resetTaps);
  window.__dreamHost={sync,dismiss,lookChanged,clear:()=>select(null),get target(){return target}};
})();
