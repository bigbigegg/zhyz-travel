// Defense (2, 3) and Dream (4) share room reservations, not their game modules.
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const modal = $("modeSelectModal"), modes = modal.querySelector(".mode-card");
  const promo = $("dfPromo"), promoGo = $("promoGo"), promoEscape = $("promoEscape"), promoCopy = $("promoCopy"), promoLink = $("promoLink"), promoResult = $("promoResult");
  const lobby = $("defenseLobby"), list = $("roomList"), message = $("roomMessage");
  const enter = $("modeEnter"), name = $("roomName"), create = $("roomCreate");
  const dreamCard = $("dreamMode"), promoDream = $("promoDream");
  const coopCards = [...modes.querySelectorAll('[data-room="2"],[data-room="3"]')];
  const descriptions = coopCards.map(card => card.querySelector(".mode-desc").textContent);
  const search = $("campusSearch"), choices = $("campusChoice"), submit = create.querySelector("button[type=submit]");
  const deploy = window.__DEPLOY_CONFIG__ || {};
  $("modeVersion").textContent = (deploy.env === "test" ? "测试服 · " : "") + "版本 " + (deploy.version || "开发版");
  const campuses = deploy.campuses;
  const topScore = Math.max(...Object.values(campuses).map(m => m.score || 0));
  const spritePosition = {zhyz:"left",sysu:"right"};
  const cards = Object.entries(campuses).map(([id,map],index) => {
    const label = document.createElement("label"), radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "campus";
    radio.value = id;
    radio.checked = index === 0;
    const preview = map.preview || "/maps/lineup-2126.webp";
    label.style.setProperty("--preview", 'url("' + preview + '")');
    label.style.setProperty("--pos", spritePosition[id] || "center");
    if (spritePosition[id]) label.style.setProperty("--size","300% auto");
    label.title = [map.full || map.name, map.review].filter(Boolean).join(" · ");
    if (map.score) {
      const badge = document.createElement("div");
      badge.className = "mapScore";
      badge.textContent = map.score.toFixed(1);
      badge.setAttribute("aria-label", "地图评分 " + badge.textContent + " 分");
      if (map.score === topScore) {
        const pick = document.createElement("b");
        pick.textContent = "推荐";
        badge.append(pick);
      }
      label.append(badge);
    }
    const tag = document.createElement("i"), school = document.createElement("strong");
    const home = document.createElement("span"), tip = document.createElement("small");
    school.textContent = map.name;
    home.textContent = map.home;
    label.append(radio, tag, school, home, tip);
    choices.append(label);
    return {label, radio, tag, tip, map, keywords:[map.city,map.full,map.name,id].join(" ").toLowerCase()};
  });
  const trip = $("tripPage"), tripGrid = $("tripGrid"), tripSearch = $("tripSearch");
  const roomNumber = (index,mode) => (index ? 100 + index * 2 : 0) + mode;
  const tripCards = cards.map(({label,radio,map,keywords},index) => {
    const tile = document.createElement("label"), input = radio.cloneNode();
    tile.style.cssText = label.style.cssText;
    tile.title = label.title;
    input.name = "destination";
    input.checked = !index;
    const photo = document.createElement("div"), title = document.createElement("strong"), info = document.createElement("small");
    photo.className = "photo";
    title.textContent = map.name;
    tile.append(input,photo,title,info);
    const badge = label.querySelector(".mapScore");
    if (badge) tile.append(badge.cloneNode(true));
    tripGrid.append(tile);
    return {tile,input,info,index,id:radio.value,map,keywords};
  });
  const tripChoice = () => tripCards.find(t => !t.tile.hidden && t.input.checked);
  let publicRooms = new Map();
  function drawTrip() {
    if (trip.hidden) return;
    const target = tripChoice();
    for (const card of tripCards) {
      const room = publicRooms.get(roomNumber(card.index,selected));
      card.info.textContent = card.map.city + (room ? " · " + room.online + "人" : "") +
        (assets ? " · "+mb(campusBytes(card.id)).replace(" ","") : "");
    }
    $("tripEmpty").hidden = !!target;
    $("tripReview").replaceChildren();
    enter.disabled = !target;
    enter.textContent = selected ? "出发打僵尸　→" : "出发漫游　→";
    if (!target) return;
    const {id,map,index} = target;
    const b = document.createElement("b");
    const room = publicRooms.get(roomNumber(index,selected));
    if (room?.max && room.online >= room.max && current?.[1] !== room.id) {
      enter.disabled = true;
      enter.textContent = "校园已满";
    }
    b.textContent = map.name + " · " + (id === "zju" ? "大型场景，首次进入较慢" : !index && !selected ? "可找金币、偶遇散步同学" : map.home);
    $("tripReview").append(b,map.review+" ",credit(id,true));
  }
  function filterTrip() {
    const term = tripSearch.value.trim().toLowerCase();
    for (const card of tripCards) card.tile.hidden = !card.keywords.includes(term);
    const first = tripCards.find(c => !c.tile.hidden);
    if (first && !tripChoice()) first.input.checked = true;
    tripGrid.scrollTop = 0;
    drawTrip();
  }
  function chooseTrip(mode, initial) {
    selected = mode;
    promo.hidden = lobby.hidden = modes.hidden = true;
    trip.hidden = modal.hidden = false;
    trip.dataset.mode = mode;
    modal.setAttribute("aria-labelledby","tripTitle");
    $("tripLead").textContent = mode ? "挥剑打怪，和同学一起守校园！" : "挑一所校园，和朋友一起逛逛。";
    for (const tab of $("tripTabs").children) tab.setAttribute("aria-pressed",String(+tab.dataset.trip === mode));
    if (initial) {
      tripSearch.value = "";
      initial.input.checked = true;
      filterTrip();
      initial.tile.scrollIntoView({block:"nearest"});
    } else drawTrip();
    clearInterval(reload);
    reload = setInterval(() => { if(!document.hidden) refresh(); },6000);
    refresh();
  }
  for (const tab of $("tripTabs").children) tab.onclick = () => chooseTrip(+tab.dataset.trip);
  tripGrid.onchange = drawTrip;
  tripSearch.oninput = filterTrip;
  $("tripBack").onclick = () => { open(); modes.querySelector(".selected")?.focus({preventScroll:true}); };
  const chosenCampus = () => choices.querySelector("input:checked")?.value;
  function credit(id,full=false){
    const {name:title,repo}=campuses[id];
    const link=document.createElement("a");
    link.href="https://github.com/"+repo;link.target="_blank";link.rel="noopener noreferrer";
    link.textContent=(full?repo:title)+" ↗";link.title="感谢 "+repo+" 提供校园地图";
    return link;
  }
  for(const nav of document.querySelectorAll(".mapThanks")){
    nav.append("地图鸣谢",...Object.keys(campuses).map(id=>credit(id)));
  }
  const assets = deploy.assets;
  const mb = bytes => (bytes / 1e6).toFixed(1) + " MB";
  const campusBytes = id => assets.maps?.[id] ? assets.base - assets.models.campus + assets.maps[id].bytes : assets.base;
  const baseBytes = () => campusBytes(document.body.dataset.campus) + (window.__campusTheme?.bytes || 0);
  function showSizes() {
    if (!assets) return;
    const sizes = $("packSizes");
    sizes.querySelector('[data-size="base"]').textContent = mb(assets.base);
    sizes.querySelector('[data-size="extra"]').textContent = "+" + mb(assets.extra);
    sizes.querySelector('[data-size="total"]').textContent = mb(assets.base + assets.extra);
    sizes.hidden = false;
    for (const label of modal.querySelectorAll("[data-pack-info]")) {
      const themeBytes = lobby.contains(label) && $("roomTheme").value === "dusk" ? window.__campusTheme.packSize : 0;
      label.textContent = "完整包约 " + mb(campusBytes(lobby.contains(label) ? chosenCampus() : "zhyz") + themeBytes + assets.extra) + " · 含合作战斗包 " + mb(assets.extra);
      label.hidden = false;
    }
  }
  function selectCampus() {
    if (selected === 4) return;
    const id = chosenCampus(), map = campuses[id];
    $("missionRoutes").textContent = !map ? "" : selected === 3 ? "出生点　" + map.home + "　·　买枪 / 补弹" :
      "进攻方向　" + map.gates.join(" / ");
    const review = $("campusReview");
    review.hidden = !map?.review;
    if (map?.review) {
      const title = document.createElement("b");
      title.textContent = "地图评测 " + map.score.toFixed(1) + " / 10";
      title.title = "综合校园完整度、场景细节与空间可探索性";
      review.replaceChildren(title, map.review);
    }
    const classicOnly = id !== "zhyz";
    if (classicOnly) $("roomTheme").value = "classic";
    $("roomTheme").options[1].disabled = classicOnly;
    $("roomTheme").closest("label").style.display = classicOnly ? "none" : "";
    showSizes();
    lobby.querySelector("[data-pack-info]").hidden = !map || !assets;
  }
  function filterMaps() {
    const term = search.value.trim().toLowerCase();
    for (const card of cards) {
      card.label.hidden = !card.keywords.includes(term);
      if (card.label.hidden) card.radio.checked = false;
    }
    const first = cards.find(card => !card.label.hidden);
    if (first && !chosenCampus()) first.radio.checked = true;
    $("campusEmpty").hidden = !!first;
    choices.hidden = !first;
    choices.scrollTop = 0;
    selectCampus();
    paint();
  }
  function updateMission() {
    const escape = selected === 3, dream = selected === 4;
    lobby.classList.toggle("dreamLobby", dream);
    $("dreamSetup").hidden = !dream;
    $("roomBack").textContent = dream && current?.[2] === "dream" ? "‹　返回梦境" : "‹　返回";
    $("joinTitle").textContent = dream ? "加入梦境" : "加入房间";
    $("roomPublicLabel").textContent = dream ? "允许其他管理员加入" : "允许他人加入";
    $("roomTip").textContent = dream ? "仅管理员可进入 · 每个房间独立运行" : "双按 Esc 管理房间　·　空房保留 10 分钟";
    name.placeholder = dream ? "为梦境取名（可选）" : "房间名称（可选）";
    submit.textContent = dream ? "创建梦境" : "创建并进入";
    const emphasis = document.createElement("em");
    emphasis.textContent = dream ? "梦师" : escape ? "大逃亡" : "2126";
    $("lobbyTitle").replaceChildren(dream ? "造" : escape ? "生化" : "校园防线 ", emphasis);
    $("lobbyTeam").textContent = dream ? "管理员专属　/　1 – 10 人" : (escape ? "限时生存" : "合作防守") + "　/　1 – 6 人";
    $("escapeRules").hidden = !escape;
    if (dream) return;
    for (const {map,tag,tip} of cards) {
      tag.textContent = escape ? map.city + " · 生存" : map.city + " · " + map.tag;
      tip.textContent = escape ? "出生点 · 武器与补给" : map.hint;
    }
    selectCampus();
  }
  create.addEventListener("change", selectCampus);
  search.addEventListener("input", filterMaps);

  const roomParam = new URLSearchParams(location.search).get("room");
  const query = Number(roomParam);
  const invite = Number.isInteger(query) && query >= 100000 && query <= 999999 ? query : null;
  const coarse = matchMedia("(pointer:coarse)");
  const supported = () => innerWidth > innerHeight && !coarse.matches &&
    !document.body.classList.contains("touchMode") &&
    !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) &&
    !(navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const restricted = "请在电脑上横屏进入合作模式。";
  const access=$("roomPublic");
  access.checked=true;
  let canCreateAI = false;
  let limit=5, dreamLimit=10;
  const errors = {
    admin_required:"造梦师仅限管理员进入。请先在 /admin 登录，再刷新本页。",
    private:"这是私有房间，房主公开后才可加入。",kicked:"房主已将你移出房间，请选择其他房间。",
    full:"房间已满，请换一个房间。", bad_room:"原房间已关闭，请重新选择。",
    not_found:"房间已关闭，请重新选择。", invalid_name:"名称限 14 个汉字、字母、数字或下划线。",
    slow:"创建过于频繁，请稍后再试。", limit:"房间已达上限，请加入现有房间。",
    disabled:"当前服务器未开放行动房间。", timeout:"暂时连不上服务器，请重试。"
  };
  const phases = {countdown:"即将来袭", ready:"准备中", fight:"战斗中", break:"布防中", lost:"已结束"};
  let selected = invite ? 2 : roomParam === null ? 3 : [1,2,3,4].includes(query) ? query : 0;
  let resolveInvite = !!invite, resumeInvite = false;
  const modeFor = room => room.modeId === "dream" ? 4 : room.escape === true ? 3 : 2;
  const activeMode = () => window.__campusDream ? 4 : document.body.dataset.escape === "1" ? 3 : 2;
  const roomCount = () => rooms.filter(r => (r.modeId === "dream") === (selected === 4)).length;
  const roomLimit = () => selected === 4 ? dreamLimit : limit;
  const canEnter = () => selected === 4 ? canCreateAI : supported();
  function setEscape(enabled) {
    if (enabled) document.body.dataset.escape = "1";
    else delete document.body.dataset.escape;
  }
  let rooms = [], pending, connection, started = false, current = null, reload, sequence = 0;
  const say = (text, error = false) => {
    message.classList.toggle("error", error);
    message.textContent = text;
  };
  function paint() {
    const allowed = supported();
    $("dreamLogin").hidden = selected !== 4 || canCreateAI || lobby.hidden;
    const crew = publicRooms.get(20);
    const full = crew?.online >= 6 && current?.[1] !== 20;
    $("rescueEnter").disabled = !allowed || full;
    $("rescueEnter").querySelector("b").textContent = !allowed ? "电脑横屏" :
      full ? "小队已满" : (crew?.online || 0) + "/6　加入 →";
    if (!promo.hidden) {
      promoEscape.disabled = promoGo.disabled = !allowed;
      promoCopy.hidden = allowed;
      if (allowed) {
        promoLink.hidden = true;
        promoResult.textContent = "";
      }
    }
    coopCards.forEach((card, i) => {
      card.disabled = !allowed;
      card.querySelector(".mode-desc").textContent = allowed ? descriptions[i] : restricted;
    });
    modes.querySelectorAll(".mode-opt").forEach(b => b.classList.toggle("selected", +b.dataset.room === selected));
    drawTrip();
    $("roomBack").disabled = !!pending;
    search.disabled = !!pending;
    name.disabled = access.disabled = $("roomTheme").disabled = !!pending || !!resolveInvite || !canEnter() || roomCount() >= roomLimit();
    submit.disabled = name.disabled || (selected !== 4 && !chosenCampus());
    for (const {label,radio} of cards) radio.disabled = name.disabled || label.hidden;
    $("roomRefresh").disabled = !!pending;
    for (const button of list.querySelectorAll("button")) {
      button.disabled = !!pending || !canEnter() || button.dataset.full === "yes";
    }
    const blocked = current?.[2] === "defense" && !allowed;
    $("roomOrientation").hidden = !blocked;
    if (blocked) window.__campusDesktop?.release();
    if (!lobby.hidden && !allowed && selected !== 4 && !resolveInvite) say(restricted, true);
  }
  function renderRooms() {
    const fragment = document.createDocumentFragment();
    const visibleRooms = rooms.filter(r => modeFor(r) === selected);
    for (const r of visibleRooms) {
      const row = document.createElement("div"), detail = document.createElement("div");
      row.className = "roomRow" + (r.id === invite ? " invite" : "");
      const title = document.createElement("b"), meta = document.createElement("small");
      title.textContent = r.name;
      const me = current?.[1] === r.id, full = r.online + r.loading >= r.max && !me;
      const locked = r.visibility === "private" && !r.isOwner && !me;
      meta.textContent = (r.isOwner?"我的 · ":"") + (r.visibility==="private"?"私有":"公开") + " · #" + r.id + " · " + r.online + "/" + r.max + " 人" +
        (r.loading ? " · " + r.loading + " 人加载中" : "");
      if (r.modeId === "dream") {
        meta.textContent += r.extension ? " · 梦境已发布" : " · 自由创作中";
      } else {
        const phase = r.escape && r.info.phase === "break" ? "补给中" : phases[r.info.phase] || "准备中";
        meta.textContent += (r.info.wave ? " · 第 " + r.info.wave + " 波" : "") + " · " + phase + (" · "+(campuses[r.campus]||campuses.zhyz).name) + (r.theme === "dusk" ? " · 末日主题" : " · 原版校园");
      }
      const join = document.createElement("button");
      join.type = "button";
      join.textContent = me ? "返回" : locked ? "私有" : full ? "已满" : "加入";
      join.dataset.full = full || locked ? "yes" : "no";
      join.onclick = () => me ? close() : request(["room_join", r.id]);
      detail.append(title, meta); row.append(detail, join); fragment.append(row);
    }
    list.replaceChildren(fragment);
    if (!pending && !message.classList.contains("error")) {
      const total = selected === 4 ? "梦境房间 " : "本模式 " + visibleRooms.length + " 间 · 合作房间共 ";
      say(total + roomCount() + "/" + roomLimit() +
        (roomCount() >= roomLimit() ? " · 已达上限，可加入开放的房间" : selected === 4 ? " · 珠海一中" : " · 跟随房主地图"));
    }
    paint();
  }
  async function refresh() {
    const ticket = ++sequence;
    try {
      const res = await fetch("/api/rooms", {cache:"no-store"});
      if (!res.ok) throw Error();
      const data = await res.json();
      if (ticket !== sequence || modal.hidden) return;
      limit = data.defenseMaxRooms || 5;
      dreamLimit = data.dreamMaxRooms || 10;
      canCreateAI = data.canCreateAI === true;
      dreamCard.hidden = promoDream.hidden = !canCreateAI;
      publicRooms = new Map(data.rooms.filter(r => r.modeId !== "defense" && r.modeId !== "dream").map(r => [r.id,r]));
      paint();
      rooms = data.rooms.filter(r => r.modeId === "defense" || (r.modeId === "dream" && canCreateAI)).sort((a,b) =>
        Number(b.id === invite) - Number(a.id === invite) || b.online - a.online);
      for (const el of modes.querySelectorAll("[data-online]")) {
        const id = +el.dataset.online;
        const count = id >= 2 ? rooms.filter(r => modeFor(r) === id).reduce((n, r) => n + r.online, 0) :
          tripCards.reduce((sum,card) => sum + (publicRooms.get(roomNumber(card.index,id))?.online || 0),0);
        el.textContent = count + " 人在线";
      }
      if (!lobby.hidden) {
        if (resolveInvite && !pending && !started) {
          resolveInvite = false;
          const room = rooms.find(r => r.id === invite);
          if (!room) say(errors.not_found, true);
          else {
            selected = modeFor(room);
          }
          lobby.classList.remove("findingRoom");
          updateMission();
        }
        if (selected === 4 && !canCreateAI && !message.classList.contains("error")) say(errors.admin_required, true);
        renderRooms();
        if (resumeInvite && !resolveInvite) {
          resumeInvite = false;
          if (rooms.some(r => r.id === invite)) request(["room_join",invite]);
        }
      }
    } catch {
      if (ticket === sequence && !lobby.hidden && !pending) say("列表加载失败，请点刷新。", true);
    }
  }
  function open(showRooms = false, error = "") {
    trip.hidden = promo.hidden = true;
    modal.hidden = false;
    window.__campusModeOpen = true;
    modes.hidden = showRooms;
    lobby.hidden = !showRooms;
    if (showRooms) {
      list.replaceChildren();
      lobby.classList.toggle("findingRoom",resolveInvite);
      updateMission();
    } else resolveInvite = resumeInvite = false;
    modal.setAttribute("aria-labelledby", showRooms ? "lobbyTitle" : "modeTitle");
    say(error || "正在查找房间…", !!error);
    clearInterval(reload);
    reload = setInterval(() => { if (!document.hidden && !pending) refresh(); }, 6000);
    paint();
    refresh();
  }
  function close() {
    modal.hidden = true;
    window.__campusModeOpen = false;
    clearInterval(reload);
  }
  function setOnline() {
    // A saved solo preference must not strand a player in an offline private room.
    const toggle = $("mode");
    if ((window.__campusRoomId === 20 || window.__campusRoomId >= 100000) && toggle?.textContent === "加入联机") toggle.click();
  }
  function start(id, dusk = false, campus = "zhyz", escape = false) {
    const dream = selected === 4, defense = id >= 100000 && !dream;
    if (defense && !supported()) return paint();
    if ((started && ((window.__campusRoomId === 20) !== (id === 20) || document.body.dataset.campus !== campus || (activeMode() === 3) !== escape ||
        !!window.__campusDream !== dream)) ||
        !window.__campusTheme.select(dusk)) {
      // The scene's texture arrays are immutable. Rebuild once on a cross-theme transfer.
      const next = new URL(location.href);
      next.searchParams.set("room", id);
      try { sessionStorage.setItem("dfTransfer",String(id)); } catch {}
      location.replace(next.href);
      return;
    }
    document.body.dataset.campus = campus;
    window.__campusDream = dream;
    document.body.classList.toggle("mode-dream",dream);
    setEscape(escape);
    if (id >= 100000) selected = activeMode();
    const {name:school,home:objective,osm} = campuses[campus];
    if (defense || campus!=="zhyz") {
      $("credit").querySelector("span").replaceChildren("地图鸣谢 ",credit(campus,true));
    }
    if (campus !== "zhyz" || escape) {
      const load = document.querySelector("#cover .loadTop");
      if (load) {
        const goal = document.createElement("span");
        goal.textContent = objective;
        load.replaceChildren(school, goal);
      }
      $("credit").querySelector("a").hidden = !osm;
      $("mapLegend").innerHTML = id<100000 ? '<span>▲ 自己</span><span style="color:#67ff9e">● 同学</span>' +
        (id%2 ? '<span style="color:#ff6576">◆ 僵尸</span>' : '') : '<span>▲ 自己</span><span style="color:#67ff9e">● 队友</span><span style="color:#ff6576">◆ 敌人</span>' +
        (escape ? '<span style="color:#47ffe3">◆ 出生点</span>' : '<span style="color:#47ffe3">◆ 水晶</span><span style="color:#9fcbff">◆ 工事</span>');
    }
    if(defense || campus!=="zhyz"){
      const box=$("tourBox");
      let credits=$("dfMapSources");
      if(!credits){credits=document.createElement("div");credits.id="dfMapSources";box.append(credits)}
      credits.replaceChildren("地图鸣谢 ",credit(campus,true));
      if(osm)credits.append(" · ",$("credit").querySelector("a").cloneNode(true));
    }
    if ($("loadSize") && assets) $("loadSize").textContent = "本模式资源约 " +
      mb(baseBytes() + (id === 20 ? assets.rescue : defense ? assets.extra : 0)) + " · 已缓存的资源会复用";
    if (dream) {
      const coverTitle = document.querySelector("#cover .loading > strong");
      if (coverTitle) coverTitle.textContent = "造梦师";
    }
    window.__campusRoomId = id;
    if (id === 20) window.initRescue();
    close();
    if (defense) window.__dfBrief.link(() => { selected = activeMode(); open(true); });
    if (!started) {
      started = true;
      const observer = new MutationObserver(() => {
        if (!$("mode")?.onclick) return;
        observer.disconnect();
        setOnline();
      });
      observer.observe(document.body, {childList:true, subtree:true});
      window.dispatchEvent(new Event("campus-enter"));
      return;
    }
    if (current?.[1] === id) return setOnline();
    const look = window.__campusAppearance.profile();
    const {color, uniform} = window.__campusAppearance.normalize(look);
    const nick = $("liveName")?.textContent.trim() || look.name || "";
    if (!window.__campusNet.switchRoom(id, nick, color, uniform)) setOnline();
  }
  function done() {
    clearTimeout(pending);
    pending = null;
    paint();
  }
  let briefed = false, packageReady;
  function loadDefense() {
    if (!assets?.digest) return Promise.reject();
    return packageReady ||= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/defense-pack.js?v=" + assets.digest;
      script.onload = () => window.__defenseMenu && window.__dfBrief ? resolve() : reject();
      script.onerror = () => {
        script.remove();
        packageReady = null;
        reject();
      };
      document.head.append(script);
    });
  }
  const dreamModules = new Map();
  async function loadDream() {
    if (!window.__dreamBuildings) {
      const response = await fetch("/dream-buildings.json?v=" + encodeURIComponent(deploy.version || Date.now()));
      if (!response.ok) throw new Error("建筑目录加载失败");
      window.__dreamBuildings = await response.json();
    }
    for (const file of ["dream-guide", "dream-wand", "dream-terrain", "dream-model", "dream-actors", "dream-props",
                        "dream-panels", "dream-mech", "dream-cameras", "dream-debug", "dream-preview", "dream-inventory",
                        "dream-studio", "dream-flight", "dream-world", "dream-interactions", "dream-entities", "dream-host", "dream-voice"]) {
      if (!dreamModules.has(file)) {
        dreamModules.set(file, new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "/" + file + ".js?v=" + encodeURIComponent(deploy.version || Date.now());
          script.onload = resolve;
          script.onerror = () => {
            dreamModules.delete(file);
            script.remove();
            reject();
          };
          document.head.append(script);
        }));
      }
      await dreamModules.get(file);
    }
  }
  async function request(data) {
    if (pending || !canEnter()) return;
    const dream = selected === 4;
    // Browsing rooms (including invite links) never fetches play modules.
    // Install socket listeners before reserving a seat, even on a slow connection.
    const ticket = pending = setTimeout(() => {
      done();
      say("下载超时，请重试。", true);
    }, 20000);
    paint();
    say(dream ? "正在准备梦境…" : "正在加载合作战斗包…");
    try {
      if (dream) await loadDream();
      else await loadDefense();
    } catch {
      if (pending !== ticket) return;
      done();
      say((dream ? "梦境" : "合作战斗包") + "加载失败，请重试或刷新页面。", true);
      return;
    }
    if (pending !== ticket) return;
    done();
    if (!canEnter() || lobby.hidden) return;
    if (dream) return reserve(data);
    const campus = (data[0] === "room_create" ? data[5] : rooms.find(r=>r.id===data[1])?.campus) || "zhyz";
    const escape = data[0] === "room_create" ? data[6] === "escape" : rooms.find(r => r.id === data[1])?.escape === true;
    const mission = (escape ? "escape:" : "defense:") + campus;
    if (!started && briefed !== true && briefed !== mission) {
      setEscape(escape);
      window.__dfBrief.campus(campus);
      lobby.hidden = true;
      clearInterval(reload);
      window.__dfBrief.open(() => {
        briefed = mission;
        open(true);
        reserve(data);
      }, () => { setEscape(false); open(true); });
      return;
    }
    reserve(data);
  }
  function reserve(data) {
    if (pending || !canEnter()) return;
    pending = setTimeout(() => { done(); say(errors.timeout, true); }, 8000);
    paint();
    say("正在预留席位…");
    function send() {
      if (!pending) return;
      if (!connection?.send(JSON.stringify(data))) { done(); say(errors.timeout, true); }
    }
    if (!connection || connection.readyState === 3) {
      connection = window.__campusNet.connect("rooms");
      connection.onclose = () => {
        connection = null;
        if (pending) { done(); say(errors.timeout, true); }
      };
    }
    if (connection.readyState === 1) send();
    else connection.onopen = send;
  }
  function roomControls(info) {
    const panel = $("look");
    if (!panel) return;
    let actions = $("roomActions");
    if (!actions) {
      actions = document.createElement("div");
      actions.id = "roomActions";
      const label = document.createElement("span"), button = document.createElement("button");
      button.type = "button"; button.textContent = "更换房间";
      button.onclick = () => {
        $("closeLive")?.click();
        window.__campusDesktop?.release();
        selected = activeMode();
        open(true);
      };
      actions.append(label, button);panel.append(actions);
    }
    actions.hidden = info[2] !== "defense" && info[2] !== "dream";
    actions.firstChild.textContent = info[5] ? info[5] + " · #" + info[1] : "";
  }
  window.__campusDreamLobby = () => {
    if (!window.__campusDream) return;
    window.__gameMenu.reset();
    window.__campusDesktop?.release();
    selected = 4;
    open(true);
  };
  window.addEventListener("campus-room-reply", e => {
    const data = e.detail, [kind, value] = data;
    if (kind === "room_kicked") {
      // Tear down live, roster and deferred reconnects before re-entering the lobby.
      const next = new URL(location.href);
      next.searchParams.set("room",String(activeMode()));
      try { sessionStorage.setItem("dfRemoved",data[2] === "admin_required" ? "admin_required" : "1"); } catch {}
      location.replace(next.href);
      return;
    }
    if (kind === "room_info") {
      window.__defenseRestart?.clear();
      current = data;
      connection?.close();connection = null;
      roomControls(data);
      paint();
    } else if (kind === "error" && window.__campusRoomId >= 100000 && ["bad_room","full","private","kicked","admin_required"].includes(value)) {
      current = null;
      window.__dfBrief?.ready();
      if (window.__campusDream) {
        window.__gameMenu.reset();
        window.__campusDesktop?.release();
      }
      selected = activeMode();
      const restart = window.__defenseRestart?.visible;
      if (restart) {
        window.__defenseRestart.clear();
        window.__gameMenu.reset();
        $("dfShop")?.close();
        window.__campusDesktop?.release();
      }
      open(true, restart && value === "bad_room" ? "服务器已重启，本局已结束。请重新创建或加入房间。" : errors[value]);
    } else if (pending && (kind === "room_error" || (kind === "error" && value === "admin_required"))) {
      done();say(errors[value] || "暂时无法进入，请重试。", true);refresh();
    } else if (pending && (kind === "room_created" || kind === "room_hint")) {
      const index = kind==="room_created" ? 3 : 2;
      resolveInvite = false;
      done();start(value, data[index] === "dusk", data[index+1], data[index+2] === "escape");
    }
  });
  function showPromo() {
    window.__campusModeOpen = true;
    modal.hidden = promo.hidden = false;
    trip.hidden = lobby.hidden = modes.hidden = true;
    modal.setAttribute("aria-labelledby", "dfPromoTitle");
    clearInterval(reload);
    reload = setInterval(() => { if (!document.hidden) refresh(); }, 6000);
    refresh();
    paint();
    (supported() ? promoEscape : $("promoSkip")).focus({preventScroll:true});
  }
  function dismissPromo() {
    if (!supported()) selected = 0;
    open();
    modes.querySelector(".selected").focus({preventScroll:true});
  }
  $("posterLink").onclick = showPromo;
  $("promoClose").onclick = dismissPromo;
  $("promoSkip").onclick = () => {
    selected = 0;
    dismissPromo();
  };
  function enterCoop(mode) {
    if (!supported()) return;
    selected = mode;
    open(true);
    $("roomBack").focus({preventScroll:true});
  }
  promoEscape.onclick = () => enterCoop(3);
  promoGo.onclick = () => enterCoop(2);
  promoDream.onclick = () => dreamCard.click();
  promoCopy.onclick = async () => {
    // Preserve explicit mode links. The homepage advertises both choices.
    const url = new URL(location.pathname, location.origin);
    if (query === 2 || query === 3) url.searchParams.set("room", query);
    let copied = false;
    try {
      await navigator.clipboard.writeText(url.href);
      copied = true;
    } catch {
      if (promo.hidden || supported()) return;
      promoLink.value = url.href;
      promoLink.hidden = false;
      promoLink.focus();
      promoLink.select();
      try { copied = document.execCommand("copy"); } catch {}
      if (copied) {
        promoLink.hidden = true;
        promoCopy.focus({preventScroll:true});
      }
    }
    if (promo.hidden || supported()) return;
    promoResult.textContent = copied ? "链接已复制，发到电脑上打开即可。" : "请长按下方链接复制，发到电脑上打开。";
    (copied ? promoResult : promoLink).scrollIntoView({block:"nearest"});
  };
  let firstVisit = true;
  window.__campusModeShow = () => {
    let kicked = "";
    try {
      const reason = sessionStorage.getItem("dfRemoved");
      if (reason === "1") kicked = errors.kicked;
      if (reason === "admin_required") kicked = "管理员登录已过期，已退出 造梦师。请在 /admin 重新登录，再刷新本页。";
      sessionStorage.removeItem("dfRemoved");
    } catch {}
    const promote = firstVisit && !kicked && !invite &&
      (roomParam === null || location.hash === "#poster" || ([2,3].includes(selected) && !supported()));
    firstVisit = false;
    let resume = false;
    try {
      resume = !kicked && sessionStorage.getItem("dfTransfer") === roomParam && roomParam !== null;
      sessionStorage.removeItem("dfTransfer");
    } catch {}
    if (resume && invite) {
      briefed = true;
      resumeInvite = true;
      return open(true);
    }
    if (query === 20 && supported()) return start(20);
    const destination = roomParam !== null && query >= 0 && tripCards.find(c => roomNumber(c.index,query%2) === query && Number.isInteger(query));
    if (destination && !kicked) {
      if (resume) return start(query,false,destination.id);
      window.__campusModeOpen = true;
      return chooseTrip(query%2,destination);
    }
    if (promote) return showPromo();
    if (roomParam === null && !supported()) selected = 0;
    open(!!invite || selected === 4 || ((kicked || roomParam !== null && selected >= 2) && supported()), kicked);
  };
  window.__campusModeRefresh = refresh;
  modes.querySelectorAll(".mode-opt").forEach(button => {
    button.onclick = () => {
      selected = +button.dataset.room;
      if (selected >= 2 && canEnter()) open(true);
      else if (selected < 2) {
        chooseTrip(selected,tripChoice() || tripCards[0]);
        $("tripBack").focus({preventScroll:true});
      }
    };
  });
  $("rescueEnter").onclick = () => { if (supported()) start(20); };
  enter.onclick = () => {
    const choice = tripChoice();
    if (!choice || trip.hidden || enter.disabled || selected >= 2) return;
    start(roomNumber(choice.index,selected),false,choice.id);
  };
  $("roomBack").onclick = () => {
    if (selected === 4 && current?.[2] === "dream") close();
    else open();
  };
  $("roomRefresh").onclick = () => { say("正在刷新…");refresh(); };
  create.onsubmit = e => {
    e.preventDefault();
    if (submit.disabled) return;
    if (selected === 4) return request(["room_create", name.value.trim(), "dream", access.checked]);
    const campus = chosenCampus();
    if (!campus || selected < 2) return;
    const data = ["room_create", name.value.trim(), "defense", access.checked, $("roomTheme").value, campus];
    if (selected === 3) data.push("escape");
    request(data);
  };
  function blockGame(e) {
    if (modal.hidden && $("roomOrientation").hidden) return;
    // Let already-pressed movement keys release when a window is resized or the lobby opens.
    if (e.type === "keyup" && started) return;
    e.stopImmediatePropagation();
    if ($("supportDialog")?.open) return;
    if (e.target === tripSearch && e.key === "Enter") { tripSearch.blur();return; }
    if (e.target === search && e.key === "Enter") e.preventDefault();
    if (e.target === search && e.key === "Escape" && search.value) {
      e.preventDefault();
      search.value = "";
      filterMaps();
      return;
    }
    if (e.type === "keydown" && e.key === "Escape" && !pending && !modal.hidden && !e.repeat) {
      if (!trip.hidden) {
        if (e.target === tripSearch && tripSearch.value) {
          e.preventDefault();tripSearch.value = "";filterTrip();
        } else $("tripBack").click();
      } else if (!promo.hidden) dismissPromo();
      else if ($("dfBrief")?.hidden === false) window.__dfBrief.back();
      else if (!lobby.hidden) $("roomBack").click();
    }
  }
  for (const type of ["keydown","keypress","keyup"]) window.addEventListener(type, blockGame, true);
  function resize() {
    if (!lobby.hidden && supported() && message.textContent === restricted) say("选择或创建房间");
    paint();
  }
  window.addEventListener("resize", resize);
  coarse.addEventListener?.("change", resize);
  filterMaps();
  if (!modal.hidden) window.__campusModeShow();
})();
