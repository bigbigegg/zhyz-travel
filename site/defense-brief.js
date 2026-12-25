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
  const radioDuration=Math.max(...Object.values(regions).map(([start,length])=>start+length));
  let decoded,loading,source,ticket=0;
  function preload(){
    if(decoded)return Promise.resolve(decoded);
    if(loading)return loading;
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
    loading=fetch("/audio/dispatch-74cd2bb43a350f51.m4a",{cache:"force-cache",signal:controller.signal})
      .then(res=>{if(!res.ok)throw Error("radio "+res.status);return res.arrayBuffer()})
      .then(bytes=>new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24000).decodeAudioData(bytes))
      .then(clip=>{if(clip.duration<radioDuration)throw Error("radio incomplete");return decoded=clip})
      .catch(error=>{loading=null;console.warn("校园广播加载失败",error.message)})
      .finally(()=>clearTimeout(timer));
    return loading;
  }
  const universityCues={"university":[0.0,19.994458],"u012":[20.1445,2.603292],"u315":[22.897833,2.571417],"u0423":[25.619292,2.652167],"u3452":[28.4215,1.994417],"u012345":[30.565958,2.316375],"u342":[33.032375,2.144667],"u0154":[35.327083,2.012875],"u3450":[37.49,2.570125],"u01245":[40.210167,1.997333],"u345012":[42.357542,2.392833]};
  let university=false,universityTrack,second=false;
  function universityAudio(){
    return universityTrack||=fetch("/audio/zhuhai-0188a8ae73077bd6.m4a",{cache:"force-cache"})
      .then(r=>r.arrayBuffer()).then(bytes=>new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24000).decodeAudioData(bytes))
      .catch(()=>{universityTrack=null;return null});
  }
  const dispatchText=$("dfDispatch").innerHTML;
  function silence(){
    ticket++;
    if(source){source.stop();source=null}
  }
  async function dispatch(key,volume){
    silence();
    const cue=regions[key]||universityCues[key],token=ticket,ctx=window.__campusActionAudio?.getContext();
    if(!cue||!ctx||document.hidden)return;
    const audio=universityCues[key]?await universityAudio():decoded||await preload();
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
    if(select)window.__defenseCast.mount($("dfCastHost"));
    else dispatch(university?"university":second?"plaza":"brief",.78);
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
      university=id==="sysu";second=id==="zh2z";
      $("dfScene").style.setProperty("--landmark",university?"right":second?"center":"left");
      screen.querySelector("header span").innerHTML="<i></i> "+(university?"中大珠海":second?"珠海二中":"珠海一中")+"　/　校园应急频道";
      $("dfDispatch").innerHTML=university?dispatchText.replace("一中行动组","中大珠海行动组")
        .replace("操场上空打开，异种正在向校园聚集","唐家湾上空打开，异种正沿着逸仙大道逼近").replace("三拱内院","教学楼东侧"):
        second?dispatchText.replace("一中行动组","二中行动组")
        .replace("操场上空打开，异种正在向校园聚集","教学区上空打开，异种正穿过架空层").replace("三拱内院","中心广场"):dispatchText;
        },
    open(done,returnToRooms){
      accept=done;cancel=returnToRooms;screen.hidden=false;
      $("modeSelectModal").setAttribute("aria-labelledby","dfNext");step(false);
      $("dfNext").focus();
    },
    back,stop,
    link(fallback){
      university=document.body.dataset.campus==="sysu";second=document.body.dataset.campus==="zh2z";
      curtain.querySelector("b").textContent=university?"教学楼草坪":second?"中心广场":"三拱内院";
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
    warn(routes){dispatch((university?"u":second?"p":"")+routes.join(""),.50)},
    count(n){if(n)dispatch("count"+n,.65);else silence()}
  };
})();
