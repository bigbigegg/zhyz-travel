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
  overlay.insertAdjacentHTML("beforeend", '<button id="extHint" hidden>' + spark + ' 找小愿 <kbd>F2</kbd></button>');
  const panel = document.createElement("dialog");
  panel.id = "extEditor";
  panel.setAttribute("aria-labelledby","extHeading");
  panel.innerHTML = `
    <div class="extBar">
      ${spark}<h2 id="extHeading">小愿 · 梦境创作台</h2>
      <span id="extRoom"></span>
      <button id="extExpand">展开对话</button>
      <button id="extClose">回到游戏　Esc</button>
    </div>
    <div class="extColumns">
      <section id="extChat">
        <div class="extRow"><strong id="extModelName"></strong>
          <button id="extClear">清空对话</button>
        </div>
        <div id="extScroll">
          <div id="extWelcome">
            <h3>今晚，想让校园发生什么？</h3>
            <p>单击场景，用魔法棒告诉我「这里」在哪儿。也可以直接说出愿望，我们一起把它变成现实。</p>
          </div>
          <div id="extHistory" role="log" aria-label="创作对话"></div>
          <div id="extSuggestions" aria-label="试试这些想法"></div>
        </div>
        <div id="extFeedback" role="status"></div>
        <div id="extComposer">
          <div id="extPlace" class="extRow" hidden>
            <select id="extBuilding" aria-label="目标建筑"></select>
            <select id="extFloor" aria-label="目标楼层"></select>
          </div>
          <textarea id="extText" aria-label="输入创作想法" aria-describedby="extSharing" maxlength="8000" rows="3"></textarea>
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
        <div class="extRow" id="extControls">
          <button id="extRollback"></button><button id="extDisable">停用玩法</button>
        </div>
        <div id="extEmpty">
          <svg viewBox="0 0 240 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round">
            <path d="M27 84L117 51L213 84L122 115Z" fill="#77efd810" opacity=".3"/>
            <path d="M27 68L117 35L213 68L122 99Z" fill="#77efd81a" opacity=".5"/>
            <path d="M27 52L117 19L213 52L122 83Z" fill="#77efd820"/>
            <path d="M73 35L167 68M74 67L166 36M122 83V115M27 52V84M213 52V84" stroke-dasharray="3 4" opacity=".55"/>
            <path d="M121 3Q124 23 142 27Q124 30 121 53Q118 30 101 27Q118 23 121 3Z" fill="currentColor"/>
          </svg>
          <h3>等待第一份草稿</h3>
          <p>草稿可以反复修改。只有你确认发布后，房间里的所有人才会看到变化。</p>
        </div>
        <div id="extDraft" hidden>
          <div class="extRow"><strong>草稿预览</strong><span id="extStats"></span></div>
          <h3 id="extTitle"></h3>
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
    #extEditor #extControls{justify-content:start;border-bottom:1px solid var(--rim);padding-bottom:14px}
    #extEditor #extDisable{color:#ffb497}
    #extEmpty{margin:auto;text-align:center;max-width:18em;padding:20px 4px}
    #extEmpty svg{width:min(100%,215px);color:#7dddc7;margin-bottom:12px}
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
  const opening = ["让校园下起星雨，十秒后给全队两个选择，天亮或继续做梦。",
    "从我脚下建一条 30 米的玻璃斜坡，升高 9 米，末端连一座草地浮岛。","在这里安排一位守夜人，给我们一个限时挑战。"];
  let socket, room, state, catalog, owner, draft, timer, pending, toastTimer;
  let modelName = "", ideas = opening;
  let selfId;
  const available = () => !!state && owner != null && owner === selfId;
  $("extHint").onclick = show;
  function expand() {
    panel.classList.remove("pointed");
    window.__dreamGuide?.hide();
    scroll.scrollTop = scroll.scrollHeight;
    text.focus();
  }
  $("extExpand").onclick = expand;
  function show(pointed) {
    if (!available() || panel.open) return;
    window.__dreamHost?.dismiss();
    const quick = pointed === true && mode.value === "chat" && !pending && !direct();
    panel.classList.toggle("pointed", quick);
    if (quick) window.__dreamGuide?.show();
    updateInput();
    window.__campusDesktop?.release();
    $("dfMenu").close();
    panel.showModal();
    scroll.scrollTop = scroll.scrollHeight;
    text.focus();
  }
  function leave() {
    window.__dreamGuide?.hide();
    panel.close();
    window.__gameMenu.resume();
  }
  function keydown(e) {
    if (e.key === "Escape" || e.code === "F2") {
      e.preventDefault();
      if (!e.repeat) leave();
    } else if (e.target === text && e.key === "Enter" && !e.shiftKey &&
               (mode.value !== "script" || e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (!e.repeat) submit();
    } else if (e.repeat && (e.key === "Enter" || e.code === "Space") && e.target !== text) {
      e.preventDefault();
    }
  }
  window.__roomStudio = {panel, available, show, keydown};
  $("extOpen").onclick = show;
  $("extClose").onclick = leave;
  panel.oncancel = e => { e.preventDefault(); leave(); };

  function line(kind, value) {
    const item = document.createElement("div");
    item.className = kind;
    item.textContent = value;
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
    const choices = chat ? ideas : mode.value === "local" ? ["首次进入时生成 5 名幸存者，全队探索 3 个房间。"] : [];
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
    const script = direct(), chat = !script && mode.value === "chat";
    $("extPlace").hidden = script || chat;
    $("extModelName").textContent = chat ? modelName : script ? "手动输入脚本" : "本地探索模板";
    $("extGenerate").textContent = chat ? "发送 ↑" : "生成预览";
    $("extKeys").textContent = mode.value === "script" ? "Ctrl / ⌘ + Enter 预览" : "Enter 发送 · Shift + Enter 换行";
    text.placeholder = chat && window.__dreamHost?.target ? "想让我对这里做什么？" : chat ? (draft ? "接着修改这份草稿，或先问问我的想法…" : "从一个想法开始，不必先选地点…") :
      script ? "粘贴 SDK 1 或 SDK 2 的 JSON 脚本…" : "描述幸存者人数与探索目标…";
    $("extSharing").textContent = chat ?
      "发送后，模型会收到本轮输入、近期对话、脚本、地图目录、所在区域、魔杖所指物体与区域信息、对局状态。请勿输入隐私信息。" :
      (modelName ? "" : "此连接未启用模型。") + "本次预览仅由游戏服务器处理。";
  }
  mode.onchange = () => { feedback.textContent = ""; updateInput(); prompts(); text.focus(); };
  text.oninput = () => {
    if (!pending) feedback.textContent = "";
    updateInput();
  };
  function resetDraft() {
    draft = null;
    $("extDraft").hidden = $("extApply").hidden = true;
    $("extEmpty").hidden = false;
    $("extScript").textContent = "";
    $("extSummary").replaceChildren();
    $("extClear").textContent = "清空对话";
  }
  function clearChat() {
    window.__dreamHost?.clear();
    resetDraft();
    timeline.replaceChildren();
    text.value = "";
    ideas = opening;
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
  function render() {
    window.__roomDream?.sync(state, socket);
    window.__dreamHost?.sync(available() ? state.instance : null);
    $("dreamRooms").hidden = !state;
    $("extOpen").hidden = $("extHint").hidden = !available();
    if (!available() && panel.open) panel.close();
    quest.hidden = !state?.version || state.sdk === "2" || !state.goal;
    marker.hidden = true;
    if (!state) return;
    const {version, previous, name, count, goal, visited, title} = state;
    $("extRoom").textContent = "#" + room + " · 游戏仍在继续";
    $("extVersion").textContent = version ? (state.finished ? "已结束" : "运行中") + " · v" + version : "未启用";
    $("extCurrent").textContent = !version ? "尚未发布玩法" : state.sdk === "2" ?
      title + (state.objective ? " · " + state.objective : "") :
      name + " · " + state.floor + " 层 · " + count + " 名 NPC" + (goal ? " · 探索 " + visited.length + "/" + goal : "");
    $("extDisable").hidden = !version;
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
  function controls(busy) {
    for (const el of panel.querySelectorAll("button:not(#extClose),select")) el.disabled = busy;
    text.readOnly = busy;
    prompts();
  }
  function finish(note) {
    clearTimeout(timer);
    pending = null;
    controls(false);
    feedback.textContent = note;
    updateInput();
  }
  function fail(note) {
    if (pending === "ext_chat") line("note", "这次没有生成回复，输入已保留。");
    finish(note);
  }
  function reset() {
    state = owner = room = null;
    modelName = "";
    clearChat();
    finish("");
    toast.hidden = true;
    render();
  }
  function send(cmd, value, question) {
    if (!available() || pending) return;
    if (!socket?.send(JSON.stringify([cmd, state.instance, state.revision, value]))) return finish("连接中断，请重试");
    pending = cmd;
    if (question) line("mine", question);
    controls(true);
    feedback.textContent = cmd === "ext_chat" ? modelName + " 正在构思…" :
      cmd === "ext_preview" ? "正在校验并模拟玩法…" : "正在更新…";
    // Chat can include one validation repair, with up to 40 seconds per request.
    timer = setTimeout(() => fail("响应超时，请检查房间状态"), cmd === "ext_chat" ? 90000 : 45000);
  }
  function submit() {
    if (!available() || pending) return;
    if (panel.classList.contains("pointed")) expand();
    if (direct()) {
      try {
        const script = JSON.parse(text.value.trim().replace(/^\x60{3}(?:json)?\s*([\s\S]*?)\s*\x60{3}$/i,"$1"));
        if (new TextEncoder().encode(JSON.stringify(script)).length > 7500)
          return finish("脚本过长，请缩短至 7500 字节内");
        send("ext_preview", {script}, "预览手动输入的脚本");
      } catch { finish("请检查 JSON 脚本格式"); }
      return;
    }
    const description = text.value.trim().replace(/\s+/g," ");
    const limit = mode.value === "chat" ? 1000 : 400;
    if (!description || Array.from(description).length > limit)
      return finish("请输入 1 至 " + limit + " 字的玩法描述");
    if (mode.value === "chat") {
      const target = window.__dreamHost?.target;
      send("ext_chat", target ? {text:description, target} : {text:description},
        target ? "✦ 指向 · " + target.label + "\n" + description : description);
    } else send("ext_preview", {text:description, building:building.value,
      floor:Number(floor.value), model:false}, description);
  }
  $("extGenerate").onclick = submit;
  $("extPublish").onclick = () => { if (draft) send("ext_publish", draft); };
  $("extRollback").onclick = () => send("ext_rollback", null);
  $("extDisable").onclick = () => send("ext_disable", null);
  $("extClear").onclick = () => send("ext_clear", null);

  const hooks = {"room.start":"玩法启用", "player.enter":"玩家加入", "player.leave":"玩家离开",
    "player.move":"玩家移动", "player.death":"玩家阵亡", "zone.enter":"进入房间",
    "zone.leave":"离开房间", "building.enter":"进入本层室内", "npc.spawn":"NPC 出现",
    "quest.complete":"探索完成", "timer":"计时结束", "player.choice":"玩家选择"};
  const lights = {normal:"日光", night:"夜色", sunset:"黄昏", dream:"梦境"};
  const effects = {clear:"晴空", stars:"星雨", snow:"飘雪", rain:"下雨", fireflies:"萤火虫"};
  function locationOf(item) {
    const place = item.building ? (catalog[item.building]?.name || item.building) + " " + item.floor + " 层" : "";
    return place + (item.zone ? " 第 " + item.zone + " 间" : "");
  }
  function describe(a) {
    switch (a.type) {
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
      case "timer.cancel": return "取消计时「" + a.timer + "」";
      case "npc.spawn": return locationOf(a) + " 出现 " + a.count + " 名" + (a.name || a.group || "待机幸存者");
      case "npc.remove": return "移除" + (a.group || "全部扩展 NPC");
      case "quest.create": return "全队探索 " + a.count + " 间";
      case "ui.broadcast": return "广播「" + a.text + "」";
      case "objective": return "目标「" + a.text + "」" + locationOf(a);
      case "finish": return "结局「" + a.text + "」";
      default: return a.type;
    }
  }
  function preview(token, summary, script) {
    draft = token;
    $("extEmpty").hidden = true;
    $("extDraft").hidden = $("extApply").hidden = false;
    $("extClear").textContent = "放弃草稿并清空对话";
    $("extStats").textContent = script.rules.length + " 条规则 · 最多 " + summary.count + " 名 NPC";
    $("extTitle").textContent = script.sdk === "2" ? script.title : locationOf(script);
    const options = new Map();
    for (const rule of script.rules) {
      for (const action of rule.actions) {
        if (action.type === "choices") for (const opt of action.options) options.set(opt.id, opt.text);
      }
    }
    const list = $("extSummary");
    list.replaceChildren();
    for (const rule of script.rules) {
      const item = document.createElement("li");
      const trigger = [rule.repeat ? "每次" : "首次", hooks[rule.when], locationOf(rule),
        rule.timer, options.get(rule.choice) || rule.choice].filter(Boolean).join(" ");
      const conditions = (rule.if || []).map(c => c.var + " " + c.op + " " + c.value);
      item.textContent = trigger + (conditions.length ? "，且 " + conditions.join("、") : "") +
        "\n" + rule.actions.map(a => "→ " + describe(a)).join("\n");
      list.append(item);
    }
    $("extScript").textContent = JSON.stringify(script, null, 2);
    $("extCode").open = false;
    $("extDraft").scrollTop = 0;
    $("extMigration").textContent = !state.version ? "仅在当前房间生效" :
      summary.preserve ? "发布后保留当前玩法进度" : "发布后将重新开始自定义玩法，保留玩家位置";
  }
  function receive(event) {
    if (typeof event.data !== "string" || !/^\["(?:room_|ext_|self)/.test(event.data)) return;
    const [cmd, id, a, b, c, detail] = JSON.parse(event.data);
    if (cmd === "self") { selfId = id; return; }
    if (cmd === "room_info") { reset(); room = id; return; }
    if (id !== room) return;
    if (cmd === "room_kicked") return reset();
    if (cmd === "room_members") {
      const wasOwner = available();
      owner = b;
      if (wasOwner && !available()) { clearChat(); finish(""); }
      render();
    }
    if (cmd === "ext_init") {
      window.__campusHands?.select("empty");
      state = a;
      catalog = b;
      building.replaceChildren(...Object.entries(b).map(([key, item]) => new Option(item.name,key)));
      selectPlace();
      modelName = c ? (detail === "deepseek-flash" ? "DeepSeek V4.1 Flash" : detail || "外部模型") : "";
      $("extAI").disabled = !modelName;
      mode.value = modelName ? "chat" : "local";
      clearChat();
      render();
    }
    if (cmd === "ext_error") fail(a);
    if (a === state?.revision && available()) {
      if (cmd === "ext_cleared" && pending === "ext_clear") {
        clearChat();
        finish("已清空，当前房间的玩法保持不变");
      }
      if (cmd === "ext_reply" && pending === "ext_chat") {
        text.value = "";
        line("answer", b);
        ideas = c;
        finish(draft ? "这次只讨论，草稿未改变" : "");
        if (panel.open) text.focus();
      }
      if (cmd === "ext_preview" && (pending === "ext_preview" || pending === "ext_chat")) {
        text.value = "";
        preview(b, c, detail);
        if (c.answer) line("answer", c.answer);
        else line("note", "脚本模拟通过，已生成草稿。");
        ideas = c.suggestions || [];
        finish("草稿已更新，可继续修改或确认发布");
        if (panel.open) text.focus();
      }
    }
    if (cmd === "ext_state" && a.instance === state?.instance) {
      const changed = state.revision !== a.revision;
      state = a;
      if (changed) {
        window.__dreamHost?.clear();
        resetDraft();
        selectPlace();
        if (available()) {
          if (pending !== "ext_publish") ideas = [];
          line("note", a.version ? "当前房间已切换至 v" + a.version : "已停用玩法，可回滚恢复");
          finish("");
        }
      }
      render();
      if (b.length) {
        clearTimeout(toastTimer);
        toast.textContent = b.join("　");
        toast.hidden = false;
        toastTimer = setTimeout(() => { toast.hidden = true; }, 4200);
      }
    }
  }
  function connect() {
    socket = window.__campusNet.connect("extensions");
    socket.onmessage = receive;
    socket.onclose = () => { reset(); setTimeout(connect, 120); };
  }
  connect();
})();
