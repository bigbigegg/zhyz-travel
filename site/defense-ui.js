// Compact desktop HUD. Keep the campus controls available when leaving defense.
(() => {
  // Side profiles share a 204 × 64 view box. Negative space separates the stock,
  // trigger guard and barrel vents even at compact desktop sizes.
  const profiles = [
    `<path fill-rule="evenodd" d="M4 19h8v2h35l3-4h9v-3h5v-3h-2V7h21v4h-2v3h6v3h21v3h12v4h5v-3h7v2h26v-2h6v2h19v-2h12v2h5v13h-5v2h-12v-2h-19v2h-6v-2h-26v2h-7v-3h-5v4h-12v3h-7v14H73V41h-9l-7 16H46l5-18-7-4-29 6-2 4H4ZM15 26v10l24-5v-5ZM65 34v5h7v-5Zm-11-9h28v-3H54Zm38 0h6v-3h-6Zm9 0h5v-3h-5Zm31 2v2h26v-2Zm0 5v2h26v-2Zm32-5v2h19v-2Zm0 5v2h19v-2Zm24-7v10h3V25Z"/>
      <path d="M12 21h29m15-4h28m14 13h19m-40 13h19m-19 4h19m-19 4h19m95-25v6" class="dfEtch"/>
      <path d="M108 44h-4V34h4zm3-10h4v10h-4zm7 0h4v10h-4z" fill="var(--trim)"/>`,
    `<path fill-rule="evenodd" d="M3 35h7l34-11 7-5h18v-4h4v4h16v2h96v-4h5v4h7v8h-11v5h-59v5H98v-5H79l-4 6H60l-6-4-12 2-25 15H3Zm58-3 2 5h10l2-5Zm19-7H55v2h25Zm15 1v2h88v-2ZM14 37v4l24-10z"/>
      <path d="M101 32v5m4-5v5m4-5v5m4-5v5m4-5v5m4-5v5M9 37v12m122-18h51" class="dfEtch"/>
      <path d="M49 25h4v6h-4zm6 0h4v6h-4zm6 0h4v6h-4zm6 0h4v6h-4z" fill="var(--trim)"/>`,
    `<path fill-rule="evenodd" d="M14 21h9v2h33v-3h11v-5h5v-4h-2V8h19v4h-2v3h12v4h11v4h9v-4h17v3h44v-3h10v21h-10v-3h-39v4h-9v12h-8l-4-14h-5a19 19 0 01-37 3H66l-7 14H47l7-19-8-2-22 6v4H14Zm10 7v8l21-5v-3Zm42 6v5h10v-5Zm2-7h16v-3H68Zm80 1v2h29v-2ZM96 25a14 14 0 100 28 14 14 0 000-28ZM82 39a14 14 0 1028 0 14 14 0 00-28 0Z"/>
      <path d="M96 31v15m-6-11 12 8m-12 0 12-8M122 24h14m-14 4h14m-14 4h14m8-9v12m38-11v11" class="dfEtch"/>
      <circle cx="96" cy="39" r="4" fill="var(--trim)"/>`,
    `<path d="M12 24h54v-7h6v6h89l32 7q-16 13-55 13H76v5h-9v-8H12z"/>
      <path class="dfEtch" d="M22 25v14m8-14v14m8-14v14m8-14v14m8-14v14M87 29h68M80 38h68l29-4"/>
      <path d="M62 24h5v16h-5z" fill="var(--trim)"/>`,
    `<g transform="rotate(17 103 32)">
       <path fill-rule="evenodd" d="M94 13V6h18l15 10v20h-4V18l-11-5h-4v5h6l5 10v17l-7 12H91l-7-12V28l5-10h8v-5Zm-10-9a8 8 0 110 16 8 8 0 010-16Zm0 3a5 5 0 100 10 5 5 0 000-10Z"/>
       <path d="M88 27h27M85 36h33m-32 9h31M96 20l-3 9v14l4 12m10-35 3 9v14l-4 12" class="dfEtch"/>
       <path d="M89 29h25v4H89z" fill="var(--trim)"/>
     </g>`,
    `<path fill-rule="evenodd" d="M5 20h5v2h27l6 3h12v-5h4v-4h4v4h11v-6h3v-4h14v5h-3v5h48v-3h6v5h10v4h28v-2h17v9h-17v-2h-31v4h-41l-3 7 7 16-12 4-7-19v-2h-16l-7 15H58l6-18-8-2v-5H39l-29 9v5H5Zm7 8v8l22-8Zm68 6 1 5h11v-5Zm-17-8v3h19v-3Zm47-1v4h7v-4Zm10 0v4h7v-4Zm10 0v4h7v-4Zm10 0v4h7v-4Z"/>
      <path class="dfEtch" d="M99 44l6 14m-2-15 6 13M184 26v5m5-5v5M65 22h37"/>
      <path fill="var(--trim)" d="M92 26h11v3H92zm5 26 11-4 2 4-11 4z"/>`,
    `<path fill-rule="evenodd" d="M3 25h8v-4h24l5 5h15v-3h13v-3h6v-4h-9v2H54V8h11v2h17V7h6v3h12l10-4h7v14h-7l-10-4h-5v4h6v4h39v3h44v-2h16v10h-16v-3h-45v4h-11l7 16h-5l-7-16h-4l-7 16h-5l7-16H95v12H82V38H65l-6 15H49l3-17H36l-26 6v3H3Zm10 4v9l20-5v-4Zm56 3v4h10v-4Zm9-16v4h13v-4Zm20 11v3h29v-3Zm-35 0v2h17v-2Z"/>
      <path class="dfEtch" d="M85 41h7m-7 3h7m96-17v6m5-6v6M62 9v8"/>
      <path fill="var(--trim)" d="M109 8h4v10h-4zM46 29h8v3h-8z"/>`,
    `<path fill-rule="evenodd" d="M57 11h8V7h7v4h62V8h4v3h7v16h-11v5h-30l-4 9H86l-6 17H55l8-26-9-4zM88 32l-2 6h11l2-6z"/><path class="dfEtch" d="M66 15l-2 8m6-8-2 8m6-8-2 8m11-5h50M67 36l-5 17"/>`,
    `<path fill-rule="evenodd" d="M4 25h37l14-5h49l7 3h26l8 4h19V16h4l3 11h26v5h-62v4h-34q2 14 13 20l-11 7Q90 54 87 37H73l-5 17H57l4-18H44L4 49ZM73 32v4h11v-4Z"/><path fill="var(--trim)" d="M8 28h31l-2 5-29 11zm102-2h24v7h-24z"/>`,
    `<path fill-rule="evenodd" d="M51 10h6V6h9v4h73V6h4v4l10 4v15h-26v4h-22l-3 9H85l-7 17H49l11-26-12-5zM88 33l-1 6h12l3-6z"/><path class="dfEtch" d="M57 16h90M61 20l-3 6m8-6-3 6m8-6-3 6M67 36l-6 18"/>`,
    `<path d="M2 19h33l12 5h10v-9h42v4h31l5 6h35V14h5v11h23v8h-55l13 20h-6l-15-19h-27v19H77V35H63l-7 17H44l6-20-48 6z"/><path class="dfEtch" d="M61 22h37M80 40h22m-22 6h22M112 24v7m6-7v7m6-7v7"/>`,
    `<path d="M2 28h38l8-7h10v-6h9v6h52v5h63v-6h5v6h13v7h-56l-3 7h-8l-4-7h-13a18 18 0 1 1-34 0H70l-7 18H51l3-18L2 48z"/><circle cx="99" cy="40" r="12" fill="none" class="dfEtch"/><path fill="var(--trim)" d="M7 31h26L7 43zm113-2h25v4h-25z"/>`,
    `<path fill-rule="evenodd" d="M3 18h24l16 5h9v-6h44v4h28v4h39V15h5v9h27v6h-28l17 23h-6l-17-20-17 20h-6l16-23h-30v5H97q3 15 16 20l-9 7Q86 55 82 36H69l-5 16H51l5-19H42L9 46H3zm65 12v4h11v-4z"/><path fill="var(--trim)" d="M6 22h19l13 5-30 13zm89 3h27v7H95z"/><path class="dfEtch" d="M48 26h39m0 12q4 14 18 20M185 24v6"/>`,
    `<path fill-rule="evenodd" d="M21 19h47l10-10h36l16 11h19v6h37v-2h13v10h-14v-2h-35v6h-21l-6 11H98l-5 11H82l4-22H67l-3 22H51l1-21H37l-9 8h-7zm58-4-4 6h47l-11-6zm22 22-2 8h21l3-8z"/><path class="dfEtch" d="M24 21v18M41 26h25m-12 16v14m5-14v14m67-31v8m5-8v8m5-8v8m5-8v8"/><path fill="var(--trim)" d="M72 26h7v3h-7zM53 56h11v3H53z"/>`,
    `<path d="M2 17h6l19 7h22v-2h31v2h10v-9h7v-4h15v6h-7v6h29v-8h4v8h9v3h12l14-8h6l20 10h4v4h-4l-20 10h-6l-14-8h-13v3h-17v15h-8V37h-16l-4 17H90l4-17H78v2H48v-3H27L8 43H2z"/>
      <path class="dfEtch" d="M15 22v16m37-14v12m22-12v12m71-11v11m16-10v8"/>
      <path fill="var(--trim)" d="M173 18h5v24h-5zM84 26h6v8h-6z"/>`,
  ];
  const tints=["#8aefdd","#c3afff","#ffb773","#84f0d5","#d4ec97","#ffcf81","#ffc3b3","#b6e5ff","#ecad6a","#ede6d5","#a8c9a3","#edb078","#dcb583","#a7dcce","#ffbd60"];
  window.__defenseIcon=k=>`<svg class="dfWeaponIcon" viewBox="0 0 204 64" aria-hidden="true" style="--trim:${tints[k]}">
    <g fill="currentColor" stroke="none">${profiles[k]||""}</g></svg>`;
  window.__defenseTint=k=>tints[k];
  // One fixed reticle per weapon. Only the outer markings bloom on firing.
  const reticles=[
    "M-18 0h10m16 0h10M0-15v7m0 16v7M-18-3v6m36-6v6",
    "M-6-15a16 16 0 0 0-9 9m0 12a16 16 0 0 0 9 9m12 0a16 16 0 0 0 9-9m0-12a16 16 0 0 0-9-9M-20 0h6m28 0h6",
    "M-17-6v6h10m14 0h10v-6M-8 9h16M-5 15H5M-3 21h6",
    "",
    "M-14 0a14 14 0 0 0 28 0M-18 0h8m20 0h8M0 10v9",
    "M-14 0h8m12 0h8M0 6v8M-4-9l4-3 4 3",
    "M-21 0h13m16 0h13M0 8v13M0-21v13M-16-2v4m32-4v4M-2 16h4",
    "M-11 0h6m10 0h6M0 5v6",
    "M-15 0h9m12 0h9M0 6v9M0-15v9",
    "M-16-3v3h9m14 0h9v-3M-3 12l3-4 3 4",
    "M-22-3v6m44-6v6M-22 0h13m18 0h13M0 9v9M0-16v7",
    "M-14-5v5h8m12 0h8v-5M0 6v8",
    "M-18-3v6m36-6v6M-18 0h11m14 0h11M0 8v10M0-14v6",
    "M-13 0h8m10 0h8M0 5v8M-3-9l3-3 3 3",
    "M-22-8v16h8M22-8v16h-8M-14 0h7m14 0h7M-6 9h12M0 9v10M-4 15h8"
  ];
  const ticks=Array.from({length:10},(_,i)=>{
    const d=(i+1)*17,h=(i+1)%5===0?7:3;
    return `M${d} -${h}v${2*h}`;
  }).join("");
  const scopeAxes=[0,90,180,270].map(a=>`<g transform="rotate(${a})">
    <path d="M6 0H248 ${ticks}"/><path d="M186 0H250" stroke-width="4"/>
    <path d="M237 -19V19" stroke-width="2"/></g>`).join("");
  const hud=document.createElement("div");
  hud.id="df";
  hud.innerHTML=`
    <div id="dfLocator"><svg viewBox="0 0 24 24"><path d="M12 22S4 14 4 9a8 8 0 1116 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="2.5"/></svg><b id="dfArea"></b><span id="dfRoomLabel"><b id="dfRoomName"></b><span id="dfRoom"></span></span></div>
    <div id="dfWound" aria-hidden="true"></div>
    <div id="dfGuardStatus" hidden role="status"></div>
    <div id="dfThreat" hidden role="status"></div>
    <div id="dfScore">
      <b id="dfLife"></b><b id="dfWave"></b><b id="dfCash"></b><i></i>
    </div>
    <div id="dfBoss" hidden><strong>巢母</strong><span></span><b></b><div><i></i></div></div>
    <div id="dfDanger"></div><div id="dfCount" hidden role="status"><span>敌袭倒计时</span><strong></strong></div>
    <div id="dfTools">
      <button id="dfBuild"><svg viewBox="0 0 24 24"><path d="M3 4h4v4h3V4h4v4h3V4h4v8l-3 2 2 7H4l2-7-3-2Z M10 21v-5h4v5"/></svg>商店<kbd data-code="KeyB"></kbd></button>
      <button id="dfGuard" title="正面护盾 · 最长 5 秒，再按收盾 · 冷却 12 秒"><svg viewBox="0 0 24 24"><path d="M12 2l9 4v5q0 7-9 11-9-4-9-11V6Z M12 6l5 2v3q0 4-5 6-5-2-5-6V8Z"/></svg><b>护盾</b><kbd data-code="KeyE"></kbd></button>
      <button id="dfFront"><svg viewBox="0 0 24 24"><path d="M4 12l8-8 8 8M4 20l8-8 8 8"/></svg>前线<kbd data-code="KeyF"></kbd></button>
      <button id="dfHome"><svg viewBox="0 0 24 24"><path d="M12 2l9 4v5q0 7-9 11-9-4-9-11V6Z M12 6v12"/></svg>回防<kbd data-code="KeyH"></kbd></button>
    </div>
    <div id="dfBar">
      <button id="dfSupply" type="button" hidden>
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 13l3-6h20l3 6v13H3zm0 2h10m6 0h10M9 8v18M23 8v18M13 13h6v6h-6z"/></svg>
        <b></b><small></small><kbd data-code="KeyT"></kbd>
      </button>
      <div id="dfVitals" role="meter" aria-label="个人生命值" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 2h10v9h9v10h-9v9H11v-9H2V11h9Z"/></svg>
        <strong id="dfHealth">100</strong><small id="dfMaxHealth">100</small>
        <span id="dfDelta"></span>
        <span id="dfCondition">生命值</span>
        <div id="dfHealthTrack"><i></i><b></b></div>
      </div>
      <div id="dfMG" hidden>
        <strong>固定重机枪　∞</strong><b></b>
        <div><i></i></div>
        <span>松开散热　·　<kbd data-code="KeyK"></kbd> 离开机枪</span>
      </div>
      <button id="dfSwitch" title="切换装备">
        <span id="dfProfile"></span>
        <kbd data-code="KeyQ"></kbd><b></b><span id="dfTier"></span>
      </button>
      <button id="dfReload" title="换弹">
        <strong></strong><span></span><small><kbd data-code="KeyR"></kbd><em></em></small>
      </button>
      <div id="dfTrack"><i id="dfProgress"></i></div>
    </div>
    <div id="dfScope" aria-hidden="true"><svg viewBox="-250 -250 500 500">
      <circle r="239" stroke="#748d98" stroke-opacity=".46"/>
      <circle r="247" stroke="#07111a" stroke-width="6"/>
      ${scopeAxes}
    </svg><span id="dfMagnification"></span></div>
    <div id="dfAim" aria-hidden="true"><svg viewBox="0 0 64 64">
      <g transform="translate(32 32)">
        <circle id="dfSpin" r="24" fill="none" stroke="#80f6eb" pathLength="100" stroke-dasharray="100" transform="rotate(-90)" style="display:none"/>
        <g class="dfBloom"><path class="dfSpread" vector-effect="non-scaling-stroke"/></g>
        <circle class="dfDot" cx="0" cy="0" r="1.8" fill="white" stroke="#08121b" stroke-width=".7"/>
        <path class="dfConfirm" d="M-6-6l-5-5m17 5 5-5M-6 6l-5 5M6 6l5 5"/>
      </g>
    </svg></div><div id="dfHit"></div>
    <div id="dfNotice"></div><div id="dfPrompt"><strong></strong><span></span><button id="dfPlay"><kbd data-code="KeyG"></kbd><b></b></button></div>
    <div id="dfPlace" hidden></div>
    <div id="dfDepot" hidden><kbd data-code="KeyT">T</kbd><span>补齐全部弹药</span><small>免费 · 含手雷</small></div>
    <dialog id="dfShop">
      <header><strong>战备商店</strong><b></b><button id="dfClose" aria-label="关闭商店">×</button></header>
      <div id="dfStore"></div>
    </dialog>`;
  document.body.append(hud);
  const css=document.createElement("style");
  css.textContent=`
  body.mode-defense.walking:not(.night,.siege-low) #stage canvas{filter:saturate(.81) contrast(1.09) brightness(.88)}
  body.mode-defense.walking #stage:after{content:"";position:absolute;inset:0;pointer-events:none;
    background:radial-gradient(ellipse at 50% 45%,transparent 38%,#08132828 66%,#071123aa 105%)}
  body.mode-defense :is(#jsHud,#campus-hp,#touchNav,#touchLocation,#fc-touch-dock,#sword-touch-btn,#sword-live,#gas-live,#firecracker-live,#sword-tools,#gas-tools,#firecracker-tools,#team-fab,[data-car-mode="car"],#jsTabBtn,#lookDot,#weaponDial,#demoWalk,#walkHeader,#walkPanel,#walkExit>:not(#warp),#meter,#downloadAssets,#pad){display:none!important}
  body.mode-defense #credit{display:none!important}
  body.mode-defense #status-hud{
    left:auto!important;right:164px!important;top:22px!important;z-index:8;opacity:.78;
    height:38px;gap:8px;color:white;font:600 13px/1.25 system-ui;font-variant-numeric:tabular-nums;
    text-shadow:0 1px 2px #00101e,0 0 4px #00101ed9}
  body.mode-defense #status-hud span:nth-child(n+4){display:none}
  body.mode-defense #status-hud span:first-child{min-width:48px}
  body.mode-defense #status-hud span:nth-child(3){min-width:64px}
  body.mode-defense #status-hud .status-ok{color:#fff}
  @media(max-width:1050px){
    body.mode-defense #status-hud{right:20px!important;top:64px!important;height:25px;font-size:11px}
    body.mode-defense{--dfMapTop:96px}
  }
  body.mode-defense.walking #walkExit{left:auto!important;width:auto!important;scale:none;padding:0!important;right:20px!important;top:18px!important;background:none;box-shadow:none}
  body.mode-defense #walkExit #warp{background-color:#10202df2;color:white;border-radius:7px;min-height:38px;padding-left:12px;width:128px;max-width:128px}
  body.mode-defense.walking #campusLive{left:20px!important;top:62px!important;z-index:18;scale:none}
  body.mode-defense #campusLive .bar{background:#0e1a26ed;border-radius:7px;border:1px solid #e1edff22}
  body.mode-defense #campusLive .bar button{font-size:12px;min-height:27px;padding:4px 8px}
  body.mode-defense #tourBox.map-only:not(.map-expanded){top:70px!important;right:20px!important}
  #df{display:none;font:600 13px/1.45 system-ui,sans-serif;color:white;pointer-events:none;user-select:none;
      --dfPanel:linear-gradient(110deg,#0d1a28f7,#132634f0);--dfMint:#84f7e1;--dfGold:#ffca72}
  body.walking.mode-defense #df{display:block}
  #df.first{--dfSight:50%}
  #df.first.ads #dfAim .dfBloom{display:none}
  body:has(#cover,#name-prompt,#liveCard:not([hidden]),#touchMenu:not([hidden]),#tourBox.map-expanded,#modeSelectModal:not([hidden])) #df{visibility:hidden}
  #df [hidden]{display:none!important}
  #df>div{position:fixed;z-index:12}
  #df :is(button,dialog){pointer-events:auto;color:inherit;font:inherit}
  #df button{cursor:pointer;border:none;background:transparent;padding:9px 13px;display:flex;align-items:center;justify-content:center;gap:8px}
  #df button:hover{background:#c2eaff1f}
  #df button:active{filter:brightness(1.18)}
  #df button:disabled{opacity:.55;cursor:default}
  #df svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}
  #df kbd{border:1px solid #b3c6d966;border-bottom-width:2px;min-width:19px;padding:1px 3px;border-radius:4px;font:600 11px/1.4 system-ui;color:#d9e7ea;text-align:center}
  #df :is(#dfScore,#dfPrompt,#dfNotice,#dfDanger,#dfPlace,#dfShop,#dfTools,#dfLocator){
    background:var(--dfPanel);border:1px solid #e2f5ff30;border-radius:8px;box-shadow:0 4px 18px #00112132;overflow:hidden}
  #dfLocator,#dfScore,#dfTools{display:flex;align-items:center}
  #dfLocator{left:20px;top:17px;gap:8px;padding:4px 12px;height:40px;box-sizing:border-box;
    max-width:calc(50vw - 202px);white-space:nowrap}
  #dfLocator svg{flex:none}
  #dfArea{overflow:hidden;text-overflow:ellipsis;flex-shrink:0;max-width:7em}
  #dfLocator svg,#dfLife{color:var(--dfMint)}
  #dfRoomLabel{display:grid;min-width:0;gap:1px;padding-left:10px;margin-left:2px;border-left:1px solid #ffffff36}
  #dfRoomName{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:650 12px/15px system-ui;color:#e0f4ff}
  #dfRoom{color:#a9c5d8;font:600 11px/12px monospace}
  /* Keep player health anchored to the weapon readout, including while aiming. */
  #dfVitals{--vital:#7affd6;--ratio:1;position:relative;grid-column:1/-1;box-sizing:border-box;margin-bottom:7px;
    height:clamp(62px,8.7vh,78px);display:flex;align-items:center;gap:8px;
    padding:2px 13px 16px 11px;isolation:isolate;white-space:nowrap;color:var(--vital);
    text-shadow:0 2px 5px #031324;font-variant-numeric:tabular-nums}
  @media(max-width:1160px){#dfVitals{gap:5px}#dfVitals #dfCondition{font-size:12px}}
  #dfVitals:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:5px;
    background:linear-gradient(102deg,#091928ed 10%,#0a1c2bca 53%,#07152093);
    clip-path:polygon(0 0,calc(100% - 13px) 0,100% 13px,100% 100%,0 100%)}
  #dfVitals svg{width:clamp(23px,2.1vw,31px);height:auto;fill:currentColor;stroke:none;
    transform:skewX(-7deg);filter:drop-shadow(0 0 6px #6afcde45)}
  #dfHealth{font:800 clamp(38px,4.9vh,51px)/1 "Helvetica Neue",Arial,sans-serif;color:white;
    transform:skewX(-6deg);letter-spacing:-.045em}
  #dfMaxHealth{font:700 16px/1 "Helvetica Neue",Arial,sans-serif;color:#d7ebf7c9;align-self:center;margin-top:13px}
  #dfMaxHealth:before{content:"/";margin-right:5px;opacity:.68;font-weight:400}
  #dfCondition{margin-left:auto;font-size:13px;font-weight:750;letter-spacing:.07em}
  #dfDelta{color:#ffac91;font:800 17px/1 "Helvetica Neue",Arial,sans-serif;opacity:0}
  #dfHealthTrack{position:absolute;left:12px;right:12px;bottom:9px;height:10px;overflow:hidden;
    background:#b9deff42;transform:skewX(-14deg);
    mask-image:repeating-linear-gradient(to right,black 0 calc(10% - 2px),transparent calc(10% - 2px) 10%)}
  #dfHealthTrack>*{position:absolute;inset:0;transform-origin:left;transform:scaleX(var(--ratio))}
  #dfHealthTrack i{background:#fff4de}
  #dfHealthTrack b{background:linear-gradient(#ffffff47,transparent),currentColor}
  #dfVitals.hit #dfHealthTrack i{transition:transform .38s ease-out .24s}
  #dfVitals[data-state=wounded]{--vital:#ffcb63}
  #dfVitals[data-state=critical],#dfVitals[data-state=down]{--vital:#ff705d}
  #dfVitals[data-state=critical]:before{background:linear-gradient(100deg,#541e29f7,#230c19cc)}
  #dfVitals[data-state=critical] svg{animation:dfHeartbeat 1.35s ease-in-out infinite}
  @keyframes dfHeartbeat{50%{opacity:.58}}
  #df #dfWound{inset:0;pointer-events:none;z-index:6;opacity:0;
    background:radial-gradient(ellipse at center,transparent 54%,#cf15284d 78%,#dc1020c4 100%)}
  #df:has(#dfVitals[data-state=critical]) #dfWound{opacity:.36}
  @media(max-height:600px),(max-width:900px){
    #dfVitals{height:54px;padding-bottom:13px;gap:5px}
    #dfHealth{font-size:33px}#dfHealthTrack{height:8px;bottom:7px}
    #dfMaxHealth{font-size:14px}
  }
  @media(prefers-reduced-motion:reduce){
    #dfVitals[data-state=critical] svg{animation:none}
    #dfVitals.hit #dfHealthTrack i{transition:none}
  }
  #dfThreat{left:50%;transform:translateX(-50%);top:calc(var(--dfSight,43%) + 54px);white-space:nowrap;
    padding:6px 22px;background:linear-gradient(90deg,transparent,#481709e0 20% 80%,transparent);
    color:#ffde97;text-shadow:0 1px 3px #280800;border-top:2px solid #ff9b53}
  #dfThreat.hurt{color:#fff;border-color:#ff6040}
  #dfGuardStatus,#dfThreat.blocked{
    background:none;border:0;padding:0;color:#a7e6ff;white-space:nowrap;
    text-shadow:0 1px 2px #001834,0 0 4px #00204c,0 0 10px #1276d9}
  #dfThreat.blocked{font:800 clamp(16px,2.2vh,22px)/1.2 system-ui;letter-spacing:.05em;color:#9cfaff}
  #dfGuardStatus{left:50%;transform:translateX(-50%);top:var(--guardTop,71px);
    font:750 clamp(20px,2.55vh,26px)/1.25 system-ui;letter-spacing:.12em;opacity:.79}
  #df:has(#dfDanger:not(:empty)) #dfGuardStatus{top:calc(var(--guardTop,71px) + 34px)}
  #dfGuardStatus:not([hidden]) ~ #dfCount{top:max(15%,calc(var(--guardTop,71px) + 38px))}
  body:has(#dfRestart:not([hidden])) #df{--guardTop:89px}
  @media(max-width:820px){
    body:has(#dfRestart:not([hidden])) #df{--guardTop:160px}
    body:has(#dfRestart:not([hidden])) #df #dfGuardStatus{top:var(--guardTop)}
  }
  @media(max-width:1000px){
    #dfLocator{max-width:calc(50vw - 165px);gap:5px;padding-inline:8px}
    #dfRoomLabel{padding-left:6px}
  }
  @media(max-width:820px){
    #dfLocator svg{display:none}
    #dfArea{max-width:4em}
  }
  @media(max-width:680px){#dfArea{display:none}#dfRoomLabel{border:0;padding:0}}
  #df.escape :is(#dfFront,#dfHome){display:none}
  #df.escape #dfLife{font:850 clamp(17px,1.4vw,21px)/1 system-ui;font-variant-numeric:tabular-nums;letter-spacing:.025em}
  #df.escape.urgent #dfLife,#df.escape.downed #dfDanger{color:#ff947e}
  #df.escape.urgent #dfScore i{background:#ff947e}
  #df.escape.downed :is(#dfBar,#dfTools,#dfAim,#dfSupply,#dfDepot,#dfThreat){display:none}
  #df.escape.downed #dfDanger{font-size:15px}
  #dfScore,#dfPrompt,#dfNotice,#dfDanger,#dfPlace{left:50%;transform:translateX(-50%);white-space:nowrap}
  #dfScore{top:18px;gap:17px;padding:10px 21px 13px;font-variant-numeric:tabular-nums}
  #dfScore i,#dfProgress{height:3px;position:absolute;bottom:0;left:0;background:#68efdf;transition:width .2s}
  #dfWave{border-inline:1px solid #ceeaff33;padding-inline:18px}
  #dfCash,#dfShop header b{color:var(--dfGold)}
  #dfCount{left:50%;top:15%;transform:translateX(-50%);display:grid;justify-items:center;gap:2px;
    padding:7px 32px 9px;background:linear-gradient(90deg,transparent,#09192bd9 25% 75%,transparent);
    color:#ffe1ac;font-size:13px;letter-spacing:.18em;text-shadow:0 1px 4px #001224}
  #dfCount strong{font:900 clamp(31px,5vh,49px)/1 system-ui;letter-spacing:0;font-variant-numeric:tabular-nums}
  #dfCount.urgent{color:#ff9076}
  body.mode-defense #bb-hoop-hint{display:none!important}
  #dfBoss{left:50%;transform:translateX(-50%);top:68px;width:min(39vw,490px);
    display:flex;gap:10px;align-items:center;flex-wrap:wrap;row-gap:5px;color:#fff;
    text-shadow:0 1px 3px #15080b,0 1px 6px #15080b;font:700 13px/1.2 system-ui;font-variant-numeric:tabular-nums}
  #dfBoss strong{color:#ffcb99;letter-spacing:.12em;font-size:16px}
  #dfBoss strong:before{content:"◆ ";color:#ff815b}
  #dfBoss b{margin-left:auto}
  #dfBoss.charging span{color:#ffe195}
  #dfBoss div{width:100%;height:10px;transform:skewX(-24deg);background:#240d1cd9;box-shadow:0 0 0 1px #ffd3bd80,0 2px 8px #3a0a1599}
  #dfBoss i{display:block;height:100%;background:linear-gradient(90deg,#ba2846,#ff5335 75%,#ffa64a);
    transform-origin:left;transition:transform .12s;mask-image:repeating-linear-gradient(to right,black 0 calc(10% - 2px),transparent calc(10% - 2px) 10%)}
  #dfBoss:not([hidden])~#dfDanger{top:110px}
  #df:has(#dfBoss:not([hidden])) #dfGuardStatus{top:calc(var(--guardTop,71px) + 74px)}
  @media(max-width:900px){#dfBoss{gap:4px;font-size:11px}#dfBoss strong{font-size:13px}}
  #dfDanger{top:69px;font-size:12px;letter-spacing:.4px;padding:5px 14px}
  #dfTools{bottom:26px;left:20px;height:48px}
  #dfTools button{height:100%}
  #dfTools #dfGuard{position:relative;color:#91defe;background:#2364aa36;font-variant-numeric:tabular-nums}
  #dfGuard b{min-width:32px}
  #dfGuard::after{content:"";position:absolute;bottom:0;left:0;background:currentColor;box-shadow:0 0 8px #48baff;width:var(--charge,100%);height:3px}
  #dfTools #dfGuard[data-state=up]{background:#1562b4;color:#ecffff}
  #dfTools #dfGuard[data-state=cool]{color:#95aabe}
  @media(min-width:1150px) and (max-width:1320px){#df #dfTools button{padding-inline:8px;gap:5px}}
  @media(max-width:1149px){#dfTools button svg{display:none}#df #dfTools button{padding-inline:7px;gap:5px}}
  @media(max-width:950px){#df #dfTools button{padding-inline:5px;font-size:12px}#df #dfTools kbd{padding-inline:1px}}
  #df:has(#dfThreat:not([hidden])) #dfTowerFocus{visibility:hidden}
  #dfTools button+button{border-left:1px solid #ffffff23}
  #dfBuild,#dfPlay{color:#112332!important;background:var(--dfGold)!important;font-weight:800!important}
  #dfBuild kbd,#dfPlay kbd{color:inherit;border-color:#5337146b}
  #dfBar{--trim:var(--tint,#8aefdd);--count:rgba(246,253,255,.89);right:clamp(20px,2.5vw,58px);bottom:clamp(28px,4vh,54px);
    font-size:clamp(13px,1.1vw,17px);display:grid;grid-template-columns:10.4em 8.4em;align-items:end;gap:.36em 1em;
    text-shadow:0 2px 6px #041222b8;isolation:isolate}
  #dfBar:before{content:"";position:absolute;z-index:-1;inset:-24px -24px -18px -40px;
    background:radial-gradient(ellipse at 58% 58%,#05141ea3 0%,#05141e73 44%,transparent 72%)}
  #df #dfMG{grid-column:1/-1;display:grid;grid-template-columns:1fr auto;color:#f7fcff;gap:6px;font-size:14px}
  #dfMG strong{font-size:17px}
  #dfMG b{color:var(--heat);font-variant-numeric:tabular-nums}
  #dfMG div,#dfMG span{grid-column:1/-1}
  #dfMG div{height:8px;background:#071829b0;transform:skewX(-16deg)}
  #dfMG i{display:block;height:100%;background:var(--heat);box-shadow:0 0 8px var(--heat);transform-origin:left}
  #df.mounted :is(#dfSwitch,#dfReload,#dfTrack,#dfSupply,#dfTowerFocus){display:none!important}
  body:has(#df.mounted) #walkExit{visibility:hidden}
  body:has(#df.mounted) #status-hud{right:20px!important}
  #df.mounted #dfTools button:not(#dfGuard){display:none}
  #dfBar.low{--count:#ffbd77;--trim:#ff9952}
  #dfBar.loading{--trim:var(--dfGold)}
  #dfBar button{padding:0;display:grid;align-items:center;gap:.3em .5em;white-space:nowrap;
    border-radius:0;background:none;color:#edf6f9;text-shadow:inherit}
  #dfBar #dfSwitch{grid-template-columns:auto 1fr auto;justify-items:start;text-align:left}
  #dfBar #dfSupply{position:absolute;right:0;bottom:calc(100% + 15px);padding:8px 12px;gap:2px 10px;
    grid-template-columns:auto 1fr auto;color:#ffd184;border:1px solid #ffcf774d;border-left:3px solid currentColor;
    background:linear-gradient(105deg,#272418f7,#091829e8);border-radius:6px;font:700 14px/1.4 system-ui;text-align:left}
  #dfSupply :is(svg,kbd){grid-row:1/3}
  #dfSupply kbd{grid-column:3;font-size:13px}
  #dfSupply small{font-size:12px;font-weight:500;color:#e1edf2}
  #df #dfSupply svg{width:32px;height:32px}
  #dfBar #dfSupply.ready{border-color:currentColor;box-shadow:0 0 15px #ffc12438}
  #dfBar #dfSupply[data-kind=frost]{color:#91dcff}
  #dfBar #dfSupply[data-kind=repair]{color:#6ef6cf}
  @media(max-height:640px){
    #dfBar #dfSupply{bottom:calc(100% + 6px);padding:4px 8px}
    #dfBar #dfSupply small{display:none}
    #df #dfSupply svg{width:22px;height:22px}
  }
  @media(max-height:520px){
    body.mode-defense.walking:not(.touchMode) #tourBox.map-only:not(.map-expanded) #tourMap{max-width:max(65px,calc((100dvh - 302px) * .6))}
  }
  #dfTier{font:800 .72em/1.4 system-ui;letter-spacing:.04em;padding:0 .4em;transform:skewX(-6deg);
    color:#e2eff7;background:#13212fba;border-left:2px solid currentColor}
  #dfBar[data-level="2"] #dfTier{color:#80f6eb}
  #dfBar[data-level="3"] #dfTier{color:#ffcf75}
  #dfBar kbd{font-size:.74em;color:#e9f1f6;background:#0b1c2891;line-height:1.35;border-color:#ecf8ff6b}
  #dfBar button:hover kbd{background:var(--trim);color:#122433;text-shadow:none}
  #dfSwitch b{font-size:.89em;letter-spacing:.09em;font-weight:650}
  #dfSwitch svg{grid-column:1/-1;width:100%;height:auto;color:#f3fbff;opacity:.9;
    filter:drop-shadow(0 2px 3px #00101d70);fill:currentColor;stroke:none}
  #dfProfile{grid-column:1/-1;width:100%;line-height:0}
  .dfWeaponIcon .dfEtch{fill:none;stroke:#102435b8;stroke-width:1.8}
  #dfBar #dfReload{grid-template-columns:auto auto;justify-content:end;align-items:baseline;
    font-variant-numeric:tabular-nums;gap:.4em .62em}
  #dfBar[data-item="0"] #dfReload strong{font-size:3.55em}
  #dfBar[data-item="0"] #dfReload span{font-size:1.14em}
  #dfReload strong{font:800 4.6em/.84 "Helvetica Neue",Arial,sans-serif;letter-spacing:-.055em;
    color:var(--count);transform:skewX(-6deg);font-variant-numeric:tabular-nums}
  #dfReload span{font:600 1.45em/1 "Helvetica Neue",Arial,sans-serif;color:#e7f4ffc4}
  #dfReload span:not(:empty):before{content:"/";font-weight:400;opacity:.6;margin-right:.24em}
  #dfReload small{grid-column:1/-1;display:flex;align-items:center;justify-content:end;gap:.5em;font-size:inherit}
  #dfReload em{color:#e7f4ffdf;font:600 .81em/1.5 system-ui;letter-spacing:.08em}
  #dfBar.loading em,#dfBar.low em{color:var(--trim)}
  #dfTrack{grid-column:1/-1;height:4px;position:relative;background:#ecf8ff3b;transform:skewX(-18deg);
    box-shadow:0 1px 3px #04122261;mask-image:repeating-linear-gradient(to right,black 0 4.5%,transparent 4.5% 5%)}
  #dfBar #dfProgress{height:100%;background:var(--trim);transition:none}
  #dfBar[data-item="3"] #dfReload,#dfBar[data-item="4"] #dfReload{cursor:default;pointer-events:none}
  #dfBar[data-item="3"] #dfReload strong,#dfBar[data-item="4"] #dfReload strong{font-size:2em;font-family:system-ui;line-height:1.2;letter-spacing:.03em}
  #dfBar:is([data-item="3"],[data-item="4"]) #dfTrack{height:2px;mask-image:none}
  #dfPrompt{bottom:clamp(15px,3vh,38px);padding:14px 15px 14px 23px;display:grid;align-items:center;
    grid-template-columns:1fr auto;gap:2px 18px}
  #dfPrompt strong{font-size:clamp(18px,1.36vw,23px);letter-spacing:.04em;color:var(--dfMint)}
  #dfPrompt span{color:#c4d9e7;grid-row:2;font-size:clamp(13px,1vw,16px)}
  #dfPrompt #dfPlay{grid-column:2;grid-row:1/3;align-self:stretch;padding:11px 21px;border-radius:7px;font-size:clamp(17px,1.4vw,22px)!important;gap:10px}
  #dfPlay kbd{background:#fff4ce5c;font-size:1.05em;padding:3px 8px}
  #dfAim,#dfHit{left:50%;top:var(--dfSight,43%);transform:translate(-50%,-50%)}
  #df #dfScope{display:none;left:50%;top:var(--dfSight,43%);transform:translate(-50%,-50%);z-index:11;
    width:min(80dvh,84vw);aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 120vmax #030910ef;
    background:radial-gradient(closest-side,transparent 58%,#07121a25 84%,#04111ddd)}
  #df.scoped #dfScope{display:block}
  #dfMagnification{position:absolute;bottom:11%;left:55%;font:700 clamp(12px,2dvh,20px) monospace;
    color:#effaff;letter-spacing:.04em;text-shadow:0 1px 3px #08121b;background:#08121b99;border-radius:4px;padding:2px 6px}
  #dfScope svg{display:block;width:100%;height:100%;stroke:#091018;stroke-width:1.15;filter:drop-shadow(0 0 .75px #d6f6ff80)}
  #dfAim svg{display:block;width:64px;height:64px;overflow:visible;stroke-width:1.65;
    filter:drop-shadow(0 1px 1px #061421) drop-shadow(0 0 1px #0009)}
  #dfAim .dfConfirm{opacity:0;stroke:#ffb76f;stroke-width:2.25}
  #dfAim.hit .dfConfirm{opacity:1}
  #df.ads #dfAim .dfDot{fill:#ffad76}
  #df.scoped #dfAim .dfDot{fill:#ff513b}
  #df.scoped .dfBloom,#df:has(#dfPlace:not([hidden])) .dfBloom{display:none}
  #dfHit{color:#ffdf8d;text-shadow:0 1px 3px black;font-size:18px;margin-top:-34px}
  #dfNotice,#dfPlace{top:71%;padding:7px 14px}
  #dfNotice:empty,#dfDanger:empty{display:none}
  #dfPlace{top:auto;bottom:100px}
  #df #dfShop{box-sizing:border-box;width:min(520px,93vw);max-height:88dvh;overflow:auto;overscroll-behavior:contain;padding:20px}
  #dfDepot:not([hidden]){display:flex;align-items:center;gap:10px;position:absolute;top:60%;left:50%;transform:translate(-50%,-50%);
    padding:8px 17px;background:linear-gradient(90deg,transparent,#031622db 13% 87%,transparent);white-space:nowrap;
    color:white;font:800 18px/1.5 system-ui;text-shadow:0 1px 4px #000;pointer-events:none}
  #dfDepot kbd{padding:0 7px;border:1px solid;border-radius:5px;font:800 18px system-ui}
  #dfDepot small{color:var(--dfMint);font-size:14px}
  #dfShop::backdrop{background:#04111cc2}
  #dfShop header{display:flex;align-items:center;font-size:18px}
  #dfShop header b{margin-left:auto;font-size:14px}
  #dfShop #dfClose{padding:2px 6px;margin-left:14px;font-size:20px}
  @media(max-width:1160px){
    #dfBar{font-size:12px;right:20px}
    #dfTools button{padding-inline:8px}
  }
  @media(max-width:1000px){
    #dfScore{font-size:12px;gap:9px;padding-inline:11px}#dfWave{padding-inline:10px}
    #dfTools svg{display:none}#dfPrompt{gap:2px 12px;padding:8px 10px}
    #dfPrompt strong{font-size:13px}#dfPrompt span{font-size:11px}#dfPrompt #dfPlay{padding:7px 10px}
    body.mode-defense #campusLive #liveName{max-width:70px}
  }
  @media(max-width:1520px){
    #dfPrompt{padding:11px 14px;gap:3px 12px}
    #dfPrompt :is(span,strong){white-space:normal;text-wrap:balance;line-height:1.4;max-width:clamp(158px,calc(100vw - 1060px),265px)}
    #dfPrompt #dfPlay{padding-inline:14px}
  }
  @media(min-width:1150px) and (max-width:1520px){#dfPrompt{left:calc(50% + 35px)}}
  @media(max-width:1070px){
    #dfPrompt span{font-size:11px}
    #dfPrompt :is(span,strong){max-width:136px}
    #dfPrompt strong{font-size:15px}
    #dfPrompt #dfPlay{padding-inline:9px}
  }
  @media(max-width:915px){#dfPrompt{bottom:105px}}
  @media(max-width:830px){#dfPrompt{bottom:185px}}
  @media(max-height:580px){#dfBar,#dfTools{bottom:18px}}
  @media(max-width:900px){
    #dfNotice{top:57%}
    #dfBar{font-size:11px}
  }
  `;
  document.head.append(css);
  const aim=hud.querySelector("#dfAim"),spread=aim.querySelector(".dfSpread"),bloom=aim.querySelector(".dfBloom");
  const fovs=[42,48,43,0,0,36,0,44,39,41,42,45,39,35,38];
  const sniper=6, label=hud.querySelector("#dfMagnification");
  let stage=0, power=2, sensitivity=1;
  let kind=0, held=false, progress=0, frame=0, last=0, expansion=0;
  const amount=()=>progress*progress*(3-2*progress);
  // Scale in sight-local SVG coordinates, never relative to an asymmetric path's bounds.
  function scaleReticle(){
    bloom.setAttribute("transform","scale("+((1+expansion/100)*(1-.32*amount()))+")");
  }
  function update(){
    const now=performance.now();
    const speed=held?(kind===sniper?155:150):-135;
    progress=Math.min(1,Math.max(0,progress+(now-last)/speed));
    last=now;
    scaleReticle();
    hud.classList.toggle("scoped",kind===sniper && progress>.82);
    if(!progress)sensitivity=1;
    frame=progress===(held?1:0)?0:requestAnimationFrame(update);
    window.__campusRequestRender?.();
  }
  function focus(on){
    if(held===on)return;
    held=on;
    hud.classList.toggle("ads",on);
    last=performance.now();
    if(!frame)frame=requestAnimationFrame(update);
  }
  window.__defenseADS={
    get active(){return held},
    get amount(){return amount()},
    get scoped(){return kind===sniper && progress>.82},
    get sensitivity(){return sensitivity},
    // Use the actual projection so both camera modes get the same magnification.
    fieldOfView(base){
      const zoom=amount();
      if(kind!==sniper){
        sensitivity=1-zoom*(1-fovs[kind]/62);
        return base+(fovs[kind]-base)*zoom;
      }
      sensitivity=1+(1/power-1)*zoom;
      return Math.atan(Math.tan(base*Math.PI/360)*sensitivity)*360/Math.PI;
    },
    start(){
      const d=window.__defense;
      if(!d?.active||d.placing||d.reloading||aim.hidden||(!fovs[d.gun]&&d.gun!==sniper))return false;
      kind=d.gun;
      if(kind===sniper){
        stage=(stage+1)%3;
        if(stage){
          power=stage===1?2:5;
          label.textContent=power+"×";
        }
        focus(stage!==0);
        window.__campusRequestRender?.();
      }else focus(true);
      return true;
    },
    buttonUp(){if(kind!==sniper)focus(false)},
    release(){stage=0;focus(false)},
    equip(k){
      this.release();
      if(frame)cancelAnimationFrame(frame);
      frame=progress=0;sensitivity=1;kind=k;
      hud.classList.remove("scoped");
      scaleReticle();
      window.__defenseRecoil.reset();
      spread.setAttribute("d",reticles[k]||"");
      spread.setAttribute("stroke",k===8||k===9?tints[k]:"white");
    },
    bloom(amount){
      const size=this.scoped?0:Math.round(amount*100);
      if(size===expansion)return;
      expansion=size;
      scaleReticle();
    }
  };
})();
