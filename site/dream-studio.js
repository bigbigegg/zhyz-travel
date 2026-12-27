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
        <div class="extRow" style="flex-wrap:wrap"><strong id="extModeLabel"></strong>
          <div class="extRow">
            <button id="extMemory" aria-controls="extNotebook" aria-expanded="false">世界记忆</button>
            <button id="extClear" title="清空对话和自动记录，保留手写设定">清空对话</button>
          </div>
        </div>
        <div id="extNotebook" hidden>
          <div class="extRow"><h3>世界记忆</h3><span id="extMemorySource"></span></div>
          <p>仅房主可见。每次 AI 对话会参考手写设定、起始愿望和相关修改。当前要求优先。</p>
          <div class="extRow"><label for="extBrief">长期设定</label><small id="extBriefLength"></small></div>
          <textarea id="extBrief" rows="4" maxlength="480" autocomplete="off"
            placeholder="写下想一直保留的设计原则、玩法偏好或世界观。"></textarea>
          <div class="extRow">
            <button id="extBriefSave">保存设定</button>
            <button id="extJournalExport">导出手记</button>
          </div>
          <small>本房间回收、服务重启或换房主后失效。需要长期保存时请导出。请勿填写个人隐私。</small>
          <section id="extOrigin"><h4>起始愿望</h4><p id="extOriginText"></p></section>
          <div class="extRow"><h4 id="extJournalTitle">修改记录</h4>
            <button id="extForget">忘记全部记忆</button>
          </div>
          <div id="extForgetBox" hidden>
            <p>将清掉近期对话、设定和所有版本的自动记录。作品和草稿都会保留，回滚也无法找回记忆。</p>
            <div class="extRow"><button id="extForgetConfirm">确认忘记</button><button id="extForgetCancel">取消</button></div>
          </div>
          <small>只记录产生有效改动的创作愿望，按版本保留最近 128 次。清空对话会移除自动记录，手写设定保留。</small>
          <ol id="extJournal"></ol>
        </div>
        <div id="extScroll">
          <div id="extWelcome">
            <h3>今晚，想让校园发生什么？</h3>
            <p>双击场景，用魔法棒告诉我「这里」在哪儿。也可以直接说出愿望，我们一起把它变成现实。</p>
          </div>
          <div id="extHistory" role="log" aria-label="创作对话"></div>
          <div id="extSuggestions" aria-label="试试这些想法"></div>
        </div>
        <div id="extFlightLive" role="status" hidden></div>
        <details id="extManual">
          <summary>手动工具 · 不调用对话模型</summary>
          <div id="extFlightControls" hidden>
            <div class="extRow" id="extFlightLaunch">
              <select id="extWing" aria-label="起飞建筑"></select>
              <button type="button" id="extMulti" aria-expanded="false" aria-controls="extWingChoices">多选</button>
              <button type="button" id="extSelectAll" hidden>全选</button>
              <button type="button" id="extTakeoff">预览整栋变形起飞</button>
            </div>
            <div id="extWingChoices" role="group" aria-label="选择同时起飞的建筑" hidden></div>
            <div class="extRow" id="extFlightReturn" hidden>
              <select id="extReturnWing" aria-label="召回建筑"></select>
              <button type="button" id="extRecall" hidden>预览召回</button>
              <button type="button" id="extRecallAll" hidden>预览全部召回</button>
            </div>
            <small id="extFlightHelp"></small>
          </div>
          <div id="extExamples">
            <small>本地示例 · 只生成草稿</small>
            <button id="extOutbreak" type="button">预览示例 · 厚德楼① · 丧尸探索</button>
            <button id="extGuard" type="button" title="二饭堂正门 · 靠近保安触发问候">预览「二饭堂门廊保安」</button>
            <button id="extRain" type="button" title="厚德楼① · 追击探索 · 雨夜旁白">预览《雨夜突围》</button>
          </div>
        </details>
        <div id="extFeedback" role="status"></div>
        <div id="extRetry" hidden>
          <span id="extRetryHint"></span>
          <button type="button" id="extRestore" hidden>恢复本轮原文</button>
        </div>
        <div id="extComposer">
          <div id="extPlace" class="extRow" hidden>
            <select id="extBuilding" aria-label="目标建筑"></select>
            <select id="extFloor" aria-label="目标楼层"></select>
          </div>
          <textarea id="extText" autocomplete="off" aria-label="输入创作想法" aria-describedby="extSharing" maxlength="262144" rows="3"></textarea>
          <div id="extSharing"></div>
          <div class="extRow">
            <select id="extMode" aria-label="创作方式">
              <option value="chat" id="extAI">AI 对话</option>
              <option value="local">本地探索模板</option>
              <option value="script">手动输入 JSON</option>
            </select>
            <span id="extKeys">Enter 发送 · Shift + Enter 换行</span>
            <button id="extGenerate" aria-describedby="extSharing">发送 ↑</button>
          </div>
        </div>
      </section>
      <aside id="extSidebar">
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
        </div>
        <div id="extDraft" hidden>
          <div class="extRow"><strong id="extDraftLabel">草稿预览</strong><span id="extStats"></span></div>
          <details id="extGallery" hidden>
            <summary id="extBrowseModels">查看已有造型</summary>
            <div id="extModels" hidden></div>
          </details>
          <h3 id="extTitle"></h3>
          <div id="extFlightPlan" hidden></div>
          <div id="extObjectPlan" hidden></div>
          <div id="extNpcPlan" hidden></div>
          <button id="extInspect">分类查看草稿与能力边界</button>
          <div id="extDiff" hidden></div>
          <p id="extPermissions" hidden></p>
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
    #extModeLabel,#extVersion,#extEditor summary{color:var(--mint)}
    #extModeLabel:before{content:"";display:inline-block;width:7px;height:7px;background:currentColor;
      box-shadow:0 0 12px #8ff6e4aa;border-radius:50%;margin:0 9px 2px 0}
    #extEditor #extClear{font-size:12px;background:transparent;padding:5px 10px}
    #extEditor #extMemory{font-size:12px;padding:5px 10px;color:var(--mint)}
    #extEditor #extMemory[aria-expanded=true]{background:#20504e}
    #extEditor.readingMemory #extChat>:is(#extScroll,#extComposer,#extManual,#extFlightLive,#extRetry),
    #extEditor.readingMemory #extClear{display:none}
    #extNotebook{flex:1 1 auto;min-height:0;overflow:auto;padding:4px 10px 12px 0;margin-top:12px;overscroll-behavior:contain}
    #extNotebook .extRow{margin:12px 0 7px}
    #extNotebook h4{margin:0;font-size:14px}
    #extNotebook h3,#extNotebook label{color:var(--mint)}
    #extNotebook small,#extNotebook p,#extMemorySource{color:var(--sub);font-size:13px}
    #extEditor #extBrief{width:100%;box-sizing:border-box;resize:vertical;min-height:90px;background:#061924;
      padding:11px;border:1px solid #4b787b;border-radius:9px;color:#f1fcff;font:inherit}
    #extEditor #extBriefSave{background:var(--mint);color:#092f35}
    #extEditor #extForget,#extEditor #extForgetConfirm{color:#ffc2ab}
    #extOrigin,#extForgetBox{margin-top:16px;padding:14px;background:#183444;border-radius:10px}
    #extNotebook #extOriginText{color:#e3fcf5;white-space:pre-wrap}
    #extJournal{padding:0;list-style:none}
    #extJournal li{padding:12px 0;border-top:1px solid var(--rim);white-space:pre-wrap}
    #extJournal small{display:block;margin-top:4px}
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
    #extRetry{display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:var(--sub);font-size:13px;margin-bottom:10px}
    #extEditor #extRestore{color:var(--mint);padding:5px 9px}
    #extManual{margin-bottom:10px;flex-shrink:0;font-size:13px}
    #extManual summary{cursor:pointer;width:fit-content}
    #extExamples{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px}
    #extExamples small{color:var(--sub);flex-basis:100%}
    #extEditor #extExamples button{font-size:12px;padding:5px 8px;white-space:normal}
    #extEditor.pointed #extExamples{display:none}
    #extFlightControls{margin-top:8px;padding:10px 12px;border-radius:12px;flex-shrink:0;
      border:1px solid #83ebdc42;background:linear-gradient(110deg,#113638,#112b46)}
    #extFlightControls .extRow{flex-wrap:wrap;justify-content:start;gap:7px}
    #extFlightControls :is(#extTakeoff,#extRecall){background:#1b5057;color:#b2ffed;border-color:#80ead676}
    #extEditor #extWing{max-width:100%}
    #extFlightHelp{display:block;color:#bdd2df;margin-top:4px}
    #extFlightLive{color:var(--mint);font-size:13px;max-height:68px;overflow:auto;margin-bottom:7px;white-space:pre-line}
    #extFlightReturn{margin-top:7px}
    #extWingChoices{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:5px;
      max-height:min(19dvh,145px);overflow:auto;overscroll-behavior:contain;padding:4px;margin-top:5px}
    #extEditor #extWingChoices button{padding:7px 4px;font-size:12px}
    #extEditor #extWingChoices [aria-pressed=true]{color:#092a2d;background:var(--mint)}
    #extWingChoices [aria-pressed=true]::before{content:"✓ "}
    #extEditor #extChat:has(#extManual[open]){overflow:auto}
    #extEditor.pointed #extFlightControls{background:none;border:none;margin-bottom:6px;padding:0}
    #extEditor.pointed :is(#extFlightHelp,#extWing,#extFlightReturn,#extFlightLive){display:none}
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
    #extSharing{margin-bottom:8px}
    #extSharing.diagnostics{color:#ffda91}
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
    #extEditor aside:has(#extGallery.featured) #extCurrent{display:none}
    #extEditor aside:has(#extGallery.featured) #extControls{margin-top:5px;padding-bottom:4px}
    #extEditor #extControls:not(:has(button:not([hidden]))){display:none}
    #extEditor aside:has(#extGallery.featured) #extDebug{line-height:1.5;margin-bottom:0}
    #extEditor #extDraft:has(#extGallery.featured){order:-1;padding-top:0;min-height:260px}
    #extEditor #extDraft:has(#extGallery.featured) + #extApply{order:-1;border-bottom:1px solid var(--rim);
      padding-bottom:12px;margin-bottom:12px}
    #extEditor #extDraft:has(#extGallery.featured) #extTitle{margin-top:4px!important}
    @media (min-width:641px) {
      #extEditor #extModels canvas{max-height:clamp(125px,calc(100dvh - 628px),230px);object-fit:contain;background:#081a2b}
    }
    #extEmpty{margin:auto;text-align:center;max-width:18em;padding:20px 4px}
    #extEmpty svg{width:min(100%,215px);color:#7dddc7;margin-bottom:12px}
    #extDraft{padding:18px 5px 8px 0}
    #extTitle{margin-top:12px!important}
    #extSummary{padding-left:20px;font-size:13px;color:#c1d7e7}
    #extSummary li{padding-left:4px;margin-bottom:12px;white-space:pre-line}
    #extSummary li::marker{color:var(--mint)}
    #extDraft summary{cursor:pointer;font-size:13px}
    #extBrowseModels{margin-top:8px}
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
  const localPrompts = ["厚德楼①一层生成5只丧尸，探索3间办公室，每60秒一批", "改为每30秒刷新"];
  // The flight catalogue also includes buildings without indoor exploration data.
  const wings=new Map(Object.entries(window.__dreamBuildings || {}).map(([id,item])=>[id,item.name])
    .sort((a,b)=>a[1].localeCompare(b[1],"zh-CN",{numeric:true})));
  const wingName=id=>wings.get(id) || "建筑 "+id;
  const wingSelect=$("extWing"), returnSelect=$("extReturnWing"), choicesPanel=$("extWingChoices");
  const defaultWing=wings.has("28") ? "28" : wings.keys().next().value;
  const names=ids=>ids.map(wingName).join("、");
  const flights=s=>s?.buildingFlights ?? (s?.buildingFlight ? [s.buildingFlight] : []);
  const liveWings=()=>flights(state).map(item=>item.building);
  function flightLook({appearance}) {
    if (!appearance) return "默认人形机甲";
    const count=appearance.parts.reduce((n,p)=>n+(p.radial || 1)*(p.row?.count || 1)*(p.mirrorX?2:1),0);
    return "自定义机甲「"+appearance.name+"」 · "+count+" 个部件";
  }
  function flightLabels(items) {
    const defaults=items.filter(f=>!f.appearance).map(f=>f.building);
    const custom=items.filter(f=>f.appearance).map(f=>wingName(f.building)+" · "+flightLook(f));
    if(defaults.length)custom.push(names(defaults)+" · 默认人形机甲");
    return custom;
  }
  const retainedFlight=item=>flights(state).some(f=>inventory.sameFlight(f,item));
  let draftWings, flightTimer, flightSnapshot, menuKey, multi=null;
  const flightEnds=new Map();
  // A draft is the editing base, even after its last transform has been removed.
  const plannedWings=()=>draft ? draftWings : liveWings();
  const editableFlight=()=>available() && (draft ? !!draftWings : !state.version || state.sdk==="2" && !state.worldVersion);
  function pointedWing(){
    const hit=window.__dreamHost?.target;
    if(!hit || hit.object!=null || hit.npc!=null || hit.terrain!=null)return null;
    return wings.has(hit.building) ? hit.building : null;
  }
  function launchTargets(){
    const planned=plannedWings();
    if(!editableFlight())return [];
    // A non-building hit must never fall back to an unrelated dropdown selection.
    const pointed=window.__dreamHost?.target || panel.classList.contains("pointed");
    const ids=pointed ? [pointedWing()] : multi ? [...multi] : [wingSelect.value];
    return ids.filter(id=>wings.has(id) && !planned.includes(id));
  }
  function flightNotice(){
    const now=performance.now(), active=[], away=[];
    for(const f of flights(state))(now<flightEnds.get(f.building) ? active : away).push(f);
    return [...flightLabels(active).map(label=>label+" · 正在变形起飞"),
      ...flightLabels(away).map(label=>label+" · 已飞离，原址保留空地")].join("\n");
  }
  function syncFlight(){
    const snapshot=state?.buildingFlights ?? state?.buildingFlight;
    if(snapshot===flightSnapshot)return;
    flightSnapshot=snapshot;
    clearTimeout(flightTimer);
    flightEnds.clear();
    const now=performance.now();
    for(const f of flights(state))flightEnds.set(f.building,now+Math.max(0,f.durationMs-f.elapsedMs));
    // Batches may finish at different times without any further room update.
    function schedule(){
      const time=performance.now(), next=Math.min(...[...flightEnds.values()].filter(end=>end>time));
      if(Number.isFinite(next))flightTimer=setTimeout(()=>{
        if(snapshot!==flightSnapshot)return;
        flightControls();
        if(available())inventory.sync(state);
        schedule();
      },Math.ceil(next-time)+1);
    }
    schedule();
  }
  function flightMenu(planned){
    const key=planned.join(",");
    if(key===menuKey)return;
    menuKey=key;
    multi=null;
    choicesPanel.replaceChildren();
    const options=Array.from(wings.keys()).filter(id=>!planned.includes(id));
    wingSelect.replaceChildren(...options.map(id=>new Option(wingName(id),id)));
    wingSelect.value=options.includes(defaultWing) ? defaultWing : options[0] || "";
    returnSelect.replaceChildren(...planned.map(id=>new Option(wingName(id),id)));
  }
  function flightControls(){
    const planned=plannedWings() || [], target=pointedWing();
    flightMenu(planned);
    const live=available() && flights(state).length>0;
    const compact=panel.classList.contains("pointed");
    const batch=!!multi && editableFlight() && !window.__dreamHost?.target && !compact;
    const ids=launchTargets(), launch=editableFlight() && (ids.length>0 || !!batch);
    const recall=available() && planned.length>0 && !compact;
    $("extFlightControls").hidden=!launch && !recall;
    $("extExamples").hidden=!!draft || compact;
    $("extManual").hidden=$("extFlightControls").hidden && $("extExamples").hidden;
    $("extFlightLive").hidden=!live || compact;
    $("extFlightLive").textContent=live ? flightNotice() : "";
    $("extFlightReturn").hidden=$("extRecall").hidden=!recall;
    returnSelect.hidden=$("extRecallAll").hidden=!recall || planned.length===1;
    $("extRecall").textContent=planned.length===1 ? "预览召回"+wingName(planned[0]) : "预览召回所选";
    $("extFlightLaunch").hidden=$("extTakeoff").hidden=!launch;
    wingSelect.hidden=!launch || !!target || !!batch;
    $("extMulti").hidden=!launch || wingSelect.children.length<2;
    $("extMulti").textContent=batch ? "返回单选" : "多选";
    $("extMulti").setAttribute("aria-expanded",String(!!batch));
    choicesPanel.hidden=$("extSelectAll").hidden=!batch;
    if(batch){
      $("extSelectAll").textContent=multi.size===choicesPanel.children.length ? "清空选择" : "全选";
      for(const button of choicesPanel.children)button.setAttribute("aria-pressed",String(multi.has(button.value)));
    }
    $("extTakeoff").disabled=!!pending || !ids.length;
    $("extTakeoff").textContent=target ? "预览"+wingName(target)+"变成机器人起飞" :
      batch ? "预览 "+ids.length+" 栋起飞" : planned.length ? "预览追加起飞" : "预览整栋变形起飞";
    $("extFlightHelp").textContent=planned.length ? "起飞前请离开楼内和楼顶。召回前请离开原址空地。" :
      "可多栋同时起飞，原址保持空地直到召回。";
  }
  $("extMulti").onclick=()=>{
    if(!editableFlight() || pending)return;
    if(multi && !window.__dreamHost?.target){
      multi=null;
      choicesPanel.replaceChildren();
    }else{
      const ids=launchTargets();
      if(!ids.length)return;
      multi=new Set(ids);
      if(pointedWing()){
        window.__dreamHost.clear();
        expand();
        updateInput();
      }
      choicesPanel.replaceChildren(...Array.from(wingSelect.children,option=>{
        const button=document.createElement("button");
        button.type="button";
        button.textContent=wingName(option.value);
        button.value=option.value;
        button.onclick=()=>{
          if(!multi || pending)return;
          if(!multi.delete(button.value))multi.add(button.value);
          flightControls();
        };
        return button;
      }));
    }
    flightControls();
  };
  $("extSelectAll").onclick=()=>{
    if(!multi || pending)return;
    if(multi.size===choicesPanel.children.length)multi.clear();
    else for(const button of choicesPanel.children)multi.add(button.value);
    flightControls();
  };
  let socket, room, state, catalog, owner, draft, timer, pending, toastTimer;
  let onlineChat = false, dreamDiagnostics = false, ideas = [];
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
    if (pointed === true && pointedWing() && !onlineChat && mode.value === "local" && !text.value && !pending)
      mode.value = "chat";
    const quick = pointed === true && mode.value === "chat" && !pending && !clarifying && !failed && !direct();
    panel.classList.toggle("pointed", quick);
    if (quick && onlineChat) $("extManual").open = false;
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
    closeMemory();
    window.__dreamGuide?.hide();
    panel.close();
    window.__gameMenu.resume();
  }
  function keydown(e) {
    if (e.key === "Escape" || e.code === "F2") {
      e.preventDefault();
      if (!e.repeat) {
        if (e.key === "Escape" && inventory.open()) inventory.back();
        else if (e.key === "Escape" && notebook) closeMemory();
        else leave();
      }
    } else if (e.target === text && e.key === "Enter" && !e.shiftKey &&
               (mode.value !== "script" || e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (!e.repeat) submit();
    } else if (e.repeat && (e.key === "Enter" || e.code === "Space") && e.target !== text && e.target !== $("extBrief")) {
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
    const choices = chat ? (onlineChat || ideas.length ? ideas : localPrompts) :
      mode.value === "local" ? ["首次进入时生成 5 名幸存者，全队探索 3 个房间。"] : [];
    for (const label of choices) {
      const option = document.createElement("button");
      option.textContent = label;
      option.onclick = () => { text.value = label; updateInput(); text.focus(); };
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
    const retry = !pending && !!originalWish;
    const unchanged = retry && chat && text.value === originalWish;
    $("extRetry").hidden = !retry;
    $("extRestore").hidden = !retry || unchanged;
    $("extRetryHint").textContent = retry ?
      (draft ? "未生成新草稿，发布仍会使用上一稿。" : "本轮未完成，房间没有变化。") +
      (unchanged ? "可重试或修改后再发送。" : "可恢复原文后再发送。") : "";
    $("extPlace").hidden = script || chat;
    $("extModeLabel").textContent = chat ? (onlineChat ? "小愿 · AI 对话" : "小愿 · 本地对话") : script ? "手动输入脚本" : "本地探索模板";
    $("extGenerate").textContent = pending === "ext_chat" || pending === "ext_preview" ? "进行中…" :
      unchanged ? "重试 ↑" : chat ? (clarifying ? "回答小愿 ↑" : "发送 ↑") : "生成预览";
    $("extKeys").textContent = mode.value === "script" ? "Ctrl / ⌘ + Enter 预览" : "Enter 发送 · Shift + Enter 换行";
    text.placeholder = chat && clarifying ? "输入你的回答…" :
      chat && window.__dreamHost?.target ? "想让我对这里做什么？" : chat ? (draft ? "接着修改这份草稿，或先问问我的想法…" : "从一个想法开始，不必先选地点…") :
      script ? "粘贴世界、补丁或 SDK 1 / 2 的 JSON，生成预览后再确认发布…" : "描述幸存者人数与探索目标…";
    const sharing = $("extSharing"), diagnostics = chat && onlineChat && dreamDiagnostics;
    sharing.classList.toggle("diagnostics", diagnostics);
    if (chat && onlineChat) {
      sharing.textContent = "模型会收到本轮原话、近期对话、世界记忆、脚本、地图目录、魔杖指向、场景和对局状态。" +
        (diagnostics ? "造梦师测试服已开启失败诊断。仅模型请求失败时，将上述内容和模型输出脱敏保存，最长 7 天。" : "") +
        "请勿输入密码或个人隐私。";
    } else if (chat) {
      sharing.textContent = "未接入模型。本地对话支持独立建筑起飞与召回、小猪散步、丧尸探索和修改刷新间隔。";
    } else {
      sharing.textContent = (onlineChat ? "" : mode.value==="local" ? "切换到「小愿 · 本地对话」可以创建丧尸探索。" : "此连接未启用模型。") +
        "本次预览仅由游戏服务器处理。";
    }
    if (state?.voiceEnabled) sharing.textContent += "试听或触发角色语音时，台词将发送至外部语音合成服务。";
  }
  $("extRestore").onclick = () => {
    if (!available() || pending || !originalWish) return;
    mode.value = "chat";
    text.value = originalWish;
    mode.onchange();
  };
  mode.onchange = () => { if (!failed && !clarifying) feedback.textContent = ""; updateInput(); prompts(); text.focus(); };
  text.oninput = () => {
    if (!pending && !failed && !clarifying) feedback.textContent = "";
    updateInput();
  };
  function resetDraft() {
    inventory.setDraft(null);
    draftTrace = null;
    draft = null;
    draftWings = null;
    menuKey = null;
    $("extDraft").hidden = $("extApply").hidden = true;
    $("extEmpty").hidden = false;
    for (const id of ["extScript","extTitle","extStats","extMigration","extPermissions","extNpcPlan","extObjectPlan","extFlightPlan"]) $(id).textContent = "";
    previewModels([], {});
    window.__dreamVoice?.preview([]);
    $("extSummary").replaceChildren();
    $("extClear").textContent = "清空对话";
    $("extReplay").hidden = !canReplay();
  }
  function clearChat() {
    clarifying = failed = false;
    originalWish = "";
    unread = "";
    trace = null;
    window.__dreamHost?.clear();
    resetDraft();
    timeline.replaceChildren();
    $("extManual").open = !onlineChat;
    text.value = "";
    ideas = [];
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
    window.__roomDream?.sync(state, socket, selfId);
    window.__dreamInteractions?.sync(state, socket);
    window.__dreamEntities?.sync(state, selfId);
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
    ext_memory:"正在同步世界记忆", ext_chat:"小愿正在整理你的愿望", ext_preview:"正在校验并模拟玩法", ext_publish:"正在发布到房间",
    ext_rollback:"正在恢复旧版本", ext_replay:"正在开始新一局", ext_disable:"正在停用玩法", ext_clear:"正在清空对话",
    request:"正在等待模型回复", received:"正在校验模型回复",
    repair:"正在请求模型修正回复", regenerate:"返回格式异常 · 正在自动重新生成一次", repaired:"正在重新校验"
  };
  let stage, started, ticker, trace, draftTrace, unread = "", clarifying = false, failed = false, originalWish = "";
  function elapsed() {
    return Math.max(0, Math.floor((performance.now()-started)/1000)) + " 秒";
  }
  function clock() {
    $("extElapsed").textContent = $("extHintTime").textContent = pending ? elapsed() : "";
  }
  function displayStatus() {
    const status = pending ? stages[stage] : failed ? (originalWish ? "生成未完成 · 可重试" : "未完成 · 请查看原因") :
      clarifying ? "未完成 · 小愿等你确认" : draft ? "草稿未发布 · 等你确认" : "";
    $("extHintText").textContent = status || unread || "找小愿";
    $("extStage").textContent = status;
    $("extActivity").hidden = !status;
    for (const id of ["extActivity","extHint"]) $(id).classList.toggle("busy", !!pending);
    clock();
  }
  function beginTrace(manual) {
    const details = document.createElement("details");
    const title = document.createElement("summary"), steps = document.createElement("ol");
    details.append(title, steps);
    trace = {title, steps, source:manual ? "本地操作" : onlineChat ? "AI 对话" : "本地对话"};
    appendHistory(details);
    recordStep("进行中", manual ? "游戏服务器正在校验手动预览，未调用对话模型。" : "已提交愿望，正在整理场景信息。");
  }
  function recordStep(label, description, turn = trace) {
    if (!turn) return;
    turn.title.textContent = turn.source + " · 流程概要 · " + label;
    const item = document.createElement("li");
    item.textContent = description;
    turn.steps.append(item);
    scroll.scrollTop = scroll.scrollHeight;
  }
  function progress(next, context) {
    if (!["request","received","repair","regenerate","repaired"].includes(next)) return;
    const previous = stage;
    stage = next;
    displayStatus();
    if (next === "request") {
      const parts = ["校园地图", context.players + " 人的对局状态"];
      if (context.here) parts.push("所在位置 " + locationOf(context.here));
      if (context.target) parts.push("魔杖所指「" + context.target.label + "」");
      if (context.history) parts.push("最近 " + context.history + " 条消息");
      if (context.hasBrief) parts.push("手写设定");
      if (context.memory) parts.push(context.memory+" 条创作记录");
      if (context.source !== "new") parts.push(context.source === "draft" ? "未发布草稿" : "已发布玩法");
      recordStep("正在请求模型", "已将愿望发送给小愿，附带" + parts.join("、") + "。");
    } else if (next === "regenerate") {
      recordStep("正在重新生成", "模型返回格式异常，服务器正在自动重新生成一次，无需重复发送。");
    } else if (next === "repair") {
      recordStep("正在修正", "首次回复未通过校验，已请求模型修正一次。");
    } else {
      recordStep("正在校验", next === "received" ? "已收到模型回复，正在检查内容。" :
        previous === "regenerate" ? "已收到重新生成的回复，正在重新校验。" : "已收到修正回复，正在重新检查。");
    }
  }
  function controls(busy) {
    for (const el of panel.querySelectorAll("button:not(#extClose):not(#extVoiceToggle),select,#extCapture")) el.disabled = busy;
    text.readOnly = $("extBrief").readOnly = busy;
    prompts();
    displayStatus();
    updateInput();
  }
  function finish(note, result = "", keepWish = false) {
    clearTimeout(timer);
    timer = null;
    clearInterval(ticker);
    if (pending && !panel.open) unread = result;
    if (!keepWish) originalWish = "";
    pending = null;
    trace = null;
    controls(false);
    feedback.textContent = note;
  }
  function fail(note) {
    failed = true;
    window.__dreamVoice?.cue("failure");
    if (pending === "ext_publish") recordStep("发布未完成", note, draftTrace);
    if (pending === "ext_preview") recordStep("未完成", note);
    if (pending === "ext_chat") {
      if (!text.value) text.value = originalWish;
      recordStep("未完成", note);
      line("note", "本轮生成未完成，已保留原文。");
    }
    finish(note, "", !!originalWish);
  }
  function resetEditor() {
    closeMemory();
    panel.classList.remove("pointed");
    clearChat();
    finish("");
    clearTimeout(toastTimer);
    toast.textContent = "";
    toast.hidden = true;
  }
  function reset() {
    state = owner = room = null;
    onlineChat = false;
    dreamDiagnostics = false;
    resetEditor();
    render();
  }
  function send(cmd, value, question) {
    if (!available() || pending) return;
    // Retain the unnormalized text only for this turn. Retries use submit() so
    // they respect the current wand target and the same one-request guard.
    if (cmd !== "ext_memory") originalWish = cmd === "ext_chat" ? text.value : "";
    if (!socket?.send(JSON.stringify([cmd, state.instance, state.revision, value]))) return fail("连接中断，请重试");
    pending = stage = cmd;
    failed = false;
    started = performance.now();
    ticker = setInterval(clock, 1000);
    if (question) line("mine", question);
    if (cmd === "ext_chat" || cmd === "ext_preview") beginTrace(cmd === "ext_preview");
    if (cmd === "ext_chat") window.__dreamVoice?.cue("wish");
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
    if(pending)return;
    const ids=launchTargets();
    if(!ids.length)return;
    if(panel.classList.contains("pointed"))expand();
    const request=ids.length===1 ? {template:"takeoff",building:ids[0]} : {template:"takeoff",buildings:ids};
    send("ext_preview",request,"预览"+names(ids)+"整栋变成机器人起飞");
  };
  function recallWings(all){
    const planned=plannedWings();
    if(!available() || !planned?.length || pending || panel.classList.contains("pointed"))return;
    const ids=all || planned.length===1 ? planned : [returnSelect.value];
    if(!ids.every(id=>planned.includes(id)))return;
    const request=ids.length===planned.length ? {template:"recall"} : {template:"recall",buildings:ids};
    send("ext_preview",request,"预览召回"+names(ids));
  }
  $("extRecall").onclick=()=>recallWings(false);
  $("extRecallAll").onclick=()=>recallWings(true);
  $("extPublish").onclick = () => { if (draft) send("ext_publish", draft); };
  $("extRollback").onclick = () => send("ext_rollback", null);
  $("extReplay").onclick = () => { if(canReplay())send("ext_replay", null); };
  $("extDisable").onclick = () => send("ext_disable", null);
  let notebook = null, memoryAction = "";
  function closeMemory(){
    notebook = null;
    memoryAction = "";
    panel.classList.remove("readingMemory");
    $("extNotebook").hidden = $("extForgetBox").hidden = true;
    $("extMemory").textContent = "世界记忆";
    $("extMemory").setAttribute("aria-expanded","false");
    $("extBrief").value = $("extOriginText").textContent = "";
    $("extJournal").replaceChildren();
  }
  function showMemory(data){
    notebook = data;
    panel.classList.add("readingMemory");
    $("extNotebook").hidden = false;
    $("extForgetBox").hidden = true;
    $("extMemory").setAttribute("aria-expanded","true");
    $("extMemory").textContent = "返回对话";
    $("extMemorySource").textContent = draft ? "当前草稿" : state.version ? "已发布 v"+state.version : "本房间";
    $("extBrief").value = data.brief;
    $("extBrief").oninput();
    $("extOrigin").hidden = !data.origin;
    $("extOriginText").textContent = data.origin?.request || "";
    $("extJournalTitle").textContent = "修改记录 · "+data.edits.length;
    $("extJournal").replaceChildren(...[...data.edits].reverse().map(e=>{
      const row=document.createElement("li"), detail=document.createElement("small");
      row.textContent=e.request;
      detail.textContent="第 "+e.turn+" 次创作 · "+e.changes;
      row.append(detail);
      return row;
    }));
    $("extNotebook").scrollTop=0;
  }
  function memoryRequest(action, value){
    if(pending || !available())return;
    memoryAction=action;
    send("ext_memory",value);
  }
  $("extMemory").onclick = () => notebook ? closeMemory() : memoryRequest("open",null);
  $("extBrief").oninput = () => {
    $("extBriefLength").textContent=$("extBrief").value.length+" / 480";
  };
  $("extBriefSave").onclick = () => memoryRequest("save",{brief:$("extBrief").value});
  $("extForget").onclick = () => { $("extForgetBox").hidden=false; };
  $("extForgetCancel").onclick = () => { $("extForgetBox").hidden=true; };
  $("extForgetConfirm").onclick = () => memoryRequest("forget",{forget:true});
  $("extJournalExport").onclick = () => {
    if(!notebook)return;
    const {origin,edits}=notebook;
    const content=["OpenGameFramework · 世界记忆","长期设定",$("extBrief").value,
      "起始愿望",origin?.request || "暂无","修改记录",
      ...edits.map(e=>"第 "+e.turn+" 次创作　"+e.request+"\n"+e.changes)].join("\n\n");
    const link=document.createElement("a");
    link.href=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
    link.download="世界记忆.txt";
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  };
  $("extClear").onclick = () => send("ext_clear", null);

  const hooks = {"room.start":"玩法启用", "player.enter":"玩家加入", "player.leave":"玩家离开",
    "player.move":"玩家移动", "player.death":"玩家阵亡", "zone.enter":"进入房间",
    "zone.leave":"离开房间", "building.enter":"进入本层室内", "npc.spawn":"NPC 出现",
    "round.start":"回合开始","round.end":"回合结算","interaction.complete":"交互完成","faction.empty":"阵营无人存活",
    "entity.destroyed":"实体被摧毁","entity.arrived":"实体抵达", "quest.complete":"探索完成", "timer":"计时结束", "player.choice":"玩家选择","object.near":"靠近","npc.near":"靠近角色"};
  const lights = {normal:"日光", night:"夜色", sunset:"黄昏", dream:"梦境"};
  const effects = {clear:"晴空", stars:"星雨", snow:"飘雪", rain:"下雨", fireflies:"萤火虫"};
  const particles = {heart:"爱心", star:"星形", diamond:"菱形", circle:"圆形", petal:"花瓣", polygon:"自绘"};
  function colorLabel(hex) {
    if(!hex)return "默认棕色";
    const n=parseInt(hex.slice(1),16), r=n>>16, g=n>>8&255, b=n&255;
    const hi=Math.max(r,g,b), lo=Math.min(r,g,b), range=hi-lo;
    if(range<14)return (hi<36 ? "黑色" : hi>232 ? "白色" : "灰色")+" "+hex;
    const h=((hi===r ? (g-b)/range : hi===g ? 2+(b-r)/range : 4+(r-g)/range)*60+360)%360;
    const name=h<15 || h>=350 ? "红色" : h<43 ? "橙色" : h<70 ? "黄色" :
      h<160 ? "绿色" : h<195 ? "青色" : h<251 ? "蓝色" : h<305 ? "紫色" : "粉色";
    return name+" "+hex;
  }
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
  function attackText({attack}) {
    if(!attack)return "";
    const shot=attack.projectile;
    return " · "+attack.range+" 米内每 "+attack.cooldown+" 秒攻击 "+attack.damage+" 点"+
      (shot?" · 投射物 "+shot.speed+" 米/秒，命中半径 "+shot.radius+" 米":" · 瞬时命中");
  }
  function describe(a,keptOrigins) {
    switch (a.type) {
      case "building.transform": return locationOf(a)+"整栋变成机器人起飞 · "+flightLook(a)+"，原址保持空地直到召回";
      case "object.create": {
        const motion = {spin:"自转",float:"上下浮动",floatSpin:"浮动并自转",walk:"来回走动"}[a.motion];
        const parts = a.parts?.reduce((n,p) => n+(p.radial || 1),0);
        return ["放置「"+(a.name || a.id)+"」 · "+objectPlace(a,keptOrigins), "高 "+a.height+" 米",
          parts ? parts+" 个部件" : "便便 · "+colorLabel(a.color), motion, a.animation && a.animation.tracks.length+" 个关节，"+window.__dreamModel.timing(a.animation), a.bubbles && "冒泡"].filter(Boolean).join(" · ");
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
      case "atmosphere": {
        const p=a.particle;
        return lights[a.light]+" · "+(a.weather==="stars" && p ?
          particles[p.shape]+"流星雨"+(p.shape==="polygon" ? " · "+p.points.length+" 个顶点" : "")+
          " · "+colorLabel(p.color)+" · 大小 "+p.size+" 倍" : effects[a.weather]);
      }
      case "choices": return a.options.length ? "全队选择　" + a.options.map(o=>o.text).join(" / ") : "收起选项";
      case "set": return a.var + " 设为 " + a.value;
      case "add": return a.var + (a.value >= 0 ? " +" : " ") + a.value;
      case "timer.start": return "开始计时「" + a.timer + "」" + a.seconds + " 秒";
      case "timer.interval": return "启动周期「" + a.timer + "」每 " + a.seconds + " 秒一次";
      case "timer.cancel": return "取消计时「" + a.timer + "」";
      case "round.next": return "结算本轮，保留变量并等待下一轮";
      case "item.create": return a.id+" · "+(a.at?"放在"+a.at:"交给"+a.faction+"一名成员")+" · 阵亡掉落";
      case "interaction.create": return a.id+" · "+(a.faction||"所有人")+" · "+
        ({take:"拾取",place:"放置",consume:"收走",use:"使用"})[a.op]+(a.item||"")+
        (a.at?" · "+a.at:"")+" · "+a.range+" 米内按住 "+a.seconds+" 秒";
      case "faction.create": return a.id+" · "+a.capacity+" 个席位"+(a.home?" · 出生于"+a.home:"")+
        (a.respawn===false?" · 本轮不复活":"")+(a.enemies?" · 敌对 "+(a.enemies.join("、") || "无"):"")+attackText(a);
      case "route.create": return a.id+" · "+a.stops.join(" → ");
      case "entity.define": return a.id+" · "+(a.faction||"中立")+" · "+a.hp+" 生命 · 上限 "+a.limit+
        (a.speed?" · "+a.speed+" 米/秒":"")+(a.lifetime?" · 存活 "+a.lifetime+" 秒":"")+attackText(a);
      case "entity.spawn": return "生成 "+(a.count||1)+" 个"+a.id+" · "+(a.at||a.route)+
        (a.reverse?" · 反向":"")+(a.patrol?" · 往返":"");
      case "entity.damage": return a.id+" 每个扣 "+a.amount+" 生命";
      case "entity.remove": return "移除全部"+a.id;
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
    const trigger=[rule.when.startsWith("round.") ? "每次" : rule.repeat ? "每次" : "首次",hooks[rule.when] || rule.when,
      locationOf(script.sdk==="1" && /^(building|zone)\./.test(rule.when) ? {...script,zone:rule.zone} : rule),
      rule.when==="object.near" && "「"+object+"」"+rule.distance+" 米内",
      rule.when==="npc.near" && "「"+actor+"」"+rule.distance+" 米内",rule.entity,rule.interaction,rule.faction,rule.timer,choice].filter(Boolean).join(" ");
    const conditions=(rule.if || []).map(c=>c.alive ? c.alive+(c.value?"仍存活":"已全部消失") : c.quest ?
      ({inactive:"探索尚未开始",active:"探索进行中",complete:"探索已完成"})[c.quest] : c.var+" "+c.op+" "+c.value);
    return trigger+(conditions.length ? "，且 "+conditions.join("、") : "");
  }
  const inventory=window.__dreamInventory.mount(panel,{
    describe:a=>describe(a),describeRule,locationOf,flightNotice,flightLook,colorLabel,chat:()=>onlineChat,busy:()=>!!pending,
    request:()=>available() && socket?.send(JSON.stringify(["ext_inventory",state.instance,state.revision,null])),
    fill(value) {
      if(!available() || pending)return;
      closeMemory();
      mode.value=value===null ? "script" : "chat";
      text.value=value || "";
      mode.onchange();
    }
  });
  function previewModels(actions, summary) {
    // Action indices distinguish story phases that reuse the same object or NPC group.
    // Older servers provide only names, or no change information at all.
    const {changedModels,changedProps,changedGroups} = summary;
    const legacy = !changedModels && !changedProps && !changedGroups;
    const props = changedProps || [], groups = changedGroups || [];
    const items = [];
    actions.forEach((action,index)=>{
      const unit = action.type==="entity.define" && window.__dreamEntities?.preview(action,
        actions.filter(a=>a.type==="faction.create"));
      const actor = action.type==="npc.spawn" && action.appearance;
      const flight = action.type==="building.transform" && action.appearance;
      if (!unit && !flight && !actor && action.type!=="object.create") return;
      let order = changedModels ? changedModels.indexOf(index) :
        flight ? -1 : actor ? groups.indexOf(action.group) : props.indexOf(action.id);
      if (!changedModels && actor && order>=0) order+=props.length;
      const model = unit || (flight ? {kind:"flight",id:"flight_"+action.building,buildingName:wingName(action.building),
        name:flight.name,parts:flight.parts} : actor ? {kind:"model",id:"npc_"+action.group,name:action.name || action.group,
        height:actor.height,parts:actor.parts} : action);
      const priority=order>=0 || legacy ? (flight ? 0 : 1) : 2;
      items.push({model,order,priority,actor:!!actor});
    });
    // Keep the entire gallery accessible. Only a changed, displayable model should open it.
    items.sort((a,b)=>a.priority-b.priority || a.order-b.order || b.actor-a.actor);
    const first = window.__dreamPreview?.show(items.map(item=>item.model)) || items[0]?.model;
    const gallery = $("extGallery");
    gallery.hidden = $("extModels").hidden || !items.length;
    const featured = !gallery.hidden && (legacy || items.some(item=>item.model===first && item.order>=0));
    gallery.classList.toggle("featured",featured);
    gallery.open = $("extBrowseModels").hidden = featured;
  }
  function preview(token, summary, source) {
    const script=summary.compiled || source;
    draft = token;
    $("extReplay").hidden = true;
    $("extEmpty").hidden = true;
    $("extDraft").hidden = $("extApply").hidden = false;
    $("extDraftLabel").textContent = "草稿预览 · " + (pending==="ext_preview" ? "本地操作" : onlineChat ? "AI 对话" : "本地对话");
    $("extClear").textContent = "放弃草稿并清空对话";
    const actions = script.rules.flatMap(r=>r.actions);
    const objects=actions.filter(a=>a.type==="object.create");
    const objectPlan=$("extObjectPlan");
    objectPlan.hidden=!objects.length;
    objectPlan.textContent=objects.map(a=>(a.name || a.id)+(a.kind==="poop" ? " · "+colorLabel(a.color) : "")+
      " · "+(a.motion==="walk" ? "来回走动，起点" : "落点")+
      " · "+objectPlace(a,summary.keptOrigins)).join("\n");
    const transforms=actions.filter(a=>a.type==="building.transform");
    const selected=transforms.map(a=>a.building);
    draftWings=source.sdk==="2" ? selected : null;
    const live=liveWings(), added=selected.filter(id=>!live.includes(id));
    const removed=live.filter(id=>!selected.includes(id));
    const kept=transforms.filter(retainedFlight).map(a=>a.building);
    const restyled=selected.filter(id=>live.includes(id) && !kept.includes(id));
    const flightPlan=$("extFlightPlan");
    flightPlan.hidden=!live.length && !selected.length;
    flightPlan.textContent=[
      removed.length && "确认后召回"+names(removed)+"，请所有人先离开原址空地。",
      added.length && names(added)+(added.length>1 ? "将同时" : "将整栋")+"变为机器人起飞，跟拍约 16 秒。原址保持空地，直到召回。\n请所有人先离开楼内、楼顶和原址范围。",
      restyled.length && names(restyled)+"将更换造型，重新播放变形起飞。",
      kept.length && "保留"+names(kept)+"的起飞状态，原址保持空地直到召回。",
      ...flightLabels(transforms)
    ].filter(Boolean).join("\n");
    const actors = actions.filter(a=>a.type==="npc.spawn" && script.sdk==="2");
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
    if (objects.length) stats.push(new Set(objects.map(a=>a.id)).size+" 件造物");
    if (lines.length) stats.push(lines.length+" 句台词");
    const teams=actions.filter(a=>a.type==="faction.create");
    const types=actions.filter(a=>a.type==="entity.define");
    if(teams.length)stats.push(teams.length+" 个阵营，共 "+teams.reduce((n,a)=>n+a.capacity,0)+" 个席位");
    const interactions=actions.filter(a=>a.type==="interaction.create");
    if(interactions.length)stats.push(interactions.length+" 种持续交互");
    if(types.length)stats.push(types.length+" 种实体");
    if (summary.count) stats.push("最多 "+summary.count+" 名 NPC");
    if (summary.maxEnemies) stats.push("最多 "+summary.maxEnemies+" 名感染者");
    $("extStats").textContent = stats.join(" · ");
    previewModels(actions,summary);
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
        "\n" + rule.actions.map(a => "→ " + describe(a,summary.keptOrigins)+
          (a.type==="route.create" && summary.routeMeters?.[a.id] ? " · 约 "+summary.routeMeters[a.id]+" 米" : "")).join("\n");
      list.append(item);
    }
    $("extScript").textContent = JSON.stringify(source, null, 2);
    $("extCode").open = false;
    $("extDraft").scrollTop = 0;
    $("extSidebar").scrollTop = 0;
    $("extMigration").textContent = !state.version ? "仅在当前房间生效" :
      "将替换当前玩法 v"+state.version+"。"+(summary.preserve ? "保留当前玩法进度。" :
      teams.some(t=>t.home) ? "重新开始，按阵营分配出生点。" : "重新开始自定义玩法，保留玩家位置。");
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
    if (cmd === "ext_entities" && state?.scene && !state.finished && a === state.instance && b === state.revision) {
      window.__dreamEntities?.frame(c);
      return;
    }
    if (cmd === "ext_health") { window.__roomDream?.health?.(a,b,c); window.__dreamEntities?.health(a); return; }
    if (cmd === "ext_memory") {
      if(!available() || pending!=="ext_memory" || a!==state.instance || b!==state.revision)return;
      if(memoryAction==="forget"){
        timeline.replaceChildren();
        ideas=[];
        originalWish="";
        clarifying=false;
        draftTrace=null;
      }
      if(memoryAction)showMemory(c);
      finish(memoryAction==="save" ? "设定已保存，下次 AI 对话会参考。" :
        memoryAction==="forget" ? "记忆已清除，玩法和草稿保持不变。" : "", "", true);
      return;
    }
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
      onlineChat = c === true;
      // Room updates replace the snapshot but do not resend connection settings.
      dreamDiagnostics = a.dreamDiagnostics === true;
      $("extAI").textContent = onlineChat ? "AI 对话" : "小愿 · 本地对话";
      mode.value = onlineChat ? "chat" : "local";
      resetEditor();
      render();
    }
    if (cmd === "ext_error" && pending==="ext_memory") return finish(a,"",true);
    if (cmd === "ext_error") return fail(a);
    if (a === state?.revision && available()) {
      if (cmd === "ext_progress" && pending === "ext_chat") progress(b, c);
      if (cmd === "ext_cleared" && pending === "ext_clear") {
        clearChat();
        finish("已清空对话与自动记录，保留手写设定和已发布玩法");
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
        if (panel.open && $("extGallery").open && window.matchMedia?.("(max-width:640px)").matches) {
          // The narrow layout stacks the draft below chat. Reveal it without reopening the keyboard.
          text.blur();
          $("extModels").scrollIntoView({block:"center"});
        } else if (panel.open) text.focus();
      }
    }
    if (cmd === "ext_state" && a.instance === state?.instance) {
      const changed = state.revision !== a.revision;
      const justSpawned = a.npcLocations?.length && (changed || !state.npcLocations?.length);
      const recovery = detail === "auto_rollback";
      const follow = changed && !recovery && available() && pending==="ext_publish" && a.version &&
        flights(a).some(f=>f.elapsedMs<f.durationMs && !retainedFlight(f));
      const cue = changed && available() && (recovery ? "failure" :
        pending === "ext_publish" && a.version ? "publish" : pending === "ext_rollback" ? "rollback" : "");
      const after = changed && available() ? window.__dreamDebug?.begin(room, state, a, socket) : null;
      state = a;
      if (changed) {
        closeMemory();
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
          line("note", a.version ? "当前房间已切换至 v" + a.version : "已停用玩法，可回滚恢复");
          if (!recovery && a.overhead?.length) {
            const {object, platform, lift} = a.overhead[0];
            const name = a.props.find(p=>p.id===object)?.name || object;
            line("note", "「"+name+"」可能被「"+platform+"」遮住。想移到平台上方，可以再升高 "+lift+" 米。");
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
