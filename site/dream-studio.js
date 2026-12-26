// Loaded only by the dream lobby. Scripts and chat output are always rendered as plain text.
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const spark = `<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M13 3Q14.5 15 25 17Q14.5 19 13 31Q11 19 1 17Q11 15 13 3M25 0Q26 6 31 7Q26 8 25 14Q24 8 19 7Q24 6 25 0"/></svg>`;
  $("dfContinue").insertAdjacentHTML("afterend",
    `<button id="extOpen" type="button" hidden>${spark} AI 房主创作台 <kbd>F2</kbd></button>`);
  $("dfReturn").insertAdjacentHTML("beforebegin", '<button id="dreamRooms" hidden>更换梦境</button>');
  $("dreamRooms").onclick = () => window.__campusDreamLobby?.();
  const overlay = document.createElement("div");
  overlay.id = "dreamHUD";
  document.body.append(overlay);
  overlay.insertAdjacentHTML("beforeend", '<button id="extHint" hidden>' + spark + ' <span id="extHintText" aria-live="polite">找小愿</span><small id="extHintTime"></small><kbd>F2</kbd></button>');
  const panel = document.createElement("dialog");
  panel.id = "extEditor";
  panel.setAttribute("aria-labelledby","extHeading");
  panel.innerHTML = `
    <div class="extBar">
      ${spark}<h2 id="extHeading">小愿 · 梦境创作台</h2>
      <span id="extRoom"></span>
      <button id="extExpand">展开对话</button>
      <button id="extInventory" aria-controls="dreamInventory" aria-expanded="false">梦境清单</button>
      <button id="extVoiceToggle" type="button">声音开</button>
      <button id="extClose">回到游戏　Esc</button>
      <div id="extActivity" hidden><strong id="extStage" role="status"></strong><span id="extElapsed"></span></div>
    </div>
    <div class="extColumns">
      <section id="extChat">
        <div class="extRow" style="flex-wrap:wrap"><strong id="extModelName"></strong>
          <button id="extOutbreak" title="本地示例，只生成草稿，不会发布">预览示例 · 厚德楼① · 丧尸探索</button>
          <button id="extClear">清空对话</button>
        </div>
        <div id="extScroll">
          <div id="extWelcome">
            <h3>今晚，想让校园发生什么？</h3>
            <p>双击场景，用魔法棒告诉我「这里」在哪儿。也可以直接说出愿望，我们一起把它变成现实。</p>
          </div>
          <div id="extHistory" role="log" aria-label="创作对话"></div>
          <div id="extSuggestions" aria-label="试试这些想法"></div>
        </div>
        <div id="extFlightControls" hidden>
          <div class="extRow">
            <select id="extWing" aria-label="起飞建筑"></select>
            <span id="extFlightLive" role="status" hidden></span>
            <button type="button" id="extTakeoff">预览整栋变形起飞</button>
            <button type="button" id="extRecall" hidden>预览召回</button>
          </div>
          <small id="extFlightHelp"></small>
        </div>
        <div id="extFeedback" role="status"></div>
        <div id="extComposer">
          <div id="extPlace" class="extRow" hidden>
            <select id="extBuilding" aria-label="目标建筑"></select>
            <select id="extFloor" aria-label="目标楼层"></select>
          </div>
          <textarea id="extText" autocomplete="off" aria-label="输入创作想法" aria-describedby="extSharing" maxlength="262144" rows="3"></textarea>
          <div class="extRow">
            <select id="extMode" aria-label="创作方式">
              <option value="chat" id="extAI">AI 对话</option>
              <option value="local">本地探索模板</option>
              <option value="script">手动输入 JSON</option>
            </select>
            <span id="extKeys">Enter 发送 · Shift + Enter 换行</span>
            <button id="extGenerate">发送 ↑</button>
          </div>
        </div>
        <div id="extSharing"></div>
      </section>
      <aside>
        <div class="extRow"><strong>当前房间</strong><span id="extVersion"></span></div>
        <div id="extCurrent"></div>
        <div id="extNpcLive" role="status" hidden></div>
        <div class="extRow" id="extControls">
          <button id="extReplay" hidden>再玩一局</button><button id="extRollback"></button><button id="extDisable">停用玩法</button>
        </div>
        <div id="extDebug">
          <label><input type="checkbox" id="extCapture" checked> 保存场景变更前后对照图</label>
          <div>仅游戏世界 · 三个视角 · 调试保存 7 天</div>
          <div id="extViewStatus" role="status"></div>
          <details id="extCompare" hidden><summary>查看场景对照</summary><div id="extViews"></div></details>
        </div>
        <div id="extEmpty">
          <svg viewBox="0 0 240 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round">
            <path d="M27 84L117 51L213 84L122 115Z" fill="#77efd810" opacity=".3"/>
            <path d="M27 68L117 35L213 68L122 99Z" fill="#77efd81a" opacity=".5"/>
            <path d="M27 52L117 19L213 52L122 83Z" fill="#77efd820"/>
            <path d="M73 35L167 68M74 67L166 36M122 83V115M27 52V84M213 52V84" stroke-dasharray="3 4" opacity=".55"/>
            <path d="M121 3Q124 23 142 27Q124 30 121 53Q118 30 101 27Q118 23 121 3Z" fill="currentColor"/>
          </svg>
          <h3 id="extEmptyTitle">等待第一份草稿</h3>
          <p id="extEmptyNote">草稿可以反复修改。只有你确认发布后，房间里的所有人才会看到变化。</p>
          <button id="extGuard" type="button">预览「二饭堂门廊保安」</button>
          <p id="extGuardNote">二饭堂正门 · 靠近保安触发问候</p>
          <button id="extRain">预览《雨夜突围》</button>
          <p id="extRainNote">厚德楼① · 追击探索 · 雨夜旁白</p>
        </div>
        <div id="extDraft" hidden>
          <div class="extRow"><strong>草稿预览</strong><span id="extStats"></span></div>
          <h3 id="extTitle"></h3>
          <div id="extFlightPlan" hidden></div>
          <div id="extObjectPlan" hidden></div>
          <div id="extNpcPlan" hidden></div>
          <button id="extInspect">分类查看草稿与能力边界</button>
          <div id="extDiff" hidden></div>
          <p id="extPermissions" hidden></p>
          <div id="extModels" hidden></div>
          <div id="extVoices" hidden></div>
          <ol id="extSummary"></ol>
          <details id="extCode"><summary>查看完整脚本</summary><pre id="extScript"></pre></details>
        </div>
        <div id="extApply" hidden><div id="extMigration"></div>
          <button id="extPublish">确认发布到当前房间</button>
        </div>
      </aside>
    </div>`;
  document.body.append(panel);
  overlay.insertAdjacentHTML("beforeend", `
    <div id="extQuest" hidden><b></b><span></span><div><i></i></div></div>
    <div id="extToast" role="status" hidden></div>
    <div id="extMarker" hidden>◇</div>`);
  const style = document.createElement("style");
  style.textContent = `
    #dfMenu #extOpen{color:#a4f8df;background:linear-gradient(100deg,#195151,#1b3446);border-color:#7cede175}
    #dreamHUD{display:none;--dfMint:#87f3d8;--dfPanel:#091b2fe8;color:#eefaff;font:600 14px/1.5 system-ui}
    body.mode-dream.walking #dreamHUD{display:block}
    #dreamHUD [hidden],body:has(#cover,#name-prompt,#modeSelectModal:not([hidden]),#liveCard:not([hidden])) #dreamHUD,
    body.mode-dream :is(#toFly,#walkFloor,#mode,#coin-hud,#coin-board,#team-fab,.coin-key,#weaponDial,.wHelp){display:none!important}
    #dreamHUD>div,#extHint{position:fixed;z-index:26;pointer-events:none}
    #dreamHUD button{color:inherit;font:inherit;pointer-events:auto;cursor:pointer;display:flex;align-items:center;gap:8px;padding:9px 13px}
    #extHint{background:linear-gradient(125deg,#203750,#152246);border:1px solid #9edee6a6;border-radius:30px;
      left:50%;bottom:max(13%,100px);transform:translateX(-50%);box-shadow:0 4px 24px #00122b55}
    #extHint svg{height:19px;width:19px;color:var(--dfMint)}
    #dreamHUD kbd{border:1px solid #d6ebff75;padding:1px 5px;border-radius:4px;font-size:12px}
    body.touchMode #extHint kbd{display:none}
    #extEditor{--mint:#87f3d8;--sub:#a5becf;--rim:#9ac9d52c;--pad:clamp(16px,2.2vw,32px);
      background:#0c1b28;color:#ebf5ff;border:1px solid #98bdd455;border-radius:18px;
      width:min(1120px,95vw);height:min(790px,92dvh);max-height:96dvh;max-width:97vw;padding:0;
      box-shadow:0 35px 130px #0009;font:500 14px/1.6 system-ui;overflow:hidden;overscroll-behavior:contain;
      color-scheme:dark;overflow-wrap:anywhere;user-select:text}
    #extEditor[open]{display:grid;grid-template-rows:auto minmax(0,1fr)}
    #extEditor::backdrop{background:#020a15a8;backdrop-filter:blur(6px)}
    #extEditor:not(.pointed) #extExpand{display:none}
    #extEditor.pointed{width:min(560px,94vw);inset:auto 0 0;margin:0 auto 3dvh;height:fit-content;max-height:93dvh;
      grid-template-rows:auto auto;overflow-y:auto;--pad:15px;border-color:#9ae3de75}
    #extEditor.pointed::backdrop{background:linear-gradient(transparent 54%,#03122255);backdrop-filter:none}
    #extEditor.pointed :is(aside,#extScroll,#extChat>.extRow,#extRoom,#extMode){display:none}
    #extEditor.pointed .extColumns{display:block;overflow:visible}
    #extEditor.pointed .extBar{padding-block:8px;gap:6px}
    #extEditor.pointed h2{font-size:15px;margin-right:auto}
    #extEditor.pointed #extChat{height:auto;overflow:visible;padding-block:10px}
    #extEditor.pointed #extText{height:42px}
    #extEditor.pointed #extComposer{padding-block:8px}
    #extEditor.pointed #extGenerate{margin-left:auto}
    #extEditor.pointed #extSharing{font-size:11px;line-height:1.4}
    @media(max-width:480px){#extEditor.pointed .extBar svg{display:none}#extEditor.pointed button{padding:5px 7px}}
    #extEditor [hidden]{display:none!important}
    #extEditor :is(h2,h3,p){margin:0}
    #extEditor h2{font-size:18px;letter-spacing:.05em}
    #extEditor h3{font-size:17px;line-height:1.45}
    #extEditor p{color:var(--sub);margin-top:8px;line-height:1.75}
    #extEditor .extRow,#extEditor .extBar{display:flex;align-items:center;gap:10px;justify-content:space-between}
    #extEditor .extBar{padding:14px var(--pad);border-bottom:1px solid var(--rim);background:#132736}
    #extEditor .extBar svg{color:var(--mint);width:26px;height:26px}
    #extEditor .extBar{flex-wrap:wrap}
    #extHint{max-width:94vw;width:max-content}
    #extActivity{flex:1 0 100%;display:flex;align-items:center;gap:9px;color:#ffda91;font-size:13px}
    #extHintTime:empty{display:none}
    #extHintTime,#extElapsed{font-variant-numeric:tabular-nums;white-space:nowrap;color:#b1c9d7}
    #extActivity.busy,#extHint.busy{color:#9af9e5}
    #extHint.busy svg{display:none}
    #extHint.busy::before,#extActivity.busy::before{content:"";width:13px;height:13px;flex:none;
      border:2px solid #87f3d83d;border-top-color:#87f3d8;border-radius:50%;animation:wishSpin .9s linear infinite}
    @keyframes wishSpin{to{transform:rotate(360deg)}}
    @media(prefers-reduced-motion:reduce){#extHint.busy::before,#extActivity.busy::before{animation:none}}
    #extHistory details{font-size:13px;color:var(--sub);border-left:2px solid #87f3d842;
      padding:4px 10px;margin:8px 0 12px;line-height:1.65}
    #extHistory details summary{cursor:pointer}
    #extHistory details ol{padding-left:20px;margin:7px 0 0}
    #extHistory details li+li{margin-top:4px}
    #extHistory .question.answer:before{content:"✦  小愿想先确认一下";color:#ffda91}
    #extRoom{color:var(--sub);font-size:13px;margin-right:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
    #extEditor :is(button,select){border:1px solid var(--rim);background:#abcfee0b;font:600 13px/1.45 system-ui;
      color:#d0e1ed;padding:7px 12px;margin:0;border-radius:8px;max-width:100%;min-width:0}
    #extEditor :is(button,select):enabled:hover{background-color:#37607b;border-color:var(--mint)}
    #extEditor button:disabled{opacity:.5;cursor:default}
    #extEditor :focus-visible{outline:2px solid var(--mint);outline-offset:2px}
    #extEditor .extColumns{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(300px,1fr);min-height:0}
    #extEditor :is(#extChat,aside){padding:20px var(--pad);min-width:0;min-height:0;display:flex;flex-direction:column}
    #extChat{background:radial-gradient(ellipse at 0% 0%,#16505161,transparent 55%),#0d1f2d}
    #extEditor aside{border-left:1px solid var(--rim);background:#0b1926;overflow:auto}
    #extModelName,#extVersion,#extEditor summary{color:var(--mint)}
    #extModelName:before{content:"";display:inline-block;width:7px;height:7px;background:currentColor;
      box-shadow:0 0 12px #8ff6e4aa;border-radius:50%;margin:0 9px 2px 0}
    #extEditor #extClear{font-size:12px;background:transparent;padding:5px 10px}
    #extScroll,#extDraft{min-height:90px;overflow:auto;flex:1 1 auto;scrollbar-color:#51718666 transparent;overscroll-behavior:contain}
    #extScroll{margin-block:10px;padding-right:6px}
    #extWelcome{margin:clamp(12px,6vh,60px) 0 22px;max-width:35em}
    #extEditor #extWelcome h3{font-size:clamp(20px,2vw,28px)}
    #extHistory>div{white-space:pre-wrap;line-height:1.78;margin:16px 0}
    #extHistory .mine{width:fit-content;max-width:88%;margin-left:auto;background:#214747;
      padding:10px 15px;border-radius:14px 14px 3px 14px;color:#f1fff9}
    #extHistory .note{color:var(--sub);font-size:12px;text-align:center}
    #extHistory .answer:before{display:block;content:"✦  小愿";font:700 13px system-ui;color:var(--mint);margin-bottom:5px}
    #extSuggestions{display:flex;flex-wrap:wrap;gap:8px;padding:3px 0 4px 2px}
    #extEditor #extSuggestions button{white-space:normal;text-align:left;font-weight:500;color:#cbe5ed;padding:9px 13px}
    #extSuggestions button:before{content:"↗";margin-right:9px;color:var(--mint)}
    #extFeedback{color:#ffd597;font-size:13px}
    #extFeedback:not(:empty){margin-bottom:10px}
    #extFlightControls{margin-bottom:10px;padding:10px 12px;border-radius:12px;
      border:1px solid #83ebdc42;background:linear-gradient(110deg,#113638,#112b46)}
    #extFlightControls .extRow{flex-wrap:wrap;justify-content:start;gap:7px}
    #extFlightControls :is(#extTakeoff,#extRecall){background:#1b5057;color:#b2ffed;border-color:#80ead676}
    #extEditor #extWing{max-width:100%}
    #extFlightHelp{display:block;color:#bdd2df;margin-top:4px}
    #extFlightLive{color:var(--mint);font-size:13px;flex:1 1 170px}
    #extEditor.pointed #extFlightControls{background:none;border:none;margin-bottom:6px;padding:0}
    #extEditor.pointed :is(#extFlightHelp,#extWing){display:none}
    #extComposer{border:1px solid #729baa88;padding:12px 14px;border-radius:14px;background:#061622}
    #extComposer:focus-within{border-color:#80dace;box-shadow:0 0 0 3px #60ecc711}
    #extComposer #extText{display:block;resize:none;width:100%;padding:0;margin:0 0 7px;background:none;
      border:none;color:#fff;font:500 15px/1.5 system-ui;outline:none}
    #extText::placeholder{color:#879fac}
    #extEditor select{background:#162b39;padding:6px}
    #extPlace{margin-bottom:10px}
    #extPlace select{flex:1}
    #extEditor #extGenerate,#extEditor #extPublish{color:#062429;font-weight:750;background:var(--mint);padding:8px 18px}
    #extEditor #extPublish{width:100%;padding:12px;background:#ffcd82}
    #extEditor :is(#extGenerate,#extPublish):hover{filter:brightness(1.09)}
    #extSharing,#extKeys,#extStats,#extMigration{font-size:12px;color:var(--sub)}
    #extSharing{margin-top:8px}
    #extCurrent{margin:8px 0 10px;color:#bfd0da;font-size:13px}
    #extFlightPlan,#extObjectPlan,#extNpcPlan,#extNpcLive{font-size:13px;line-height:1.6;padding:8px 11px;margin:6px 0;
      border-left:3px solid currentColor;border-radius:3px 9px 9px 3px;white-space:pre-line}
    #extNpcLive{color:var(--mint);background:#12303a}
    #extFlightPlan,#extObjectPlan,#extNpcPlan{color:#ffda91;background:#3a3028}
    #extEditor aside:has(#extDraft:not([hidden])) #extNpcLive{display:none}
    #extEditor #extControls{justify-content:start;flex-wrap:wrap;border-bottom:1px solid var(--rim);padding-bottom:14px}
    #extEditor #extReplay{color:var(--mint);border-color:#79d7c758}
    #extEditor #extDisable{color:#ffb497}
    #extDebug{color:var(--sub);font-size:12px;margin:8px 0 10px;line-height:1.75}
    #extDebug label{display:flex;align-items:center;gap:5px;color:#e3f2fc;cursor:pointer;font-size:13px}
    #extCapture{accent-color:var(--mint);margin:0}
    #extDebug summary{cursor:pointer}
    #extCompare[open]{max-height:35dvh;overflow:auto}
    #extViews{display:grid;grid-template-columns:1fr 1fr;gap:7px;text-align:center}
    #extViews img{display:block;border-radius:4px;width:100%}
    #extViewStatus{color:#ffda91}
    #extEditor aside:has(#extModels:not([hidden])) #extCurrent{display:none}
    #extEditor aside:has(#extModels:not([hidden])) #extControls{margin-top:5px;padding-bottom:4px}
    #extEditor #extControls:not(:has(button:not([hidden]))){display:none}
    #extEditor aside:has(#extModels:not([hidden])) #extDebug{line-height:1.5;margin-bottom:0}
    #extEditor #extDraft:has(#extModels:not([hidden])){padding-top:6px}
    #extEditor #extDraft:has(#extModels:not([hidden])) #extTitle{margin-top:4px!important}
    @media (min-width:641px) {
      #extEditor #extModels canvas{max-height:clamp(125px,calc(100dvh - 628px),230px);object-fit:contain;background:#081a2b}
    }
    #extEmpty{margin:auto;text-align:center;max-width:18em;padding:20px 4px}
    #extEmpty svg{width:min(100%,215px);color:#7dddc7;margin-bottom:12px}
    #extEditor :is(#extRain,#extGuard){margin-top:14px;width:100%;min-height:42px;white-space:normal;
      border-color:#7dddc76b;color:var(--mint);background:#163444}
    #extEditor :is(#extRainNote,#extGuardNote){font-size:12px;margin-top:4px}
    #extDraft{padding:18px 5px 8px 0}
    #extTitle{margin-top:12px!important}
    #extSummary{padding-left:20px;font-size:13px;color:#c1d7e7}
    #extSummary li{padding-left:4px;margin-bottom:12px;white-space:pre-line}
    #extSummary li::marker{color:var(--mint)}
    #extDraft summary{cursor:pointer;font-size:13px}
    #extDraft pre{white-space:pre-wrap;padding:12px;border-radius:8px;background:#06111a;font-size:12px}
    #extApply{padding-top:10px;border-top:1px solid var(--rim)}
    #extMigration{margin:0 0 8px}
    @media(max-width:990px){#extKeys{display:none}}
    @media(max-height:630px),(max-width:800px){
      #extEditor{--pad:14px;height:96dvh;width:97vw}
      #extEditor :is(#extChat,aside,.extBar){padding-block:10px}
      #extEditor :is(#extChat,aside){overflow:auto}
      #extWelcome{margin:4px 0 10px}
      #extEmpty svg{width:100px}
      #extComposer #extText{height:46px}
      #extScroll{margin-block:6px}
    }
    @media(max-width:640px){
      #extEditor .extColumns{display:block;overflow:auto}
      #extEditor #extChat{height:max(410px,75dvh)}
      #extEditor aside{border-top:1px solid var(--rim)}
      #extEmpty{width:100%;max-width:26em;padding-block:12px}
      #extEmpty svg{display:none}
      #extRoom{display:none}
    }
    #extQuest,#extToast{background:var(--dfPanel);border-left:3px solid var(--dfMint);
      padding:9px 14px;border-radius:4px;overflow-wrap:anywhere;box-shadow:0 4px 16px #06111938}
    #extQuest{left:20px;top:108px;max-width:min(295px,30vw)}
    #extQuest b,#extQuest span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #extQuest b{color:var(--dfMint);font-size:14px}
    #extQuest span{display:block;color:#d3e4ef;margin:3px 0 7px}
    #extQuest div{height:3px;background:#ffffff20}
    #extQuest i{display:block;height:100%;background:#ffca72;transition:width .25s}
    #extToast{top:24%;left:50%;transform:translateX(-50%);max-width:42vw}
    #extMarker{transform:translate(-50%,-50%);color:#ffda97;text-shadow:0 1px 3px #000;
      background:#081928b8;border:1px solid #ffda9777;border-radius:5px;padding:3px 6px}
    @media(max-height:600px){#extQuest{font-size:11px;padding:6px 9px}}
  `;
  document.head.append(style);
  const building = $("extBuilding"), floor = $("extFloor"), text = $("extText"), mode = $("extMode");
  const feedback = $("extFeedback"), quest = $("extQuest"), marker = $("extMarker"), toast = $("extToast");
  const scroll = $("extScroll"), timeline = $("extHistory"), suggestions = $("extSuggestions");
  const opening = ["在我面前造一架红白火箭，有蓝色舷窗和三片尾翼。走近 5 米时，天空下起星雨。",
    "在我面前生成一只会走来走去的粉红小猪。",
    "从我脚下建一条 30 米的玻璃斜坡，升高 9 米，末端连一座草地浮岛。"];
  const localPrompts = ["厚德楼①一层生成5只丧尸，探索3间办公室，每60秒一批", "改为每30秒刷新"];
  // The flight catalogue also includes buildings without indoor exploration data.
  const wings=new Map(Object.entries(window.__dreamBuildings || {}).map(([id,item])=>[id,item.name])
    .sort((a,b)=>a[1].localeCompare(b[1],"zh-CN",{numeric:true})));
  const wingName=id=>wings.get(id) || "建筑 "+id;
  const wingSelect=$("extWing");
  wingSelect.replaceChildren(...Array.from(wings,([id,name])=>new Option(name,id)));
  const defaultWing=wings.has("28") ? "28" : wingSelect.value;
  wingSelect.value=defaultWing;
  function pointedWing(){
    const hit=window.__dreamHost?.target;
    if(!hit || hit.object!=null || hit.npc!=null || hit.terrain!=null)return null;
    return wings.has(hit.building) ? hit.building : null;
  }
  function launchTarget(){
    // A non-building hit must never fall back to an unrelated dropdown selection.
    if(window.__dreamHost?.target || panel.classList.contains("pointed"))return pointedWing();
    return wings.has(wingSelect.value) ? wingSelect.value : null;
  }
  let draftWing, flightTimer, flightEnd=0, flightSnapshot;
  function flightNotice(){
    const flight=state?.buildingFlight;
    return !flight ? "" : wingName(flight.building)+(performance.now()<flightEnd ?
      " · 正在变形起飞" : " · 已飞离，原址保留空地");
  }
  function syncFlight(){
    const flight=state?.buildingFlight;
    if(flight===flightSnapshot)return;
    flightSnapshot=flight;
    clearTimeout(flightTimer);
    const remaining=flight ? Math.max(0,flight.durationMs-flight.elapsedMs) : 0;
    flightEnd=performance.now()+remaining;
    // A completed flight stays in the snapshot. No further room update is required.
    if(remaining)flightTimer=setTimeout(()=>{
      flightControls();
      if(available())inventory.sync(state);
    },Math.ceil(remaining)+1);
  }
  function flightControls(){
    const live=available() && state.buildingFlight, target=pointedWing();
    const launch=available() && !state.version && !live && !draft && !!launchTarget();
    const compact=panel.classList.contains("pointed");
    $("extFlightControls").hidden=(!live && !launch) || (compact && !launch);
    $("extFlightLive").hidden=!live;
    $("extFlightLive").textContent=live ? flightNotice() : "";
    $("extRecall").hidden=!live || !!draft && !draftWing;
    $("extRecall").textContent=live ? "预览召回"+wingName(live.building) : "";
    wingSelect.hidden=!launch || !!target;
    $("extTakeoff").hidden=!launch;
    $("extTakeoff").textContent=target ? "预览"+wingName(target)+"变成机器人起飞" : "预览整栋变形起飞";
    $("extFlightHelp").textContent=live ? "召回前，请所有人离开原址空地。" :
      "每房同时限一栋。整栋变成机器人飞走，原址保持空地，直到召回。";
  }
  let socket, room, state, catalog, owner, draft, timer, pending, toastTimer;
  let modelName = "", ideas = opening;
  let selfId;
  const available = () => !!state && owner != null && owner === selfId;
  $("extHint").onclick = show;
  function expand() {
    panel.classList.remove("pointed");
    flightControls();
    prompts();
    window.__dreamGuide?.hide();
    scroll.scrollTop = scroll.scrollHeight;
    text.focus();
  }
  $("extExpand").onclick = expand;
  function show(pointed) {
    if (!available() || panel.open) return;
    window.__dreamHost?.dismiss();
    window.__gameMenu.prepareStudio();
    if (!pending) { unread = ""; displayStatus(); }
    // The exploration form has no wand target. Use local chat for a fresh building hit.
    if (pointed === true && pointedWing() && !modelName && mode.value === "local" && !text.value && !pending)
      mode.value = "chat";
    const quick = pointed === true && mode.value === "chat" && !pending && !clarifying && !failed && !direct();
    panel.classList.toggle("pointed", quick);
    if (quick) window.__dreamGuide?.show();
    updateInput();
    prompts();
    window.__campusDesktop?.release();
    $("dfMenu").close();
    panel.showModal();
    if (!pending && !failed && !clarifying && !draft) window.__dreamVoice?.cue("listen");
    scroll.scrollTop = scroll.scrollHeight;
    text.focus();
  }
  function leave() {
    if(inventory.open())inventory.back();
    window.__dreamGuide?.hide();
    panel.close();
    window.__gameMenu.resume();
  }
  function keydown(e) {
    if (e.key === "Escape" || e.code === "F2") {
      e.preventDefault();
      if (!e.repeat) {
        if (e.key === "Escape" && inventory.open()) inventory.back();
        else leave();
      }
    } else if (e.target === text && e.key === "Enter" && !e.shiftKey &&
               (mode.value !== "script" || e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (!e.repeat) submit();
    } else if (e.repeat && (e.key === "Enter" || e.code === "Space") && e.target !== text) {
      e.preventDefault();
    }
  }
  window.__roomStudio = {panel, available, show, keydown, get busy() { return !!pending; }};
  $("extOpen").onclick = show;
  $("extClose").onclick = leave;
  panel.oncancel = e => { e.preventDefault(); inventory.open() ? inventory.back() : leave(); };

  function line(kind, value) {
    const item = document.createElement("div");
    item.className = kind;
    item.textContent = value;
    appendHistory(item);
  }
  function appendHistory(item) {
    timeline.append(item);
    while (timeline.childElementCount > 80) timeline.firstChild.remove();
    $("extWelcome").hidden = true;
    scroll.scrollTop = scroll.scrollHeight;
  }
  function prompts() {
    suggestions.replaceChildren();
    const chat = mode.value === "chat";
    $("extWelcome").hidden = !chat || !!timeline.childElementCount;
    if (pending) return;
    let choices = chat ? (modelName || ideas!==opening && ideas.length ? ideas : localPrompts) :
      mode.value === "local" ? ["首次进入时生成 5 名幸存者，全队探索 3 个房间。"] : [];
    const target=pointedWing();
    if(chat && target && !clarifying && !state?.buildingFlight && !draftWing)
      choices=["让"+wingName(target)+"整栋变成机器人飞走，原址保持空地，直到我召回。",...choices];
    for (const label of choices) {
      const option = document.createElement("button");
      option.textContent = label;
      option.onclick = () => { text.value = label; text.focus(); };
      suggestions.append(option);
    }
    scroll.scrollTop = scroll.scrollHeight;
  }
  function direct() {
    return mode.value === "script" || /^(?:\{|\[|\x60{3})/.test(text.value.trimStart());
  }
  function updateInput() {
    flightControls();
    const script = direct(), chat = !script && mode.value === "chat";
    $("extPlace").hidden = script || chat;
    $("extModelName").textContent = chat ? modelName || "小愿 · 本地对话" : script ? "手动输入脚本" : "本地探索模板";
    $("extGenerate").textContent = pending === "ext_chat" || pending === "ext_preview" ? "进行中…" :
      chat ? (clarifying ? "回答小愿 ↑" : "发送 ↑") : "生成预览";
    $("extKeys").textContent = mode.value === "script" ? "Ctrl / ⌘ + Enter 预览" : "Enter 发送 · Shift + Enter 换行";
    text.placeholder = chat && clarifying ? "选择一个建议或输入你的回答…" :
      chat && pointedWing() && !state?.buildingFlight && !draftWing ? "试试「让这栋楼变成机器人飞走」" :
      chat && window.__dreamHost?.target ? "想让我对这里做什么？" : chat ? (draft ? "接着修改这份草稿，或先问问我的想法…" : "从一个想法开始，不必先选地点…") :
      script ? "粘贴世界、补丁或 SDK 1 / 2 的 JSON，生成预览后再确认发布…" : "描述幸存者人数与探索目标…";
    $("extSharing").textContent = chat && !modelName ?
      "未接入模型。本地对话支持独立建筑起飞与召回、小猪散步、丧尸探索和修改刷新间隔。" : chat ?
      "发送后，模型会收到本轮输入、近期对话、脚本、地图目录、所在区域、魔杖所指物体与区域信息、对局状态。请勿输入隐私信息。" :
      (modelName ? "" : mode.value==="local" ? "切换到「小愿 · 本地对话」可以创建丧尸探索。" : "此连接未启用模型。") +
      "本次预览仅由游戏服务器处理。";
    if (state?.voiceEnabled) $("extSharing").textContent += "试听或触发角色语音时，台词将发送至百炼 Qwen。";
  }
  mode.onchange = () => { if (!failed && !clarifying) feedback.textContent = ""; updateInput(); prompts(); text.focus(); };
  text.oninput = () => {
    if (!pending && !failed && !clarifying) feedback.textContent = "";
    updateInput();
  };
  function resetDraft() {
    inventory.setDraft(null);
    draftTrace = null;
    draft = null;
    draftWing = null;
    $("extDraft").hidden = $("extApply").hidden = true;
    $("extEmpty").hidden = false;
    for (const id of ["extScript","extTitle","extStats","extMigration","extPermissions","extNpcPlan","extObjectPlan","extFlightPlan"]) $(id).textContent = "";
    window.__dreamPreview?.show([]);
    window.__dreamVoice?.preview([]);
    $("extSummary").replaceChildren();
    $("extClear").textContent = "清空对话";
    $("extReplay").hidden = !canReplay();
  }
  function clearChat() {
    clarifying = failed = false;
    unread = "";
    trace = null;
    window.__dreamHost?.clear();
    resetDraft();
    timeline.replaceChildren();
    text.value = "";
    ideas = opening;
    displayStatus();
    updateInput();
    prompts();
  }
  function floors(selected) {
    floor.replaceChildren(...Object.entries(catalog[building.value].floors).map(([id, count]) =>
      new Option(id + " 层 · " + count + " 间", id)));
    if (selected) floor.value = selected;
  }
  building.onchange = () => floors();
  function selectPlace() {
    building.value = state.building || "27";
    floors(state.floor);
  }
  const canReplay=()=>state?.sdk==="2" && !draft && (state.finished || state.questStatus==="complete");
  function render() {
    syncFlight();
    flightControls();
    inventory.sync(available() ? state : null);
    window.__dreamVoice?.sync(room, state);
    window.__dreamDebug?.sync(available() ? state.instance : null);
    window.__roomDream?.sync(state, socket);
    window.__dreamHost?.sync(available() ? state.instance : null);
    $("dreamRooms").hidden = !state;
    $("extOpen").hidden = $("extHint").hidden = !available();
    if (!available() && panel.open) panel.close();
    quest.hidden = !state?.version || state.sdk === "2" || !state.goal;
    marker.hidden = true;
    const npcNotice = available() && state.version ? inventory.npcNotice() : "";
    const live = $("extNpcLive");
    live.hidden = !npcNotice;
    if(live.textContent!==npcNotice)live.textContent=npcNotice;
    if (!state) return;
    const {version, previous, name, count, goal, visited, title} = state;
    $("extRoom").textContent = "#" + room + " · 游戏仍在继续";
    $("extVersion").textContent = version ? (state.finished ? "已结束" :
      state.questStatus==="complete" ? "探索完成" : "运行中") + " · v" + version : "未启用";
    $("extCurrent").textContent = !version ? "尚未发布玩法" : state.sdk === "2" ?
      title + (state.objective ? " · " + state.objective : "") :
      name + " · " + state.floor + " 层 · " + count + " 名 NPC" + (goal ? " · 探索 " + visited.length + "/" + goal : "");
    if(state.questStatus && goal) $("extCurrent").textContent += " · "+visited.length+"/"+goal;
    $("extEmptyTitle").textContent=version ? "继续完善这个梦境" : "等待第一份草稿";
    $("extEmptyNote").textContent=version ? "在「梦境清单」查看现有规则，或直接告诉小愿想改什么。":
      "草稿可以反复修改。只有你确认发布后，房间里的所有人才会看到变化。";
    $("extDisable").hidden = !version;
    $("extReplay").hidden = !canReplay();
    $("extRollback").hidden = !previous;
    $("extRollback").textContent = "回滚至 v" + previous;
    if (!quest.hidden) {
      quest.querySelector("b").textContent = title;
      quest.querySelector("i").style.width = Math.min(100, visited.length / goal * 100) + "%";
      guide();
    }
  }
  function guide() {
    if (quest.hidden) return;
    const {goal, visited, started, entries, trigger, targetZone} = state;
    const line = quest.querySelector("span");
    marker.hidden = true;
    if (visited.length >= goal) {
      line.textContent = "全队探索完成 · " + goal + " / " + goal;
      return;
    }
    if (started) line.textContent = "全队进度 " + visited.length + " / " + goal;
    else if (trigger === "building.enter") line.textContent = "进入指定楼层的任一室内房间";
    else {
      line.textContent = "等待" + hooks[trigger] + (targetZone ? " #" + targetZone : "");
      if (trigger !== "zone.enter" && trigger !== "zone.leave") return;
    }
    const world = window.__campusWorld, p = world?.getPlayer()?.position;
    if (!p || document.hidden) return;
    let nearest, distance = Infinity;
    entries.forEach((pt, i) => {
      if (!started && targetZone && targetZone !== i+1) return;
      const d = Math.hypot(pt[0]-p[0], pt[1]-p[1], pt[2]-p[2]);
      if (!visited.includes(i+1) && d < distance) { distance = d; nearest = pt; }
    });
    if (!nearest) return;
    const [x,y,z] = nearest;
    const target = world.project(x, y+1.2, z);
    const label = Math.ceil(distance) + " m";
    line.textContent += " · " + label;
    if (!target?.visible || target.x < 40 || target.x > innerWidth-40 || target.y < 70 || target.y > innerHeight-90) {
      const dx = x-p[0], dz = z-p[2];
      line.textContent += " " + (Math.abs(dx)>Math.abs(dz) ? (dx>0?"东":"西") : (dz>0?"南":"北"));
      return;
    }
    marker.hidden = false;
    marker.textContent = "◇ 入口 " + label;
    marker.style.left = target.x + "px";
    marker.style.top = target.y + "px";
  }
  setInterval(guide, 150);
  const stages = {
    ext_chat:"小愿正在整理你的愿望", ext_preview:"正在校验并模拟玩法", ext_publish:"正在发布到房间",
    ext_rollback:"正在恢复旧版本", ext_replay:"正在开始新一局", ext_disable:"正在停用玩法", ext_clear:"正在清空对话",
    request:"正在等待模型回复", received:"正在校验模型回复",
    repair:"正在请求模型修正回复", repaired:"正在重新校验"
  };
  let stage, started, ticker, trace, draftTrace, unread = "", clarifying = false, failed = false;
  function elapsed() {
    return Math.max(0, Math.floor((performance.now()-started)/1000)) + " 秒";
  }
  function clock() {
    $("extElapsed").textContent = $("extHintTime").textContent = pending ? elapsed() : "";
  }
  function displayStatus() {
    const status = pending ? stages[stage] : failed ? "未完成 · 请查看原因" :
      clarifying ? "未完成 · 小愿等你确认" : draft ? "草稿未发布 · 等你确认" : "";
    $("extHintText").textContent = status || unread || "找小愿";
    $("extStage").textContent = status;
    $("extActivity").hidden = !status;
    for (const id of ["extActivity","extHint"]) $(id).classList.toggle("busy", !!pending);
    clock();
  }
  function beginTrace() {
    const details = document.createElement("details");
    const title = document.createElement("summary"), steps = document.createElement("ol");
    details.append(title, steps);
    trace = {title, steps};
    appendHistory(details);
    recordStep("进行中", "已提交愿望，正在整理场景信息。");
  }
  function recordStep(label, description, turn = trace) {
    if (!turn) return;
    turn.title.textContent = "流程概要 · " + label;
    const item = document.createElement("li");
    item.textContent = description;
    turn.steps.append(item);
    scroll.scrollTop = scroll.scrollHeight;
  }
  function progress(next, context) {
    if (!["request","received","repair","repaired"].includes(next)) return;
    stage = next;
    displayStatus();
    if (next === "request") {
      const parts = ["校园地图", context.players + " 人的对局状态"];
      if (context.here) parts.push("所在位置 " + locationOf(context.here));
      if (context.target) parts.push("魔杖所指「" + context.target.label + "」");
      if (context.history) parts.push("最近 " + context.history + " 条消息");
      if (context.source !== "new") parts.push(context.source === "draft" ? "未发布草稿" : "已发布玩法");
      recordStep("正在请求模型", "请求 " + modelName + "，随愿望带入" + parts.join("、") + "。");
    } else if (next === "repair") {
      recordStep("正在修正", "首次回复未通过校验，已请求模型修正一次。");
    } else {
      recordStep("正在校验", next === "received" ? "已收到模型回复，正在检查内容。" : "已收到修正回复，正在重新检查。");
    }
  }
  function controls(busy) {
    for (const el of panel.querySelectorAll("button:not(#extClose):not(#extVoiceToggle),select,#extCapture")) el.disabled = busy;
    text.readOnly = busy;
    prompts();
    displayStatus();
    updateInput();
  }
  function finish(note, result = "") {
    clearTimeout(timer);
    timer = null;
    clearInterval(ticker);
    if (pending && !panel.open) unread = result;
    pending = null;
    trace = null;
    controls(false);
    feedback.textContent = note;
  }
  function fail(note) {
    failed = true;
    window.__dreamVoice?.cue("failure");
    if (pending === "ext_publish") recordStep("发布未完成", note, draftTrace);
    if (pending === "ext_chat") {
      recordStep("未完成", note);
      line("note", "这次没有生成回复，输入已保留。");
    }
    finish(note);
  }
  function resetEditor() {
    panel.classList.remove("pointed");
    wingSelect.value=defaultWing;
    clearChat();
    finish("");
    clearTimeout(toastTimer);
    toast.textContent = "";
    toast.hidden = true;
  }
  function reset() {
    state = owner = room = null;
    modelName = "";
    resetEditor();
    render();
  }
  function send(cmd, value, question) {
    if (!available() || pending) return;
    if (!socket?.send(JSON.stringify([cmd, state.instance, state.revision, value]))) return fail("连接中断，请重试");
    pending = stage = cmd;
    failed = false;
    started = performance.now();
    ticker = setInterval(clock, 1000);
    if (question) line("mine", question);
    if (cmd === "ext_chat") {
      beginTrace();
      window.__dreamVoice?.cue("wish");
    }
    if (cmd === "ext_publish") recordStep("正在发布", "房主已确认，等待房间切换版本。", draftTrace);
    controls(true);
    feedback.textContent = "";
    // Chat can include one validation repair, with up to 40 seconds per request.
    const timeout = setTimeout(() => {
      if (timer === timeout) fail("响应超时，请检查房间状态");
    }, cmd === "ext_chat" ? 90000 : 45000);
    timer = timeout;
  }
  function submit() {
    if (!available() || pending) return;
    if (panel.classList.contains("pointed")) expand();
    if (direct()) {
      try {
        const raw=text.value.trim().replace(/^\x60{3}(?:json)?\s*([\s\S]*?)\s*\x60{3}$/i,"$1");
        let script=JSON.parse(raw);
        const bytes=value=>new TextEncoder().encode(value).length;
        const worldDocument=script?.format==="dream.world/v1" || script?.format==="dream.patch/v1";
        // Keep duplicate keys intact for the server's WorldSpec parser. Drop
        // whitespace only outside string literals to fit the editor frame.
        if(worldDocument)script=raw.replace(/"(?:[^"\\]|\\.)*"|\s+/g,s=>s.startsWith('"') ? s : "");
        if(bytes(worldDocument ? script : JSON.stringify(script)) > 48*1024)
          return fail("脚本过长，请将去除缩进后的 JSON 缩短至 48 KiB 内");
        if(bytes(JSON.stringify(["ext_preview",state.instance,state.revision,{script}]))>=52*1024)
          return fail("脚本消息过长，请减少字段或分批导入补丁");
        send("ext_preview", {script}, "预览手动输入的脚本");
      } catch { fail("请检查 JSON 脚本格式"); }
      return;
    }
    const description = text.value.trim().replace(/\s+/g," ");
    const limit = mode.value === "chat" ? 1000 : 400;
    if (!description || Array.from(description).length > limit)
      return fail("请输入 1 至 " + limit + " 字的玩法描述");
    if (mode.value === "chat") {
      const target = window.__dreamHost?.target;
      send("ext_chat", target ? {text:description, target} : {text:description},
        target ? "✦ 指向 · " + target.label + "\n" + description : description);
    } else send("ext_preview", {text:description, building:building.value,
      floor:Number(floor.value), model:false}, description);
  }
  $("extGenerate").onclick = submit;
  $("extOutbreak").onclick = () => send("ext_preview",{template:"outbreak"},"预览示例 · 厚德楼① · 丧尸探索");
  $("extRain").onclick = () => send("ext_preview",{template:"rain-night"},"预览《雨夜突围》");
  $("extGuard").onclick = () => send("ext_preview",{template:"guard"},"预览「二饭堂门廊保安」");
  $("extTakeoff").onclick = () => {
    if(!available() || state.version || state.buildingFlight || draft || pending)return;
    const building=launchTarget();
    if(!building)return;
    if(panel.classList.contains("pointed"))expand();
    send("ext_preview",{template:"takeoff",building},"预览"+wingName(building)+"整栋变成机器人起飞");
  };
  $("extRecall").onclick = () => {
    if(!available() || !state.buildingFlight || draft && !draftWing || pending)return;
    if(panel.classList.contains("pointed"))expand();
    send("ext_preview",{template:"recall"},"预览召回"+wingName(state.buildingFlight.building));
  };
  $("extPublish").onclick = () => { if (draft) send("ext_publish", draft); };
  $("extRollback").onclick = () => send("ext_rollback", null);
  $("extReplay").onclick = () => { if(canReplay())send("ext_replay", null); };
  $("extDisable").onclick = () => send("ext_disable", null);
  $("extClear").onclick = () => send("ext_clear", null);

  const hooks = {"room.start":"玩法启用", "player.enter":"玩家加入", "player.leave":"玩家离开",
    "player.move":"玩家移动", "player.death":"玩家阵亡", "zone.enter":"进入房间",
    "zone.leave":"离开房间", "building.enter":"进入本层室内", "npc.spawn":"NPC 出现",
    "quest.complete":"探索完成", "timer":"计时结束", "player.choice":"玩家选择","object.near":"靠近","npc.near":"靠近角色"};
  const lights = {normal:"日光", night:"夜色", sunset:"黄昏", dream:"梦境"};
  const effects = {clear:"晴空", stars:"星雨", snow:"飘雪", rain:"下雨", fireflies:"萤火虫"};
  const permissions = {"map.read":"读取室内地图","enemy.spawn":"生成感染者","enemy.chase":"同室追逐",
    "enemy.contact":"接触扣血","quest.explore":"探索计数","clock.use":"计时","state.write":"写入本局数值",
    "ui.notify":"发送通知","environment.set":"切换环境"};
  function locationOf(item) {
    if(item.type==="building.transform")return wingName(item.building);
    if(item.type==="npc.spawn" && item.origin==="here")return "房主身前约 4 米";
    if(item.type==="npc.spawn" && item.origin==="target")return "魔杖命中点";
    if(item.type==="npc.spawn" && item.origin==="canteen2")return "二饭堂门廊";
    if(item.type==="npc.spawn" && item.origin==="fountain")return "创美泉";
    const place = item.building ? (catalog[item.building]?.name || item.building) + " " + item.floor + " 层" : "";
    return place + (item.zone ? " 第 " + item.zone + " 间" : "");
  }
  function objectPlace(a,keptOrigins) {
    const kept=keptOrigins?.some(([id,origin])=>id===a.id && origin===a.origin);
    const place=kept ? "沿用原始定位点" : {here:"房主前方约 8 米",target:"魔杖命中点",fountain:"创美泉中心"}[a.origin];
    const offset=(a.offset || []).map((n,i)=>n ? (n<0 ? "西下北" : "东上南")[i]+Math.abs(n)+" 米" : "").filter(Boolean);
    return [place,...offset].join(" · ");
  }
  function describe(a,keptOrigins) {
    switch (a.type) {
      case "building.transform": return locationOf(a)+"整栋变成机器人起飞，原址保持空地直到召回";
      case "object.create": {
        const motion = {spin:"自转",float:"上下浮动",floatSpin:"浮动并自转",walk:"来回走动"}[a.motion];
        const parts = a.parts?.reduce((n,p) => n+(p.radial || 1),0);
        return ["放置「"+(a.name || a.id)+"」 · "+objectPlace(a,keptOrigins), "高 "+a.height+" 米",
          parts ? parts+" 个部件" : "便便", motion, a.bubbles && "冒泡"].filter(Boolean).join(" · ");
      }
      case "object.remove": return "移除物体「" + a.id + "」";
      case "terrain.create": {
        const source = {here:"房主脚下",target:"魔杖所指处"}[a.origin] || "「" + a.origin + "」末端";
        const heading = {forward:"向前",north:"向北",south:"向南",east:"向东",west:"向西"}[a.direction];
        const surface = {stone:"石质",grass:"草地",glass:"玻璃",ice:"冰面"}[a.material];
        const shape = {bridge:"桥",ramp:"斜坡",island:"浮岛"}[a.shape];
        return "从" + source + heading + "建" + surface + shape + "「" + a.id + "」，长 " +
          a.length + " 米，宽 " + a.width + " 米" + (a.rise ? "，升高 " + a.rise + " 米" : "");
      }
      case "terrain.remove": return "移除平台「" + a.id + "」";
      case "atmosphere": return lights[a.light] + " · " + effects[a.weather];
      case "choices": return a.options.length ? "全队选择　" + a.options.map(o=>o.text).join(" / ") : "收起选项";
      case "set": return a.var + " 设为 " + a.value;
      case "add": return a.var + (a.value >= 0 ? " +" : " ") + a.value;
      case "timer.start": return "开始计时「" + a.timer + "」" + a.seconds + " 秒";
      case "timer.interval": return "启动周期「" + a.timer + "」每 " + a.seconds + " 秒一次";
      case "timer.cancel": return "取消计时「" + a.timer + "」";
      case "wave.spawn": return locationOf(a)+" 尝试增援 "+a.count+" 名"+a.name+
        "，同时最多 "+a.maxAlive+" 名，存活 "+a.lifetimeSeconds+" 秒。同室追逐，接触扣 "+a.damage+" 血";
      case "wave.clear": return "清除感染者组「"+a.group+"」";
      case "quest.start": return "全队在 "+locationOf(a)+" 探索 "+a.count+" 间不同房间"+
        (a.countEntry ? "，计入进入时所在房间" : "")+" · "+a.text;
      case "npc.spawn": {
        const appearance=a.appearance;
        const detail=appearance ? " · 自定义造型，高 "+appearance.height+" 米" : "";
        return (locationOf(a) || "本层室内")+" 出现 "+a.count+" 名"+(a.name || a.group || "幸存者")+detail;
      }
      case "npc.remove": return "移除" + (a.group || "全部扩展 NPC");
      case "quest.create": return "全队探索 " + a.count + " 间";
      case "ui.broadcast": return "广播「" + a.text + "」";
      case "voice.say": return a.name + " 说「" + a.text + "」";
      case "objective": return "目标「" + a.text + "」" + locationOf(a);
      case "finish": return "结局「" + a.text + "」";
      default: return a.type;
    }
  }
  function describeRule(rule,script) {
    let choice=rule.choice, object=rule.object, actor=rule.group;
    if(choice || object || actor)for(const r of script.rules)for(const a of r.actions) {
      if(a.type==="choices")choice=a.options.find(o=>o.id===rule.choice)?.text || choice;
      if(a.type==="object.create" && a.name && a.id===rule.object)object=a.name;
      if(a.type==="npc.spawn" && a.name && a.group===rule.group)actor=a.name;
    }
    const trigger=[rule.repeat ? "每次" : "首次",hooks[rule.when] || rule.when,
      locationOf(script.sdk==="1" && /^(building|zone)\./.test(rule.when) ? {...script,zone:rule.zone} : rule),
      rule.when==="object.near" && "「"+object+"」"+rule.distance+" 米内",
      rule.when==="npc.near" && "「"+actor+"」"+rule.distance+" 米内",rule.timer,choice].filter(Boolean).join(" ");
    const conditions=(rule.if || []).map(c=>c.quest ?
      ({inactive:"探索尚未开始",active:"探索进行中",complete:"探索已完成"})[c.quest] : c.var+" "+c.op+" "+c.value);
    return trigger+(conditions.length ? "，且 "+conditions.join("、") : "");
  }
  const inventory=window.__dreamInventory.mount(panel,{
    describe:a=>describe(a),describeRule,locationOf,flightNotice,chat:()=>!!modelName,busy:()=>!!pending,
    request:()=>available() && socket?.send(JSON.stringify(["ext_inventory",state.instance,state.revision,null])),
    fill(value) {
      if(!available() || pending)return;
      mode.value=value===null ? "script" : "chat";
      text.value=value || "";
      mode.onchange();
    }
  });
  function preview(token, summary, source) {
    const script=summary.compiled || source;
    draft = token;
    $("extReplay").hidden = true;
    $("extEmpty").hidden = true;
    $("extDraft").hidden = $("extApply").hidden = false;
    $("extClear").textContent = "放弃草稿并清空对话";
    const actions = script.rules.flatMap(r=>r.actions);
    const objects=actions.filter(a=>a.type==="object.create");
    const models=objects.filter(a=>a.kind==="model");
    const objectPlan=$("extObjectPlan");
    objectPlan.hidden=!objects.length;
    objectPlan.textContent=objects.map(a=>(a.name || a.id)+" · "+(a.motion==="walk" ? "来回走动，起点" : "落点")+
      " · "+objectPlace(a,summary.keptOrigins)).join("\n");
    draftWing=actions.find(a=>a.type==="building.transform")?.building;
    const liveWing=state.buildingFlight?.building;
    const flightPlan=$("extFlightPlan");
    flightPlan.hidden=!liveWing && !draftWing;
    flightPlan.textContent=[
      liveWing && liveWing!==draftWing && "确认后召回"+wingName(liveWing)+"，请所有人先离开原址空地。",
      draftWing && draftWing!==liveWing && wingName(draftWing)+"将整栋变为机器人起飞，跟拍约 16 秒。原址保持空地，直到召回。\n请所有人先离开楼内、楼顶和原址范围。",
      liveWing && liveWing===draftWing && "保留"+wingName(liveWing)+"的起飞状态，原址保持空地直到召回。"
    ].filter(Boolean).join("\n");
    const actors = actions.filter(a=>a.type==="npc.spawn" && script.sdk==="2");
    const portraits = actors.filter(a=>a.appearance).map(a=>({
      kind:"model",id:"npc_"+a.group,name:a.name || a.group,height:a.appearance.height,parts:a.appearance.parts
    }));
    const indoors=actors.filter(a=>a.building);
    const plan=$("extNpcPlan");
    plan.hidden=!actors.length;
    const places=[...new Set([...indoors,...actors].map(locationOf))];
    plan.textContent=!actors.length ? "" : "角色落点 · "+places.slice(0,2).join("、")+
      (places.length>2 ? "等 "+places.length+" 处" : "")+
      (indoors.length ? "\n楼内角色按指定楼层生成，可能不在眼前。触发后回到游戏，点「前往角色门外」。" :
       "\n角色出现后，回到游戏查看导航。");
    const lines = actions.filter(a=>a.type==="voice.say");
    const stats = [script.rules.length+" 条规则"];
    if(source.format==="dream.world/v1")stats.unshift("世界 v"+source.version);
    if (models.length) stats.push(new Set(models.map(a=>a.id)).size+" 件造物");
    if (lines.length) stats.push(lines.length+" 句台词");
    if (summary.count) stats.push("最多 "+summary.count+" 名 NPC");
    if (summary.maxEnemies) stats.push("最多 "+summary.maxEnemies+" 名感染者");
    $("extStats").textContent = stats.join(" · ");
    window.__dreamPreview?.show([...portraits,...models]);
    window.__dreamVoice?.preview(lines);
    $("extTitle").textContent = script.sdk === "2" ? script.title : locationOf(script);
    const requested=source.permissions?.request || [];
    $("extPermissions").hidden=!requested.length;
    $("extPermissions").textContent=requested.length ? "本房申请的能力 · "+requested.map(key=>permissions[key] || key).join("、") : "";
    inventory.setDraft(source,summary.compiled);
    const list = $("extSummary");
    list.replaceChildren();
    // Keep execution order within each event. Explain arrival before completion.
    const order=r=>r.when==="room.start"?-1:r.when==="quest.complete"?2:r.when==="timer"?1:0;
    const rules=summary.maxEnemies || summary.compiled ? [...script.rules].sort((a,b)=>order(a)-order(b)) : script.rules;
    for (const rule of rules) {
      const item = document.createElement("li");
      item.textContent = describeRule(rule,script) +
        "\n" + rule.actions.map(a => "→ " + describe(a,summary.keptOrigins)).join("\n");
      list.append(item);
    }
    $("extScript").textContent = JSON.stringify(source, null, 2);
    $("extCode").open = false;
    $("extDraft").scrollTop = 0;
    $("extMigration").textContent = !state.version ? "仅在当前房间生效" :
      "将替换当前玩法 v"+state.version+"。"+(summary.preserve ? "保留当前玩法进度。" :
      "重新开始自定义玩法，保留玩家位置。");
    if(state.version && summary.preserve && actions.some(a=>a.type==="timer.interval" &&
        state.periods?.[a.timer] && state.periods[a.timer]!==a.seconds)) {
      $("extMigration").textContent += "周期按已走比例换算，不重刷首批。";
    }
  }
  const editorReplies = new Set(["ext_progress","ext_preview","ext_reply","ext_error","ext_cleared"]);
  function receive(event) {
    if (typeof event.data !== "string" || !/^\["(?:room_|ext_|self)/.test(event.data)) return;
    const message = JSON.parse(event.data);
    const [cmd, id, a, b, c, detail] = message;
    if (cmd === "self") { selfId = id; return; }
    // The lobby switches the shared socket before the new room_info arrives.
    if ((cmd === "room_hint" || cmd === "room_created") && room != null && room !== id) return reset();
    if (cmd === "room_info") { reset(); room = id; return; }
    if (id !== room) return;
    if (cmd === "room_kicked") return reset();
    if (editorReplies.has(cmd)) {
      if (!available() || !pending) return;
      // A room number and revision can be reused. Older servers omit this trailer.
      const tag = message.at(-1);
      if (tag && typeof tag === "object" && Object.hasOwn(tag,"instance") && tag.instance !== state.instance) return;
    }
    if (cmd === "ext_health") { window.__roomDream?.health?.(a,b,c); return; }
    if (cmd === "ext_inventory") {
      if(available())inventory.receive(a,b,c,detail);
      return;
    }
    if (cmd === "room_members") {
      const wasOwner = available();
      owner = b;
      if (wasOwner && !available()) resetEditor();
      render();
    }
    if (cmd === "ext_init") {
      window.__campusHands?.select("empty");
      state = a;
      catalog = b;
      building.replaceChildren(...Object.entries(b).map(([key, item]) => new Option(item.name,key)));
      selectPlace();
      modelName = c ? (detail === "deepseek-flash" ? "DeepSeek V4.1 Flash" : detail || "外部模型") : "";
      $("extAI").textContent = modelName ? "AI 对话" : "小愿 · 本地对话";
      mode.value = modelName ? "chat" : "local";
      resetEditor();
      render();
    }
    if (cmd === "ext_error") return fail(a);
    if (a === state?.revision && available()) {
      if (cmd === "ext_progress" && pending === "ext_chat") progress(b, c);
      if (cmd === "ext_cleared" && pending === "ext_clear") {
        clearChat();
        finish("已清空，当前房间的玩法保持不变");
      }
      if (cmd === "ext_reply" && pending === "ext_chat") {
        text.value = "";
        clarifying = detail === true;
        if (clarifying) window.__dreamVoice?.cue("clarify");
        recordStep(clarifying ? "等待确认" : "已回复", (clarifying ? "小愿需要你补充信息。" : "本轮只对话。") +
          "未修改草稿或房间，用时 " + elapsed() + "。");
        line(clarifying ? "question answer" : "answer", b);
        ideas = c;
        finish(clarifying ? (draft ? "请先回答小愿。右侧仍是上一份草稿。" : "请先回答小愿，再继续创作。") :
          draft ? "这次只讨论，草稿未改变" : "", "小愿已回复");
        if (panel.open) text.focus();
      }
      if (cmd === "ext_preview" && (pending === "ext_preview" || pending === "ext_chat")) {
        text.value = "";
        clarifying = false;
        recordStep("已被后续草稿替换", "此稿未发布，后续修改已生成新稿。", draftTrace);
        draftTrace = trace;
        recordStep("草稿未发布 · " + elapsed(), "校验和模拟通过，生成 " + (c.compiled || detail).rules.length +
          " 条规则。此时房间尚未改变。");
        preview(b, c, detail);
        window.__dreamVoice?.cue("draft");
        if (c.answer) line("answer", c.answer);
        else line("note", "脚本模拟通过，已生成草稿。");
        ideas = c.suggestions || [];
        finish("草稿已更新，可继续修改或确认发布");
        if (panel.open) text.focus();
      }
    }
    if (cmd === "ext_state" && a.instance === state?.instance) {
      const changed = state.revision !== a.revision;
      const justSpawned = a.npcLocations?.length && (changed || !state.npcLocations?.length);
      const recovery = detail === "auto_rollback";
      const follow = changed && !recovery && available() && pending==="ext_publish" && a.version &&
        a.buildingFlight && a.buildingFlight.building!==state.buildingFlight?.building &&
        a.buildingFlight.elapsedMs<a.buildingFlight.durationMs;
      const cue = changed && available() && (recovery ? "failure" :
        pending === "ext_publish" && a.version ? "publish" : pending === "ext_rollback" ? "rollback" : "");
      const after = changed && available() ? window.__dreamDebug?.begin(room, state, a, socket) : null;
      state = a;
      if (changed) {
        if (recovery) {
          recordStep("发布未完成", b.join("，"), draftTrace);
        } else if (pending === "ext_publish" && a.version) {
          recordStep("已发布至 v" + a.version, "房间已切换到 v" + a.version + "，新玩法已生效。", draftTrace);
        } else {
          recordStep("草稿已失效", "房间版本已变化。", draftTrace);
        }
        window.__dreamHost?.clear();
        resetDraft();
        selectPlace();
        if (available()) {
          clarifying = false;
          failed = recovery;
          if (pending !== "ext_publish") ideas = [];
          else if (follow) ideas = ["召回"+wingName(a.buildingFlight.building)];
          line("note", a.version ? "当前房间已切换至 v" + a.version : "已停用玩法，可回滚恢复");
          if (!recovery && a.overhead?.length) {
            const {object, platform, lift} = a.overhead[0];
            const name = a.props.find(p=>p.id===object)?.name || object;
            line("note", "「"+name+"」可能被「"+platform+"」遮住。想移到平台上方，可以再升高 "+lift+" 米。");
            if (modelName) ideas = ["把「"+name+"」向上移 "+lift+" 米，保留平台和其他造物", ...ideas].slice(0,3);
          }
          finish(recovery ? b.join("，") : "", a.version ? "已切换至 v" + a.version : "已停用玩法");
        }
      }
      render();
      if(follow && panel.open)leave();
      if (available() && justSpawned) line("note",inventory.npcNotice());
      if (c?.length) window.__dreamVoice?.play(c);
      else if (cue) window.__dreamVoice?.cue(cue);
      after?.();
      if (b.length) {
        clearTimeout(toastTimer);
        toast.textContent = b.join("　");
        toast.hidden = false;
        toastTimer = setTimeout(() => { toast.hidden = true; }, 4200);
      }
    }
  }
  function connect() {
    const handle = socket = window.__campusNet.connect("extensions");
    handle.onmessage = event => { if (socket === handle) receive(event); };
    handle.onclose = () => {
      if (socket !== handle) return;
      reset();
      socket = selfId = null;
      setTimeout(connect, 120);
    };
  }
  connect();
})();
