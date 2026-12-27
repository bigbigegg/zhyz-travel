// The room sends poses, completed attacks and HP. This view never reports hits.
(() => {
  "use strict";
  const actors=new Map();
  let types, factions, finished, xy;
  const color=side=>factions.get(side)?.color || "#ffda92";
  const style=document.createElement("style");
  style.textContent=`
    #dreamEntities{display:flex;gap:12px;align-items:center;margin:8px 0;font-size:12px;font-variant-numeric:tabular-nums}
    #dreamEntities canvas{width:39%;border-radius:7px;background:#020e1b9e}
    #dreamEntities section{flex:1;min-width:0} #dreamEntities label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    #dreamEntities label{display:block;margin:7px 0}
    #dreamEntities i{display:block;background:#ffffff26;height:5px;border-radius:3px;margin-top:3px;overflow:hidden}
    #dreamEntities em{display:block;height:100%;background:currentColor;transition:width .18s}
    #dreamEntities output{color:#ffda92}
    #dreamCombat{position:fixed;inset:0;pointer-events:none;z-index:25}
    @media(max-width:690px),(max-height:500px){
      #dreamEntities{gap:6px;font-size:11px;margin:3px 0}
      #dreamEntities label{margin:3px 0}
      #dreamTask:has(#dreamEntities:not([hidden])){width:min(218px,47vw)}
      #dreamEntities canvas{width:34%}
    }`;
  document.head.append(style);
  const panel=document.createElement("div"), overlay=document.createElement("canvas");
  panel.id="dreamEntities";
  panel.hidden=overlay.hidden=true;
  overlay.id="dreamCombat";
  panel.innerHTML='<canvas width="240" height="336" aria-label="路线、实体与玩家位置"></canvas>'+
    '<section><strong></strong><div></div><output></output></section>';
  document.getElementById("dreamLife").before(panel);
  document.getElementById("dreamHUD").append(overlay);
  const map=panel.querySelector("canvas").getContext("2d"), ctx=overlay.getContext("2d");
  const bars=new Map();
  let game, latest, round, key, self, side, raf, received, spawn, down=false;
  function model(base,c) {
    const steel="#203559", gold="#ffe3a4";
    const part=(shape,at,size,color,finish="matte")=>({shape,at,size,color,finish});
    return base ? [
      part("cylinder",[0,.2,0],[5,.4,5],steel),
      part("cylinder",[0,.48,0],[4.5,.16,4.5],c,"glow"),
      part("cylinder",[0,.72,0],[4,.36,4],steel),
      {...part("cone",[1.65,1.65,0],[.8,2.6,.8],gold,"metal"),radial:6},
      part("diamond",[0,3.15,0],[2.5,4.25,2.5],c,"glow"),
      {...part("torus",[0,3,0],[4.2,4.2,.15],gold,"metal"),rotate:[70,0,0]},
      part("diamond",[0,5.8,0],[.5,.9,.5],gold,"glow")
    ] : [
      part("box",[0,.64,0],[.66,.68,.48],steel),
      part("sphere",[0,1.25,0],[1.05,.9,.92],c,"metal"),
      part("box",[0,1.18,.4],[.73,.37,.2],steel),
      part("box",[0,1.7,0],[.15,.38,.55],gold),
      part("diamond",[0,.66,.26],[.28,.36,.15],c,"glow"),
      ...[-1,1].flatMap(s=>[
        part("box",[s*.17,1.2,.51],[.12,.16,.06],gold,"glow"),
        part("sphere",[s*.4,.78,0],[.36,.42,.48],c),
        part("box",[s*.21,.18,.04],[.3,.36,.42],steel)
      ])
    ];
  }
  function remove(id) {
    const {mesh,glass}=actors.get(id);
    mesh.removeFromParent();
    for(const part of [mesh,glass])if(part){
      part.geometry.dispose();
      part.material.dispose();
    }
    actors.delete(id);
  }
  function pose(id,kind,x,z,yaw) {
    const kit=window.__campusMobKit, spec=types.get(kind);
    if(!kit || !spec)return;
    let actor=actors.get(id);
    if(!actor){
      const crystal=spec.appearance==="crystal";
      const custom=spec.appearance?.parts;
      actor=window.__dreamModel.build(kit,{id:"unit-"+id,height:spec.height || 1.6,
        motion:!custom && !crystal && spec.speed?"walk":"none",
        parts:custom || model(crystal,color(spec.faction))});
      kit.scene.add(actor.mesh);
      actor.mesh.position.set(x,.12,z);
      actors.set(id,actor);
    }
    const {mesh}=actor;
    actor.from=[mesh.position.x,mesh.position.z];
    actor.to=[x,z];
    mesh.rotation.y=yaw;
  }
  function deploy() {
    const world=window.__campusWorld;
    if(!spawn || finished || !world?.isWalking?.() || !world.getPlayer())return;
    const teammates=Object.keys(latest.teams).filter(id=>latest.teams[id]===side);
    const point=game.spawns[side]?.[teammates.indexOf(String(self))];
    if(!point)return;
    const [px,pz]=point;
    let nearest=Infinity,yaw=0;
    for(const line of game.paths)for(const [x,z] of [line[0],line.at(-1)]){
      const distance=Math.hypot(x-px,z-pz);
      if(distance<nearest){
        nearest=distance;
        yaw=Math.atan2(x-px,z-pz);
      }
    }
    // In a stationary encounter, face the nearest ranged threat on arrival.
    if(!game.paths.length)for(const [,kind,x,z] of latest.units){
      const spec=types.get(kind);
      const team=factions.get(spec?.faction);
      if(!spec?.attack?.projectile || spec.faction===side || (team?.enemies && !team.enemies.includes(side)))continue;
      const distance=Math.hypot(x-px,z-pz);
      if(distance<nearest){
        nearest=distance;
        yaw=Math.atan2(x-px,z-pz);
      }
    }
    if(world.teleportPlayer(px,pz,.12,yaw)){
      world.getActorRoot?.()?.position.set(px,.12,pz);
      world.syncMovement?.();
      spawn=false;
    }
  }
  function bounds(){
    const points=[...(window.__dreamInteractions?.points()||[]),
      ...(latest.players||[]).map(([,x,z])=>[x,z]),...game.paths.flat(),...Object.values(game.spawns).flat(),
      ...latest.units.map(([, ,x,z])=>[x,z])];
    if(!points.length)points.push([0,0]);
    const xs=points.map(p=>p[0]),zs=points.map(p=>p[1]);
    const x=Math.min(...xs),z=Math.min(...zs),w=Math.max(...xs)-x,h=Math.max(...zs)-z;
    const scale=Math.min(204/Math.max(24,w),300/Math.max(24,h));
    xy=(u,v)=>[120+(u-x-w/2)*scale,168+(v-z-h/2)*scale];
  }
  function drawMap() {
    function dot(x,z,c,r,box=false){
      const [u,v]=xy(x,z);
      map.fillStyle=c;
      if(box)map.fillRect(u-r,v-r,2*r,2*r);
      else {map.beginPath();map.arc(u,v,r,0,Math.PI*2);map.fill();}
    }
    map.clearRect(0,0,240,336);
    map.strokeStyle="#6a869a";map.lineWidth=4;map.lineJoin="round";
    for(const line of game.paths){
      map.beginPath();
      for(const p of line)map.lineTo(...xy(...p));
      map.stroke();
    }
    for(const [x,z] of window.__dreamInteractions?.points()||[])dot(x,z,"#ffda92",9,true);
    for(const [,kind,x,z] of latest.units){
      const spec=types.get(kind);
      dot(x,z,color(spec.faction),spec.limit===1?9:5,spec.limit===1);
    }
    for(const [id,x,z,hp] of latest.players||[]){
      if(!hp)continue;
      dot(x,z,id===self?"white":"#081322",id===self?11:9);
      dot(x,z,color(latest.teams[id]),6);
    }
  }
  function project(x,y,z) {
    const point=window.__campusWorld?.project(x,y,z);
    return point?.visible ? point : null;
  }
  function hpBar(p,team,hp,max){
    if(!p)return;
    ctx.fillStyle="#071421";
    ctx.fillRect(p.x-19,p.y-3,38,6);
    ctx.fillStyle=color(team);
    ctx.fillRect(p.x-18,p.y-2,36*hp/max,4);
  }
  // The server supplies both endpoints and a flight clock. Rendering never applies damage.
  function drawProjectile([tint,x,y,z,u,v,w,age,duration,radius],elapsed){
    const time=Math.max(0,age+elapsed);
    if(time>duration+.35)return;
    const t=Math.min(1,time/duration);
    const at=f=>project(x+(u-x)*f,y+(v+.93-y)*f,z+(w-z)*f);
    const p=at(t);
    ctx.save();
    const impact=time-duration;
    ctx.strokeStyle=tint;
    ctx.lineWidth=2;
    ctx.globalAlpha=t<1 ? .38+.45*t : Math.max(0,1-impact/.35);
    const r=radius*(t<1?1:.4+.6*Math.min(1,impact/.2));
    ctx.beginPath();
    let start=true;
    for(let i=0;i<=24;i++){
      const q=project(u+r*Math.cos(i*Math.PI/12),v+.08,w+r*Math.sin(i*Math.PI/12));
      if(!q){start=true;continue;}
      if(start)ctx.moveTo(q.x,q.y);
      else ctx.lineTo(q.x,q.y);
      start=false;
    }
    ctx.stroke();
    if(p){
      ctx.shadowBlur=14;
      ctx.shadowColor=tint;
      if(t<1){
        const tail=at(Math.max(0,t-.09/duration));
        if(tail){
          ctx.lineCap="round";
          ctx.lineWidth=5;ctx.beginPath();
          ctx.moveTo(tail.x,tail.y);ctx.lineTo(p.x,p.y);ctx.stroke();
        }
        ctx.globalAlpha=1;
      }
      const size=t<1?6:7+impact*52;
      ctx.fillStyle=tint;
      ctx.beginPath();ctx.arc(p.x,p.y,size,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#fffce6";
      ctx.beginPath();ctx.arc(p.x,p.y,size*.58,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  function animate(now) {
    raf=requestAnimationFrame(animate);
    deploy();
    if(overlay.width!==innerWidth || overlay.height!==innerHeight){
      overlay.width=innerWidth;overlay.height=innerHeight;
    }
    ctx.clearRect(0,0,innerWidth,innerHeight);
    if(!actors.size && window.__campusMobKit)models();
    const t=Math.min(1,Math.max(0,(now-received)/200));
    for(const {mesh,from,to} of actors.values()){
      const dx=to[0]-from[0],dz=to[1]-from[1];
      mesh.position.set(from[0]+dx*t,.12,from[1]+dz*t);
      const step=Math.hypot(dx,dz)>.05 ? Math.sin(now*.022) : 0;
      mesh.material.uniforms.gait?.value.set([step*.16,Math.max(step,0)*.13,Math.max(-step,0)*.13,step*step*.03]);
    }
    for(const [id,kind,,,,hp] of latest.units){
      const spec=types.get(kind);
      const p=actors.get(id)?.mesh.position;
      const me=window.__campusWorld?.getPlayer()?.position;
      if(p && me && Math.hypot(p.x-me[0],p.z-me[2])<45)hpBar(project(p.x,(spec.height||1.6)+.5,p.z),spec.faction,hp,spec.hp);
    }
    for(const [id,x,z,hp] of latest.players||[]){
      if(hp && id!==self && latest.teams[id]!=null)hpBar(project(x,2.6,z),latest.teams[id],hp,100);
    }
    for(const flight of latest.projectiles||[])drawProjectile(flight,(now-received)/1000);
    window.__dreamInteractions?.draw(ctx,project);
    if(t<1)for(const [team,x,y,z,u,v,w] of latest.shots||[]){
      const a=project(x,y+1,z), b=project(u,v+1,w);
      if(!a || !b)continue;
      ctx.strokeStyle=color(team);ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
    window.__campusRequestRender?.();
  }
  function models(){
    const live=new Set();
    for(const [id,kind,x,z,yaw] of latest.units){
      live.add(id);pose(id,kind,x,z,yaw);
    }
    for(const id of actors.keys())if(!live.has(id))remove(id);
  }
  function frame(data){
    if(!game || (finished && data!==game))return;
    received=performance.now();latest=data;
    if(!finished)window.__dreamInteractions?.frame(data,game,self);
    if(side!==data.teams[self] || round!==data.activity?.round){
      round=data.activity?.round;
      side=data.teams[self];
      spawn=side!=null && !!game.spawns[side] && (!game.rounds || data.activity?.running);
    }
    const label=panel.querySelector("strong"), faction=factions.get(side);
    const count=Object.values(data.teams).filter(s=>s===side).length;
    label.textContent=faction ? side+" "+count+"/"+faction.capacity :
      game.factions.some(f=>f.capacity)?"观战":game.interactions && Object.keys(game.interactions).length?"附近交互":"动态实体";
    label.style.color=color(side);
    for(const [kind,el] of bars){
      const unit=data.units.find(u=>u[1]===kind);
      const hp=unit?.[5] || 0;
      const me=data.players?.find(row=>row[0]===self);
      let bearing="";
      if(me && unit && types.get(kind).attack?.projectile){
        const dx=unit[2]-me[1],dz=unit[3]-me[2];
        const dir=Math.abs(dx)>Math.abs(dz)?(dx>0?"东":"西"):(dz>0?"南":"北");
        bearing=" · "+dir+Math.round(Math.hypot(dx,dz))+"m";
      }
      el.querySelector("span").textContent=kind+" "+hp+" HP"+bearing;
      el.querySelector("em").style.width=hp/types.get(kind).hp*100+"%";
    }
    const attack=faction?.attack;
    panel.querySelector("output").textContent=attack && !finished ?
      attack.range+" 米内自动攻击" : data.activity && !game.types.length ? "" : "场上 "+data.units.length+" 个实体";
    bounds();drawMap();models();
    if(!raf)raf=requestAnimationFrame(animate);
  }
  window.__dreamEntities={frame,preview(spec,teams){
    const tint=teams.find(f=>f.id===spec.faction)?.color || "#ffda92";
    return {kind:"model",id:"unit_"+spec.id,name:spec.id,height:spec.height || 1.6,
      parts:spec.appearance?.parts || model(spec.appearance==="crystal",tint)};
  },health(hp){
    if(game && down && hp>0 && (!game.rounds || latest.activity?.running) && side!=null && game.spawns[side])spawn=true;
    down=hp===0;
  },sync(state,id){
    const next=state?.scene;
    if(game===next && self===id)return;
    const run=next && state.instance+"/"+next.run;
    if(key!==run){
      cancelAnimationFrame(raf);
      for(const uid of actors.keys())remove(uid);
      raf=side=round=undefined;
      spawn=down=false;
      key=run;
      window.__campusRequestRender?.();
    }
    self=id;game=next;finished=state?.finished;
    overlay.hidden=panel.hidden=!game;
    if(!game)return;
    types=new Map(game.types.map(t=>[t.id,t]));
    factions=new Map(game.factions.map(f=>[f.id,f]));
    bars.clear();
    const list=panel.querySelector("section div");
    list.replaceChildren();
    for(const spec of game.types)if(spec.limit===1 && bars.size<3){
      const el=document.createElement("label");
      el.innerHTML="<span></span><i><em></em></i>";
      el.style.color=color(spec.faction);
      bars.set(spec.id,el);
      list.append(el);
    }
    frame(game);
  }};
})();
