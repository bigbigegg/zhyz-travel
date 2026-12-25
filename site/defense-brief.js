// A mission can be read and a loadout chosen before reserving a room or downloading the campus.
(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const screen=document.createElement("section");
  screen.id="dfBrief";screen.hidden=true;
  screen.innerHTML=`<header><span><i></i> 珠海一中　/　校园应急频道</span><b>21:26　·　2126</b></header>
    <div id="dfTransmission">
      <div id="dfScene"><strong>校园防线 2126</strong><span>裂隙警报　/　紧急增援</span></div>
      <div id="dfDispatch">
        <p>一中行动组，收到请回答。现在是 <b>2126 年</b>。</p>
        <p>昨晚九点，停了整整一百年的校钟，突然响了。</p>
        <p>时空裂隙在操场上空打开，异种正在向校园聚集。</p>
        <p>三拱内院的水晶，是维持屏障的最后一颗能源核心。<b>守住它，让同学们平安撤离！</b></p>
      </div>
    </div>
    <div id="dfCastPage" hidden><h2 id="dfCastTitle">选择出战形象</h2><div id="dfCastHost"></div></div>
    <footer><button id="dfPrev">返回房间列表</button><small>01　/　02</small><button id="dfNext">选择出战形象　›</button></footer>`;
  $("modeSelectModal").append(screen);
  const curtain=document.createElement("div");
  curtain.id="dfLink";curtain.hidden=true;
  curtain.innerHTML='<b>三拱内院</b><span>正在接入小队频道…</span><button hidden>返回房间列表</button>';
  document.body.append(curtain);
  const css=document.createElement("style");
  css.textContent=`
    #dfBrief,#dfLink{color:#e6f4ff;background:linear-gradient(125deg,#162e40,#081421 72%);font:600 15px/1.65 system-ui,sans-serif}
    #dfBrief{max-height:94dvh;overflow:auto;width:min(94vw,820px);padding:20px 30px 24px;border-radius:12px;border:1px solid #7ba6b15c;box-shadow:0 16px 66px #00111dc9;box-sizing:border-box}
    #dfBrief :is(footer,header){display:flex;align-items:center;justify-content:space-between;gap:12px;color:#95b6ca;font-size:13px;letter-spacing:1px}
    #dfBrief header i {display:inline-block;width:8px;height:8px;background:#78f9df;border-radius:50%;box-shadow:0 0 10px #78f9df}
    #dfBrief header b {font:600 14px monospace;color:#88f6df}
    #dfScene{position:relative;display:flex;flex-direction:column;justify-content:center;isolation:isolate;
      height:clamp(106px,20vh,164px);padding-left:4%;border-radius:6px;margin:16px 0 19px;overflow:hidden;background:#0d2437}
    #dfScene:before,#dfScene:after{content:"";position:absolute;inset:0;z-index:-1}
    #dfScene:before{left:30%;background:url("/maps/lineup-2126.webp") var(--landmark,left) 32%/300% auto no-repeat}
    #dfScene[data-single]:before{background:var(--preview) center 42%/cover no-repeat}
    #dfScene:after{background:linear-gradient(105deg,#0b2036 32%,#09213533 75%),repeating-linear-gradient(#80deff0c 0 1px,transparent 1px 4px)}
    #dfScene strong{font:900 clamp(23px,4vw,36px) system-ui;color:white}
    #dfScene span{color:#83f8df;font-size:15px;letter-spacing:.18em;margin-top:9px}
    #dfDispatch{border-left:2px solid #559496;padding-left:18px}
    #dfDispatch p{margin:7px 0;font-size:clamp(14px,1.25vw,17px);font-weight:500}
    #dfDispatch b{color:#ffcf79}#modeSelectModal #dfCastTitle{font-weight:800;color:white;margin:18px 0}
    #dfBrief footer{margin-top:22px;padding-top:16px;border-top:1px solid #86b3c63b}
    #dfBrief footer button,#dfLink button{font:700 14px system-ui;cursor:pointer;border-radius:5px;border:1px solid #6fa2b468;padding:11px 18px;background:#0c1e2e;color:#d2e4ef}
    #dfBrief footer #dfNext{background:#82f7df;color:#082736;min-width:150px}
    #dfBrief footer button:hover,#dfLink button:hover{filter:brightness(1.18)}
    #dfLink:not([hidden]){position:fixed;inset:0;z-index:19;display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center}
    #dfLink b{font-size:26px;letter-spacing:.16em;color:#82f7df}
    @media(max-height:610px){#dfBrief{padding:12px 20px}#dfScene{max-height:24vh;margin:8px 0}#dfBrief footer{margin-top:10px;padding-top:10px}#dfDispatch p{margin:3px 0}}
    body:has(#dfLink:not([hidden])) #df{visibility:hidden}
  `;
  document.head.append(css);
  // Pre-recorded dispatches share one decoded buffer. Route keys follow the
  // ordered server plan, including which approach carries the boss.
  const regions={
    "brief": [
      0.0,
      19.935625
    ],
    "plaza": [
      20.085667,
      19.599625
    ],
    "012": [
      39.835333,
      2.198375
    ],
    "315": [
      42.18375,
      2.399875
    ],
    "0423": [
      44.733667,
      2.780417
    ],
    "3452": [
      47.664125,
      2.382917
    ],
    "012345": [
      50.197083,
      2.633042
    ],
    "342": [
      52.980167,
      2.597125
    ],
    "0154": [
      55.727333,
      2.137625
    ],
    "3450": [
      58.015,
      2.235875
    ],
    "01245": [
      60.400917,
      2.143583
    ],
    "345012": [
      62.694542,
      2.418292
    ],
    "p012": [
      65.262875,
      2.594542
    ],
    "p315": [
      68.007458,
      2.100292
    ],
    "p0423": [
      70.257792,
      2.536417
    ],
    "p3452": [
      72.94425,
      2.244458
    ],
    "p012345": [
      75.33875,
      2.432583
    ],
    "p342": [
      77.921375,
      2.005333
    ],
    "p0154": [
      80.07675,
      2.643917
    ],
    "p3450": [
      82.870708,
      2.749625
    ],
    "p01245": [
      85.770375,
      2.14275
    ],
    "p345012": [
      88.063167,
      2.401083
    ],
    "count1": [
      90.614292,
      0.293375
    ],
    "count2": [
      91.057708,
      0.305958
    ],
    "count3": [
      91.513708,
      0.358958
    ],
    "count4": [
      92.022708,
      0.419792
    ],
    "count5": [
      92.592542,
      0.421125
    ],
    "count6": [
      93.163708,
      0.35025
    ],
    "count7": [
      93.664,
      0.489042
    ],
    "count8": [
      94.303083,
      0.307208
    ],
    "count9": [
      94.760333,
      0.452875
    ],
    "count10": [
      95.36325,
      0.55975
    ]
  };
  const universityCues={"university":[0.0,19.994458],"u012":[20.1445,2.603292],"u315":[22.897833,2.571417],"u0423":[25.619292,2.652167],"u3452":[28.4215,1.994417],"u012345":[30.565958,2.316375],"u342":[33.032375,2.144667],"u0154":[35.327083,2.012875],"u3450":[37.49,2.570125],"u01245":[40.210167,1.997333],"u345012":[42.357542,2.392833]};
  const eastCues={"east":[0.0,21.865917],"e012":[22.015958,2.221667],"e315":[24.387667,3.132917],"e0423":[27.670625,2.315708],"e3452":[30.136375,2.815625],"e012345":[33.102042,2.18675],"e342":[35.438833,2.052542],"e0154":[37.641417,2.296208],"e3450":[40.087667,2.013542],"e01245":[42.25125,2.166917],"e345012":[44.568208,2.237958]};

  const zjuCues={"zju":[0.0,17.698542],"zju012":[17.848583,2.893167],"zju315":[20.891792,2.996042],"zju0423":[24.037875,2.874792],"zju3452":[27.062708,2.307875],"zju012345":[29.520625,2.026042],"zju342":[31.696708,2.74975],"zju0154":[34.5965,3.263333],"zju3450":[38.009875,2.903333],"zju01245":[41.06325,1.746292],"zju345012":[42.959583,2.190708]};
  const gzhuCues={"gzhu":[0.0,20.389375],"gzhu012":[20.539417,2.014292],"gzhu315":[22.70375,2.949958],"gzhu0423":[25.80375,2.339583],"gzhu3452":[28.293375,2.147625],"gzhu012345":[30.591042,2.044833],"gzhu342":[32.785917,2.039125],"gzhu0154":[34.975083,3.025583],"gzhu3450":[38.150708,2.332208],"gzhu01245":[40.632958,1.748833],"gzhu345012":[42.531833,2.315875]};
  const scutCues={"scut":[0.0,21.7465],"scut012":[21.896542,2.513375],"scut315":[24.559958,3.019583],"scut0423":[27.729583,2.2815],"scut3452":[30.161125,2.237708],"scut012345":[32.548875,1.963083],"scut342":[34.662,2.545042],"scut0154":[37.357083,3.329583],"scut3450":[40.836708,2.646708],"scut01245":[43.633458,1.908875],"scut345012":[45.692375,2.03225]};
  const survivalCues={"survival":[0.0,16.833042]};
  // Only the chosen campus dispatch and the common countdown are needed.
  function track(url,cues){
    const duration=Math.max(...Object.values(cues).map(([start,length])=>start+length));
    let loading;
    return ()=>{
      if(loading)return loading;
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
      loading=fetch(url,{cache:"force-cache",signal:controller.signal})
        .then(res=>{if(!res.ok)throw Error("radio "+res.status);return res.arrayBuffer()})
        .then(bytes=>new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24000).decodeAudioData(bytes))
        .then(clip=>{if(clip.duration<duration)throw Error("radio incomplete");return clip})
        .catch(error=>{loading=null;console.warn("校园广播加载失败",error.message)})
        .finally(()=>clearTimeout(timer));
      return loading;
    };
  }
  const common=track("/audio/dispatch-74cd2bb43a350f51.m4a",regions);
  const missions={
    zhyz:{name:"珠海一中",base:"三拱内院",opening:"brief",prefix:"",cues:regions,audio:common},
    zh2z:{name:"珠海二中",base:"中心广场",opening:"plaza",prefix:"p",cues:regions,audio:common,
      warning:"时空裂隙在教学区上空打开，异种正穿过架空层。",place:"中心广场"},
    sysu:{name:"中大珠海",base:"教学楼草坪",opening:"university",prefix:"u",cues:universityCues,
      audio:track("/audio/zhuhai-0188a8ae73077bd6.m4a",universityCues),
      warning:"时空裂隙在唐家湾上空打开，异种正沿着逸仙大道逼近。",place:"教学楼东侧"},
    east:{name:"中大东校园",base:"图书馆前广场",opening:"east",prefix:"e",cues:eastCues,
      audio:track("/audio/east-1de810473a7c6d75.m4a",eastCues),
      warning:"广州大学城上空出现时空裂隙，异种正沿逸仙大道逼近。",place:"图书馆前广场"},
    zju:{opening:"zju",prefix:"zju",cues:zjuCues,
      audio:track("/audio/zju-7deb464d2e766015.m4a",zjuCues),warning:"异种正沿湖畔步道，向图书馆逼近。"},
    gzhu:{opening:"gzhu",prefix:"gzhu",cues:gzhuCues,
      audio:track("/audio/gzhu-ed50c3d10547778b.m4a",gzhuCues),warning:"时空裂隙在大学城上空打开，异种已越过校训塔。"},
    scut:{opening:"scut",prefix:"scut",cues:scutCues,
      audio:track("/audio/scut-851d3842c15d46c2.m4a",scutCues),warning:"时空裂隙在运动场上空打开，异种正在穿越棕榈大道。"},
    survival:{opening:"survival",prefix:"survival",cues:survivalCues,
      audio:track("/audio/survival-379b054d9faf0d7f.m4a",survivalCues),warning:""}
  };
  function chooseMission(id){
    const meta=window.__DEPLOY_CONFIG__.campuses[id];
    const escape=document.body.dataset.escape==="1";
    const radio=escape?missions.survival:missions[id];
    return {...radio,escape,name:meta.name,base:meta.home,place:radio.place||meta.home,preview:meta.preview};
  }
  let mission=missions.zhyz,source,ticket=0;
  function preload(){
    return mission.audio===common?common():Promise.all([common(),mission.audio()]);
  }
  const dispatchText=$("dfDispatch").innerHTML;
  function silence(){
    ticket++;
    if(source){source.stop();source=null}
  }
  async function dispatch(key,volume){
    silence();
    const cue=mission.cues[key]||regions[key],token=ticket,ctx=window.__campusActionAudio?.getContext();
    if(!cue||!ctx||document.hidden)return;
    const audio=await (regions[key]?common():mission.audio());
    if(!audio||ticket!==token||document.hidden||ctx.state==="closed")return;
    const clip=ctx.createBufferSource(),gain=ctx.createGain();
    clip.buffer=audio;gain.gain.value=volume;
    clip.connect(gain).connect(ctx.destination);
    clip.onended=()=>{clip.disconnect();gain.disconnect();if(clip===source)source=null};
    source=clip;clip.start(ctx.currentTime,cue[0],cue[1]);
  }
  let ambience;
  function ambient(){
    const url="/audio/riftwind-51a2ea01ec582911.m4a";
    if(!url||document.hidden||!window.__defense?.active)return;
    ambience||=new Audio(url);ambience.volume=.16;ambience.loop=true;
    ambience.play().catch(()=>{});
  }
  function stop(){silence();ambience?.pause()}
  let cast=false,accept,cancel,focusTimer;
  function step(select){
    stop();
    cast=select;
    $("dfTransmission").hidden=select;
    $("dfCastPage").hidden=!select;
    $("dfPrev").textContent=select?"返回简报":"返回房间列表";
    $("dfNext").textContent=select?"确认出战":"选择出战形象　›";
    screen.querySelector("small").textContent=select?"02　/　02":"01　/　02";
    if(select)window.__defenseCast.mount($("dfCastHost"),$("dfScene").dataset.campus);
    else dispatch(mission.opening,.78);
    screen.scrollTop=0;
  }
  function back(){
    if(cast)return step(false);
    stop();screen.hidden=true;cancel();
  }
  $("dfPrev").onclick=back;
  $("dfNext").onclick=()=>{
    if(!cast)return step(true);
    stop();window.__defenseCast.apply();screen.hidden=true;accept();
  };
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden)stop();
    else ambient();
  });
  window.__dfBrief={
    campus(id){
      mission=chooseMission(id);
      const scene=$("dfScene");
      scene.toggleAttribute("data-single",mission.preview!=="/maps/lineup-2126.webp");
      scene.style.setProperty("--preview",'url("'+mission.preview+'")');
      scene.querySelector("strong").textContent=mission.escape?"生化大逃亡":"校园防线 2126";
      scene.querySelector("span").textContent=mission.base+(mission.escape?"　/　生存 05:00":"　/　紧急增援");
      $("dfScene").dataset.campus=id;
      $("dfScene").style.setProperty("--landmark",id==="sysu"?"right":id==="zh2z"?"center":"left");
      screen.querySelector("header span").innerHTML="<i></i> "+mission.name+"　/　校园应急频道";
      $("dfDispatch").innerHTML=dispatchText;
      if(mission.escape){
        $("dfDispatch").innerHTML=`<p>行动组，听到请回答！感染区已经失守。你们有 <b>5 分钟</b>。</p>
          <p>趁现在，在出生点选好装备，补满弹药。</p>
          <p>别在一个地方停留太久。它们会爬楼，也会跳跃。</p>
          <p><b>只要还有一人活着，全队就能在下一波前重新集结。</b>祝你们好运。</p>`;
      }else if(mission.warning){
        const lines=$("dfDispatch").children;
        lines[0].firstChild.textContent=(id==="zh2z"?"二中":mission.name)+"行动组，收到请回答。现在是 ";
        lines[2].textContent=mission.warning;
        lines[3].firstChild.textContent=mission.place+"的水晶，是维持屏障的最后一颗能源核心。";
      }
    },
    open(done,returnToRooms){
      accept=done;cancel=returnToRooms;screen.hidden=false;
      $("modeSelectModal").setAttribute("aria-labelledby","dfNext");step(false);
      $("dfNext").focus();
    },
    back,stop,
    link(fallback){
      mission=chooseMission(document.body.dataset.campus);
      curtain.querySelector("b").textContent=mission.base;
      curtain.hidden=false;
      const retry=curtain.querySelector("button");
      retry.hidden=true;retry.onclick=()=>{this.ready();fallback()};
      clearTimeout(focusTimer);
      focusTimer=setTimeout(()=>retry.hidden=false,14000);
    },
    ready(){
      clearTimeout(focusTimer);curtain.hidden=true;
      ambient();
    },
    preload, silence,
    warn(routes){if(!mission.escape)dispatch(mission.prefix+routes.join(""),.50)},
    count(n){if(n)dispatch("count"+n,.65);else silence()}
  };
})();
