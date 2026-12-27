// Inputs only express intent. The room owns time, eligibility, progress and custody.
(() => {
  "use strict";
  const style=document.createElement("style");
  style.textContent=`
    #dreamActions{left:50%;bottom:clamp(158px,23vh,260px);transform:translateX(-50%);
      display:flex;gap:6px;max-width:80vw;flex-wrap:wrap;justify-content:center}
    #dreamHUD #dreamActions button{background:linear-gradient(90deg,#13635d var(--progress),#0b2035ee var(--progress));
      border:1px solid #83ead1;border-radius:12px;touch-action:none;user-select:none;
      box-shadow:0 3px 15px #00131f70;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
    #dreamActions small{color:#a1f4df}
    body.touchMode #dreamActions kbd{display:none}
    #dreamActivity{color:#ffda92;overflow-wrap:anywhere;white-space:pre-line;font-size:12px}
    @media(max-height:500px){#dreamActions{bottom:45%}}
  `;
  document.head.append(style);
  const bar=document.createElement("div"),status=document.createElement("div");
  bar.id="dreamActions";status.id="dreamActivity";
  document.getElementById("dreamHUD").append(bar);
  document.getElementById("dreamLife").before(status);
  const buttons=new Map();
  let socket,instance,revision,round,held,interval,primary,points=[];
  const allowed=()=>!document.hidden && !document.querySelector("dialog[open]") &&
    !document.activeElement?.matches("input,textarea,select,[contenteditable]") &&
    window.__campusWorld?.isWalking?.();
  function send(id){
    socket?.send(JSON.stringify(["ext_interact",instance,revision,{round,id}]));
  }
  function stop(){
    if(!held)return;
    clearInterval(interval);
    held=null;
    send(null);
  }
  function start(key,source){
    if(!key || held || !allowed())return;
    held={key,source};
    send(key);
    interval=setInterval(()=>allowed()?send(key):stop(),200);
  }
  window.addEventListener("keydown",e=>{
    if(e.code!=="KeyG" || e.repeat || e.altKey || e.ctrlKey || e.metaKey || !primary || !allowed())return;
    e.preventDefault();
    start(primary,"key");
  });
  window.addEventListener("keyup",e=>{if(e.code==="KeyG" && held?.source==="key")stop();});
  window.addEventListener("blur",stop);
  document.addEventListener("visibilitychange",stop);
  function button(key){
    const el=document.createElement("button");
    el.innerHTML="<kbd>G</kbd><strong></strong><small></small>";
    el.querySelector("strong").textContent="按住 · "+key;
    el.onpointerdown=e=>{
      if(e.button!==0 || held)return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      start(key,e.pointerId);
    };
    el.onlostpointercapture=el.onpointerup=el.onpointercancel=e=>{if(held?.source===e.pointerId)stop();};
    el.oncontextmenu=e=>e.preventDefault();
    buttons.set(key,el);
    bar.append(el);
    return el;
  }
  function clear(){
    stop();
    primary=null;points=[];
    bar.replaceChildren();buttons.clear();
    status.textContent="";
  }
  window.__dreamInteractions={
    sync(state,net){
      if(instance!==state?.instance || revision!==state?.revision || !state?.scene || state.finished)clear();
      socket=net;instance=state?.instance;revision=state?.revision;
    },
    frame(data,game,self){
      const a=data.activity;
      if(!a)return clear();
      if(round!==a.round)clear();
      round=a.round;
      const labels=[],carried=[],seen=new Set();
      if(game.rounds)labels.push(a.running?"第 "+round+" 回合":"等待各方到场");
      if(a.fallen.includes(self))labels.push(game.factions.find(f=>f.id===data.teams[self])?.respawn===false?
        "已阵亡 · 等待下一回合":"等待复活");
      else if(game.rounds && a.running && !data.teams[self] && game.factions.some(f=>f.capacity))labels.push("观战中");
      for(const [id,[state,holder]] of Object.entries(a.items))if(state==="carried" && holder===self)carried.push(id);
      if(carried.length)labels.push("携带 "+carried.join("、"));
      const me=data.players?.find(row=>row[0]===self);
      const distance=(x,z)=>me?Math.round(Math.hypot(x-me[1],z-me[2])):null;
      function location(name,x,z){
        if(!me)return name;
        const dx=x-me[1],dz=z-me[2],d=distance(x,z);
        const direction=d<1?"":Math.abs(dx)>Math.abs(dz)?(dx>0?"东":"西"):(dz>0?"南":"北");
        return name+" · "+direction+d+" m";
      }
      const offers=[...(a.offers[self]||[])].sort((u,v)=>Number(v[3])-Number(u[3]) ||
        distance(u[1],u[2])-distance(v[1],v[2]));
      primary=offers.find(o=>o[3])?.[0];
      points=[];
      for(const [key,x,z,near,progress] of offers){
        const label=location(key,x,z);
        points.push([x,z,label]);
        if(!near){
          if(!primary && points.length<=2)labels.push(label);
          continue;
        }
        seen.add(key);
        const el=buttons.get(key)||button(key);
        el.querySelector("kbd").hidden=key!==primary;
        el.querySelector("small").textContent=progress?Math.round(progress*100)+"%":game.interactions[key]+" 秒";
        el.style.setProperty("--progress",progress*100+"%");
      }
      for(const [key,el] of buttons)if(!seen.has(key)){
        if(held?.key===key)stop();
        el.remove();buttons.delete(key);
      }
      for(const [id,[state,,pos]] of Object.entries(a.items)){
        if(!pos || !["loose","placed"].includes(state))continue;
        const [x,,z]=pos;
        if(!points.some(p=>Math.hypot(p[0]-x,p[1]-z)<.1))points.push([x,z,location(id,x,z)]);
      }
      // Everyone can navigate to fixed sites. Only eligible players get controls.
      for(const [name,[x,z]] of Object.entries(game.sites||{})){
        if(points.some(p=>Math.hypot(p[0]-x,p[1]-z)<1))continue;
        const label=location(name,x,z);
        points.push([x,z,label]);
        if(a.running && !offers.length && points.length<=2 && !a.fallen.includes(self))labels.push(label);
      }
      status.textContent=labels.join("\n");
    },
    points:()=>points,
    draw(ctx,project){
      if(!points.length)return;
      ctx.save();
      ctx.textAlign="center";ctx.font="600 13px system-ui";
      for(const [x,z,label] of points){
        const p=project(x,1.6,z);
        if(!p)continue;
        const w=ctx.measureText(label).width+20;
        if(p.x<w/2 || p.x>ctx.canvas.width-w/2)continue;
        ctx.fillStyle="#071724da";ctx.fillRect(p.x-w/2,p.y-32,w,24);
        ctx.fillStyle="#ffe4a5";ctx.fillText(label,p.x,p.y-15);ctx.fillText("◆",p.x,p.y+5);
      }
      ctx.restore();
    }
  };
})();
