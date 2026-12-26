// A single authoritative room clock drives both the split and the optional spectator view.
// Only these baked zh1z roots can be removed. The map file and the player pose never move.
(() => {
  "use strict";
  function building(id) {
    const blocks=window.__dreamBuildings;
    return blocks && typeof id==="string" && Object.hasOwn(blocks,id) ? blocks[id] : null;
  }
  const $=id=>document.getElementById(id);
  const style=document.createElement("style");
  style.textContent=`
    #dreamHUD #dreamFlightBar{bottom:max(4%,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:14px;
      max-width:90vw;padding:10px 14px;background:#0b192be8;border:1px solid #a8f7f54d;border-radius:14px;
      color:#ddfbff;backdrop-filter:blur(10px);box-shadow:0 8px 35px #05172c33;font-size:13px}
    #dreamHUD #dreamFlightBar.complete{bottom:auto;top:10%}
    #dreamFlightBar span{display:block;font-size:12px;color:#a6ccdb}#dreamFlightBar progress{display:block;
      width:100%;min-width:154px;height:5px;accent-color:#82f7d5;margin:5px auto 0}
    #dreamHUD #flightTarget,#dreamHUD #flightView{color:#9cf9dd;background:#153642;border:1px solid #8bdcca70;
      border-radius:9px;padding:6px 10px;font-size:12px;white-space:nowrap}
    #dreamHUD #flightTarget{max-width:130px;pointer-events:auto;cursor:pointer}
    #dreamHUD #dreamFlightBar[hidden],#dreamHUD #dreamFlightBar [hidden]{display:none!important}
    @media(max-width:520px){#dreamHUD #dreamFlightBar{flex-wrap:wrap;justify-content:center}
      #dreamHUD #dreamFlightBar>div{width:100%}}
    body.dreamTracking #dreamHUD :is(#extHint,#wishTarget,#wishAim,#wishHello){display:none!important}
    body.dreamTracking :is(#dreamPin,#dreamTask,#tourBox,#touchBar,#extOpen,#extHint,#characterActions,#dreamChoices,#wishTarget,#wishAim){display:none!important}
    @media(orientation:portrait){#dreamHUD #dreamFlightBar{bottom:12%;width:max-content;gap:8px}}
  `;
  document.head.append(style);
  $("dreamHUD").insertAdjacentHTML("beforeend",`
    <div id="dreamFlightBar" hidden><div><b id="flightStage" role="status"></b><span id="flightNote"></span>
      <progress id="flightProgress" max="16" aria-label="变形起飞进度"></progress></div>
      <select id="flightTarget" aria-label="跟拍目标" hidden></select>
      <button id="flightView" type="button">回到玩家视角</button></div>`);
  const bar=$("dreamFlightBar"), label=$("flightStage"), note=$("flightNote"), button=$("flightView");
  const flights=new Map(), target=$("flightTarget"), progress=$("flightProgress");
  const updates=new Set();
  function refresh() {
    for(const update of updates)update();
    updates.clear();
  }
  let room, frame, timer, tracking=false, selected="", options="";
  const ease=(a,b,t)=>{const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x);};
  function showTracked() {
    // A spectator can isolate one rig without pausing its neighbours or
    // changing any building's authoritative map and collision state.
    const solo=tracking && flights.get(selected)?.mech;
    for(const {mech} of flights.values())if(mech)mech.root.visible=!solo || mech===solo;
  }
  function follow(on) {
    tracking=on;
    showTracked();
    document.body.classList.toggle("dreamTracking",on);
    button.textContent=on?"回到玩家视角":"跟拍起飞";
    note.textContent=on?"回到玩家视角后，变形仍会继续":"变形仍在进行，可随时跟拍";
    if(!on)window.__campusWorld?.dreamView?.(null);
    if(on)window.__campusDesktop?.release?.();
  }
  button.onclick=()=>{follow(!tracking);button.blur();};
  target.onchange=()=>{selected=target.value;follow(true);target.blur();};
  // Walking or opening the studio always releases the cinematic view.
  window.addEventListener("keydown",e=>{
    if(tracking && ["KeyW","KeyS","KeyA","KeyD","Space","Escape","F2"].includes(e.code)){
      follow(false);
      if(e.code==="Escape"){e.stopImmediatePropagation();e.preventDefault();}
    }
  },true);
  function clear() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    bar.hidden=true;
    if(tracking)follow(false);
    for(const f of flights.values())restore(f);
    flights.clear();
    refresh();
    selected=options="";
    target.hidden=true;
  }
  function restore(f) {
    f.mech?.dispose();
    f.wing?.setHidden(false,updates);
  }
  function panelCorners(panels,fitPoint) {
    for(const {node,size} of panels.pieces) {
      if(!node.visible)continue;
      node.updateMatrix();
      const m=node.matrix.elements;
      for(let i=0;i<8;i++) {
        const u=size[0]*(i&1 ? .5 : -.5), v=size[1]*(i&2 ? .5 : -.5), w=size[2]*(i&4 ? .5 : -.5);
        fitPoint(m[0]*u+m[4]*v+m[8]*w+m[12],
                 m[1]*u+m[5]*v+m[9]*w+m[13],
                 m[2]*u+m[6]*v+m[10]*w+m[14]);
      }
    }
  }
  // Fit the actual moving panel corners to the 58° spectator camera. The
  // room clock determines every pose, including the first frame on late join.
  function camera({block,t,rise,mech}) {
    const {scale,panels}=mech;
    const [x,cy,z]=block.pivot,[width,height,depth]=block.size;
    const floor=cy-height/2, overview=t>=14.65;
    const turn=ease(0,9,t), ascent=ease(10.8,13.6,t);
    const angle=overview ? .24-.19*ease(14.65,16,t) : mech.corners ?
      -.42+(.5+.8*mech.profile)*turn-.26*ascent : -.42+.64*turn-.38*ascent;
    const pitch=overview ? .97 : .58-.35*turn-.48*ascent+
      (mech.corners ? (.72-.55*mech.profile)*mech.flat*turn*(1-ascent) : 0);
    const yaw=block.yaw+angle, sa=Math.sin(angle), ca=Math.cos(angle);
    const sp=Math.sin(pitch), cp=Math.cos(pitch);
    const aspect=innerWidth/Math.max(1,innerHeight), fit=1.16/Math.tan(29*Math.PI/180);
    const chase=overview ? 0 : Math.max(0,t-11.12)**2*6;
    const assembled=ease(2.3,7.4,t);
    const y=overview ? Math.max(1,floor) :
      cy*(1-assembled)+(floor+scale*(mech.corners?38:33)+rise)*assembled+scale*9*Math.sin(assembled*Math.PI);
    const px=x-Math.sin(block.yaw)*chase, pz=z-Math.cos(block.yaw)*chase;
    let distance=10;
    function fitPoint(u,v,w) {
      const side=u*ca-w*sa, front=u*sa+w*ca;
      const high=v*cp-front*sp, near=v*sp+front*cp;
      distance=Math.max(distance,near+fit*Math.max(Math.abs(side)/aspect,Math.abs(high)));
    }
    if(overview) {
      for(const a of [-1,1])for(const b of [-1,1])fitPoint(width*.5*a,0,depth*.5*b);
    } else {
      panelCorners(panels,(u,v,w)=>fitPoint(u,v+floor-y,w+chase));
      // The independently authored limbs fill empty cells in sparse buildings.
      const wake=ease(2.95,6.85,t)*scale;
      const core=(floor+32*scale+rise-y)*ease(1.5,2.95,t);
      const reach=36-8*ease(6.5,8,t), exhaust=20*ease(10.7,11.9,t);
      if(mech.corners)mech.corners((u,v,w)=>fitPoint(u,v+floor-y,w+chase));
      else for(const side of [-1,1])for(const face of [-1,1])for(const level of [-1,1])
        fitPoint(side*reach*wake,core+(level*34-(level<0?exhaust:0))*wake,face*11*wake);
      distance*=1+1.5*ease(12.75,14.65,t);
    }
    const eye=[px+Math.sin(yaw)*cp*distance,y+sp*distance,pz+Math.cos(yaw)*cp*distance];
    window.__campusWorld.dreamView(eye,[px,y,pz]);
  }
  let heading=0;
  // Prefer a side-by-side composition with the armour facing the camera.
  // Score all azimuths only when the set changes to avoid camera jitter.
  function bestHeading(group) {
    let best=-Infinity, yaw=0;
    for(let i=0;i<120;i++) {
      const angle=i*Math.PI/60, sa=Math.sin(angle), ca=Math.cos(angle);
      const side=group.map(({block:{pivot:[x,,z]}})=>x*ca-z*sa).sort((a,b)=>a-b);
      let gap=Infinity, facing=0;
      for(let j=1;j<side.length;j++)gap=Math.min(gap,side[j]-side[j-1]);
      for(const {block} of group)facing+=Math.cos(angle-block.yaw);
      const score=(group.length>6?(side.at(-1)-side[0])/10:gap)+4*facing/group.length;
      if(score>best){best=score;yaw=angle;}
    }
    return yaw;
  }
  function panorama(group) {
    const sa=Math.sin(heading), ca=Math.cos(heading);
    const t=Math.min(...group.map(f=>f.t)), highView=group.length>6;
    const pitch=t>=14.65 ? .97 : highView ? .9 : .77-.43*ease(3,9,t);
    const sp=Math.sin(pitch), cp=Math.cos(pitch);
    const points=[];
    let left=Infinity, low=Infinity, back=Infinity, right=-Infinity, high=-Infinity, front=-Infinity;
    function include(x,y,z) {
      const u=x*ca-z*sa, depth=x*sa+z*ca;
      const v=y*cp-depth*sp, w=y*sp+depth*cp;
      points.push(u,v,w);
      left=Math.min(left,u);right=Math.max(right,u);
      low=Math.min(low,v);high=Math.max(high,v);
      back=Math.min(back,w);front=Math.max(front,w);
    }
    for(const {block,t,rise,mech} of group) {
      const [x,y,z]=block.pivot, [w,h,d]=block.size;
      const sy=Math.sin(block.yaw), cy=Math.cos(block.yaw);
      const floor=y-h/2;
      if(!mech || t>=14.65) {
        for(const a of [-w/2,w/2])for(const b of [-d/2,d/2]) {
          include(x+a*cy+b*sy,floor,z-a*sy+b*cy);
          if(!mech)include(x+a*cy+b*sy,floor+h,z-a*sy+b*cy);
        }
        continue;
      }
      panelCorners(mech.panels,(a,b,c)=>include(x+a*cy+c*sy,floor+b,z-a*sy+c*cy));
      if(mech.corners) {
        mech.corners((a,b,c)=>include(x+a*cy+c*sy,floor+b,z-a*sy+c*cy));
        continue;
      }
      const chase=Math.max(0,t-11.12)**2*6, wake=ease(2.95,6.85,t)*mech.scale;
      const reach=(36-8*ease(6.5,8,t))*wake;
      for(const a of [-reach,reach])for(const b of [-12*wake,12*wake])
        for(const v of [-20*ease(10.7,11.9,t),68])
          include(x+a*cy+(b-chase)*sy,floor+rise+v*wake,z-a*sy+(b-chase)*cy);
    }
    const u=(left+right)/2, v=(low+high)/2, w=(back+front)/2;
    const fit=1.15/Math.tan(29*Math.PI/180), aspect=innerWidth/Math.max(1,innerHeight);
    let distance=10;
    for(let i=0;i<points.length;i+=3)
      distance=Math.max(distance,points[i+2]-w+fit*Math.max(Math.abs(points[i]-u)/aspect,Math.abs(points[i+1]-v)));
    const depth=w*cp-v*sp, x=u*ca+depth*sa, y=v*cp+w*sp, z=depth*ca-u*sa;
    window.__campusWorld.dreamView([x+sa*cp*distance,y+sp*distance,z+ca*cp*distance],[x,y,z]);
  }
  function updateTarget(group) {
    const key=group.map(f=>f.id).join(",");
    if(key===options)return;
    options=key;
    target.hidden=group.length<2;
    if(!group.some(f=>f.id===selected))selected="";
    if(target.hidden)return;
    heading=bestHeading(group);
    const choices=[["","全景 · "+group.length+" 栋"],...group.map(f=>[f.id,f.block.name])];
    target.replaceChildren(...choices.map(([value,name])=>{
      const option=document.createElement("option");
      option.value=value;
      option.textContent=name;
      return option;
    }));
    target.value=selected;
  }
  function finish(f,failed=false) {
    f.done=true;
    f.failed=failed;
    f.mech?.dispose();
    f.mech=null;
    if(failed)f.wing?.setHidden(false,updates);
  }
  function result() {
    follow(false);
    selected=options="";
    const list=[...flights.values()], errors=list.filter(f=>f.failed);
    button.hidden=target.hidden=true;
    if(errors.length) {
      label.textContent=(errors.length===1?errors[0].block.name:errors.length+" 栋")+" · 动画未能加载";
      note.textContent="本机保留原楼，请重新进入房间同步";
    } else {
      progress.value=16;
      label.textContent=(list.length===1?list[0].block.name:list.length+" 栋")+" · 已飞离校园";
      note.textContent="原址保持空地 · 房主可用小愿召回";
    }
    bar.hidden=!errors.length && !list.some(f=>f.showResult);
    bar.classList.add("complete");
    if(!bar.hidden)timer=setTimeout(()=>{bar.hidden=true;},errors.length?6000:3100);
  }
  function pose(f,now,fleet) {
    const {id,block}=f, K=window.__campusMobKit;
    const t=f.t=16*Math.max(0,now-f.started)/f.duration;
    let panels;
    try {
      const wing=f.wing ||= window.__campusWorld?.dreamBuilding?.(id);
      if(!wing || !K) {
        if(now-f.waiting>20000)finish(f,true);
        return;
      }
      if(t>=16) {
        if(!f.mech)wing.setHidden(true,updates);
        return finish(f);
      }
      const first=!f.mech;
      // The first 1.45 s leave every panel stationary. Spread fleet
      // preparation over those frames, retaining the real building until
      // its replacement is ready. All poses still use the same room time.
      f.deferred=first && fleet && t<1.35 && selected!==id && performance.now()-now>16;
      if(f.deferred)return;
      if(first) {
        panels=window.__dreamPanels.build(K,wing.roots,block.pivot,block.yaw,fleet?block.size:null);
        f.mech=window.__dreamMech.build(K,panels,block.pivot,block.yaw,block.size,f.appearance);
      }
      f.rise=f.mech.update(t);
      if(first) {
        K.scene.add(f.mech.root);
        wing.setHidden(true,updates);
      }
    } catch(error) {
      if(!f.mech)panels?.dispose();
      console.warn("Dream flight rendering failed",error.name);
      finish(f,true);
    }
  }
  function tick() {
    if(!window.__campusDream)return clear();
    const now=performance.now(), pending=[...flights.values()].filter(f=>!f.done);
    const fleet=pending.filter(f=>now-f.started<f.duration).length>3;
    for(const f of pending)pose(f,now,fleet);
    const group=pending.filter(f=>!f.done && (f.mech || f.deferred));
    updateTarget(group);
    showTracked();
    if(group.length) {
      const chosen=group.find(f=>f.id===selected);
      const leader=chosen||group.reduce((a,b)=>a.t<b.t?a:b);
      const {t}=leader, wide=!chosen && group.length>1;
      if(tracking)try {
        if(wide || !leader.mech)panorama(group);
        else camera(leader);
      } catch(error) {
        console.warn("Dream flight camera failed",error.name);
        follow(false);
        if(group.length===1)finish(leader,true);
      }
      const stage=t<1.5?"准备变形":t<4.5?"楼体展开":t<7.9?"机甲组装中":t<10.8?"引擎蓄能":
        t<12?"点火":t<14.65?"正在升空":"回看原址";
      const title=(wide?group.length+" 栋":leader.block.name+
        (leader.appearance?" · "+leader.appearance.name:""))+" · "+stage;
      if(label.textContent!==title)label.textContent=title;
      progress.value=t;
    }
    refresh();
    window.__campusRequestRender?.();
    if(pending.some(f=>!f.done))frame=requestAnimationFrame(tick);
    else result();
  }
  function sync(state) {
    const snapshot=Array.isArray(state?.buildingFlights)?state.buildingFlights:[state?.buildingFlight];
    const next=new Map();
    for(const f of snapshot)if(building(f?.building) && Number.isFinite(f.elapsedMs))next.set(f.building,f);
    if(!next.size)return clear();
    if(room!==state.instance)clear();
    room=state.instance;
    let changed=false;
    for(const [id,f] of flights)if(!next.has(id)) {
      restore(f);
      flights.delete(id);
      changed=true;
    }
    const now=performance.now(), running=[...flights.values()].some(f=>!f.done);
    let fresh=false, auto=false;
    for(const [id,flight] of next) {
      const elapsed=Math.max(0,flight.elapsedMs), started=now-elapsed;
      const previous=flights.get(id);
      const design=JSON.stringify(flight.appearance??null,
        ["name","parts","shape","at","size","rotate","color","finish","mirrorX","row","count","step","radial"]);
      if(previous && previous.design===design) {
        if(!previous.done && started<previous.started) {
          previous.started=started;
          if(elapsed>=previous.duration)changed=true;
        }
        continue;
      }
      const duration=Number.isFinite(flight.durationMs)&&flight.durationMs>0?flight.durationMs:16000;
      // A redesign owns a fresh timeline. Keep the site hidden and don't
      // restart any other flight or change the original map's collision.
      previous?.mech?.dispose();
      flights.set(id,{id,block:building(id),started,duration,waiting:now,showResult:elapsed<duration,
        design,appearance:flight.appearance,wing:previous?.wing});
      fresh=true;
      if(elapsed<duration*13/16)auto=true;
    }
    if(!changed && !fresh)return;
    cancelAnimationFrame(frame);
    if(!running) {
      clearTimeout(timer);
      if(!fresh) {
        refresh();
        selected=options="";
        target.hidden=bar.hidden=true;
        if(tracking)follow(false);
        return;
      }
      selected="";
      progress.value=0;
      bar.classList.remove("complete");
      bar.hidden=button.hidden=false;
      label.textContent="等待场景";
      follow(auto && !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
    }
    tick();
  }
  function focus(id){
    const block=building(id);
    if(!block)return null;
    const {pivot:[x,cy,z],yaw,size:[w,h,d]}=block;
    const a=Math.abs(Math.cos(yaw)), b=Math.abs(Math.sin(yaw));
    const half=[(w*a+d*b)/2,h/2,(w*b+d*a)/2];
    const height=Math.max(4,h*.8,half[0]*1.28,half[2]*1.28);
    return {x,y:cy-height/2,z,height,yaw:yaw*180/Math.PI,half};
  }
  window.__dreamFlight={sync,focus,get tracking(){return tracking;}};
})();
