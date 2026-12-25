// The room owns the catalogue stats. Only names, silhouettes and tactical hints live here.
(() => {
  "use strict";
  const works=[
    ["双联机炮","升级为加特林、激光哨塔","M7 20h20v9H7zM22 16h18v3H22zM23 22h18v3H23z"],
    ["低温力场","地面群体减速 45%","M20 4h4v26h-4zM10 11l2-3 22 13-2 3zM10 21 32 8l2 3-22 13z"],
    ["爆破炮台","半径 6 m 范围爆破","M9 20l11-6 9 9-4 7H9zM20 14 36 6l4 8-15 7z"],
    ["防空导弹","专攻哨兵、雷翼鳐和祭司","M10 24 18 8l5-4 1 7-8 16zM21 23l8-16 5-4 1 7-8 16zM12 26h16v5H12z"],
    ["磁轨反装甲炮","优先重甲，其次高血量","M6 22l6-6h11v9l-5 5H6zM18 13 41 3v3L18 16zM23 17l18-8v3l-18 8z"],
    ["火焰喷射器","正前方扇形灼烧","M6 16h7v14H6zM16 15h8v15h-8zM23 15h7v5h-7zM32 19q-1-7 4-8l1 3 4-7q4 17-9 12"],
    ["电弧线圈","连锁 3 至 5 个目标","M10 9h24v4H10zM14 16h16v3H14zM16 22h12v3H16zM20 3h4v27h-4z"],
    ["迫击炮","9 m 外大范围轰炸","M9 6l9-3 10 23-9 4zM7 6l12-5 2 4-12 5zM27 15l8 14h-4l-6-11z"],
    ["重型加特林","持续开火逐步增伤","M6 14h13v16H6zM20 14h19v3H20zM20 19h19v3H20zM20 24h19v3H20zM34 13h4v15h-4z"],
    ["激光哨塔","持续锁定同一目标增伤","M21 7 31 17 21 27 11 17zM30 13l12-6v3l-10 5zM19 26h4v5h-4z"],
    ["脉冲干扰器","定身并打断唤群加速","M20 12h4v18h-4zM8 4q-12 12 0 24l3-3Q1 16 11 7zM36 4q12 12 0 24l-3-3q10-9 0-18zM15 9q-8 7 0 14l2-3q-4-4 0-8zM29 9q8 7 0 14l-2-3q4-4 0-8z"],
    ["毒雾喷罐","区域中毒持续掉血","M8 17h8v13H8zM18 13h8v17h-8zM28 17h8v13h-8zM18 9q-7-9 5-6 8-5 10 3 8 3-3 6z"],
    ["磁轨反装甲炮","优先重甲，其次高血量","M4 18h17l6 6-5 6H4zM18 17l17-9 3 6-17 9zM32 7l6-3 5 9-6 3z"],
    ["多管火箭巢","同时打击 3 个目标","M9 7h26v20H9zM13 11v4h4v-4zM20 11v4h4v-4zM27 11v4h4v-4zM13 19v4h4v-4zM20 19v4h4v-4zM27 19v4h4v-4z"],
    ["地刺陷阱","贴地群伤 · 对空无效","M5 30 9 14l4 16 5-24 4 24 4-24 5 24 4-16 4 16z"]
  ];
  const hints=["旋管机枪","泵动霰弹枪","转轮发射器","长按蓄力","松开左键投掷","突击步枪","栓动狙击枪","半自动手枪","突击步枪","重型手枪","通用机枪","冲锋枪","轻机枪","无托步枪","单发肩扛 · 范围爆破"];
  const classes=["步枪","机枪","冲锋枪","狙击枪","霰弹枪","发射器"];
  const positions=["主武器 A","主武器 B","主武器 C","副武器","近战武器"];
  const groups=["压制","控制","清场","远程"];
  const palette=["#ffda7a","#58f4dc","#ff9071","#8dcaff"];
  const form=(c,k,l)=>c.towerForms[k]?.[l-1]??k;
  const towerName=(c,k,l)=>works[form(c,k,l)][0];
  const shop=document.querySelector("#dfShop"),box=document.getElementById("dfStore");
  const css=document.createElement("style");
  css.textContent=`
    #df #dfShop{width:min(1230px,95vw);max-height:92dvh;padding:18px 24px 23px;
      background:linear-gradient(123deg,#182f40,#0c1b29 46%,#112333);box-shadow:0 30px 70px #00101ee0}
    #df #dfShop[open],#dfStore{display:flex;flex-direction:column;min-height:0}
    #dfShop header,#dfStore .dfTabs,#dfStore .slots{flex:none}
    #dfShop header strong{letter-spacing:3px;border-left:4px solid var(--dfMint);padding-left:11px}
    #df #dfShop header{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px}
    #dfShop header strong{grid-area:1/1;white-space:nowrap}
    #dfShop header #dfClose{grid-area:1/3;justify-self:end}
    #dfShop .dfShopResult{grid-area:1/3;text-align:right;padding-right:30px;pointer-events:none}
    #df #dfShop header b{grid-area:1/2;margin:0;display:flex;align-items:center;gap:clamp(14px,2vw,32px);
      font:700 clamp(14px,1.25vw,18px)/1.15 system-ui;color:var(--dfGold);letter-spacing:.04em}
    #dfShop header b span{display:flex;align-items:center;gap:10px;white-space:nowrap}
    #dfShop header b span+span{color:var(--dfMint);padding-left:clamp(14px,2vw,32px);border-left:1px solid #caffff36}
    #dfShop header b output{font:850 clamp(24px,2.5vw,36px)/1.15 system-ui;letter-spacing:-.025em;font-variant-numeric:tabular-nums}
    @media(max-width:900px){
      #df #dfShop header{gap:2px}
      #dfShop header strong{font-size:14px;letter-spacing:0}
      #dfShop .dfShopResult:not(:empty){grid-area:2/1/3/4;text-align:center;padding:0}
    }
    #dfShop .dfShopResult{margin-inline:16px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;
      font:700 13px/1.8 system-ui;color:var(--dfMint)}
    #dfStore .dfTabs,#dfStore .slots{display:flex;gap:10px;align-items:center}
    #dfStore .dfTabs{margin:13px 0;border-bottom:1px solid #a5d7ef38}
    #dfStore .dfTabs button{color:#9ab5ca;border-bottom:2px solid transparent;font-size:14px}
    #dfStore .dfTabs button[aria-pressed=true]{color:var(--dfMint);border-color:currentColor;background:linear-gradient(0deg,#62ecda23,transparent)}
    #dfStore .dfTabs span{margin-left:auto;font-size:12px;color:#abc3d4}
    #dfStore .slots{color:#9bb2c2;margin-bottom:14px}
    #dfStore .slots button{color:#d4e6f0;border:1px solid #9ad3ff40;padding:5px 10px}
    #dfStore .slots button[aria-pressed=true]{border-color:var(--dfGold);color:var(--dfGold)}
    #dfStore section{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;
      overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#678597 #0b1c28}
    #dfStore section button{display:grid;position:relative;grid-template-columns:52px 1fr;justify-items:start;text-align:left;
      gap:1px 10px;padding:12px;border-radius:5px;border:1px solid #b3d0df29;background:linear-gradient(110deg,#64869f24,#4775990b)}
    #dfStore section svg{grid-row:1/4;width:100%;height:46px;stroke:none;fill:currentColor}
    #dfStore section button:hover,#dfStore section button:focus-visible{background:#5df6ec14;border-color:var(--dfMint)}
    #dfStore section strong{color:white;font-size:15px}
    #dfStore section small{color:#b6cddc;font-size:12px}
    #dfStore section em{font:600 12px/1.5 system-ui;color:var(--dfGold)}
    #df [data-tier]{--grade:#acc9e2}
    #df [data-tier="2"]{--grade:var(--dfMint)}
    #df [data-tier="3"]{--grade:var(--dfGold)}
    #dfStore article{min-width:0;padding:10px;border-radius:6px;border:1px solid #b3d0df29;
      border-left:3px solid var(--grade);font-variant-numeric:tabular-nums;
      background:linear-gradient(110deg,#64869f24,#4775990b)}
    #dfStore article[data-tier="2"]{background:linear-gradient(112deg,#238c7c35,#12343e65)}
    #dfStore article[data-tier="3"]{background:linear-gradient(112deg,#ad782435,#57371012)}
    #dfStore article strong{display:flex;align-items:center;gap:9px}
    #dfStore .dfTier{font:800 11px/1.5 system-ui;color:var(--grade);white-space:nowrap;
      border:1px solid currentColor;border-radius:3px;padding-inline:4px}
    #df .dfUpStats{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;
      color:#b6cddc;font-size:12px;white-space:nowrap}
    #df .dfUpStats b{color:#f0f7ff;font:700 13px/1.5 system-ui;font-variant-numeric:tabular-nums}
    #df .dfUpStats i{color:var(--dfMint);font-style:normal}
    #df [data-tier="2"] .dfUpStats i{color:var(--dfGold)}
    #dfStore .dfBuilt{
      display:grid;align-items:center;grid-template-columns:42px minmax(0,1fr);gap:3px 10px;
    }
    #dfStore .dfBuilt .dfUpStats{grid-column:1/-1;margin-top:6px;border-top:1px solid #b3d0df24;padding-top:6px}
    #dfStore .dfBuilt svg{grid-row:1/3;height:38px}
    #dfStore .dfBuilt small+small{grid-column:1/-1;color:var(--grade)}
    #dfStore .dfBuilt small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    #dfStore .dfBuilt .dfOps{grid-column:1/-1;display:grid;grid-template-columns:1.65fr 1fr 1fr;gap:6px;margin-top:6px}
    #dfStore .dfOps button{display:flex;align-items:center;justify-content:center;padding:7px 4px;
      font:600 13px/1.4 system-ui;color:var(--dfMint);background:#85c4eb12}
    #dfStore .dfOps button:is([data-id],[data-upgrade]){color:var(--dfGold);background:#ffca5212;border-color:#ffca7247}
    #dfStore .dfOps button:is([data-id],[data-upgrade]):enabled:hover{color:#122435;background:var(--dfGold)}
    #dfStore article[data-tier="3"] .dfOps button:disabled{opacity:1;color:var(--grade);background:none;border-color:transparent}
    #dfStore .dfOps button[data-remove]{color:#ffa491}
    #dfStore .dfOps button[data-remove]:hover{background:#ef64312e;border-color:#ff8e74}
    #dfStore .dfBuilt .dfConfirm{grid-template-columns:1.65fr 1fr}
    #dfStore .dfBuilt:has(.dfConfirm){border-color:#ff8e74}
    #dfStore .dfConfirm button[data-remove]{border-color:#ff8e74;background:#ef643120}
    @media(max-height:740px),(max-width:940px){
      #df #dfShop{padding:10px 14px 14px}
      #dfStore section button{padding:8px}#dfStore .dfTabs{margin:4px 0 8px}
      #dfStore .dfTabs button{padding:6px 8px}#dfStore .slots{margin-bottom:8px}
      #dfStore .dfOps button{padding:5px 4px}
    }
    @media(max-width:940px){#dfStore section{grid-template-columns:1fr 1fr}#dfStore .dfTabs span{display:none}#dfStore .slots{flex-wrap:wrap}}
    #dfStore .slots{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
    #dfStore .slots button{display:grid;grid-template-columns:auto 1fr;align-items:center;
      text-align:left;gap:6px;padding:8px 10px;font-size:13px;border-radius:4px;background:#08152185}
    #dfStore .slots button[aria-pressed=true]{color:var(--dfMint);border-color:currentColor;background:#174040}
    #dfStore .slots button span{justify-self:end;font-size:12px;color:#c7d6dd;white-space:nowrap}
    #dfStore .slots{margin-bottom:9px}
    #dfStore .filters{flex:none;display:flex;align-items:center;gap:5px;overflow-x:auto;margin:0 0 10px}
    #dfStore .filters button{padding:6px 13px;font:600 13px/1.3 system-ui;color:#b4c8d5;border-radius:3px;white-space:nowrap}
    #dfStore .filters button[aria-pressed=true]{color:#112539;background:var(--dfMint)}
    #dfStore .filters small{margin-left:auto;color:#a5bbcc;font:12px system-ui}
    #dfStore section.fort{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
    #dfStore .fort>div{display:flex;flex-direction:column;gap:8px}
    #dfStore .fort h3{font:700 14px/1.6 system-ui;color:var(--role);letter-spacing:2px;
      margin:0 0 2px;border-bottom:2px solid color-mix(in srgb,var(--role) 52%,transparent);padding-bottom:6px}
    #dfStore .fort button{grid-template-columns:38px 1fr;grid-template-rows:auto auto 1fr auto;
      min-height:122px;gap:5px 8px;padding:12px;width:100%;background:linear-gradient(150deg,#284257,#122639)}
    #dfStore .fort button:hover{background:#294457;border-color:var(--role)}
    #dfStore .fort button strong{align-self:center}
    #dfStore .fort button svg{grid-row:1/2;height:32px}
    #dfStore .fort button :is(small,em){grid-column:1/-1}
    #dfStore .fort button em{display:flex;justify-content:space-between;width:100%;color:#d8e2ef}
    #dfStore .fort button em span{color:var(--dfGold)}
    #dfStore .fort button small{font-size:12px;line-height:1.55}
    #dfStore .fort button .dfMechanic{color:var(--role);font-size:11px}
    #dfStore .dfArm.assigned strong small{color:#fae1a8}
    @media(max-width:990px){
      #dfStore .slots button{grid-template-columns:1fr;padding:5px 8px;gap:2px}
      #dfStore .slots button span{justify-self:start}
      #dfStore .filters small{display:none}
      #dfStore section.fort{grid-template-columns:repeat(2,minmax(0,1fr))}
    }
    @media(max-height:800px){
      #dfStore .filters button{padding:4px 10px}
      #dfStore .fort button{min-height:100px;gap:3px 6px;padding:8px}
    }
    #dfStore section.arms{grid-auto-rows:max-content;align-content:start;grid-template-columns:repeat(auto-fit,minmax(216px,1fr));gap:10px}
    #dfStore .dfTabs button[data-home]{margin-left:auto;color:var(--dfGold);white-space:nowrap}
    #dfStore section.stock{grid-template-columns:repeat(auto-fit,minmax(min(275px,100%),1fr));grid-auto-rows:max-content}
    #dfStore .stock article{display:grid;grid-template-columns:1fr auto;gap:11px;padding:16px}
    #dfStore .stock article svg{width:118px;grid-area:1/2/3/3;color:#c9dfef}
    #dfStore .stock article small{font-variant-numeric:tabular-nums}
    #dfStore .stock article meter{grid-column:1/-1;width:100%;height:10px;accent-color:var(--dfMint)}
    #dfStore .stock .dfOps{grid-column:1/-1;display:flex;gap:8px}
    #dfStore .stock .dfOps button{flex:1}
    #dfStore .stock .dfOps button:enabled:hover{color:#112435;background:var(--dfMint)}
    #dfStore .stock .dfOps button:disabled{color:#b3c7d5;opacity:.7}
    #dfStore .dfArm strong{flex-wrap:wrap}
    #dfStore .dfArm .dfOps button{white-space:normal}
    #dfStore .dfTabs{overflow-x:auto;white-space:nowrap}
    #dfStore .dfTabs button{flex:none}
    #dfStore .dfTabs span{overflow:hidden;text-overflow:ellipsis}
    #dfStore .dfArm .dfOps button:disabled{opacity:.75}
    #dfStore .dfArm .dfOps em{color:var(--dfGold)}
    #dfStore section.arms.pair{grid-template-columns:repeat(2,minmax(0,1fr))}
    #dfStore .dfArm{position:relative;display:flex;flex-direction:column;gap:5px;padding:12px;overflow:hidden;
      border:1px solid #98b7ca42;background:linear-gradient(165deg,#263f52,#142739 66%)}
    #dfStore .dfArm.equipped{border-color:#6fdbc9;background:linear-gradient(165deg,#244c53,#102a33 70%)}
    #dfStore .dfArm strong{font:750 17px/1.2 system-ui;letter-spacing:.3px}
    #dfStore .dfArm strong small{margin-left:auto;font:500 11px/1.4 system-ui;color:#adbfcb}
    #dfStore .dfArm.equipped strong small{color:var(--dfMint)}
    #dfStore .dfArm figure{display:grid;place-items:center;margin:1px -6px;height:clamp(78px,12.5vh,113px);
      background:radial-gradient(ellipse closest-side,#c4ebff31,transparent 115%)}
    #dfStore .pair figure{height:clamp(95px,23vh,190px)}
    #dfStore .dfArm figure canvas,#dfStore .dfArm figure svg{grid-area:1/1;width:100%;height:100%;min-height:0;
      object-fit:contain;filter:drop-shadow(0px 6px 4px #020e19a1)}
    #dfStore .dfArm figure svg{height:45px;max-width:65%;color:#9eb4c5;fill:currentColor}
    #dfStore .dfArm figure:has(canvas) svg{display:none}
    #dfStore .dfArm figure{grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1fr)}
    #dfStore .dfArm .dfOps{display:flex;gap:6px;align-items:center;margin-top:4px}
    #dfStore .dfArm .dfOps>*{flex:1;text-align:center;white-space:nowrap}
    #dfStore .dfArm .dfOps em{font-size:11px}
    #dfStore .dfArm .dfOps button{font-size:12px}
    #dfStore .dfArm .dfOps button[data-gun]:enabled:hover{background:var(--dfMint);color:#142735}
    #dfStore .dfArm .dfOps button[data-gun]:disabled{opacity:1;background:none;color:#9ab3bd;border-color:transparent}
    #dfStore .dfArm .dfUpStats{font-size:11px}
    #dfStore .dfArm .dfUpStats b{font-size:12px}
    #dfStore .dfArm .dfSpec{color:#aec2d0;font:500 12px/1.5 system-ui;display:flex;justify-content:space-between;
      border-bottom:1px solid #c0ecff24;padding-bottom:6px;margin-bottom:2px}
    @media(max-width:980px){#dfStore section.arms{grid-template-columns:repeat(3,minmax(0,1fr))}}
    @media(max-width:760px){#dfStore section.arms{grid-template-columns:repeat(2,minmax(0,1fr))}
      #dfStore .slots button span{display:none}}
    @media(max-height:800px){#dfStore .dfArm{padding:8px;gap:3px}
      #dfStore .dfArm figure{height:clamp(68px,11.8vh,93px)}
      #dfStore .pair figure{height:140px}}

    @media(max-width:640px){#dfStore section{grid-template-columns:minmax(0,1fr)}#dfStore .slots,#dfStore .dfTabs{gap:4px}
      #dfStore .slots button,#dfStore .dfTabs button{font-size:12px;padding:5px}
      #dfStore .dfTabs button{flex:1}}
  `;
  document.head.append(css);
  // Modal dialogs are in the browser top layer, above regular HUD notices.
  const result=document.createElement("span");
  result.className="dfShopResult";
  result.setAttribute("role","status");
  shop.querySelector("header strong").after(result);
  let noticeTimer;
  function notice(message){
    clearTimeout(noticeTimer);
    result.textContent=message;
    noticeTimer=setTimeout(()=>{result.textContent=""},1900);
  }
  const icon=(k,color)=>`<svg viewBox="0 0 44 42" aria-hidden="true" style="color:${color}"><path fill-rule="evenodd" d="${works[k][2]}"/>
    <path d="M9 31h26l5 7H4zM16 27h12v4H16z" opacity=".65"/></svg>`;
  const grade=l=>`<span class="dfTier">Lv.${l}</span>`;
  const precise=value=>Math.round(value*100)/100;
  // Keep the shop and reticle previews on the same base damage, before
  // per-target modifiers, range falloff, or sustained-fire bonuses.
  function stat(label,l,value,unit=""){
    const after=l<3?`<i> → ${value(l)}${unit}</i>`:"";
    return `<span>${label} <b>${value(l-1)}${unit}${after}</b></span>`;
  }
  function towerStats(c,k,l){
    const [,range,,power]=c.towers[k];
    if(k===0)return stat("伤害",l,i=>Math.round(power*c.towerPower[i]))+
      stat("射程",l,i=>precise(range*c.towerRange[i])," m")+
      stat("间隔",l,i=>c.cannonDelay[i]," s");
    return stat("伤害",l,i=>Math.round(power*c.towerPower[i]))+
      stat("射程",l,i=>precise(range*c.towerRange[i])," m");
  }
  function perk(c,k,l){
    if(k===1)return stat("命中",l,i=>6+i," 只");
    if(k===3)return stat("击退",l,i=>Math.round(c.effectRange[i]*100),"%");
    if(c.blastRadius[k])return stat("半径",l,i=>precise(c.blastRadius[k]*c.effectRange[i])," m");
    return stat("破甲",l,i=>Math.round((c.armorPower[i]-1)*100),"%");
  }
  let tab=1,slot=0,filter=-1,last,model,confirming=null;
  function render(data){
    if(!shop.open)return;
    model=data;
    const {state:s,loadout,owned,config:c,names,levels,ammo,reserve,distance,funds}=model;
    if(c.escape&&tab!==3)tab=1;
    const base=distance===0;
    const buyLock=cost=>!base||cost>funds?"disabled":"";
    const quote=cost=>cost>funds?"差 "+(cost-funds):String(cost);
    const cash=s.unlimited?"∞":s.cash,full=s.towers.length>=c.maxTowers;
    // Keep confirmation tied to the exact tower seen by the player. A teammate
    // may relocate, upgrade or remove it while this dialog remains open.
    if(confirming&&!s.towers.some(t=>t[0]===confirming.id&&JSON.stringify(t)===confirming.snapshot))confirming=null;
    const key=JSON.stringify([c.escape,tab,slot,filter,cash,funds,distance,tab===3?ammo:null,reserve,
      tab===2?s.towers:s.towers.length,tab===2?s.wear:null,loadout,owned,levels,confirming?.id]);
    if(last===key)return;
    last=key;
    shop.querySelector("header b").innerHTML='<span>个人军费<output>'+(s.unlimited?"∞":funds)+'</output></span>'+(c.escape?'':'<span>全队工事金<output>'+cash+'</output></span>');
    const disabled=cost=>!s.unlimited&&cost>s.cash?"disabled":"";
    const tabs=["防御工事 · "+c.towerGroups.flat().length,"武器库","已部署 · "+s.towers.length+"/"+c.maxTowers,"弹药补给"];
    const tips=["使用全队工事金 · 瞄准地面放置","基地商店 · 新枪附满弹药 · 换枪保留弹量和等级","工事最高三级 · 拆除按耐久结算","免费补给 · 靠近基地弹药箱按 "+window.__keyLabel("KeyT")+" 一键补齐"];
    const away=!base&&(tab===1||tab===3);
    let html=`<div class="dfTabs">${(c.escape?[1,3]:[1,3,0,2]).map(k=>`<button data-tab="${k}" aria-pressed="${k===tab}">${tabs[k]}</button>`).join("")}
      ${away&&c.escape?`<span>距出生点 ${distance??"—"} m · 返回出生点购买和补给</span>`:away?`<button data-home>距水晶 ${distance??"—"} m · 返回基地购买 ↗</button>`:`<span>${tips[tab]}</span>`}</div>`;
    if(tab===3){
      const carried=loadout.filter(k=>k!=null&&k!==3);
      html+='<section class="stock">'+carried.map(k=>{
        const left=reserve[k],max=c.reserve[k],missing=max-left,pack=c.capacity[k]||1;
        const count=Math.min(pack,missing);
        const unit=k===4?" 枚":" 发";
        return `<article><strong>${names[k]}</strong>${window.__defenseIcon(k)}
          <small>${k===4?"携带":"弹匣 "+ammo[k]+" · 备弹"} ${left} / ${max}</small>
          <meter min="0" max="${max}" value="${left}"></meter>
          <div class="dfOps">${missing?`
            <button data-restock="${k}" ${buyLock(0)}>+${count}${unit} · 免费</button>
            ${missing>pack?`<button data-restock="${k}" data-fill ${buyLock(0)}>免费补满</button>`:""}`:
            '<button disabled>已满</button>'}</div></article>`;
      }).join("")+"</section>";
    }
    if(tab===0)html+='<section class="fort">'+c.towerGroups.map((ids,group)=>
      `<div style="--role:${palette[group]}"><h3>${groups[group]}</h3>`+ids.map(k=>{
        const [name,hint]=works[k], [cost,range,delay,damage]=c.towers[k];
        const detail=k===4?"对重甲 ×"+c.antiArmor:k===0?"优先拦截最前目标":"攻击间隔 "+delay+" s";
        return `<button data-type="${k}" ${full?"disabled":disabled(cost)}>${icon(form(c,k,1),palette[group])}<strong>${name}</strong>
          <small>${hint}</small><small class="dfMechanic">${detail}</small>
          <em>${damage} 伤害 · ${range} m <span>${full?"已达上限":s.unlimited?"建造":cost+" 工事金"}</span></em></button>`;
      }).join("")+"</div>").join("")+"</section>";
    if(tab===1){
      html+='<div class="slots">'+positions.map((name,i)=>
        `<button data-slot="${i}" aria-pressed="${slot===i}">${name}<span>${names[loadout[i]]??"空位 ＋"}</span></button>`).join("")+"</div>";
      const primary=slot<3;
      if(primary){
        html+='<div class="filters">'+["全部",...classes].map((label,i)=>
          `<button data-filter="${i-1}" aria-pressed="${filter===i-1}">${label}</button>`).join("")+
          `<small>正在配置 · ${positions[slot]}</small></div>`;
      }
      const items=primary?(filter<0?c.weaponGroups.flat():c.weaponGroups[filter]):slot===3?c.sidearms:loadout.slice(4);
      html+='<section class="arms'+(items.length<=2?' pair':'')+'">'+items.map(k=>{
        const fixed=k===3||k===4,have=fixed||owned.includes(k),at=loadout.indexOf(k);
        const equipped=at===slot||fixed,swap=primary&&at>=0&&!equipped;
        const l=levels[k],cost=c.upgradeCosts[l-1],max=l>=3;
        const status=k===4?"投掷物 · "+window.__keyLabel("Digit4"):equipped?"✓ 已装备":swap?positions[at]:have?"已拥有":s.unlimited?"可领取":"未购买";
        const [delay,range,power]=c.guns[k];
        const spec=c.capacity[k]?c.capacity[k]+" 发 · "+range+" m":k===4?delay+" s 冷却":range+" m";
        const action=!have?(funds<c.prices[k]?quote(c.prices[k]):"购买并装备"):equipped?"切换使用":swap?loadout[slot]==null?"移至此处":"交换枪位":"装备";
        return `<article class="dfArm${equipped?" equipped":swap?" assigned":""}" data-tier="${l}" aria-label="${names[k]}">
          <strong>${names[k]}${grade(l)}<small>${status}</small></strong>
          <figure data-photo="${k}" aria-label="${names[k]} 实物图">${window.__defenseIcon(k)}</figure>
          <div class="dfSpec"><span>${hints[k]}</span><span>${spec}</span></div>
          <div class="dfUpStats">${stat(k===3?"轻击":"伤害",l,i=>Math.round(power*c.weaponPower[i]))}${perk(c,k,l)}</div>
          <div class="dfOps">
            ${have?`<button data-upgrade="${k}" data-level="${l}" ${max?"disabled":buyLock(cost)}>
              ${max?"已满级":s.unlimited?"升至 Lv."+(l+1):"升级 · "+cost}</button>`:`<em>${s.unlimited?"免费":c.prices[k]+" 军费"}</em>`}
            <button data-gun="${k}" ${equipped?"":buyLock(have?0:c.prices[k])}>${action}</button>
          </div></article>`;
      }).join("")+"</section>";
    }
    if(tab===2)html+=s.towers.length?'<section class="dfDeployed">'+s.towers.map(([id,k,l,p])=>{
      const group=c.towerGroups.findIndex(ids=>ids.includes(k));
      const label=towerName(c,k,l);
      const cost=c.towers[k][0]+l*20;
      const hp=s.wear?.[id]??100;
      const refund=Math.max(0,l*c.towers[k][0]+10*l*(l-1)-Math.ceil(c.rebuildCost*(100-hp)/100));
      const actions=confirming?.id===id?
        `<div class="dfOps dfConfirm">
          <button data-remove="${id}" data-confirm>确认拆除${s.unlimited?"":" · 返 "+refund}</button>
          <button data-cancel>取消</button></div>`:
        `<div class="dfOps">
          <button data-id="${id}" data-level="${l}" ${l===3?"disabled":disabled(cost)}>${l===3?"已满级":s.unlimited?"升级":"升级 · "+cost}</button>
          <button data-relocate="${id}">移动</button>
          <button data-remove="${id}">拆除</button></div>`;
      return `<article class="dfBuilt" data-tier="${l}" aria-label="#${id+1} ${label}">${icon(form(c,k,l),palette[group])}<strong>#${id+1} ${label}${grade(l)}</strong>
        <small>${groups[group]} · ${hp?"耐久 "+hp+"%":"已停机"}　${window.__campusAreaName(p[0],p[2])}　${Math.round(p[0])}, ${Math.round(p[2])}</small>
        ${k===0&&l>1?`<small>连续${l===3?"锁定":"射击"} +${Math.round(c.cannonRamp[l-1]*100)}% / 次 · 最多 6 次</small>`:""}
        <div class="dfUpStats">${towerStats(c,k,l)}</div>
        ${actions}</article>`;
    }).join("")+"</section>":"<p>还没有部署工事。请在防御工事中选择一种设备。</p>";
    // A level change or a teammate building should not scroll the player
    // back to the first item, especially in short landscape windows.
    const page=tab===1?"arms"+slot+"-"+filter:String(tab);
    const top=box.dataset.tab===page?box.querySelector("section")?.scrollTop:0;
    box.dataset.tab=page;
    box.innerHTML=html;
    if(tab===1&&model.art)for(const node of box.querySelectorAll("[data-photo]")){
      const k=+node.dataset.photo;
      model.art.photo(k,levels[k]).then(image=>{if(image&&node.isConnected)node.append(image)});
    }
    const grid=box.querySelector("section");
    if(top&&grid)grid.scrollTop=top;
  }
  box.onclick=e=>{
    const btn=e.target.closest("button");
    if(!btn||btn.disabled)return;
    const d=btn.dataset;
    if(d.home!=null)return model.returnHome();
    if(d.restock!=null)return model.restock(+d.restock,d.fill!=null);
    if(d.type!=null)return model.place(+d.type);
    if(d.gun!=null)return model.buy(slot,+d.gun);
    if(d.upgrade!=null)return model.upgradeWeapon(+d.upgrade,+d.level);
    const previous=confirming;
    confirming=null;
    if(d.remove!=null){
      const id=+d.remove, tower=model.state.towers.find(t=>t[0]===id);
      if(!tower)return render(model);
      const snapshot=JSON.stringify(tower);
      if(d.confirm==null)confirming={id,snapshot};
      else if(previous?.id===id&&previous.snapshot===snapshot)model.remove(id);
      return render(model);
    }
    if(d.relocate!=null)return model.relocate(+d.relocate);
    if(d.id!=null){
      if(previous)render(model);
      return model.upgrade(+d.id,+d.level);
    }
    if(d.tab!=null)tab=+d.tab;
    if(d.slot!=null)slot=+d.slot;
    if(d.filter!=null)filter=+d.filter;
    render(model);
  };
  window.__defenseStore={render,towerStats,notice,towerName,groups,palette,open(index,low){
    if(low)tab=3;
    slot=Math.max(0,Math.min(4,index));filter=-1;last=null;confirming=null;
    result.textContent="";
    delete box.dataset.tab;shop.scrollTop=0;
  }};
})();
