// Loaded with the co-op pack, before join. Only fixed UI components render server data.
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const editor = document.createElement("details");
  editor.id = "extEditor";
  editor.hidden = true;
  editor.innerHTML = `
    <summary>房主创作台 <span id="extVersion"></span></summary>
    <div id="extCurrent"></div>
    <div class="extRow">
      <select id="extBuilding" aria-label="目标建筑"></select>
      <select id="extFloor" aria-label="目标楼层"></select>
    </div>
    <label for="extText">描述探索任务，或粘贴 SDK 1 脚本</label>
    <textarea id="extText" rows="3" maxlength="6000">首次进入时生成 5 名幸存者，全队探索 3 个房间。</textarea>
    <label id="extModelLabel" hidden><input type="checkbox" id="extModel" aria-describedby="extSharing">
      使用 <b id="extModelName"></b></label>
    <div id="extSharing" hidden>生成时会向模型发送描述、当前脚本、所选地点、建筑目录与示例。请勿填写隐私信息。</div>
    <div class="extRow"><span id="extEngine">本地探索模板</span>
      <button id="extGenerate">生成预览</button></div>
    <div id="extDraft" hidden>
      <b id="extTitle"></b><div id="extSummary"></div>
      <details><summary>查看脚本</summary><pre id="extScript"></pre></details>
      <button id="extPublish">确认发布到当前房间</button>
    </div>
    <div id="extFeedback" role="status"></div>
    <button id="extLocal" hidden>切换到本地模板</button>
    <div class="extRow"><button id="extRollback"></button><button id="extDisable">停用玩法</button></div>`;
  $("dfMemberCount").before(editor);
  $("df").insertAdjacentHTML("beforeend", `
    <div id="extQuest" hidden><b></b><span></span><div><i></i></div></div>
    <div id="extToast" role="status" hidden></div>
    <div id="extMarker" hidden>◇</div>`);
  const style = document.createElement("style");
  style.textContent = `
    #extEditor{margin:14px 0;padding:10px 12px;border:1px solid #84f7e14a;border-radius:6px;
      background:#0a1b28ad;color:#b8d0da;font:500 13px/1.55 system-ui}
    #extEditor summary{cursor:pointer;color:#84f7e1;font-weight:700;font-size:15px}
    #extVersion{float:right;font-size:12px;color:#ffca72}
    #extCurrent:not(:empty){margin:8px 0;color:#fff}
    #extEditor .extRow{display:flex;align-items:center;gap:8px;margin:10px 0}
    #extEditor :is(textarea,select){color:white;background:#142f42;border:1px solid #aaceda59;
      border-radius:4px;padding:7px;font:inherit;box-sizing:border-box}
    #extEditor select{flex:auto;min-width:0}
    #extEditor textarea{width:100%;resize:vertical;margin-top:4px;display:block}
    #extModelLabel:not([hidden]){display:block;margin-top:8px;cursor:pointer;overflow-wrap:anywhere}
    #extModel{margin:0 3px 0 0;accent-color:#84f7e1;vertical-align:middle}
    #extModelName{color:#84f7e1}
    #extSharing{color:#bed0df;font-size:12px;margin-top:4px}
    #extEngine{overflow-wrap:anywhere}
    #extEditor :focus-visible{outline:2px solid #84f7e1;outline-offset:2px}
    #dfMenu #dfRoster #extEditor button{padding:7px 10px;font-size:13px}
    #dfMenu #dfRoster #extGenerate,#dfMenu #dfRoster #extPublish{background:#84f7e1;color:#09232a}
    #dfMenu #dfRoster #extPublish{width:100%;justify-content:center;margin-top:9px;background:#ffca72}
    #dfMenu #dfRoster #extDisable{color:#ffbaa0}
    #extDraft{padding:10px;background:#163a43;border-radius:5px;color:#eafaf9}
    #extDraft summary{font-size:12px;margin-top:7px}
    #extDraft pre{max-height:160px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}
    #extFeedback{color:#ffca72;overflow-wrap:anywhere}
    #extQuest,#extToast{background:var(--dfPanel);border-left:3px solid var(--dfMint);
      padding:9px 14px;border-radius:4px;overflow-wrap:anywhere;box-shadow:0 4px 16px #06111938}
    body.mode-defense:has(#extQuest:not([hidden])){--dfFeedTop:196px}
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
  const building = $("extBuilding"), floor = $("extFloor"), text = $("extText"), model = $("extModel");
  const feedback = $("extFeedback"), quest = $("extQuest"), marker = $("extMarker"), toast = $("extToast");
  let socket, room, state, catalog, owner, draft, timer, pending, toastTimer;
  let modelName = "";

  function invalidate() {
    draft = null;
    $("extDraft").hidden = true;
    $("extLocal").hidden = true;
    feedback.textContent = "";
  }
  function isScript() {
    return /^(?:\{|\[|```)/.test(text.value.trimStart());
  }
  function updateEngine() {
    invalidate();
    const direct = isScript();
    if (direct || !modelName) model.checked = false;
    $("extModelLabel").hidden = direct || !modelName;
    $("extSharing").hidden = !model.checked;
    $("extEngine").textContent = direct ? "SDK 1 校验 · 不调用模型" : model.checked ? modelName : "本地探索模板";
  }
  function floors(selected) {
    floor.replaceChildren(...Object.entries(catalog[building.value].floors).map(([id, count]) =>
      new Option(id + " 层 · " + count + " 间", id)));
    if (selected) floor.value = selected;
    invalidate();
  }
  function render() {
    editor.hidden = !state || owner == null || owner !== window.__defense.self;
    quest.hidden = !state?.version || !state.goal;
    marker.hidden = true;
    if (!state) return;
    const {version, previous, name, count, goal, visited, title} = state;
    $("extVersion").textContent = version ? "运行中 · v" + version : "未启用";
    $("extCurrent").textContent = version ? name + " · " + state.floor + " 层　" + count + " 名 NPC" : "";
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
  function finish(note) {
    clearTimeout(timer);
    pending = null;
    for (const el of editor.querySelectorAll("button,textarea,select,input")) el.disabled = false;
    feedback.textContent = note;
  }
  function fail(note) {
    $("extLocal").hidden = pending !== "ext_preview" || !model.checked;
    finish(note);
  }
  function reset() {
    state = owner = room = null;
    invalidate();
    finish("");
    toast.hidden = true;
    editor.open = false;
    modelName = "";
    model.checked = false;
    text.value = text.defaultValue;
    render();
  }
  function send(cmd, value) {
    if (!state || pending) return;
    if (!socket?.send(JSON.stringify([cmd, state.instance, state.revision, value]))) return finish("连接中断，请重试");
    pending = cmd;
    for (const el of editor.querySelectorAll("button,textarea,select,input")) el.disabled = true;
    feedback.textContent = cmd !== "ext_preview" ? "正在更新房间…" :
      value.model ? modelName + " 正在生成玩法…" : "正在校验并模拟探索…";
    timer = setTimeout(() => fail("响应超时，请检查房间状态"), 22000);
  }
  building.onchange = () => floors();
  floor.onchange = invalidate;
  model.onchange = text.oninput = updateEngine;
  $("extLocal").onclick = () => {
    model.checked = false;
    updateEngine();
    $("extGenerate").focus();
  };
  $("extGenerate").onclick = () => {
    updateEngine();
    if (isScript()) {
      try {
        const script = JSON.parse(text.value.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i,"$1"));
        if (new TextEncoder().encode(JSON.stringify(script)).length > 7500)
          return finish("脚本过长，请缩短至 7500 字节内");
        send("ext_preview", {script});
      } catch { finish("请检查 JSON 脚本格式"); }
      return;
    }
    const description = text.value.trim().replace(/\s+/g," ");
    if (!description || Array.from(description).length > 400)
      return finish("请输入 1 至 400 字的玩法描述");
    send("ext_preview", {text:description, building:building.value,
      floor:Number(floor.value), model:model.checked});
  };
  $("extPublish").onclick = () => { if (draft) send("ext_publish", draft); };
  $("extRollback").onclick = () => send("ext_rollback", null);
  $("extDisable").onclick = () => send("ext_disable", null);

  const hooks = {"room.start":"玩法启用", "player.enter":"玩家加入", "player.leave":"玩家离开",
    "player.move":"玩家移动", "player.death":"玩家阵亡", "zone.enter":"进入房间",
    "zone.leave":"离开房间", "building.enter":"进入本层室内", "npc.spawn":"NPC 出现",
    "quest.complete":"探索完成"};
  function describe(rule) {
    const label = hooks[rule.when] + (rule.zone ? " #" + rule.zone : "");
    const actions = rule.actions.map(action => {
      if (action.type === "npc.spawn") return "生成 " + action.count + " 名待机幸存者";
      if (action.type === "npc.remove") return "移除全部扩展 NPC";
      if (action.type === "quest.create") return "全队探索 " + action.count + " 间";
      return "广播「" + action.text + "」";
    });
    return label + " → " + actions.join("，");
  }
  function receive(event) {
    if (typeof event.data !== "string" || !/^\["(?:room_|ext_)/.test(event.data)) return;
    const [cmd, id, a, b, c, detail] = JSON.parse(event.data);
    if (cmd === "room_info") { reset(); room = id; return; }
    if (id !== room) return;
    if (cmd === "room_kicked") return reset();
    if (cmd === "room_members") { owner = b; render(); }
    if (cmd === "ext_init") {
      state = a;
      catalog = b;
      building.replaceChildren(...Object.entries(b).map(([key, item]) => new Option(item.name,key)));
      building.value = state.building || "27";
      floors(state.floor);
      modelName = c ? (detail === "deepseek-flash" ? "DeepSeek V4.1 Flash" : detail || "外部模型") : "";
      $("extModelName").textContent = modelName;
      model.checked = false;
      updateEngine();
      render();
    }
    if (cmd === "ext_error") fail(a);
    if (cmd === "ext_preview" && a === state?.revision && pending === cmd) {
      const script = detail;
      draft = b;
      $("extTitle").textContent = c.name + " · " + c.floor + " 层 · 每条规则限触发一次";
      const summary = $("extSummary");
      summary.replaceChildren();
      for (const rule of script.rules) {
        const line = document.createElement("div");
        line.textContent = describe(rule);
        summary.append(line);
      }
      if (state.version) summary.append(c.preserve ? "保留当前探索记录。" : "将重置扩展实体和任务进度。");
      $("extScript").textContent = JSON.stringify(script, null, 2);
      $("extDraft").hidden = false;
      finish("模拟通过，等待房主确认");
      $("extPublish").scrollIntoView({block:"nearest"});
    }
    if (cmd === "ext_state" && a.instance === state?.instance) {
      if (state.revision !== a.revision) {
        invalidate();
        if (a.version) { building.value = a.building; floors(a.floor); }
        finish(a.version ? "已切换至 v" + a.version : "已停用，可回滚恢复");
      }
      state = a;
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
