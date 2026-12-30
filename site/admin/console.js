(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const views = { checking: $("viewChecking"), login: $("viewLogin"), change: $("viewChange"), panel: $("viewPanel") };
  let npcMax = 200, npcSchool, npcConfigs;
  const PERSONALITY_KEYS = ["sprinter", "stroller", "explorer", "jumper", "loafer"];
  const ZOMBIE_WEIGHT_KEYS = ["normal", "hopper", "tank", "runner"];
  const ZOMBIE_CFG_DEFAULT = {
    minAlive: 4, maxAlive: 32, perPlayer: 4, respawnS: 6, spawnMinDist: 25,
    hp: 80, walkSpeed: 1.8, chaseSpeed: 3.4, attackDamage: 6, attackInterval: 1, reward: 5,
    weights: { normal: 50, hopper: 20, tank: 15, runner: 15 },
  };
  const ZOMBIE_NUM_KEYS = ["minAlive", "maxAlive", "perPlayer", "respawnS", "spawnMinDist",
    "hp", "walkSpeed", "chaseSpeed", "attackDamage", "attackInterval", "reward"];

  function updateZombieWeightPercents() {
    let total = 0;
    const vals = {};
    for (const k of ZOMBIE_WEIGHT_KEYS) {
      const v = Math.max(0, Number($("zw_" + k).value) || 0);
      vals[k] = v;
      total += v;
    }
    for (const k of ZOMBIE_WEIGHT_KEYS) {
      $("zwp_" + k).textContent = total > 0 ? Math.round(vals[k] / total * 100) + "%" : "—";
    }
  }
  function fillZombieWeights(weights) {
    for (const k of ZOMBIE_WEIGHT_KEYS) {
      const v = weights && weights[k] != null ? weights[k] : ZOMBIE_CFG_DEFAULT.weights[k];
      $("zw_" + k).value = String(v);
      $("zwp_" + k).textContent = "";
    }
    updateZombieWeightPercents();
  }
  for (const k of ZOMBIE_WEIGHT_KEYS) {
    $("zw_" + k).addEventListener("input", updateZombieWeightPercents);
  }

  function updateWeightPercents() {
    let total = 0;
    const vals = {};
    for (const k of PERSONALITY_KEYS) {
      const v = Math.max(0, Number($("w_" + k).value) || 0);
      vals[k] = v;
      total += v;
    }
    for (const k of PERSONALITY_KEYS) {
      $("p_" + k).textContent = total > 0 ? Math.round(vals[k] / total * 100) + "%" : "—";
    }
  }

  function fillWeights(weights) {
    for (const k of PERSONALITY_KEYS) {
      const v = weights && weights[k] != null ? weights[k] : 0;
      $("w_" + k).value = String(v);
      $("p_" + k).textContent = "";
    }
    updateWeightPercents();
  }
  for (const k of PERSONALITY_KEYS) {
    $("w_" + k).addEventListener("input", updateWeightPercents);
  }

  const historyChart = window.createOnlineChart?.(api, showView);
  function showView(name) {
    if (name !== "panel") stopDashboard();
    for (const k of Object.keys(views)) views[k].classList.toggle("hidden", k !== name);
  }
  function setMsg(el, text, ok) {
    el.textContent = text || "";
    el.className = "msg " + (ok ? "ok" : "err");
  }

  async function api(method, path, body) {
    const epoch = session;
    const opts = { method, credentials: "same-origin", cache: "no-store", headers: {} };
    if (body !== undefined) {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    let res;
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),15000);
    try { res = await fetch(path, {...opts, signal:controller.signal}); }
    catch { return {status:0, data:{error:"网络异常，请重试"}}; }
    finally { clearTimeout(timeout); }
    let data = null;
    try { data = await res.json(); } catch (e) {}
    if (epoch !== session) return {status:0, data:{}};
    if (!views.panel.classList.contains("hidden")) {
      if (res.status === 401) showView("login");
      if (res.status === 403 && data?.error === "must_change_password") showView("change");
    }
    return { status: res.status, data: data || {} };
  }

  async function loadStatus() {
    const response = await api("GET", "/api/admin/status").catch(() => null);
    if (!response || !response.status || response.status >= 500) {
      showView("checking");
      $("viewChecking").textContent = "正在重新连接服务器…";
      window.setTimeout(loadStatus, 2000);
      return;
    }
    const { data } = response;
    npcMax = Number(data.npcMax) || 200;
    if (!data.loggedIn) { showView("login"); return; }
    if (data.mustChangePassword) { showView("change"); return; }
    showPanel(data);
  }

  function showPanel(status) {
    showView("panel");
    $("whoami").textContent = status.username || "管理员";
    npcConfigs = status.campusNpcs || {zhyz:{name:"珠海一中",count:status.npcCount,weights:status.npcWeights}};
    $("npcCount").max = String(npcMax);
    $("npcCampuses").replaceChildren(...Object.entries(npcConfigs).map(([key,cfg])=>{
      const b = button(cfg.name,()=>selectNpcCampus(key),"npcSchool");
      b.dataset.school = key;
      b.append(el("small",cfg.count+" 个 NPC"));
      return b;
    }));
    selectNpcCampus("zhyz");
    const teamMaxInput = $("teamMax");
    if (document.activeElement !== teamMaxInput) teamMaxInput.value = String(status.teamMax ?? 4);
    $("defenseMaxRooms").value = String(status.defenseMaxRooms ?? 5);
    $("defenseMaxRoomsMsg").textContent = "";
    const zc = status.zombieConfig || {};
    window.__zombieCfg = Object.assign({}, ZOMBIE_CFG_DEFAULT, zc, {
      weights: Object.assign({}, ZOMBIE_CFG_DEFAULT.weights, zc.weights || {}),
    });
    for (const k of ZOMBIE_NUM_KEYS) {
      const el = $("zp_" + k);
      if (el && document.activeElement !== el) el.value = String(window.__zombieCfg[k]);
    }
    fillZombieWeights(window.__zombieCfg.weights);

    startDashboard();
  }

  const modes = {rescue:"烈焰救援", dream:"造梦师", escape:"生化大逃亡", defense:"校园防线", free:"自由漫游", jiangshi:"僵尸模式"};
  const titles = {home:"全服总览", rooms:"房间管理", players:"在线玩家", chat:"聊天与公告", settings:"玩法设置"};
  const phases = {ready:"准备中", fight:"战斗中", countdown:"倒计时", break:"休整中", lost:"已结束"};
  const campus = $("campus"), mode = $("mode"), room = $("room"), search = $("search");
  let page, live, timer, session = 0, pending = false, chatRequest = 0, limit = 100, sending = false;
  let rooms = [], names = {}, synced = false;
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  function button(label, action, cls="link") {
    const b = el("button", label, cls);
    b.onclick = action;
    return b;
  }
  function detail(label, sub) {
    const box = el("div", label);
    if (sub) box.append(el("small", sub));
    return box;
  }
  function options(select, pairs) {
    const key = JSON.stringify(pairs);
    if (select.dataset.key === key) return;
    const value = select.value, first = select.options[0];
    select.replaceChildren(first, ...pairs.map(([id,name]) => new Option(name,id)));
    if (value && !pairs.some(([id]) => String(id) === value))
      select.add(new Option("已关闭 · #" + value, value));
    select.value = value;
    select.dataset.key = key;
  }
  options(mode,Object.entries(modes));
  const matches = item => (!campus.value || item.campus === campus.value) &&
    (!mode.value || item.mode === mode.value);
  const byRoom = item => matches(item) && (!room.value || String(item.roomId) === room.value);
  const found = (...parts) => parts.join(" ").toLowerCase().includes(search.value.trim().toLowerCase());
  function updateRooms() {
    options(room, rooms.filter(matches).map(r => [r.id, names[r.campus]+" · "+r.name+" #"+r.id]));
  }
  function openRoom(r, target) {
    campus.value = r.campus;
    mode.value = r.mode;
    updateRooms();
    room.value = String(r.id);
    navigate(target);
  }
  function table(id, headers, rows, empty) {
    const container = $(id);
    if (!rows.length) return container.replaceChildren(el("p",empty,"empty"));
    const grid = el("table"), head = grid.createTHead().insertRow(), body = grid.createTBody();
    headers.forEach(label => head.append(el("th",label)));
    for (const cells of rows) {
      const tr = body.insertRow();
      cells.forEach((item,i) => {
        const cell = tr.insertCell();
        cell.dataset.label = headers[i];
        cell.append(item);
      });
    }
    container.replaceChildren(grid);
  }
  const badge = r => el("span",modes[r.mode],"badge "+r.mode);
  function renderRooms(id, list) {
    table(id, ["房间","校园","模式","在线 / 上限","进度","操作"],list.map(r => {
      const actions = el("div",null,"actions");
      actions.append(button("成员",()=>openRoom(r,"players")), button("公告",()=>openRoom(r,"chat")));
      const state = r.system ? (r.count ? "进行中" : "待加入") : phases[r.phase] || r.phase;
      const wave = !r.system && r.wave > 0 ? "第 "+r.wave+" 波 · " : "";
      const meta = r.mode === "rescue" ? "操场器材库" : r.mode === "dream" ? "管理员专属" : r.mode === "free" ? (r.npcs ? r.npcAlive+" 个 NPC" : "") : wave+r.enemies+" 个敌人";
      return [
        detail(r.name,"#"+r.id+" · "+(r.system?"常驻":(r.visibility==="private"?"私有":"公开")+" · "+(r.owner||"等待房主"))),
        detail(names[r.campus],r.theme==="dusk"?"末日主题":""), badge(r), detail(r.count+" / "+r.max,r.loading ? r.loading+" 人加载中" : ""),
        detail(state,meta), actions
      ];
    }), id==="activeList" ? "当前没有玩家在线" : "没有符合条件的房间");
  }
  function renderHome() {
    $("pageTitle").textContent = campus.value ? names[campus.value]+" · 总览" : titles.home;
    const selected = rooms.filter(matches);
    $("summary").replaceChildren(...["",...Object.keys(modes)].map(key => {
      const list = selected.filter(r => (!key || r.mode===key) && r.count);
      const b = button("",()=>{mode.value=key;room.value="";navigate("players")},"stat "+(key||"total"));
      b.append(el("span",modes[key]||"真人在线"), el("strong",list.reduce((a,r)=>a+r.count,0)),
        el("small",list.length+" 个活跃房间"));
      return b;
    }));
    const counts = Object.fromEntries(Object.keys(names).map(k=>[k,0]));
    for (const p of live.players) counts[p.campus]++;
    const max = Math.max(1,...Object.values(counts));
    $("rank").replaceChildren(...Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([key,n])=>{
      const b = button("",()=>{campus.value=key;navigate("rooms")},"rankItem");
      const bar = el("i");
      bar.style.setProperty("--fill",n*100/max+"%");
      b.append(el("span",names[key]),bar,el("b",n));
      return b;
    }));
    renderRooms("activeList",selected.filter(r=>r.count));
  }
  function render() {
    if (!live) return;
    const used = rooms.filter(r=>!r.system && r.mode!=="dream").length;
    if (page==="settings") renderNpcCampuses();
    $("capacity").textContent = "全服合作房 "+used+" / "+live.defenseMaxRooms+" · 调整上限 →";
    if (page==="home") renderHome();
    if (page==="rooms") {
      const list = rooms.filter(r=>matches(r) && found(r.name,r.id,r.owner,names[r.campus]) && ({
        "":true, active:r.count>0, empty:!r.count, playing:r.phase==="fight", private:r.visibility==="private"
      })[$("occupancy").value]);
      $("roomCount").textContent = "房间列表 · "+list.length;
      renderRooms("roomList",list);
    }
    if (page==="players") {
      const players = live.players.filter(p=>byRoom(p) && found(p.name,p.id,p.room,p.area));
      $("playerCount").textContent = "在线玩家 · "+players.length;
      table("playerList",["玩家","校园","模式","房间","生命值","操作"],players.map(p=>[
        detail(p.name,"ID "+p.id+(p.owner?" · 房主":"")), detail(names[p.campus],p.campus==="zhyz"?p.area:""),
        badge(p),detail(p.room,"#"+p.roomId),String(Math.round(p.hp)),button("踢出",()=>kick(p),"link danger")
      ]),"当前范围没有在线玩家");
    }
    if (page==="chat") {
      const count = live.players.filter(byRoom).length;
      $("audience").textContent = targetLabel()+" · "+count+" 人在线";
      $("announceBtn").disabled = sending || !count || !synced;
    }
  }
  function targetLabel() {
    const r = rooms.find(x=>String(x.id)===room.value);
    if (room.value) return r ? [names[r.campus],modes[r.mode],r.name+" #"+r.id].join(" · ") : "已关闭 #"+room.value;
    return [names[campus.value],modes[mode.value]].filter(Boolean).join(" · ") || "全服";
  }
  function scope() {
    const result = {};
    if (campus.value) result.campus = campus.value;
    if (mode.value) result.mode = mode.value;
    if (room.value) result.roomId = Number(room.value);
    return result;
  }
  function confirmAction(title, preview, ok) {
    const dialog = $("confirmAction");
    $("confirmTitle").textContent = title;
    $("confirmPreview").textContent = preview;
    $("confirmOK").textContent = ok;
    dialog.returnValue = "";
    return new Promise(resolve => {
      dialog.onclose = () => resolve(dialog.returnValue==="ok");
      dialog.showModal();
    });
  }
  async function kick({id,roomId,name,room:label,campus,mode}) {
    if (!await confirmAction("确认踢出玩家？",names[campus]+" · "+modes[mode]+" · "+label+" #"+roomId+"\n"+name+"（ID "+id+"）将断开连接。","踢出")) return;
    const {data} = await api("POST","/api/admin/kick",{id,roomId,name});
    if (!data.ok) window.alert(data.error==="moved"?"该玩家已更名或换房，操作已取消。":"未能踢出，请刷新后确认玩家状态。");
    refresh();
  }
  $("announceBtn").onclick = async () => {
    const text = $("announceText").value.trim(), msg = $("announceMsg");
    if (!text) return setMsg(msg,"请填写公告内容");
    const audience = scope();
    if (!Object.keys(audience).length) audience.all = true;
    const preview = $("audience").textContent+"\n\n"+text;
    if (sending || !await confirmAction("向"+(audience.all?"全服":"选定范围")+"发送公告？",preview,"确认发送")) return;
    const epoch = session;
    sending = true;
    $("announceText").disabled = true;
    render();
    const {data} = await api("POST","/api/admin/announce",{text,audience});
    if (epoch!==session) return;
    sending = $("announceText").disabled = false;
    if (data.ok) {
      $("announceText").value = "";
      setMsg(msg,"已发送给 "+data.delivered+" 位玩家",true);
      loadChat();
    } else setMsg(msg,({no_players:"已无玩家在线",stale_room:"房间已关闭"})[data.error] || "发送结果未知，请检查消息记录。");
    render();
  };
  let lastChat;
  async function loadChat(reset=false) {
    const id = ++chatRequest;
    if (page!=="chat" || !live) return;
    if (reset) {
      lastChat = null;
      limit = 100;
      $("chatLog").replaceChildren();
      $("chatCount").textContent = "正在读取…";
      $("older").hidden = true;
    }
    const query = new URLSearchParams({...scope(),kind:$("kind").value,limit});
    const {data} = await api("GET","/api/admin/chat?"+query);
    if (id!==chatRequest || page!=="chat") return;
    if (!data.ok) { $("chatCount").textContent = "消息同步失败"; return; }
    $("chatCount").textContent = "最近 "+data.messages.length+" / "+data.total+" 条";
    $("older").hidden = data.messages.length>=data.total;
    const current = JSON.stringify(data.messages);
    if (lastChat===current) return;
    lastChat = current;
    const items = data.messages.reverse().map(m=>{
      const row = el("article"), info = el("div");
      const type = m.kind==="announce"?"公告":m.kind==="system"?"系统":m.scope==="near"?"附近":"房间";
      const target = [names[m.campus],modes[m.mode],m.roomId!=null?m.room+" #"+m.roomId:""].filter(Boolean);
      info.append(el("time",new Date(m.ts*1000).toLocaleString("zh-CN",{hour12:false})),
        el("b",type+" · "+(target.join(" / ") || (m.audience?.all?"全服":"未标注范围"))));
      row.append(info,el("p",(m.name?m.name+"　":"")+m.text));
      return row;
    });
    $("chatLog").replaceChildren(...(items.length?items:[el("p","当前范围暂无消息","empty")]));
  }
  $("older").onclick = () => {limit+=100;loadChat()};
  function chooseTab(name) {
    for (const b of document.querySelectorAll("[data-tab]")) {
      const active = b.dataset.tab===name;
      b.setAttribute("aria-pressed",String(active));
      $("tab"+b.dataset.tab).hidden = !active;
    }
  }
  for (const b of document.querySelectorAll("[data-tab]")) b.onclick=()=>chooseTab(b.dataset.tab);
  function navigate(next) {
    page = next;
    for (const b of document.querySelectorAll("[data-page]")) {
      const active = b.dataset.page===page;
      b.setAttribute("aria-current",active?"page":"false");
      $(b.dataset.page).hidden = !active;
    }
    $("pageTitle").textContent = titles[page];
    $("filters").hidden = page==="settings";
    mode.hidden = page==="home";
    if (mode.hidden) mode.value="";
    if (page==="settings" && campus.value && npcConfigs[campus.value]) selectNpcCampus(campus.value);
    room.hidden = !["players","chat"].includes(page);
    if (room.hidden) room.value="";
    search.hidden = !["players","rooms"].includes(page);
    search.placeholder = page==="players"?"搜索玩家、ID 或房间":"搜索房名、编号或房主";
    $("occupancy").hidden = page!=="rooms";
    $("kind").hidden = page!=="chat";
    for (const k of ["kind","search","occupancy"]) $(k).value="";
    window.scrollTo(0,0);
    updateFilters();
  }
  function updateFilters() {
    updateRooms();
    render();
    historyChart.stop();
    if (page==="home" && live) historyChart.load();
    $("announceMsg").textContent = "";
    loadChat(true);
  }
  for (const b of document.querySelectorAll("[data-page]")) b.onclick=()=>navigate(b.dataset.page);
  $("capacity").onclick=()=>{chooseTab("Defense");navigate("settings")};
  $("allRooms").onclick=()=>navigate("rooms");
  $("roomChat").onclick=()=>navigate("chat");
  $("resetFilters").onclick=()=>{campus.value=mode.value=room.value="";navigate(page)};
  campus.onchange=mode.onchange=()=>{room.value="";updateFilters()};
  room.onchange=$("kind").onchange=updateFilters;
  search.oninput=$("occupancy").onchange=render;
  async function refresh(manual=false) {
    if (pending || document.hidden || !timer) return;
    const epoch = session;
    pending = true;
    const {data} = await api("GET","/api/admin/players");
    if (epoch!==session) return;
    pending = false;
    synced = !!data.ok;
    $("syncStatus").classList.toggle("offline",!synced);
    if (!synced) {
      $("syncStatus").textContent = "连接中断 · 正在重试";
      render();
      return;
    }
    const changed = JSON.stringify(data)!==JSON.stringify(live);
    if (changed) {
      names = data.campuses;
      options(campus,Object.entries(names));
      const counts = new Map();
      for (const p of data.players) counts.set(p.roomId,(counts.get(p.roomId)||0)+1);
      rooms = data.rooms.map(r=>({...r,count:counts.get(r.id)||0})).sort((a,b)=>b.count-a.count);
      updateRooms();
      $("env").textContent = data.env==="test"?"测试服":"正式服";
      $("env").className = data.env;
    }
    const first = !live;
    live = data;
    $("syncStatus").textContent = "同步于 "+new Date().toLocaleTimeString("zh-CN",{hour12:false});
    if (changed || page==="chat" || manual) render();
    if (page==="home" && (manual||first)) historyChart.load();
    if (page==="chat") loadChat();
  }
  $("refresh").onclick=()=>refresh(true);
  function startDashboard() {
    clearInterval(timer);
    timer = setInterval(refresh,4000);
    chooseTab("Defense");
    navigate("home");
    refresh();
  }
  function stopDashboard() {
    clearInterval(timer);
    timer = live = null;
    pending = synced = sending = $("announceText").disabled = false;
    session++; chatRequest++;
    historyChart.stop();
    $("confirmAction").close();
    $("announceText").value = campus.value = "";
    lastChat = null;
    options(campus,[]);
    room.value = "";
    options(room,[]);
    $("syncStatus").textContent = "正在连接";
    $("env").textContent = "";
    rooms = [];
    for (const id of ["summary","rank","roomList","playerList","activeList","chatLog"]) $(id).replaceChildren();
  }
  document.addEventListener("visibilitychange",()=>{
    if (document.hidden) historyChart.stop();
    else if (timer) {
      if (page==="home" && live) historyChart.load();
      refresh();
    }
  });
  $("loginForm").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const username = $("loginUser").value.trim();
    const password = $("loginPass").value;
    setMsg($("loginMsg"), "登录中…", true);
    const { status, data } = await api("POST", "/api/admin/login", { username, password });
    if (data.ok) {
      setMsg($("loginMsg"), "", true);
      $("loginPass").value = "";
      if (data.mustChangePassword) showView("change");
      else loadStatus();
    } else {
      setMsg($("loginMsg"), status === 429 ? "尝试次数过多，请稍后再试" : "用户名或密码错误", false);
    }
  });

  $("changeForm").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const p1 = $("newPass").value, p2 = $("newPass2").value;
    if (p1.length < 6) { setMsg($("changeMsg"), "密码至少 6 位", false); return; }
    if (p1 !== p2) { setMsg($("changeMsg"), "两次输入的密码不一致", false); return; }
    const { data } = await api("POST", "/api/admin/change-password", { newPassword: p1 });
    if (data.ok) {
      setMsg($("changeMsg"), "密码已修改", true);
      $("newPass").value = ""; $("newPass2").value = "";
      showView("login");
      setMsg($("loginMsg"), "密码已修改，请用新密码登录", true);
    } else {
      setMsg($("changeMsg"), "修改失败：" + (data.error || ""), false);
    }
  });

  $("logoutBtn").addEventListener("click", async () => {
    const result = await api("POST", "/api/admin/logout", {}).catch(() => null);
    if (!result?.data.ok) {
      window.alert("退出失败，请稍后重试");
      return;
    }
    showView("login");
    setMsg($("loginMsg"), "已退出登录", true);
  });

  function renderNpcCampuses() {
    for (const b of $("npcCampuses").children) {
      const key = b.dataset.school;
      const selected = key === npcSchool;
      b.setAttribute("aria-pressed",String(selected));
      const r = rooms.find(r=>r.campus===key && r.mode==="free");
      b.querySelector("small").textContent = (r?.npcs ?? npcConfigs[key].count)+" 个 NPC";
      if (selected) {
        $("npcList").textContent = !r ? "" : r.count ?
          "当前 "+r.count+" 位玩家 · "+r.npcAlive+" 个 NPC 活动中" : "暂无玩家，NPC 已暂停";
      }
    }
  }
  function selectNpcCampus(key) {
    npcSchool = key;
    const config = npcConfigs[key];
    $("npcLabel").textContent = config.name+" · NPC 数量";
    $("npcWeightTitle").textContent = config.name+" · NPC 性格权重";
    $("npcCount").value = config.count;
    $("npcMsg").textContent = $("weightMsg").textContent = "";
    fillWeights(config.weights);
    renderNpcCampuses();
  }
  async function saveNpcs(path, body, buttonId, msgId) {
    const key = npcSchool, configs = npcConfigs;
    const b = $(buttonId);
    if (b.disabled) return;
    b.disabled = true;
    const {data} = await api("POST","/api/admin/"+path,{...body,campus:key});
    b.disabled = false;
    if (configs!==npcConfigs) return;
    if (data.ok) {
      Object.assign(configs[key],body);
      if (key===npcSchool) setMsg($(msgId),configs[key].name+"已保存",true);
      refresh();
    } else if (key===npcSchool) setMsg($(msgId),"未能保存，请刷新后重试");
  }
  $("npcApply").onclick = () => {
    const count = $("npcCount").valueAsNumber;
    if (!Number.isInteger(count) || count<0 || count>npcMax)
      return setMsg($("npcMsg"),"请输入 0–"+npcMax+" 之间的整数");
    saveNpcs("npc",{count},"npcApply","npcMsg");
  };

  $("teamMaxApply").addEventListener("click", async () => {
    const val = Number($("teamMax").value);
    if (!Number.isFinite(val) || val < 2 || val > 40 || Math.round(val) !== val) {
      setMsg($("teamMaxMsg"), "请输入 2~40 的整数", false);
      return;
    }
    const { data } = await api("POST", "/api/admin/team-max", { teamMax: val });
    if (data.ok) {
      setMsg($("teamMaxMsg"), "已设置队伍上限：" + data.teamMax + " 人", true);
      $("teamMax").value = String(data.teamMax);
    } else setMsg($("teamMaxMsg"), "设置失败：" + (data.error || ""), false);
  });

  $("defenseLimitForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const field = $("defenseMaxRooms"), apply = $("defenseMaxRoomsApply"), feedback = $("defenseMaxRoomsMsg");
    if (apply.disabled) return;
    const value = field.valueAsNumber;
    if (!Number.isInteger(value) || value < 1 || value > 64) {
      setMsg(feedback, "请输入 1 到 64 之间的整数。", false);
      field.focus();
      return;
    }
    field.disabled = apply.disabled = true;
    setMsg(feedback, "正在保存…", true);
    try {
      const {status, data} = await api("POST", "/api/admin/defense-max-rooms", {defenseMaxRooms: value});
      if (status === 401) return showView("login");
      if (status === 403 && data.error === "must_change_password") return showView("change");
      if (!data.ok) return setMsg(feedback, "保存失败，请检查房间上限后重试。", false);
      field.value = String(data.defenseMaxRooms);
      refresh();
      setMsg(feedback, "房间上限已设为 " + data.defenseMaxRooms + " 间。", true);
    } catch {
      setMsg(feedback, "连接服务器失败，请稍后重试。", false);
    } finally {
      field.disabled = apply.disabled = false;
    }
  });

  $("zombieApply").addEventListener("click", async () => {
    const cfg = Object.assign({}, window.__zombieCfg || ZOMBIE_CFG_DEFAULT);
    for (const k of ZOMBIE_NUM_KEYS) cfg[k] = Number($("zp_" + k).value);
    const { data } = await api("POST", "/api/admin/zombie-config", { config: cfg });
    if (data.ok) {
      window.__zombieCfg = data.zombieConfig;
      setMsg($("zombieMsg"), "已保存僵尸模式参数", true);
      for (const k of ZOMBIE_NUM_KEYS) {
        const el = $("zp_" + k);
        if (el) el.value = String(window.__zombieCfg[k]);
      }

    } else setMsg($("zombieMsg"), "保存失败：" + (data.error || ""), false);
  });

  $("zombieWeightApply").addEventListener("click", async () => {
    const cfg = Object.assign({}, window.__zombieCfg || ZOMBIE_CFG_DEFAULT, { weights: {} });
    for (const k of ZOMBIE_WEIGHT_KEYS) cfg.weights[k] = Number($("zw_" + k).value);
    const { data } = await api("POST", "/api/admin/zombie-config", { config: cfg });
    if (data.ok) {
      window.__zombieCfg = data.zombieConfig;
      setMsg($("zombieWeightMsg"), "已保存僵尸类型分布", true);
    } else setMsg($("zombieWeightMsg"), "保存失败：" + (data.error || ""), false);
  });

  $("zombieWeightHelpBtn").addEventListener("click", () => {
    const help = $("zombieWeightHelp");
    const show = help.classList.toggle("hidden") === false;
    $("zombieWeightHelpBtn").textContent = show ? "收起说明" : "类型说明";
  });

  $("weightHelpBtn").addEventListener("click", () => {
    const help = $("weightHelp");
    const show = help.classList.toggle("hidden") === false;
    $("weightHelpBtn").textContent = show ? "收起说明" : "性格说明";
  });

  $("weightApply").addEventListener("click", async () => {
    const weights = {};
    for (const k of PERSONALITY_KEYS) {
      const v = $("w_" + k).valueAsNumber;
      if (!Number.isInteger(v) || v<0 || v>1000)
        return setMsg($("weightMsg"),"权重应为 0–1000 之间的整数");
      weights[k] = v;
    }
    if (!Object.values(weights).some(Boolean)) return setMsg($("weightMsg"),"权重总和必须大于 0");
    await saveNpcs("npc-weights",{weights},"weightApply","weightMsg");
  });


  loadStatus();
})();
