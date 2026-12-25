// Show only after spawning, so the controls refer to the live HUD and bindings.
(() => {
  "use strict";
  const defensePages=[
    ["守住基地水晶","敌人会沿三条道路和虚空之门进攻。水晶耐久归零，行动就会失败。",[
      [["KeyW","KeyA","KeyS","KeyD"],"移动，鼠标转动视角"],
      [["Space","ShiftLeft"],"先跳跃，再在空中按第二个键向前冲刺"],
      [["KeyC"],"切换第一人称和第三人称"],
      [["Tab"],"按住查看队员、生命、击杀和死亡"],
      [["Esc","Esc"],"打开战斗菜单，可返回主页"]]],
    ["射击与格挡","绿色酸液会连发两次，琥珀色重击蓄力较久。横移躲开，或面朝来袭方向开盾。",[
      [["左键","右键"],"开火与瞄准，狙击枪点按开镜"],
      [["滚轮","KeyQ"],"切换武器，长按左键给加特林预热"],
      [["Digit1","Digit2","Digit3"],"主武器（重复按可轮换三把）、副武器、近战"],
      [["Digit4"],"手雷 × 2 · 按住左键备投，松开投掷，切枪取消"],
      [["KeyR"],"用备弹装填，回基地商店补充"],
      [["KeyE"],"展开正面护盾，最多 5 秒。再按收盾，冷却 12 秒"]]],
    ["部署防线","击杀和守住波次都能赚钱。军费归个人，工事金全队共用。",[
      [["KeyB"],"水晶旁买枪、升级、免费补弹。工事可在前线建造"],
      [["KeyT"],"靠近绿色弹药箱，补齐所有弹匣、备弹和手雷"],
      [["KeyM"],"展开或收起大地图，收起后继续用鼠标环视"],
      [["KeyU","KeyO","KeyX"],"瞄准炮塔，分别升级、移动、拆除"],
      [["KeyY"],"瞄准受损炮塔或围挡残骸，用工事金修复"],
      [["KeyF","KeyH"],"传送到前线或回防水晶"],
      [["KeyK"],"接管或离开固定机枪，松开左键散热"],
      [["KeyG"],"开始倒计时，再按立即开波"]]]
  ];
  const escapePages=[
    ["生化大逃亡","每波 5 分钟。感染者从四周出现，会追踪、跳跃和爬楼。守在高处时，小心它们叠起人墙。击倒底层就能打散它们。",[
      defensePages[0][2][0],
      [["Space"],"只能从地面起跳一次，落地后才能再跳"],
      [["ShiftLeft"],"按住加速跑，空中不能冲刺或蹬墙"],
      ...defensePages[0][2].slice(2)]],
    defensePages[1],
    ["补给与生存","全队覆没即失败。只要有队友坚持到最后，下一波所有人都能在出生点复活。",[
      [["KeyB"],"在出生点购买和升级武器，免费补齐弹药"],
      [["KeyT"],"靠近绿色弹药箱，一次补齐所有弹药和手雷"],
      [["KeyM"],"查看出生点、队友与感染者的位置"],
      [["KeyG"],"开始倒计时，再按立即开波"]]]
  ];
  let pages=defensePages,key;
  const style=document.createElement("style");
  style.textContent=`
    #dfGuide{margin:auto;position:fixed;inset:0;width:min(520px,88vw);max-height:90dvh;box-sizing:border-box;
      background:radial-gradient(ellipse at top right,#173f54,transparent 60%),#091926;color:#edfaff;
      border:1px solid #79e7fc66;border-radius:14px;padding:24px 28px;box-shadow:0 28px 90px #01081580;font:14px/1.55 system-ui,sans-serif}
    #dfGuide::backdrop{background:#020e1b88}
    #dfGuide header,#dfGuide footer,#dfGuide section div{display:flex;align-items:center;justify-content:space-between;gap:12px}
    #dfGuide header{font:700 12px/1.4 system-ui;letter-spacing:2px;color:#7fe6f7}
    #dfGuide .steps{display:flex;gap:5px}
    #dfGuide i{width:30px;height:3px;background:#bbecff33}
    #dfGuide i.on{background:#77f8ec;box-shadow:0 0 7px #6cfff899}
    #dfGuide h2{font:750 25px/1.35 system-ui;margin:16px 0 6px}
    #dfGuide p{margin:0 0 18px;color:#b4cbd8}
    #dfGuide section div{border-top:1px solid #ffffff14;min-height:44px;justify-content:flex-start}
    #dfGuide section span{display:flex;gap:4px;min-width:132px}
    #dfGuide kbd{font:650 13px system-ui;min-width:16px;padding:3px 5px;text-align:center;color:#9deaff;
      border:1px solid #6ebbd977;border-bottom-width:2px;background:#173347;border-radius:5px}
    #dfGuide footer{margin-top:18px}
    #dfGuide button{cursor:pointer;font:600 14px system-ui;border:none;color:#bfd5df;background:none;padding:9px 4px}
    #dfGuide button:last-child{color:#092431;background:#83f2e4;border-radius:6px;padding:10px 17px}
    #dfGuide button:hover{filter:brightness(1.2)}
    #dfGuide button:first-child{margin-right:auto}
    #dfGuide small{display:block;color:#8face0;margin-top:10px;font-size:12px}
    #campusLive #dfReplay{display:none}
    body.mode-defense #campusLive #dfReplay{display:block;margin-top:6px;width:100%;padding:8px 12px;color:#07574d;background:#e1f3ee;text-align:left}
    @media(max-height:550px){#dfGuide{padding:14px 20px}#dfGuide h2,#dfGuide p,#dfGuide footer{margin:6px 0}#dfGuide section div{min-height:37px}}`;
  document.head.append(style);
  const dialog=document.createElement("dialog");
  dialog.id="dfGuide";
  dialog.setAttribute("aria-labelledby","dfGuideTitle");
  dialog.innerHTML=`<header><b></b><span class="steps"><i></i><i></i><i></i></span></header>
    <div aria-live="polite"><h2 id="dfGuideTitle"></h2><p></p><section></section></div>
    <footer><button>跳过教程</button><button>上一步</button><button autofocus></button></footer>
    <small>联机战斗不会暂停，可在设置里重看教程。</small>`;
  document.body.append(dialog);
  const [skip,back,next]=dialog.querySelectorAll("button");
  let step=0,pending=false,seen=false;
  function paint(){
    const [title,tip,rows]=pages[step];
    dialog.querySelector("b").textContent="新手教程　0"+(step+1)+" / 03";
    dialog.querySelectorAll("i").forEach((i,n)=>i.classList.toggle("on",n<=step));
    dialog.querySelector("h2").textContent=title;
    dialog.querySelector("p").textContent=tip;
    const label=k=>window.__keyLabel?.(k)||k;
    dialog.querySelector("section").innerHTML=rows.map(([keys,desc])=>
      '<div><span>'+keys.map(k=>'<kbd>'+label(k)+'</kbd>').join("")+'</span>'+desc+'</div>').join("");
    back.hidden=step===0;
    next.textContent=step===pages.length-1?"进入战斗":"下一步　→";
    dialog.scrollTop=0;
  }
  function show(){
    window.__defense.cancel();
    window.__campusDesktop?.release();
    step=0;paint();dialog.showModal();
  }
  function finish(){
    seen=true;
    try{localStorage.setItem(key,"done")}catch{}
    dialog.close();
    window.__campusDesktop?.capture();
  }
  skip.onclick=finish;
  next.onclick=()=>{if(step===pages.length-1)return finish();step++;paint()};
  back.onclick=()=>{if(step){step--;paint()}};
  dialog.addEventListener("cancel",e=>{e.preventDefault();finish()});
  window.addEventListener("keydown",e=>{
    if(!dialog.open)return;
    e.stopImmediatePropagation();
    if(e.repeat||e.code==="ArrowRight"||e.code==="ArrowLeft"||e.code==="Escape"){
      e.preventDefault();
      if(e.repeat)return;
      if(e.code==="Escape")finish();
      else if(e.code==="ArrowRight")next.click();
      else back.click();
    }
  },true);
  function join(escape){
    pages=escape?escapePages:defensePages;
    key=escape?"zhyz.escape.tutorial.v1":"zhyz.defense.tutorial.v1";
    seen=false;
    try{seen=localStorage.getItem(key)==="done"}catch{}
    const settings=document.getElementById("openBindings");
    if(settings&&!document.getElementById("dfReplay")){
      const replay=document.createElement("button");
      replay.id="dfReplay";replay.type="button";replay.textContent="重看新手教程　›";
      replay.onclick=()=>{document.getElementById("closeLive").click();show()};
      settings.after(replay);
    }
    pending=!seen;
  }
  window.defenseTutorial={
    join,
    frame(){
      if(pending&&!document.hidden&&!window.__campusDead&&!window.__campusModeOpen&&
          !document.querySelector("#cover,#dfLink:not([hidden]),#name-prompt,dialog[open],#liveCard:not([hidden])")){
        pending=false;show();
      }
    },
    clear(){pending=false;dialog.close()}
  };
})();
