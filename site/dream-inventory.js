// Owner-only, read-only projection of a validated script. Never evaluate source or
// use its text as markup. WorldSpec retains its original IDs for copying and diffs.
(() => {
  "use strict";
  const buildingCount=Object.keys(window.__dreamBuildings || {}).length;
  const flightHelp=buildingCount ? "校园内 "+buildingCount+" 栋独立建筑可整栋变成机器人起飞，可自定义全身造型，原址保持空地直到召回。" : "";
  const categories = [
    ["实体与物品","组合立体装饰、自定义待机 NPC 的造型，或生成感染者。单名 NPC 可放在房主身前约 4 米或魔杖命中点，成组角色放在指定楼层。",
      "独立物品可拾取、携带、掉落、放置和收走。普通摆件不能拾取，背包与装备暂未开放。",
      "在我身前 4 米放一名穿深蓝制服、戴大檐帽的保安，让我能看见他的造型。"],
    ["空间与区域","用魔法棒选定落点，搭桥、斜坡和浮岛。"+flightHelp,
      "可多栋同时起飞、分批追加、单栋或全部召回。变更前须清空相关楼内、楼顶与原址。不能任意拆楼、挖洞、传送或自由圈地。",
      "从我脚下向北搭一条长 12 米、宽 4 米、升高 3 米的玻璃斜坡。"],
    ["事件与触发器","进入室内、走近角色或造物、按住交互、选择选项、计时结束、阵营无人存活或回合起止时触发动作。",
      "进入楼层按已标注的室内空间判断。指向物体用于编辑，不能当作点击事件。",
      "在二饭堂门廊放一名保安，第一次有人走到他 4 米内时，让他说「欢迎回来」。"],
    ["时间与调度","设置一次倒计时、周期计时或取消计时。到时可以触发下一幕。",
      "不支持日历提醒、跨房定时或离线补刷。",
      "玩法开始十秒后，让天空飘起雪花。"],
    ["行为与能力","造物可旋转、漂浮、短程来回走动，也可用分组关节和关键帧编排动作。感染者会追逐同一房间内的玩家，接触时扣血，到期清理。同时最多 10 只。室外实体可按地标行进、往返或自动攻击敌对阵营，支持瞬时攻击或可躲避的飞行投射物，抵达和摧毁可触发规则。",
      "普通 NPC 仍会待机。不能跨楼层追击，暂不支持玩家手动瞄准射击。",
      "厚德楼①一层生成5只丧尸，探索3间办公室，每60秒一批"],
    ["规则与逻辑","用条件控制分支，指定规则只执行一次或反复执行，设置不同结局。",
      "不能修改引擎重力、全局战斗或管理员权限。",
      "让大家选天亮或继续做梦，分别给出两个不同的结局。"],
    ["任务与目标","指引全队去指定地点，也可以按不同房间去重记录探索进度。",
      "目标文字本身不计数。探索按全队共享进度，不提供个人成就。",
      "全队首次进入厚德楼①一层时，开始探索 3 间不同办公室，计入第一间。"],
    ["数值与经济","用房间整数记录队伍分数、波次或收集次数，按条件增减。",
      "数值只在本局使用，不能修改正式金币、全服排行或进行交易。",
      "每次走进厚德楼①一层的办公室时，全队加 1 分并广播当前分数。"],
    ["环境与表现","切换全房光照和天气，自定义流星雨的形状、颜色和大小，安排角色或旁白说预写台词。",
      "天气只改变画面。配音需单独配置，无法实时自由问答或复刻真人声音。",
      "把校园改成星夜，让旁白用长者的声音说「抬头看，星星醒了」。"],
    ["界面与社交","发送全房提示，一次最多给出四个分支选项。",
      "全房采用首个有效选择。暂不支持投票、公会或自定义网页。",
      "让全队选择看星雨还是萤火虫，按第一个选择切换天气。"]
  ];
  const alternatives=[
    "需要可驾驶车辆时，先确认是否接受车形摆件。","无法拆墙开门，可以改搭一条越墙斜坡。",
    "需要点击交互时，可以改为走近造物弹出选项。","希望每天开场时触发，可以改成每局启用时触发。",
    "无法跨楼追击时，可以改为在指定楼层分批生成。","不能修改全局胜负，可以改为本局触发剧情结局。",
    "无法发放个人成就时，可以改为全队完成提示。","没有永久奖励，可以用本局积分替代。",
    "需要自由聊天时，可以改为预写角色台词和选项。","需要投票时，可以改为第一位玩家决定分支。"
  ];
  const make=(tag,value="")=>Object.assign(document.createElement(tag),{textContent:value});
  const $=id=>document.getElementById(id);
  const join=parts=>parts.filter(Boolean).join(" · ");
  const world=source=>source?.format==="dream.world/v1";
  const sections={spatial:"空间",entities:"实体",behaviors:"行为",states:"数值",quests:"任务",
    schedulers:"时钟",events:"事件",conditions:"条件",actions:"动作",rules:"规则"};
  const format=source=>world(source) ? "世界 v"+source.version : "SDK "+source.sdk;
  const identity=a=>a.id || a.group || a.timer || a.var;
  function actionCategory(type) {
    switch(type) {
      case "object.create": case "object.remove": case "npc.spawn": case "npc.remove":
      case "wave.spawn": case "wave.clear": return 0;
      case "terrain.create": case "terrain.remove": case "building.transform": return 1;
      case "timer.start": case "timer.interval": case "timer.cancel": return 3;
      case "item.create": case "entity.define": case "entity.spawn": case "entity.remove": return 0;
      case "route.create": return 1;
      case "interaction.create": case "entity.damage": case "faction.create": return 4;
      case "round.next": case "finish": return 5;
      case "quest.start": case "quest.create": case "objective": return 6;
      case "add": case "set": return 7;
      case "atmosphere": case "voice.say": return 8;
      default: return 9;
    }
  }
  // Index the compiled plan once. Cross-links use rule names, not mutable DOM
  // positions. A definition can be referenced by several rules.
  function index(source,compiled,tools) {
    const script=compiled || source;
    const groups=categories.map(()=>new Map()), definitions=new Map();
    const {locationOf,describe,describeRule}=tools;
    function entry(category,key,label,description,ref) {
      const map=groups[category];
      if(!map.has(key))map.set(key,{label,description:new Set(),refs:new Set()});
      const row=map.get(key);
      if(description)row.description.add(description);
      if(ref)row.refs.add(ref);
      return row;
    }
    function define(key,label,value) {
      if(!definitions.has(key))definitions.set(key,{label,values:[]});
      definitions.get(key).values.push(value);
    }
    function place(a,ref) {
      if(a.building && a.type!=="building.transform")
        entry(1,JSON.stringify([a.building,a.floor,a.zone]),locationOf(a),"已标注室内空间",ref);
      if(a.type==="npc.spawn" && a.origin)
        entry(1,"npc:"+a.origin,locationOf(a),"单名待机角色 · "+(a.name || a.group),ref);
    }
    function variable(key,ref) {
      if(key && Object.hasOwn(script.vars || {},key))
        entry(7,"var:"+key,key,"初值 "+script.vars[key],ref);
    }
    for(const [name,value] of Object.entries(script.vars || {})) {
      variable(name);
      define("var:"+name,"数值「"+name+"」",value);
    }
    if(script.sdk==="1") {
      place(script);
      define("floor",locationOf(script),[script.building,script.floor]);
    }
    const rules=script.rules.map((rule,i)=>{
      const name=rule.id || "规则 "+(i+1);
      const when=describeRule(rule,script);
      const effects=rule.actions.map(describe);
      const key=rule.id || i;
      entry(2,key,when,effects.join("；"),name);
      entry(5,key,name,when+"\n"+effects.map(s=>"→ "+s).join("\n"));
      const {actions,...event}=rule;
      define("rule:"+key,name+" · "+when,event);
      const ref=name+" · "+when;
      place(rule,name);
      for(const condition of rule.if || [])variable(condition.var,ref);
      for(const [order,a] of actions.entries()) {
        const category=actionCategory(a.type);
        const id=identity(a);
        const text=describe(a);
        // A partial recall repacks the remaining transforms into fewer room.start rules.
        const flight=a.type==="building.transform";
        const token=a.type+":"+(flight ? a.building : a.type.startsWith("entity.") ? key+":"+order : id ?? key+":"+order);
        define("action:"+token,id ? categories[category][0]+"「"+(a.name || id)+"」" : text,flight ? a : [key,a,order]);
        if(a.type==="set" || a.type==="add") {
          variable(a.var,ref+" → "+text);
        } else if(category===3) {
          entry(3,"timer:"+a.timer,a.timer,text,ref);
        } else if(a.type!=="finish") {
          entry(category,"action:"+token,text,"",ref);
        }
        if(a.type==="wave.spawn") {
          entry(4,"wave:"+a.group,a.name || a.group,join(["同室追逐",a.speedMps+" 米/秒",
            "接触扣 "+a.damage+" 血","冷却 "+a.cooldownSeconds+" 秒","存活 "+a.lifetimeSeconds+" 秒"]),ref);
          variable(a.counter,ref);
        }
        if(a.type==="npc.spawn")entry(4,"npc:"+(a.group || ""),a.name || a.group || "幸存者",
          join(["原地待机",locationOf(a) || locationOf(script),a.appearance && "自定义造型 · 高 "+a.appearance.height+" 米"]),ref);
        if(a.type==="building.transform")
          entry(4,"flight:"+a.building,locationOf(a),"整栋变成机器人起飞 · "+tools.flightLook(a)+" · 原址保持空地直到召回",ref);
        if(a.type==="object.create" && a.animation)
          entry(4,"animation:"+a.id,a.name || a.id,join([a.animation.tracks.map(t=>t.id).join("、"),
            window.__dreamModel.timing(a.animation)]),ref);
        if(a.type==="object.create" && a.motion && a.motion!=="none")
          entry(4,"motion:"+a.id,a.name || a.id,({float:"漂浮",spin:"旋转",floatSpin:"漂浮并旋转",walk:"来回走动"})[a.motion],ref);
        place(a,name);
        for(const match of (a.text || "").matchAll(/\{([^{}]+)\}/gu))variable(match[1],ref);
      }
      return {rule,ref,effects};
    });
    for(const {rule,ref,effects} of rules) {
      const link=ref+" → "+effects.join("；");
      if(rule.interaction)groups[4].get("action:interaction.create:"+rule.interaction)?.refs.add(link);
      if(rule.faction)groups[4].get("action:faction.create:"+rule.faction)?.refs.add(link);
      if(rule.timer)entry(3,"timer:"+rule.timer,rule.timer,"",link);
      if(rule.object)groups[0].get("action:object.create:"+rule.object)?.refs.add(link);
      if(rule.when==="npc.near") {
        groups[0].get("action:npc.spawn:"+rule.group)?.refs.add(link);
        groups[4].get("npc:"+rule.group)?.refs.add(link);
      }
      for(const a of rule.actions) {
        if(a.item)groups[0].get("action:item.create:"+a.item)?.refs.add(link);
        if(a.faction)groups[4].get("action:faction.create:"+a.faction)?.refs.add(link);
        if(a.type==="terrain.create")groups[1].get("action:terrain.create:"+a.origin)?.refs.add(link);
        if(a.type==="wave.clear")groups[0].get("action:wave.spawn:"+a.group)?.refs.add(link);
        if(a.type==="npc.remove")groups[0].get("action:npc.spawn:"+a.group)?.refs.add(link);
      }
    }
    if(world(source)) {
      // WorldSpec diffs operate on definitions. A changed interval should not
      // mark every compiled rule that references that timer as modified.
      definitions.clear();
      for(const [moduleId,module] of Object.entries(source.modules)) {
        for(const [section,label] of Object.entries(sections)) {
          for(const [id,node] of Object.entries(module[section] || {})) {
            define(moduleId+"."+section+"."+id,label+"「"+(node.name || node.label || id)+"」",node);
          }
        }
        define(moduleId+".enabled","模块「"+moduleId+"」"+(module.enabled ? "启用" : "停用"),module.enabled);
        define(moduleId+".settings","模块设置「"+moduleId+"」",[module.dependsOn,module.version,module.template]);
      }
      define("permissions","权限申请",source.permissions);
      define("limits","资源上限",source.resourceLimits);
      define("metadata","世界信息",source.metadata);
    } else {
      define("title","作品标题",script.title);
    }
    return {groups,source,definitions,title:script.title || locationOf(script)};
  }

  function equal(a,b) {
    if(a===b)return true;
    if(!a || !b || typeof a!=="object" || typeof b!=="object" || Array.isArray(a)!==Array.isArray(b))return false;
    const keys=Object.keys(a);
    return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k) && equal(a[k],b[k]));
  }
  function changes(before,after) {
    const rows=[], previous=before.definitions, current=after.definitions;
    const replace=before.source.format!==after.source.format || before.source.sdk!==after.source.sdk ||
      before.source.worldId!==after.source.worldId;
    for(const [key,old] of previous) {
      const next=!replace && current.get(key);
      if(!next)rows.push("移除 "+old.label);
      else if(!equal(old.values,next.values)) {
        const timer=node=>(Array.isArray(node) ? node[1] : node)?.seconds;
        const a=timer(old.values[0]), b=timer(next.values[0]);
        const time=a && b && a!==b ? " · "+a+" → "+b+" 秒" : "";
        rows.push("修改 "+old.label+(old.label!==next.label ? " → "+next.label : "")+time);
      }
    }
    for(const [key,node] of current)if(replace || !previous.has(key))rows.push("新增 "+node.label);
    return rows;
  }

  function mount(panel,tools) {
    const root=make("section");
    root.id="dreamInventory";
    root.hidden=true;
    root.setAttribute("aria-label","梦境清单和能力边界");
    root.innerHTML=`
      <div class="invTools">
        <div class="invTabs" role="group" aria-label="查看版本">
          <button id="invLive">当前房间</button><button id="invDraft">未发布草稿</button>
        </div>
        <button id="invCopy">复制脚本</button><button id="invImport">导入 JSON</button>
        <output id="invStatus"></output>
        <textarea id="invSource" readonly hidden aria-label="完整脚本，手动复制"></textarea>
      </div>
      <div id="invCategories" role="navigation" aria-label="十类能力"></div>
      <select id="invSelect" aria-label="选择能力分类"></select>
      <div id="invDetail" tabindex="0">
        <div id="invVersion"></div>
        <h3 id="invHeading"></h3>
        <p id="invAllowed"></p>
        <p id="invLimits"></p>
        <button id="invExample"></button>
        <p id="invAlternative"></p>
        <small id="invHint"></small>
        <div id="invActive"></div>
        <div id="invRows"></div>
      </div>`;
    panel.append(root);
    document.head.append(make("style",`
      #extEditor.listing .extColumns{display:none}
      #extEditor #extInventory,#extEditor #extInspect{color:var(--mint);border-color:#79d7c758}
      #extEditor.pointed #extInventory{display:none}
      #dreamInventory{min-height:0;display:grid;grid-template-columns:minmax(185px,24%) minmax(0,1fr);
        grid-template-rows:auto minmax(0,1fr);background:#0b1926}
      #dreamInventory .invTools{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:8px;
        padding:12px var(--pad);border-bottom:1px solid var(--rim)}
      #dreamInventory .invTabs{display:flex;gap:5px;margin-right:auto}
      #extEditor #dreamInventory [aria-pressed=true]{color:var(--mint);background:#154249;border-color:#67c8af80}
      #invStatus{color:#ffda91;font-size:13px}
      #invSource{flex:1 0 100%;box-sizing:border-box;max-width:100%;height:65px;background:#09121f;color:#e7f5ff}
      #invCategories,#invDetail{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-color:#51718666 transparent}
      #invCategories{border-right:1px solid var(--rim);padding:12px}
      #extEditor #invCategories button{display:flex;width:100%;justify-content:space-between;align-items:center;
        padding:12px 10px;margin-bottom:4px;text-align:left;font-size:14px;background:none;border-color:transparent}
      #invCategories span{color:var(--sub);font:600 12px system-ui;font-variant-numeric:tabular-nums}
      #invSelect{display:none}
      #invDetail{padding:var(--pad);background:radial-gradient(ellipse at top left,#14424477,transparent 60%)}
      #invVersion{color:var(--mint);font-size:13px;letter-spacing:.03em}
      #extEditor #invHeading{margin:12px 0;font-size:clamp(19px,2vw,25px)}
      #extEditor #invAllowed{color:#ecf6ff}
      #extEditor #invLimits{color:#ffd89d}
      #extEditor #invExample{margin-top:16px;padding:10px 14px;line-height:1.65;color:var(--mint);
        border-color:#79d7c752;background:#183741;text-align:left;white-space:normal}
      #extEditor #invExample:hover{background:#174c52}
      #extEditor #invAlternative,#invHint,#invActive{font-size:13px;color:var(--sub)}
      #invActive:not(:empty){margin-top:10px;color:var(--mint);white-space:pre-line}
      #invRows{margin-top:16px;border-top:1px solid var(--rim)}
      #dreamInventory small{font-weight:500;letter-spacing:normal}
      #invRows article{padding:14px 0;border-bottom:1px solid var(--rim);white-space:pre-line}
      #invRows article small{display:block;margin-top:6px;line-height:1.7;color:#bdd3df;font-size:13px}
      #invRows article small:last-child{color:var(--sub)}
      #extDiff{margin-top:8px;font-size:13px;line-height:1.65;color:#cbdbe8}
      #extEditor #extPermissions{font-size:13px;line-height:1.6;color:#ffda91}
      #extDiff div{padding:4px 0;border-bottom:1px solid var(--rim)}
      #extDiff .removed{color:#ffba99}
      #extEditor #extOutbreak{color:#ffda91;border:1px solid #ffda9152;background:#352e27;white-space:normal}
      #extEditor #extOutbreak:hover{background:#584434}
      #extEditor #extInspect{margin-top:8px;width:100%}
      @media(max-width:680px),(max-height:480px){
        #dreamInventory{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr)}
        #invCategories{display:none}
        #extEditor #invSelect{display:block;margin:10px var(--pad) 0;font-size:16px}
        #dreamInventory .invTools{padding-block:8px;gap:5px}
        #extEditor #dreamInventory button{padding:7px 9px}
        #extEditor #invExample{padding:9px 12px}
        #extEditor #invHeading{margin:6px 0}
        #extEditor:not(.pointed) .extBar{gap:6px}
        #extEditor:not(.pointed) .extBar svg{display:none}
        #extEditor:not(.pointed) .extBar button{padding:6px 9px}
      }
    `));
    let state,live,draft,reading,error,timeout,which="live",selected=0,returnFocus;
    const nav=[], select=$("invSelect"), rows=$("invRows");
    const current=()=>which==="draft" ? draft : live;
    const open=()=>!root.hidden;
    function copyReset() {
      $("invSource").value="";
      $("invSource").hidden=true;
      $("invStatus").textContent="";
    }
    function back() {
      root.hidden=true;
      panel.classList.remove("listing");
      $("extInventory").textContent="梦境清单";
      $("extInventory").setAttribute("aria-expanded","false");
      copyReset();
      returnFocus?.focus();
    }
    function show(tab,button) {
      if(!state || tools.busy())return;
      if(open())return back();
      which=tab;
      returnFocus=button;
      panel.classList.add("listing");
      $("extInventory").textContent="返回创作台";
      $("extInventory").setAttribute("aria-expanded","true");
      root.hidden=false;
      load();
      draw();
      $(tab==="draft" ? "invDraft" : "invLive").focus();
    }
    function load() {
      if(!state?.version || live || reading || error)return;
      reading=true;
      const {instance,revision}=state;
      timeout=setTimeout(()=>receive(instance,revision,null),10000);
      if(!tools.request())receive(state.instance,state.revision,null);
    }
    function receive(instance,revision,source,compiled) {
      if(!reading || !state || instance!==state.instance || revision!==state.revision)return;
      clearTimeout(timeout);
      reading=false;
      error=!source || (world(source) && !compiled);
      if(!error)live=index(source,compiled,tools);
      diff();
      if(open())draw();
    }
    function retry() {
      error=false;
      load();
      diff();
      if(open())draw();
    }
    function unavailable(host) {
      if(error) {
        const button=make("button","重新读取");
        button.onclick=retry;
        host.append(make("p","未能读取已发布脚本，无法核对变更。"),button);
      } else host.append(make("p","正在读取已发布脚本…"));
    }
    function diff() {
      const box=$("extDiff");
      box.replaceChildren();
      box.hidden=!state?.version || !draft;
      if(box.hidden)return;
      if(!live)return unavailable(box);
      const items=changes(live,draft);
      const details=make("details");
      const removed=items.filter(s=>s.startsWith("移除")).length;
      details.append(make("summary",items.length ? "与当前房间相比 · "+items.length+" 项变更"+(removed ? "，移除 "+removed+" 项" : "") : "未发现定义变更"));
      details.open=removed>0;
      for(const item of items) {
        const row=make("div",item);
        if(item.startsWith("移除"))row.className="removed";
        details.append(row);
      }
      box.append(details);
    }
    function npcNotice(full=false) {
      const actors=state?.npcLocations;
      if(!actors?.length)return "";
      const lines=actors.slice(0,full ? actors.length : 1).map(npc=>{
        const location=npc.place || tools.locationOf(npc) ||
          ([npc.x,npc.y,npc.z].every(Number.isFinite) ? "坐标 "+[npc.x,npc.y,npc.z].map(Math.round).join("，") : "已出现");
        return (npc.name || npc.group)+" · "+location;
      });
      if(!full && actors.length>1)lines[0]+=" 等 "+actors.length+" 名角色";
      const indoor=actors.some(npc=>npc.building);
      lines.push("回到游戏查看角色导航"+(indoor ? "，楼内角色可点「前往角色门外」。" : "。"));
      return lines.join("\n");
    }
    function status() {
      const out=$("invActive");
      out.textContent="";
      if(which!=="live" || !state?.version)return;
      const parts=[state.finished && "已结束",state.objective];
      if(state.buildingFlights?.length || state.buildingFlight)parts.push(tools.flightNotice());
      const quest={active:"探索中",inactive:"尚未开始",complete:"已完成"};
      if(state.goal)parts.push((quest[state.questStatus] || "全队探索")+" "+(state.visited?.length || 0)+"/"+state.goal);
      if(state.enemies!=null)parts.push("感染者存活 "+state.enemies);
      if(state.waves!=null)parts.push("已生成 "+state.waves+" 批");
      if(state.spawned)parts.push("待机角色 "+(state.sdk==="2" ? state.spawned : state.count));
      if(selected===0 && state.props?.length)parts.push("已放置 "+state.props.map(p=>
        (p.name || p.id)+(p.kind==="poop" ? "（"+tools.colorLabel(p.color)+"）" : "")).join("、"));
      if(selected===8 && state.weather && state.light)parts.push(tools.describe({
        type:"atmosphere",light:state.light,weather:state.weather,particle:state.particle
      }));
      if(selected===4)for(const prop of state.props || []) {
        if(prop.walk)parts.push((prop.name || prop.id)+" · 来回走动");
      }
      if(selected===1 && state.terrain?.length)parts.push("已搭建 "+state.terrain.map(p=>p.id).join("、"));
      if(selected===3)for(const [key,n] of Object.entries(state.timers || {}))parts.push(key+" 剩余 "+n+" 秒");
      if(selected===7)for(const [key,n] of Object.entries(state.vars || {}))parts.push(key+" = "+n);
      if([0,1,4].includes(selected))parts.push(npcNotice(true));
      if(parts.some(Boolean))out.textContent="最近同步 · "+join(parts);
    }
    function draw() {
      const data=current(), [title,allowed,limit,example]=categories[selected];
      $("invLive").setAttribute("aria-pressed",which==="live");
      $("invLive").textContent=state.version ? "已发布 · v"+state.version : "当前房间";
      $("invDraft").setAttribute("aria-pressed",which==="draft");
      $("invDraft").disabled=!draft;
      $("invCopy").disabled=!data;
      $("invVersion").textContent=join([which==="draft" ? "未发布草稿" : state.version ? "当前房间 v"+state.version : "当前房间 · 尚未发布",
        data && format(data.source),data?.title]);
      select.value=String(selected);
      for(const [i,button] of nav.entries()) {
        const count=data?.groups[i].size ?? 0;
        button.setAttribute("aria-pressed",i===selected);
        button.children[0].textContent=count;
        select.children[i].textContent=categories[i][0]+" · "+count;
      }
      $("invHeading").textContent=title;
      $("invAllowed").textContent="可直接实现　"+allowed;
      $("invLimits").textContent="能力边界　"+limit;
      $("invAlternative").textContent="需确认替代　"+alternatives[selected];
      $("invExample").textContent="↗ 可以组合实现 · 点击填入　"+example;
      $("invHint").textContent=tools.chat() ? "只填入，不会自动发送或发布。" : "当前为本地对话，只能识别部分示例。";
      status();
      rows.replaceChildren();
      $("invDetail").scrollTop=0;
      if(!data && state.version && which==="live")return unavailable(rows);
      const entries=data?.groups[selected];
      if(!entries?.size) {
        rows.append(make("p",data ? "这份脚本还没有此类内容。" : "这里将显示脚本内容和引用关系。"));
        return;
      }
      for(const {label,description,refs} of entries.values()) {
        const article=make("article");
        article.append(make("strong",label));
        if(description.size)article.append(make("small",[...description].join("\n")));
        if(refs.size)article.append(make("small","关联　"+[...refs].join("\n")));
        rows.append(article);
      }
    }
    function choose(i) { selected=i; draw(); }
    for(const [i,[label]] of categories.entries()) {
      const button=make("button",label);
      button.append(make("span"));
      button.onclick=()=>choose(i);
      nav.push(button);
      $("invCategories").append(button);
      select.append(Object.assign(make("option",label),{value:String(i)}));
    }
    select.onchange=()=>choose(Number(select.value));
    $("invExample").onclick=()=>{
      if(!state)return;
      back();
      tools.fill(categories[selected][3]);
    };
    $("invImport").onclick=()=>{ back(); tools.fill(null); };
    $("invCopy").onclick=async()=>{
      const data=current();
      if(!data)return;
      const text=JSON.stringify(data.source,null,2);
      try {
        await navigator.clipboard.writeText(text);
        if(open() && current()===data)$("invStatus").textContent="已复制完整脚本";
      } catch {
        if(!open() || current()!==data)return;
        const field=$("invSource");
        field.hidden=false;
        field.value=text;
        field.focus();
        field.select();
        $("invStatus").textContent="请手动复制下方全文";
      }
    };
    for(const [id,tab] of [["invLive","live"],["invDraft","draft"]]) {
      $(id).onclick=()=>{ if(tab==="draft" && !draft)return; which=tab; copyReset(); draw(); };
    }
    $("extInventory").onclick=()=>show(draft ? "draft" : "live",$("extInventory"));
    $("extInspect").onclick=()=>show("draft",$("extInspect"));
    function setDraft(source,compiled) {
      draft=source && index(source,compiled,tools);
      if(draft)load();
      diff();
    }
    function sync(next) {
      if(next && next.instance===state?.instance && next.revision===state.revision) {
        state=next;
        if(open())status();
        return;
      }
      if(open())back();
      state=next;
      clearTimeout(timeout);
      reading=error=false;
      selected=0;
      draft=live=null;
      rows.replaceChildren();
      for(const id of ["invActive","invVersion"])$(id).textContent="";
      diff();
    }
    const sameFlight=(a,b)=>a.building===b.building && equal(a.appearance,b.appearance);
    return {open,back,setDraft,sync,receive,npcNotice,sameFlight};
  }
  window.__dreamInventory={mount};
})();
