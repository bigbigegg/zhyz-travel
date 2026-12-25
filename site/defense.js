(() => {
  "use strict";
  const $=id=>document.getElementById(id),world=()=>window.__campusWorld;
  const hud=$("df"),shop=$("dfShop"),prompt=$("dfPrompt"),aim=$("dfAim");
  const health=$("dfHealth"),threat=$("dfThreat"),guard=window.defenseGuard;
  const vitals=$("dfVitals"),delta=$("dfDelta"),wound=$("dfWound"),condition=$("dfCondition");
  const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
  let lastHealth,threatUntil=0,damageFlash,damageText;
  function clearVitals(){
    lastHealth=undefined;
    damageFlash?.cancel();damageText?.cancel();
    vitals.classList.remove("hit");
    vitals.dataset.state="normal";
  }
  function updateVitals(hp,max){
    if(lastHealth===hp)return;
    const loss=lastHealth===undefined?0:lastHealth-hp;
    lastHealth=hp;
    const ratio=hp/max;
    const state=hp<=0?"down":ratio<=.35?"critical":ratio<=.6?"wounded":"normal";
    vitals.dataset.state=state;
    vitals.setAttribute("aria-valuenow",hp);
    vitals.setAttribute("aria-valuemax",max);
    vitals.classList.toggle("hit",loss>0);
    vitals.style.setProperty("--ratio",ratio);
    health.textContent=hp;
    $("dfMaxHealth").textContent=max;
    condition.textContent=({normal:"生命值",wounded:"生命偏低",critical:"生命危急",down:"等待复活"})[state];
    damageFlash?.cancel();damageText?.cancel();
    if(loss<=0)return;
    delta.textContent="−"+loss;
    damageText=delta.animate?.([{opacity:1},{opacity:1,offset:.66},{opacity:0}],{duration:1050});
    if(!reducedMotion.matches&&hp>0){
      damageFlash=wound.animate?.([{opacity:Math.min(.95,.5+loss/55)},{opacity:state==="critical" ? .36 : 0}],
        {duration:440,easing:"ease-out"});
    }
  }
  const names=["M134 加特林","M870","MGL 榴弹","战术刀","破片手雷","M4A1","AWM","USP","AK-47","沙漠之鹰","M60","汤姆逊","RPK","QBZ-95","RPG 火箭筒"];
  const store=window.__defenseStore;
  let gates;
  const baseName=()=>window.defenseIntel.campusNames(config?.campus).base;
  let reserve=[],spent=0,loadout=[],owned=[],pinAt=null,stowAt=0,previousSlot=0,lastPrimary=0;
  const initialLevels=names.map(()=>1);
  let levels={};
  const level=(id,k)=>levels[id]?.[k]??1;
  const sound=(n,v)=>window.__campusActionAudio?.gun(n,v);
  let active=false,entering=false,socket,self,config,state,art,guns={},pending,raf,noticeTimer,hitTimer;
  let holding=false,aimUntil=0,nextFire=0,travelAt=0,selected=null,lastArea=0;
  let moving=null,decals,lastCount=0,placing=null,site,previewAt=0,ammo=[],loading,grenadeAt=0,lastTimer=-1;
  let first=false,preparedSight=false;
  const postFlights=new Map();
  let postSeq=0,station=-1,mgHeat=0,mgAt=0,overheated=false;
  const mg=$("dfMG"),heatLabel=mg.querySelector("b"),heatBar=mg.querySelector("i");
  const sight=()=>station>=0||first ? .5 : placing!=null ? .515 : .43;
  const motors=new Map(),spinRing=$("dfSpin");
  // Reserve unacknowledged rounds near the end of a belt. Ignore stale
  // reservations if a shot missed the server's timing window.
  const inFlight=[];
  function motor(id){
    if(!motors.has(id))motors.set(id,new window.DefenseRotor(config));
    return motors.get(id);
  }
  function stopMotor(reset=false){
    const rotor=motors.get(self);
    if(!rotor)return;
    if(rotor.on||reset){
      const now=performance.now();
      if(rotor.on)send("df_spin",false);
      window.__campusActionAudio?.motor?.(false,reset?0:rotor.speed(now));
      if(reset)motors.delete(self);
      else rotor.set(false,now);
      spinRing.style.display="none";
    }
  }
  function spin(now){
    const rotor=motor(self);
    if(!rotor.on){
      rotor.set(true,now);
      send("df_spin",true);
      window.__campusActionAudio?.motor?.(true,rotor.initial);
      spinRing.style.display="";
    }
    const speed=rotor.speed(now);
    if(speed<1){spinRing.style.strokeDashoffset=100*(1-speed);return false}
    if(spinRing.style.display!=="none")spinRing.style.display="none";
    return true;
  }
  const send=(...data)=>{if(active&&socket?.readyState===1)socket.send(JSON.stringify(data))};
  const playing=()=>active&&config&&state&&state.phase!=="lost";
  const blocked=()=>window.__campusModeOpen||window.__campusDead||document.hidden||shop.open||
    document.querySelector("#dfGuide[open],#dfMenu[open],#dfLink:not([hidden]),#name-prompt,#cover,#liveCard:not([hidden]),#tourBox.map-expanded,#roomOrientation:not([hidden]),#keyBindings[open]");
  function notice(msg){
    if(shop.open)return store.notice(msg);
    $("dfNotice").textContent=msg;clearTimeout(noticeTimer);
    noticeTimer=setTimeout(()=>$("dfNotice").textContent="",1600);
  }
  function keys(){
    for(const key of hud.querySelectorAll("kbd"))key.textContent=window.__keyLabel?.(key.dataset.code)||key.dataset.code.slice(3);
  }
  window.addEventListener("campus-keybindings-change",keys);keys();
  const depot=$("dfDepot");
  function nearDepot(pos){
    const d=config?.depot;
    return d&&pos&&Math.abs(d[1]-pos[1])<=1.65&&Math.hypot(d[0]-pos[0],d[1]-pos[1],d[2]-pos[2])<=config.depotReach;
  }
  function updateDepot(pos,now){
    depot.hidden=!playing()||station>=0||placing!=null||!nearDepot(pos)||blocked();
    if(depot.hidden)return;
    const full=[...owned,4].every(k=>reserve[k]>=config.reserve[k]&&ammo[k]>=config.capacity[k]);
    const text=now<takingUntil?"取弹中…":full?"弹药已满":"补齐全部弹药";
    if(depot.children[1].textContent!==text)depot.children[1].textContent=text;
    depot.firstChild.hidden=full||now<takingUntil;
  }
  let takingUntil=0;
  const supply=$("dfSupply"),supplyKey=supply.querySelector("kbd");
  const specials={
    orbital:["天穹轨道炮","轰击最前方敌群 · 半径 9 米","M5 6l9 9m-7 0h7V8M4 19l8 8m4-9 6-6 6 6-6 6zM19 27h10"],
    frost:["极寒脉冲","全场冰封 4 秒 · 首领 1.5 秒","M16 2v28M4 9l24 14M4 23 28 9M11 5l5 5 5-5M11 27l5-5 5 5M4 15l6-3-1-6M28 17l-6 3 1 6"],
    repair:["时光回溯","修复水晶 · 恢复 30 点耐久","M9 7h14l5 7-12 15L4 14zM4 14h24M16 9v11M11 15h10"]
  };
  const supplyIcon=supply.querySelector("path"),crateIcon=supplyIcon.getAttribute("d");
  let reward=null,nearest=null,nextSupplyHUD=0,supplyReady=0;
  function setSupply(item){
    reward=item;nearest=null;nextSupplyHUD=0;
    supply.hidden=true;
    supplyKey.dataset.code=item?"KeyZ":"KeyT";keys();
    supply.dataset.kind=item?.[1]||"";
    supplyIcon.setAttribute("d",item?specials[item[1]][2]:crateIcon);
  }
  function updateSupply(now,pos){
    if((!reward&&!state.crates?.length)||placing!=null||!playing()){
      if(!supply.hidden)supply.hidden=true;
      return;
    }
    if(now<nextSupplyHUD)return;
    nextSupplyHUD=now+100;
    let title,hint,ready;
    if(reward){
      const [,kind,count]=reward;
      title=specials[kind][0]+"  ×"+count;
      ready=kind==="repair"?state.hp<100:state.phase==="fight"&&state.hasTargets;
      hint=ready?specials[kind][1]:kind==="repair"?"水晶已满 · 受损后使用":"等待敌人进场";
      if(now<supplyReady){ready=false;hint="充能中…"}
    }else{
      let distance=Infinity,point;
      for(const [id,p] of state.crates){
        const d=Math.hypot(pos[0]-p[0],pos[1]-p[1],pos[2]-p[2]);
        if(d<distance){nearest=id;distance=d;point=p}
      }
      ready=distance<=config.crateReach;
      const heading=Math.atan2(point[0]-pos[0],pos[2]-point[2]);
      const direction=["北","东北","东","东南","南","西南","西","西北"][(Math.round(heading*4/Math.PI)+8)%8];
      title="补给宝箱 · "+(ready?"":direction+" ")+(distance/config.unit).toFixed(distance<13?1:0)+" m";
      hint=ready?"开启宝箱 · 随机限次奖励":distance>30?"按 "+(window.__keyLabel?.("KeyH")||"H")+" 回防至"+baseName():baseName()+" · 靠近后开启";
    }
    const head=supply.querySelector("b"),desc=supply.querySelector("small");
    if(head.textContent!==title)head.textContent=title;
    if(desc.textContent!==hint)desc.textContent=hint;
    supply.classList.toggle("ready",ready);supply.hidden=false;
  }
  function supplyAction(use){
    if(!playing()||blocked()||placing!=null)return;
    if(use){
      if(!reward)return notice("靠近金色宝箱领取奖励");
      if(performance.now()<supplyReady)return;
      if(reward[1]==="repair"){
        if(state.hp>=100)return notice("水晶耐久已满 · 奖励已保留");
      }else if(state.phase!=="fight"||!state.hasTargets)return notice("等待敌人进场 · 奖励已保留");
      send("df_use_supply",reward[0],reward[2]);
    }else{
      if(reward)return notice("请先用完当前宝箱奖励");
      if(!state.crates?.length)return notice("暂无落地宝箱");
      const w=world(),pos=w?.getPlayer()?.position;
      if(!pos)return;
      nextSupplyHUD=0;updateSupply(performance.now(),pos);
      if(!supply.classList.contains("ready"))return notice("请靠近"+baseName()+"的金色宝箱");
      w.syncMovement();send("df_open_crate",nearest);
    }
  }
  supply.onclick=()=>supplyAction(!!reward);
  const tower=id=>state?.towers.find(t=>t[0]===id);
  const actions={
    focus:id=>art?.focus(id),
    repair(kind,id,hp){
      world().syncMovement();
      send("df_repair",kind,id,hp);
    },
    upgrade(id,level){
      const t=tower(id);
      if(t)send("df_build",id,t[1],level);
    },
    remove(id){
      const t=tower(id);
      if(t)send("df_remove",id,t[2],t[3]);
    },
    relocate(id){
      const t=tower(id);
      if(!t)return;
      release(true);moving=t;place(t[1]);
    }
  };
  const keyLabel=code=>window.__keyLabel(code);
  function shopDistance(){
    const p=world()?.getPlayer()?.position,h=config.roads[0].at(-1);
    if(!p)return null;
    const distance=Math.hypot(p[0]-h[0],p[1]-h[1],p[2]-h[2]);
    return Math.abs(p[1]-h[1])<=3&&distance<=config.shopRadius?0:Math.ceil(distance/config.unit);
  }
  function funds(){
    return state.unlimited?Infinity:Math.max(0,state.income-spent);
  }
  function wallet(){
    $("dfCash").textContent=state.unlimited?"∞":"军费 "+funds()+(config.escape?"":"　工事金 "+state.cash);
  }
  function receiveKit(kit){
    ({loadout,owned,ammo,reserve,spent}=kit);
    selected=loadout.find(k=>k!=null);
    lastPrimary=previousSlot=loadout.indexOf(selected);
    loading=pinAt=null;stowAt=nextFire=0;inFlight.length=0;
    grenadeAt=performance.now()+kit.grenadeMs;
  }
  function renderShop(){
    if(shop.open)store.render({state,art,loadout,owned,config,names,place,ammo,reserve,funds:funds(),distance:shopDistance(),
      restock(k,fill){send("df_restock",k,fill)},
      returnHome(){resumeFromShop();travel(false)},
      levels:levels[self]||initialLevels,
      upgradeWeapon(k,tier){
        if(playing()&&tier<3&&level(self,k)===tier)send("df_upgrade",k,tier);
      },
      buy(slot,k){
        resumeFromShop();
        const current=loadout.indexOf(k);
        if(current===slot||slot>=3&&current>=0)return choose(current);
        selected=k;
        send("df_buy",slot,k);
      },
      ...actions
    });
  }
  function stopPlacing(){
    moving=placing=site=null;art?.preview(null);$("dfPlace").hidden=true;
    if(state)draw(state);
    window.__campusRequestRender?.();
  }
  // Capture during the user's click/keypress, never on a delayed server reply.
  function resumeFromShop(){
    shop.close();
    if(playing()&&!blocked())window.__campusDesktop?.capture();
  }
  function requestStation(){
    if(!playing()||blocked()||placing!=null||pending)return;
    if(station>=0)return send("df_mount",-1);
    const w=world(),pos=w.getPlayer()?.position;
    if(!pos)return;
    const index=window.__defenseInteract.aimedPost(w,pos,state,config);
    if(index==null)return;
    if(state.seats[index]!=null)return notice("这挺机枪已有队友操作");
    window.__campusDesktop?.capture();
    w.syncMovement();
    send("df_mount",index);
  }
  function setStation(i,heat=0,hot=false){
    if(station===i)return;
    release(true);stopMotor(true);window.__defenseDial?.hide();
    window.__defenseRecoil.reset();
    nextFire=aimUntil=0;
    window.__defenseInteract.clear();
    postFlights.clear();station=i;
    hud.classList.toggle("mounted",i>=0);mg.hidden=i<0;
    if(i>=0){
      const [x,y,z]=config.posts[i],w=world();
      const yaw=config.postYaw[i];
      w.teleportPlayer(x-.9*Math.sin(yaw),z-.9*Math.cos(yaw),y+.04,yaw);
      window.__campusMobKit.camera.rotation.x=-.015;
      w.syncMovement();
      window.__campusHands?.select("empty");
      window.__defenseADS.equip(0);
      mgHeat=heat;mgAt=performance.now();overheated=hot;
      heatHUD(mgAt);
      aim.hidden=false;
      notice("已接管机枪 · 左键开火，松开散热");
    }else{
      window.__campusHands?.select(guns[self]===3?"sword":"empty");
      window.__defenseADS.equip(guns[self]);
      paintGun();
      world()?.recheckFooting();
    }
    window.__campusRequestRender?.();
  }
  function heatHUD(now){
    const heat=Math.max(0,mgHeat-Math.max(0,now-mgAt)*.001*config.postCool);
    if(overheated&&heat<=config.postUnlock){overheated=false;notice("机枪已冷却")}
    const unlock=Math.max(0,mgAt-now)*.001+(heat-config.postUnlock)/config.postCool;
    const label=overheated?"冷却 "+unlock.toFixed(1)+" s":"热量 "+Math.round(heat)+"%";
    if(heatLabel.textContent===label)return;
    heatLabel.textContent=label;
    heatBar.style.transform="scaleX("+heat*.01+")";
    mg.style.setProperty("--heat",overheated?"#ff6552":heat>70?"#ffbd55":"#78fce3");
  }
  function initArt(kit){
    if(art)return;
    art=window.createDefenseArt(kit,config);
    art.update(state.towers);art.syncCrates(state.crates||[]);
    state.walls.forEach((hp,i)=>art.arch.damage(i,hp,false));
  }
  function toggleShop(){
    if(station>=0)return;
    if(shop.open)return resumeFromShop();
    if(placing!=null)return stopPlacing();
    if(!playing()||blocked())return;
    release(true);
    window.__campusDesktop?.release();
    window.__defenseDial?.hide();
    world()?.syncMovement();
    store.open(loadout.indexOf(selected),shopDistance()===0&&
      (selected===4?!reserve[4]:config.capacity[selected]&&reserve[selected]<config.capacity[selected]));shop.showModal();renderShop();
  }
  $("dfBuild").onclick=toggleShop;
  $("dfClose").onclick=resumeFromShop;
  shop.addEventListener("cancel",e=>{e.preventDefault();resumeFromShop()});
  function place(k){
    if(shop.open)shop.close();placing=k;previewAt=0;site=null;
    $("dfPlace").hidden=false;draw(state);
    window.__campusDesktop?.capture();
  }
  function preview(w,pos){
    const ray=w.aimRay(innerWidth*.5,innerHeight*sight());
    if(!ray){site=null;return}
    const limit=28,dist=w.sightDistance(ray,limit);
    const p=ray.origin.map((v,i)=>v+ray.direction[i]*dist);
    const [x,y,z]=p,home=config.roads[0].at(-1);
    let error="";
    if(dist>=limit||Math.hypot(pos[0]-x,pos[1]-y,pos[2]-z)>24)error="请瞄准附近的地面、楼板或屋顶";
    else if(Math.hypot(x-home[0],y-home[1],z-home[2])<4.2||state.towers.some(t=>t[0]!==moving?.[0]&&Math.hypot(x-t[3][0],y-t[3][1],z-t[3][2])<3.1))error="与水晶或其他塔太近";
    else if(Math.hypot(x-config.depot[0],y-config.depot[1],z-config.depot[2])<2.6)error="请避开弹药箱";
    else if(config.posts.some(([a,b,c])=>Math.hypot(x-a,y-b,z-c)<2.35)||
      config.barriers.some(([[a,b,c]])=>Math.hypot(x-a,y-b,z-c)<2.4))error="请避开固定机枪和围挡";
    else if(state.crates?.some(([,c])=>Math.hypot(x-c[0],y-c[1],z-c[2])<2.7))error="请避开补给宝箱";
    else if(!moving&&state.towers.length>=config.maxTowers)error="已达房间布防上限";
    else if(!moving&&!state.unlimited&&state.cash<config.towers[placing][0])error="工事金不足";
    else if(!window.__defensePlatforms.clearSite(w,p,config.towerHeights[placing]*config.unit))
      error="需要平整的落点和足够的净空";
    site=error?null:p;
    art.preview(placing,dist<limit?p:null,!error,moving?.[0]);
    $("dfPlace").textContent=store.towerName(config,placing,moving?.[2]||1)+"　·　"+(error||(moving?"左键移动":"左键建造"))+"　/　右键取消";
    $("dfPlace").style.color=error?"#ff9b7e":"#84f7e1";
  }
  window.addEventListener("pointerdown",e=>{
    if(placing!=null&&e.button===2){e.stopImmediatePropagation();e.preventDefault();stopPlacing()}
  },true);
  let nextRift=0;
  function travel(front,rift=false){
    if(config?.escape||station>=0)return;
    if(placing!=null)stopPlacing();
    if(performance.now()<travelAt)return notice("传送冷却中");
    if(rift&&state?.intel&&state.rifts?.length){
      send("df_travel",2+(nextRift++%state.rifts.length));
    }else send("df_travel",front?1:0);
  }
  $("dfFront").onclick=e=>travel(true,e.shiftKey);
  $("dfFront").title="备战时按住 Shift 传送到虚空之门";
  $("dfHome").onclick=()=>travel(false);
  $("dfPlay").onclick=()=>send(state.phase==="lost"?"df_reset":"df_start");
  const bossBar=$("dfBoss");
  function updateBoss(boss){
    bossBar.hidden=!boss||!boss[1];
    if(bossBar.hidden)return;
    const [,hp,max,dist,seconds]=boss;
    bossBar.classList.toggle("charging",!!seconds);
    bossBar.querySelector("b").textContent=hp+" / "+max;
    bossBar.querySelector("i").style.transform="scaleX("+hp/max+")";
    bossBar.querySelector("span").textContent=seconds?"轰击水晶 · "+seconds+" 秒":dist>20?gates[0]+" · "+dist+" m":"正在破墙";
  }
  function drawSurvival(s,previous){
    const fight=s.phase==="fight",lost=s.phase==="lost";
    const seconds=fight?Math.min(300,Math.max(0,Math.ceil(s.wait))):lost?0:300;
    const time=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");
    const down=s.eliminated.includes(self);
    if(down&&!window.__campusDead){
      release(true);shop.close();guard.clear();stopMotor(true);
      window.__defenseDial?.hide();
    }
    window.__campusHealth?.syncEscape(down?0:s.vitals[self]);
    hud.classList.toggle("downed",down);
    hud.classList.toggle("urgent",fight&&seconds<=30);
    $("dfLife").textContent=time;
    $("dfScore").lastElementChild.style.width=seconds/3+"%";
    const wave=fight||lost?s.wave:s.wave+1;
    $("dfWave").textContent=`第 ${wave} 波 · ${s.alive} 人存活`;
    $("dfDanger").textContent=!fight?"":down?"你已倒下 · 队友坚持到计时结束即可复活":
      seconds<=30?"最后 "+seconds+" 秒 · 保持移动":"生化大逃亡 · 至少一人存活至倒计时结束";
    if(fight){
      if(previous!==s.phase)notice("警戒四周 · 感染者正在追踪你");
      return;
    }
    prompt.firstChild.textContent=({ready:"生化大逃亡 · "+baseName(),countdown:"感染者即将出现",
      break:"第 "+s.wave+" 波幸存 · 军费 +"+s.bonus[0],lost:"全队覆没"})[s.phase];
    prompt.children[1].textContent=lost?`成功逃生 ${Math.max(0,s.wave-1)} 波 · 全队击败 ${s.kills} 只`:
      s.phase==="ready"?`每波 5 分钟 · 出生点按 ${keyLabel("KeyB")} 买枪 · 弹药箱按 ${keyLabel("KeyT")} 补满`:
      s.phase==="break"?`全员已归队 · ${s.wait} 秒后下一波 · 按 ${keyLabel("KeyB")} 补给`:
      "至少一人坚持 5 分钟 · 下一波全员复活";
  }
  function draw(s){
    const previous=state?.phase,stateBeforeWave=state?.intel?.wave;
    const count=s.phase==="countdown"?s.wait:0;
    if(lastCount!==count){
      lastCount=count;
      const el=$("dfCount");
      el.hidden=!count;
      el.classList.toggle("urgent",count<=3);
      el.lastElementChild.textContent=count;
      if(count)el.lastElementChild.animate?.([{transform:"scale(1.24)"},{transform:"scale(1)"}],{duration:240});
      window.__dfBrief?.count(count);
    }
    if(s.towers)art?.update(s.towers);
    else s.towers=state?.towers||[];
    if(s.towers!==state?.towers||s.walls.some((hp,i)=>hp!==state?.walls[i]))
      window.__defensePlatforms.update(s.towers,config,s.walls);
    if(s.phase==="lost"||s.phase==="ready"){
      if(reward)setSupply(null);
      supplyReady=0;
    }
    if(state&&s.crates?.some(([id])=>!state.crates?.some(([old])=>old===id))){
      notice("金色宝箱空投 · "+baseName());sound(7);
    }
    art?.syncCrates(s.crates||[]);
    if(previous==="fight"&&s.phase!=="fight"){
      guard.stop();threat.hidden=true;
    }
    if(previous!==s.phase&&s.phase==="lost")guard.clear();
    if(station>=0&&(s.phase==="lost"||s.seats[station]!==self))setStation(-1);
    if(art)s.walls.forEach((hp,i)=>{if(state?.walls[i]!==hp)art.arch.damage(i,hp,false)});
    if(s.boss&&s.boss[0]!==state?.boss?.[0])notice("巨型巢母现身 · 集火"+gates[0]);
    updateBoss(s.boss);
    state=s;
    if(s.intel?.wave!==undefined&&s.intel.wave!==stateBeforeWave)nextRift=0;
    window.defenseIntel.update(s,config);
    window.defenseRifts.update(s,config);
    if(moving){
      const current=tower(moving[0]);
      if(!current||current[2]!==moving[2]||moving[3].some((v,i)=>v!==current[3][i])){
        stopPlacing();notice("队友已调整这座塔");return;
      }
    }
    const fight=s.phase==="fight",end=!playing();
    wallet();
    if(config.escape)drawSurvival(s,previous);
    else{
      $("dfLife").textContent="◆  水晶 "+s.hp+"%";
      $("dfScore").lastElementChild.style.width=s.hp+"%";
      $("dfWave").textContent=`第 ${s.intel?.wave||s.wave||1} 波 · ${s.theme||"无尽"}`;
      $("dfDanger").textContent=fight?`剩余 ${s.remaining}${s.lane==null?"":"　·　"+(s.riftLead?"虚空先锋":gates[s.lane])+"距水晶 "+s.distance+" m"}`:"";
    }
    prompt.hidden=fight||placing!=null;
    aim.hidden=end||station<0&&guns[self]===3&&placing==null;
    aim.style.top=placing!=null&&!first?"51.5%":"";
    $("dfBuild").disabled=end;
    if(!fight){
      if(!config.escape){
        prompt.firstChild.textContent=({ready:baseName()+" · 备战",countdown:"入侵信号锁定",break:(s.wave%config.bossInterval===0?"击退巢母":"守住了")+" · 军费 +"+s.bonus[0]+" · 工事金 +"+s.bonus[1],lost:"防线失守"})[s.phase];
        prompt.children[1].textContent=end?`守住 ${s.wave-1} 波 · 全队击败 ${s.kills} 只`:s.phase==="ready"?
          (station>=0?"无限弹药 · 一发穿透 3 只":"击杀全队分红 · 水晶旁按 "+keyLabel("KeyB")+" 买枪 · 弹药箱按 "+keyLabel("KeyT")+" 补满"):s.phase==="countdown"?s.rifts?.length?"三路夹击 · 虚空之门即将开启":gates.join("、")+" · 准备迎击":`${s.wait} 秒后下一波 · ${keyLabel("KeyH")} 回基地 · ${keyLabel("KeyB")} 补弹升级`;
      }
      $("dfPlay").querySelector("kbd").hidden=end;
      $("dfPlay").querySelector("b").textContent=end?"再来一局":s.phase==="ready"?"开始倒计时":"立即开波";
      if(end){
        if(placing!=null)stopPlacing();
        release(true);shop.close();
        if(previous!==s.phase)window.__campusDesktop?.release();
      }
    }else if(!config.escape&&previous!==s.phase)notice(s.wave%config.bossInterval===0?"巢母来袭 · 守住"+baseName():s.rifts?.length?"虚空之门已开启 · 留意紫色标记":"三路来袭 · 前线直达最紧急一路");
    renderShop();
  }
  hud.addEventListener("click",e=>e.target.closest("button")?.blur());
  function cycleSlots(start,step,count){
    for(let i=1;i<=count;i++){
      const slot=(start+i*step+count)%count;
      if(loadout[slot]!=null)return choose(slot);
    }
  }
  function resupplyHint(){
    if(nearDepot(world()?.getPlayer()?.position))return keyLabel("KeyT")+" 补齐弹药";
    return shopDistance()===0?keyLabel("KeyB")+" 免费补给":config.escape?"返回出生点补给":keyLabel("KeyH")+" 回基地补给";
  }
  function choose(slot){
    if(station>=0||!playing()||blocked()||slot<0||slot>=loadout.length)return;
    const k=loadout[slot];
    if(k==null)return;
    if(k===4&&!reserve[4])return notice("手雷已耗尽 · "+resupplyHint());
    if(placing!=null)stopPlacing();
    if(k===4){
      if(selected!==4)previousSlot=Math.max(0,loadout.indexOf(selected));
      window.__defenseDial?.hide();
    }else window.__defenseDial?.show(slot,loadout);
    if(slot<3)lastPrimary=slot;
    if(selected===k)return;
    release(true);stowAt=0;selected=k;
    send("df_gun",k);
  }
  function paintGun(){
    if(station>=0)return;
    const k=guns[self],isGun=config.capacity[k]>0,now=performance.now();
    const bar=$("dfBar"),button=$("dfReload"),count=ammo[k],capacity=config.capacity[k];
    const low=isGun&&count<capacity&&count<=Math.ceil(capacity*.2),cooling=k===4&&grenadeAt>now;
    const tier=level(self,k);
    const at=loadout.indexOf(k);
    if(bar.dataset.level!==String(tier)||bar.dataset.slot!==String(at)){
      bar.dataset.slot=at;
      bar.dataset.level=tier;
      $("dfTier").textContent=(at>=0&&at<3?"ABC"[at]+" · ":"")+"LV "+tier;
    }
    if(bar.dataset.item!==String(k)){
      bar.dataset.item=k;
      window.__defenseADS.equip(k);
      bar.style.setProperty("--tint",window.__defenseTint(k));
      $("dfProfile").innerHTML=window.__defenseIcon(k);
      $("dfSwitch").querySelector("b").textContent=names[k];
      $("dfSwitch").title=k===6?"单击右键 · 2× / 5× / 收镜":isGun?"切换装备 · 按住右键精瞄":"切换装备";
    }
    bar.classList.toggle("loading",!!loading);
    bar.classList.toggle("low",low&&!loading);
    button.querySelector("strong").textContent=isGun?count:k===3?"近战":cooling?Math.ceil((grenadeAt-now)/1000)+"s":"× "+reserve[4];
    button.querySelector("span").textContent=isGun?reserve[k]:"";
    button.querySelector("em").textContent=isGun?
      (loading?"换弹中":!reserve[k]?resupplyHint():low?"立即换弹":"换弹"):k===3?"长按重击 · 右键刀气":!reserve[4]?resupplyHint():cooling?"冷却中":pinAt!=null?"松开投掷":"按住备投";
    button.querySelector("kbd").hidden=!isGun||!!loading||!reserve[k];
    button.disabled=!isGun;
    button.title=isGun?(loading?"装填中":"换弹"):"";
    if(!loading){
      const fill=isGun?count/capacity:cooling?1-(grenadeAt-now)/(config.guns[k][0]*1000):1;
      $("dfProgress").style.width=Math.max(0,Math.min(1,fill))*100+"%";
    }
    aim.hidden=!playing()||k===3&&placing==null;
  }
  function reload(){
    if(station>=0)return;
    const k=guns[self];
    if(config.capacity[selected]&&!reserve[selected])return notice("备用弹药耗尽 · "+resupplyHint());
    if(playing()&&config.capacity[selected]&&(!loading||selected!==k)&&ammo[selected]<config.capacity[selected]&&placing==null)send("df_reload");
  }
  $("dfReload").onclick=reload;
  $("dfSwitch").onclick=()=>window.__defense.cycle(1);
  function fire(now,pos,throwing=false){
    const w=world(),k=guns[self];
    if(station>=0){
      if(now<nextFire||overheated)return;
      const ray=w.aimRay(innerWidth*.5,innerHeight*.5);
      if(!ray)return;
      const distance=w.sightDistance(ray,config.postRange);
      if(!(distance>0&&Number.isFinite(distance)))return;
      const seq=postSeq=(postSeq+1)&65535;
      send("df_mg",...ray.direction,distance,seq);
      const at=performance.now();
      const end=ray.origin.map((v,i)=>v+ray.direction[i]*distance);
      const flight=art?.arch.shot(station,end,false,true);
      // No round trip on trigger pull. Only the server may confirm impacts.
      if(postFlights.size>=16)postFlights.delete(postFlights.keys().next().value);
      postFlights.set(seq,flight);
      nextFire=at+config.postInterval*1000-(at-nextFire<32?Math.min(12,at-nextFire):0);
      sound(12);
      return;
    }
    if(socket?.readyState!==1||k===3||k!==selected||k===4&&(!throwing||!reserve[4]||now<grenadeAt))return;
    if(loading&&(k!==1||!ammo[1]))return;
    if(k===0&&ammo[k]&&!spin(now)){
      // Pay the first collision query during spin-up, then aim again at discharge.
      if(!preparedSight&&motor(self).speed(now)>.16){
        const ray=w.aimRay(innerWidth*.5,innerHeight*sight());
        if(ray){w.sightDistance(ray,config.guns[k][1]*config.unit);preparedSight=true}
      }
      return;
    }
    if(now<nextFire)return;
    if(config.capacity[k]&&!ammo[k]){
      sound(9);reload();nextFire=now+300;
      if(!reserve[k]){holding=false;stopMotor()}
      return;
    }
    if(k===0){
      while(inFlight.length&&now-inFlight[0]>240)inFlight.shift();
      if(inFlight.length>=ammo[0])return;
    }
    const ray=w.aimRay(innerWidth*.5,innerHeight*sight());
    if(!ray)return;
    const [delay,reach]=config.guns[k];
    const distance=w.sightDistance(ray,reach*config.unit+Math.hypot(...ray.origin.map((v,i)=>v-pos[i])));
    if(!Number.isFinite(distance))return;
    w.syncMovement();send("df_fire",...ray.origin,...ray.direction,distance);
    // The first campus raycast can be expensive. Start the cooldown at send,
    // not at pointerdown, or the server rejects round two as too early.
    const at=performance.now();
    if(k===0)inFlight.push(at);
    sound(k===4?8:k>=5?k+10:k);
    // Fire through the last rendered reticle, then move the camera for the
    // next round. Local kick must not depend on the round-trip to df_shot.
    if(config.capacity[k]){
      window.__defenseRecoil.shot(k,window.__defenseADS.amount,at);
      art?.kick(w.getActorRoot(),k,at);
    }
    aimUntil=at+800;
    // Carry a small amount of frame jitter at 20 rounds/s, never a stalled frame.
    const drift=k===0&&at-nextFire<32?Math.min(14,at-nextFire):0;
    nextFire=at-drift+(k===4?460:delay*1000);
    if(k===4){grenadeAt=at+delay*1000;stowAt=at+590;paintGun()}
    if(k===7||k===9||k===14)holding=false;
  }
  function press(){
    if(performance.now()<takingUntil)return;
    if(!playing()||blocked())return;
    if(placing!=null){
      const w=world(), pos=w?.getPlayer()?.position;
      if(!pos)return;
      preview(w,pos);
      if(site){
        // Request pointer lock within the click. A delayed server acknowledgement
        // must never undo a later Esc or steal focus back from a dialog.
        window.__campusDesktop?.capture();
        if(moving)send("df_relocate",moving[0],moving[2],moving[3],site);
        else send("df_build",site,placing,0);
      }
      return;
    }
    if(station>=0&&overheated)return;
    if(station<0&&guns[self]===3)return window.__campusHands?.press("defense");
    if(station<0&&selected===4){
      const now=performance.now();
      if(!reserve[4])return notice("手雷已耗尽 · "+resupplyHint());
      if(guns[self]===4&&pinAt==null&&now>=Math.max(grenadeAt,nextFire)){
        pinAt=now;sound(25);paintGun();window.__campusRequestRender?.();
      }
      return;
    }
    holding=true;
    const pos=world()?.getPlayer()?.position;
    if(pos)fire(performance.now(),pos);
  }
  function release(cancel=false){
    if(pinAt!=null){
      pinAt=null;
      const pos=world()?.getPlayer()?.position;
      if(!cancel&&pos&&playing()&&!blocked()&&station<0&&guns[self]===4)fire(performance.now(),pos,true);
      if(config)paintGun();
      window.__campusRequestRender?.();
    }
    if(cancel)stowAt=0;
    holding=false;
    stopMotor();
    if(cancel){window.__defenseADS?.release();window.__campusHands?.cancel("defense")}
    else window.__campusHands?.release("defense");
  }
  window.addEventListener("pointerup",e=>{if(active&&e.button===0)release()},true);
  window.addEventListener("mouseup",e=>{if(active&&e.button===0&&(e.buttons&2))release()},true);
  for(const event of ["blur","pointercancel"])window.addEventListener(event,()=>release(true));
  document.addEventListener("visibilitychange",()=>release(true));
  window.addEventListener("keydown",e=>{
    if(!active||!document.body.classList.contains("walking")||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||
      e.target?.closest?.("input,textarea,select,[contenteditable=true]"))return;
    if((e.code==="Escape"||e.code==="KeyB")&&(shop.open||placing!=null)){
      e.preventDefault();e.stopImmediatePropagation();
      if(!e.repeat)toggleShop();
      return;
    }
    if(e.code==="KeyG"){
      if(e.repeat||blocked()||placing!=null||prompt.hidden||!["ready","break","countdown"].includes(state?.phase)||
          document.querySelector("dialog[open],#teamPanel:not([hidden]),#touchMenu:not([hidden]),#modeSelectModal:not([hidden])"))return;
      e.preventDefault();e.stopImmediatePropagation();
      $("dfPlay").click();
      return;
    }
    if(blocked()||!["Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyH","KeyJ","KeyR","KeyT","KeyZ","KeyE","KeyI","KeyK"].includes(e.code))return;
    e.stopImmediatePropagation();e.preventDefault();
    if(e.repeat)return;
    if(config?.escape&&["KeyI","KeyK","KeyF","KeyH"].includes(e.code))return;
    if(e.code==="KeyI")return window.defenseIntel.toggle();
    if(e.code==="KeyE")return toggleGuard();
    if(e.code==="KeyK")return requestStation();
    if(station>=0&&e.code!=="KeyJ")return;
    if(e.code==="KeyT"&&station<0&&placing==null&&nearDepot(world()?.getPlayer()?.position)){
      if(performance.now()>=takingUntil){release(true);world().syncMovement();send("df_resupply")}
      return;
    }
    if(e.code==="KeyT"||e.code==="KeyZ")return supplyAction(e.code==="KeyZ");
    if(e.code==="KeyB")return toggleShop();
    if(e.code==="KeyR")return reload();
    if(e.code==="KeyJ")press();
    else if(e.code==="Digit1"){
      const current=loadout.indexOf(selected);
      if(current>=0&&current<3)cycleSlots(current,1,3);
      else choose(loadout[lastPrimary]==null?loadout.findIndex(k=>k!=null):lastPrimary);
    }else if(e.code.startsWith("Digit"))choose(Number(e.code.slice(5))+1);
    else travel(e.code==="KeyF",e.code==="KeyF"&&e.shiftKey);
  },true);
  window.addEventListener("keyup",e=>{if(active&&e.code==="KeyJ")release()});
  const board=document.createElement("aside");
  board.id="dfBoard";board.hidden=true;
  board.innerHTML=`<header><div><small>校园防线 2126　/　本局战绩</small><strong></strong></div><b></b></header>
    <div><table><thead><tr><th>房间成员</th><th>生命</th><th>击杀</th><th>死亡</th></tr></thead><tbody></tbody></table></div>
    <footer>击杀含本人建造的炮塔　·　松开 <kbd></kbd> 收起</footer>`;
  const boardStyle=document.createElement("style");
  boardStyle.textContent=`
    #dfBoard{position:fixed;left:50%;top:46%;transform:translate(-50%,-50%);z-index:150;pointer-events:none;
      width:min(610px,78vw);color:#e3f6ff;font:600 15px/1.5 system-ui,sans-serif;font-variant-numeric:tabular-nums;
      border:1px solid #a6e5ff52;border-radius:12px;background:linear-gradient(120deg,#081625f5,#142d3ef5);box-shadow:0 18px 70px #02081266;overflow:hidden}
    #dfBoard header{display:flex;align-items:center;justify-content:space-between;padding:17px 22px;background:#30608038}
    #dfBoard small,#dfBoard b{color:#88efdf;font-size:13px}
    #dfBoard strong{display:block;font-size:18px}
    #dfBoard>div{max-height:55dvh;overflow-y:auto;pointer-events:auto}
    #dfBoard table{width:100%;border-collapse:collapse;table-layout:fixed;color:inherit;font:inherit}
    #dfBoard :is(td,th){height:40px;text-align:center;border-bottom:1px solid #d3ffff18}
    #dfBoard th{position:sticky;top:0;background:#101f30;font-size:12px;color:#a7c3db}
    #dfBoard :is(td,th):first-child{width:47%;text-align:left;padding-left:22px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    #dfBoard tr.mine{background:#3dd1ce24;color:#92fff2;box-shadow:inset 3px 0 #7de8da}
    #dfBoard td:nth-child(3){color:#ffda8a;font-size:18px}
    #dfBoard footer{padding:11px 22px;color:#a9c5da;font-size:12px}
    #dfBoard kbd{font:inherit;color:white}`;
  document.head.append(boardStyle);document.body.append(board);
  let poll;
  function closeBoard(){
    clearInterval(poll);poll=null;board.hidden=true;
  }
  function resetBoard(){
    closeBoard();
    board.querySelector("tbody").replaceChildren();
    board.querySelector("header b").textContent="";
  }
  function showBoard(){
    if(poll||!active)return;
    const request=()=>{
      if(!active||document.hidden||document.querySelector("dialog[open],#liveCard:not([hidden]),#tourBox.map-expanded"))return closeBoard();
      send("df_scores");
    };
    board.querySelector("small").textContent=(config?.escape?"生化大逃亡":"校园防线 2126")+"　/　本局战绩";
    board.querySelector("footer").firstChild.textContent=(config?.escape?"坚持到下一波，全员复活":"击杀含本人建造的炮塔")+"　·　松开 ";
    board.querySelector("strong").textContent=$("dfRoomName").textContent+"　"+$("dfRoom").textContent;
    board.querySelector("kbd").textContent=window.__keyLabel("Tab");
    board.hidden=false;poll=setInterval(request,850);request();
  }
  function scores(host,rows,total){
    if(board.hidden)return;
    board.querySelector("header b").textContent=rows.length+" 人在线　/　全队击杀 "+total;
    const body=board.querySelector("tbody");
    body.replaceChildren();
    rows.sort((a,b)=>b[2]-a[2]||a[3]-b[3]||a[0]-b[0]);
    for(const [id,name,kills,deaths,hp] of rows){
      const row=body.insertRow();
      if(id===self)row.className="mine";
      row.insertCell().textContent=name+(id===self?"  ·  我":"")+(id===host?"  ·  房主":"");
      for(const v of [hp||(config?.escape?"已倒下":"复活中"),kills,deaths])row.insertCell().textContent=v;
    }
  }
  window.addEventListener("keyup",e=>{if(e.code==="Tab")closeBoard()},true);
  window.addEventListener("blur",closeBoard);
  document.addEventListener("visibilitychange",closeBoard);
  function toggleGuard(){
    if(!playing()||blocked())return;
    if(guard.cooling())return guard.showCooldown();
    world()?.syncMovement();
    send("df_guard");
  }
  $("dfGuard").onclick=toggleGuard;
  function warnShot(delay,kind){
    threatUntil=performance.now()+delay*1000;
    threat.textContent=(kind==="spitter"?"双发酸液":kind==="lancer"?"棱光重击":"远程锁定")+" · 横移躲避"+(guard.cooling()?"":guard.active()?"或面向射手":"或按 "+window.__keyLabel("KeyE")+" 迎击");
    threat.classList.remove("hurt","blocked");
    threat.hidden=false;
  }
  function attacks(events){
    const w=world(),pos=w?.getPlayer()?.position,now=performance.now();
    if(!pos||!config||$("cover"))return;
    for(const [kind,id,target,value,name,point,absorbed=0,side=0] of events){
      const warning=kind==="warn";
      if(warning){
        const group=w.getRemoteGroup(id);
        if(group)group.userData.strike={at:now+value*1000,delay:value*1000};
      }
      if(kind==="block"){
        const total=guard.block(target,absorbed,side);
        if(target===self){
          threatUntil=now+720;
          threat.textContent=(total>absorbed?"连续格挡":"护盾格挡")+"  "+total+"  ·  "+name.split("·")[0];
          threat.classList.remove("hurt");
          threat.classList.add("blocked");
          threat.hidden=false;
        }
        continue;
      }
      if(target!==self||window.__campusDead)continue;
      let damage=0;
      if(!warning&&config.escape){
        // Server owns survival health. Only display the attack here.
        damage=value;
      }else if(!warning){
        // Check the actual mesh at chest height for pillars and raised walkways
        // missing from the outdoor navigation grid. Only the victim casts a ray.
        const origin=[pos[0],pos[1]+1,pos[2]];
        const delta=[point[0]-origin[0],point[1]+.9-origin[1],point[2]-origin[2]];
        const length=Math.hypot(...delta);
        if(length>.1 && w.sightDistance({origin,direction:delta.map(x=>x/length)},length)<length-.08)continue;
        damage=window.__campusHealth?.damage(value,"defense",name);
        if(!damage)continue;
      }
      threatUntil=now+(warning?value*1000:650);
      threat.textContent=name.split("·")[0]+(warning?" 近袭 · 快闪避":"  −"+damage+" 生命");
      threat.classList.remove("blocked");
      threat.classList.toggle("hurt",!warning);
      threat.hidden=false;
    }
  }
  function frame(now){
    if(!active)return;
    raf=requestAnimationFrame(frame);
    const w=world(),kit=window.__campusMobKit;
    if(!config||!kit||!w?.isWalking()||document.hidden){if(holding||pinAt!=null)release(true);return}
    const pos=w.getPlayer()?.position;
    if(!pos)return;
    const playerHealth=window.__campusHealth;
    updateVitals(Math.round(playerHealth?.get()??100),playerHealth?.MAX_HP??100);
    if(!threat.hidden&&now>=threatUntil)threat.hidden=true;
    initArt(kit);
    if(station>=0)heatHUD(now);
    updateSupply(now,pos);updateDepot(pos,now);
    if(pending&&!$("cover")){
      if(w.teleportPlayer(pending[0][0],pending[0][2],pending[0][1]+.12,pending[1])){
        window.__defenseRecoil.reset();
        if(entering&&!w.firstPerson)$("perspective").click();
        entering=false;
        pending=null;window.__campusRequestRender?.();
        if(!$("dfLink")?.hidden)requestAnimationFrame(()=>requestAnimationFrame(()=>window.__dfBrief?.ready()));
      }
    }
    if(now>=lastArea){
      $("dfArea").textContent=window.__campusAreaName(pos[0],pos[2]);
      if(shop.open)renderShop();
      if(!reserve[guns[self]]&&config.capacity[guns[self]])paintGun();
      lastArea=now+450;
    }
    if(placing!=null&&now>=previewAt){preview(w,pos);previewAt=now+50}
    if(!playing()||blocked()||placing!=null){
      window.__defenseInteract?.clear();
      if(holding||pinAt!=null||window.__defenseADS.active)release(true);
    }else if(!config.escape&&station<0)window.__defenseInteract?.frame(now,w,pos,state,config,actions);
    else window.__defenseInteract?.clear();
    decals?.frame(now);
    if(stowAt&&now>=stowAt){
      stowAt=0;
      if(selected===4&&placing==null)choose(previousSlot);
    }
    if(holding)fire(performance.now(),pos);
    if(loading){
      const t=Math.max(0,Math.min(1,(now-loading.start)/loading.duration));
      $("dfProgress").style.width=t*100+"%";
      const k=guns[self];
      if(!loading.inserted&&t>(k===14?.73:.58)&&k!==1&&k!==2){sound(6);loading.inserted=true}
      if((k===0||k===10||k===14)&&t>.81&&!loading.latch){sound(5);loading.latch=true}
    }
    if(guns[self]===4){
      const remaining=Math.max(0,Math.ceil((grenadeAt-now)/1000));
      if(remaining!==lastTimer){lastTimer=remaining;paintGun()}
    }
    window.defenseIntel.frame(kit,now);
    window.defenseRifts.frame(kit,now,pos);
    guard.frame(kit,w,now,pos,first,state.towers);
    art.frame(now,pos,state.hp);
    if(!pending)window.defenseTutorial.frame();
  }
  function report(hits){
    if(!hits.length)return;
    for(const [id] of hits){
      const g=world().getRemoteGroup(id);
      if(g)g.userData.hit=performance.now();
    }
    $("dfHit").textContent="✧ "+hits.reduce((sum,h)=>sum+h[1],0)+(hits.length>1?" · "+hits.length+" 命中":"");
    aim.classList.add("hit");
    window.__campusActionAudio?.gun(4);
    clearTimeout(hitTimer);hitTimer=setTimeout(()=>{$("dfHit").textContent="";aim.classList.remove("hit")},220);
  }
  function leave(){
    if(config?.escape)window.__campusHealth?.reset();
    hud.classList.remove("escape","downed","urgent");
    setStation(-1);
    clearVitals();resetBoard();
    stopMotor(true);motors.clear();inFlight.length=0;release(true);active=false;cancelAnimationFrame(raf);
    window.__defenseRecoil.reset();
    first=false;hud.classList.remove("first");
    window.__defenseInteract?.clear();
    window.__dfBrief?.stop();
    decals?.dispose();decals=null;
    lastCount=0;$("dfCount").hidden=true;
    threat.hidden=true;
    setSupply(null);supplyReady=0;
    moving=placing=site=loading=selected=null;grenadeAt=0;levels={};
    $("dfPlace").hidden=true;window.__defenseDial?.hide();
    document.body.classList.remove("mode-defense");
    const fog=window.__campusMobKit?.scene.fog;
    if(fog)fog.color.setHex(0xdde9ef);
    window.defenseIntel.clear();
    window.defenseRifts.clear();guard.clear();window.defenseTutorial.clear();
    window.__defensePlatforms.update([]);
    takingUntil=0;depot.hidden=true;
    art?.dispose();art=state=config=pending=null;aimUntil=nextFire=travelAt=0;shop.close();
  }
  function message(e){
    if(typeof e.data!=="string")return;
    const [cmd,a,b,c,d,f,wall,points,origin]=JSON.parse(e.data);
    if(cmd==="self")self=a;
    if(cmd==="room_info"){
      if(active){
        leave();
        if(b!=="defense")window.__campusHands?.select("sword");
      }
      if(b!=="defense"){
        const legend=document.querySelector("#mapLegend .mob-key");
        if(legend)legend.lastChild.textContent="僵尸";
        return;
      }
      active=entering=true;window.__campusActionAudio?.loadGuns();keys();
      const roomName=f || "校园防线 2126";
      $("dfRoomName").textContent=roomName==="校园防线 2126 "+a?"校园防线 2126":roomName;
      $("dfRoom").textContent="#"+a;
      document.body.classList.add("mode-defense");
      window.__campusHands?.select("empty");
      window.__campusDesktop?.refresh();
      raf=requestAnimationFrame(frame);
    }
    if(!active)return;
    if(cmd==="hp"&&state?.boss?.[0]===a){
      state.boss[1]=c;
      updateBoss(state.boss);
      if(!c)notice("巢母已击败");
    }
    if(cmd==="hp"&&c===0&&d&&a>=64000)art?.creatures.fall(a,d);
    if(cmd==="df_seat"){
      state.seats[a]=b;
      if(b===self)setStation(a,c,d);
      else if(a===station)setStation(-1);
      draw(state);
    }
    if(cmd==="df_mg"){
      if(b===self&&station===a){
        const solid=points,seq=origin;
        if(solid)art?.arch.hit(c,postFlights.get(seq));
        postFlights.delete(seq);
        report(d);mgHeat=f;mgAt=performance.now()+config.postDelay*1000;overheated=wall;
        if(overheated)holding=false;
      }else if(b!==self){
        const pos=world()?.getPlayer()?.position;
        art?.arch.shot(a,c,points);
        if(pos)sound(12,.46/(1+Math.hypot(pos[0]-config.posts[a][0],pos[2]-config.posts[a][2])/12));
      }
    }
    if(cmd==="df_repaired"){
      sound(7);notice("工事耐久已恢复"+(a?" · 消耗 "+a+" 工事金":""));
    }
    if(cmd==="df_refit"){
      mgHeat=mgAt=0;overheated=false;
      sound(7);notice("第 "+a+" 波守住了 · 围挡与炮塔已修复，机枪已冷却");
    }
    if(cmd==="df_walls"){
      let footingChanged=false,breached=false;
      const chips=Math.max(1,Math.floor(18/a.length));
      for(const [i,hp,id] of a){
        const max=config.barriers[i][1];
        if(Math.ceil(hp*3/max)!==Math.ceil(state.walls[i]*3/max))footingChanged=true;
        state.walls[i]=hp;
        art?.arch.damage(i,hp,true,chips);
        const g=world()?.getRemoteGroup(id);
        if(g)g.userData.strike={at:performance.now(),delay:1};
        if(!hp)breached=i>=8&&i<12?"前沿掩体已被摧毁":"楼梯防线出现缺口";
      }
      if(breached)notice(breached+" · 瞄准残骸按 "+(window.__keyLabel?.("KeyY")||"Y")+" 重建");
      if(footingChanged)window.__defensePlatforms.update(state.towers,config,state.walls);
      const pos=world()?.getPlayer()?.position;
      if(pos&&Math.hypot(pos[0]-config.posts[0][0],pos[2]-config.posts[0][2])<35)sound(5,.38);
    }
    if(cmd==="df_restart")window.__defenseRestart.show(a);
    if(cmd==="restart")window.__defenseRestart.show(0);
    if(cmd==="df_attacks")attacks(a);
    if(cmd==="df_scores")scores(a,b,c);
    if(cmd==="df_guard")guard.guard(a,b,c);
    if(cmd==="df_projectiles"){
      guard.projectiles(a,warnShot);
      const jam=a.find(e=>e[0]==="jam"&&e[5]===0)||a.find(e=>e[0]==="jam");
      if(jam)notice(jam[5]===0?"炮塔停机 · 瞄准按 "+(window.__keyLabel?.("KeyY")||"Y")+" 修复":
        "炮塔耐久 "+jam[5]+"% · 暂停射击 "+jam[3]+" 秒");
    }
    if(cmd==="df_supply"){
      const used=!!reward;
      setSupply(a);
      supplyReady=used?performance.now()+810:0;
      if(a&&!used)notice("获得 "+specials[a[1]][0]+" ×"+a[2]+" · 按 "+supplyKey.textContent+" 使用");
    }
    if(cmd==="df_special"){
      art?.special(b,c);
      if(b==="open"){if(a===self)sound(7);return}
      if(b==="frost"){
        for(const [id,seconds] of d){
          const group=world()?.getRemoteGroup(id);
          if(group)group.userData.frozenUntil=performance.now()+seconds*1000;
        }
        window.__campusActionAudio?.tower?.(1,0,0);
      }else if(b==="orbital"){
        sound(19,.8);
        if(a===self)report(d);
      }else sound(7);
      notice((a===self?"":"队友发动 · ")+specials[b][0]+(a===self&&!reward?" · 已耗尽":""));
    }
    if(cmd==="df_init"){
      const legend=document.querySelector("#mapLegend .mob-key");
      if(legend)legend.lastChild.textContent="敌人";
      config=a;guns=c;levels=d||{};receiveKit(f);
      hud.classList.toggle("escape",!!config.escape);
      gates=window.defenseIntel.campusNames(config.campus).gates;
      draw(b);paintGun();window.defenseTutorial.join(config.escape);
      const home=config.roads[0].at(-1),entry=config.roads[0].at(-2);
      const yaw=Math.atan2(entry[0]-home[0],entry[2]-home[2]);
      pending=config.spawn||(b.phase==="ready"?[[home[0]-3.22,home[1],home[2]-5.65],yaw+(innerWidth < innerHeight ? .19 : .04)]:
          [[home[0]+2.5,home[1],home[2]+7.6],yaw]);
    }
    if(cmd==="df_state"){
      if(a.phase==="ready" && state?.phase!=="ready"){
        resetBoard();
        art?.creatures.clearFallen();
        clearVitals();guard.clear();window.__campusHealth?.reset();
        stopMotor(true);motors.clear();
        const home=config.roads[0].at(-1);
        pending=config.spawn||[[home[0]-3.22,home[1],home[2]-5.65],.38];
      }
      draw(a);
    }
    if(cmd==="df_move"){pending=[a,b];aimUntil=0;travelAt=performance.now()+3000}
    if(cmd==="df_kit")receiveKit(a);
    if(cmd==="df_resupplied"){
      const root=a===self?world()?.getActorRoot():world()?.getRemoteGroup(a)?.children[0];
      if(root)art?.resupply(root);
      if(a===self){
        release(true);loading=null;takingUntil=performance.now()+850;
        window.__campusActionAudio?.restock();paintGun();notice("全部弹药已补齐 · 手雷 × 2");
      }
      window.__campusRequestRender?.();
    }
    if(cmd==="df_stock"){
      spent=a;wallet();renderShop();
      if(b!=null){
        window.__campusActionAudio?.restock();
        notice(names[b]+" +"+c+(b===4?" 枚":" 发")+" · 免费补给");
      }
    }
    if(cmd==="df_loadout"){
      loadout=a;owned=b;spent=c;wallet();
      const index=a.indexOf(selected);
      if(index>=0&&index<3)lastPrimary=index;
      if(guns[self]===selected)paintGun();
      notice("装备完成 · "+names[selected]);renderShop();
    }
    if(cmd==="df_levels"){
      const upgraded=a===self?b.findIndex((tier,k)=>tier>level(a,k)):-1;
      levels[a]=b;
      if(a===self){
        if(upgraded>=0){
          sound(7);
          notice(names[upgraded]+" · 已升至 "+b[upgraded]+" 级");
        }
        paintGun();renderShop();
      }
      window.__campusRequestRender?.();
    }
    if(cmd==="df_gun"){
      if(a===self)stopMotor(true);
      else motors.delete(a);
      guns[a]=b;
      if(a===self){
        aimUntil=0;loading=null;
        window.__campusHands?.select(b===3?"sword":"empty");
        sound(10);paintGun();
      }
      window.__campusRequestRender?.();
    }
    if(cmd==="df_spin"&&a!==self&&config){
      motor(a).set(b,performance.now(),c);
      window.__campusRequestRender?.();
    }
    if(cmd==="df_reload"){
      if(c&&a===self)stopMotor(true);
      const root=a===self?world()?.getActorRoot():world()?.getRemoteGroup(a)?.children[0];
      if(root)art?.reload(root,b,c,d,f);
      if(a===self){
        loading=c?{start:performance.now(),duration:c}:null;
        if(c){window.__defenseADS?.release();sound(5)}
        paintGun();
      }
    }
    if(cmd==="df_ammo"){
      const k=guns[self];
      if(a[0]<ammo[0])inFlight.shift();
      if(a[0]>ammo[0])inFlight.length=0;
      if(loading&&k===1&&a[k]>ammo[k])sound(6);
      ammo=a;
      if(b)reserve=b;
      if(loading&&c===false){loading=null;sound(7)}
      if(b)renderShop();
      paintGun();
    }
    if(cmd==="df_removed"){notice("已拆除工事");sound(5)}
    if(cmd==="df_relocated"){
      if(moving?.[0]===a)stopPlacing();
      notice("工事已移动");sound(7);
    }
    if(cmd==="df_built"){
      if(placing!=null){
        stopPlacing();notice("防御塔已部署");
      }
      else notice("升级完成");
      sound(7);
    }
    if(cmd==="df_hits")report(a);
    if(cmd==="df_error"){selected=guns[self];notice(a||"补给或防位已变化")}
    if(cmd==="df_leak"){
      if(b){art?.siege(b);sound(8)}
      notice("水晶受损 −"+a);
      $("dfScore").animate([{background:"#cc362c"},{background:"#101c24"}],{duration:520});
      art?.burst(config.roads[0].at(-1),2);
    }
    if(cmd==="list"){
      for(const id of Object.keys(guns))if(!a.some(v=>v[0]===+id)){delete guns[id];delete levels[id];motors.delete(+id)}
    }
    if(cmd==="df_shot"&&art){
      const local=world().getPlayer()?.position;
      const distance=local?Math.hypot(local[0]-c[0],local[2]-c[2])/config.unit:Infinity;
      if(distance*config.unit>95&&a!==self)return;
      if(a<0){
        // Project onto the camera's right axis so panning follows free look and ADS.
        const right=window.__campusMobKit.camera.matrixWorld.elements;
        const pan=local?((c[0]-local[0])*right[0]+(c[2]-local[2])*right[2])/Math.max(2,distance*config.unit):0;
        window.__campusActionAudio?.tower?.(b-3,distance,pan);
        art.shot(a,b,c,d,null,points);
        if(b===4)art.freeze(c,a);
        return;
      }
      if(a!==self&&local)sound(b===6?8:b,Math.max(0,1-distance/42)*.46);
      const root=a===self?world().getActorRoot():world().getRemoteGroup(a)?.children[0];
      const tier=level(a,b>=15?b-10:b===6?4:b);
      art.shot(a,b,c,d,root);
      if(a===self)report(f);
      if(origin&&wall){
        const marks=decals||=window.__createDefenseDecals(window.__campusMobKit);
        if(b===24)setTimeout(()=>{if(decals===marks)marks.mark(14,d,origin)},Math.min(950,120+Math.hypot(c[0]-d[0],c[1]-d[1],c[2]-d[2])*6.25));
        else if(b===2)setTimeout(()=>{if(decals===marks)marks.mark(2,d,origin)},400);
        else marks.mark(b>=15?b-10:b,d,origin);
      }
      if(wall&&!f.length&&b!==24&&(b<2||b>=15))art.burst(d,b,tier);
      if(b===1){
        for(const [id] of f.slice(0,3)){
          const group=world().getRemoteGroup(id);
          if(group)art.burst([group.position.x,group.position.y+1,group.position.z],b,tier);
        }
      }else if(b!==2&&f.length)art.burst(d,b,tier);
    }
    if(cmd==="df_burst"){
      const here=world()?.getPlayer()?.position;
      if(here&&Math.hypot(here[0]-b[0],here[2]-b[2])<95)art?.burst(b,2,d??1,f);
      if(here)window.__campusActionAudio?.gun(3,Math.max(a===self?.48:0,1-Math.hypot(here[0]-b[0],here[2]-b[2])/75));
      if(a===self)report(c);
    }
  }
  const drawMobs=window.__campusDrawMobs;
  window.__campusDrawMobs=(ctx,players,x,y)=>{
    if(active&&config)window.drawDefenseMap?.(ctx,players,x,y,config,state);
    drawMobs?.(ctx,players,x,y);
  };
  window.__defense={
    level,
    get escape(){return !!config?.escape},
    get sight(){return sight()},
    get rush(){return state?.wave===1&&state.phase==="fight"},
    get mounted(){return station>=0},
    mountView(camera,input){
      if(!art||station<0)return;
      const x=camera.rotation.x;
      art.arch.camera(station,camera);
      input.rotation.y=camera.rotation.y;
      input.rotation.x+=camera.rotation.x-x;
    },
    view(renderer,camera,fp){
      art?.setRenderer(renderer);
      if(fp!==first){
        first=fp;
        hud.classList.toggle("first",fp);
        aim.style.top=placing!=null&&!fp?"51.5%":"";
        window.__defenseInteract?.clear();
        previewAt=0;
        notice(fp?"第一人称":"第三人称");
      }
      if(fp&&station<0&&art&&playing()&&placing==null&&!window.__campusDead&&!window.__defenseADS.scoped)
        art.view(renderer,camera,world().getActorRoot());
    },
    cancel(){release(true);window.__defenseInteract?.clear()},
    showBoard,
    get self(){return self},
    get active(){return active}, get unit(){return config?.unit||1}, get pinAt(){return pinAt}, get aiming(){return active && (pinAt!=null||station>=0||guard.active()||window.__defenseADS?.active||holding||performance.now()<aimUntil)},press,
    radar(ctx,player,yaw,large){window.__campusMap.radar(ctx,player,yaw,config,state,large)},
    mini(ctx,x,y,outline,native,player,yaw){
      if(!state||!config)return false;
      return window.drawDefenseMini(ctx,x,y,outline,native,player,yaw,config,state);
    },
    monster(type,id){
      if(!active||!config||!window.__campusMobKit)return;
      initArt(window.__campusMobKit);
      return art.monster(type,id);
    },
    get gun(){return station>=0?0:guns[self]??0}, get names(){return names},
    get sword(){return station<0&&active&&guns[self]===3},
    get placing(){return placing!=null},
    get rocketLoaded(){return ammo[14]>0},
    get reloading(){return !!loading},
    cycle(step){
      const count=loadout.length-1; // Throwables have a dedicated binding.
      if(selected===4&&loadout[previousSlot]!=null)return choose(previousSlot);
      if(count>0)cycleSlots(loadout.indexOf(selected),Math.sign(step),count);
    },
    pose(root,group,distance){
      if(!art)return;
      const id=group?Object.keys(guns).find(i=>world().getRemoteGroup(+i)===group):self;
      const k=guns[id]??0;
      art.pose(root,k,(!group||distance<45)&&!state.seats.includes(+id),level(id,k),k===0?motors.get(+id):null);
    }
  };
  function connect(){
    if(!window.__campusNet)return setTimeout(connect,100);
    socket=window.__campusNet.connect("fun");
    socket.onmessage=message;
    socket.onclose=()=>{stopMotor(true);release(true);setTimeout(connect,150)};
  }
  connect();
})();
