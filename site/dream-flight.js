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
    #dreamHUD #flightView{color:#9cf9dd;background:#153642;border:1px solid #8bdcca70;
      border-radius:9px;padding:6px 10px;font-size:12px;white-space:nowrap}
    body.dreamTracking #dreamHUD :is(#extHint,#wishTarget,#wishAim,#wishHello){display:none!important}
    body.dreamTracking :is(#dreamPin,#dreamTask,#tourBox,#touchBar,#extOpen,#extHint,#characterActions,#dreamChoices,#wishTarget,#wishAim){display:none!important}
    @media(orientation:portrait){#dreamHUD #dreamFlightBar{bottom:12%;width:max-content;gap:8px}}
  `;
  document.head.append(style);
  $("dreamHUD").insertAdjacentHTML("beforeend",`
    <div id="dreamFlightBar" hidden><div><b id="flightStage" role="status"></b><span id="flightNote"></span>
      <progress id="flightProgress" max="16" aria-label="变形起飞进度"></progress></div>
      <button id="flightView" type="button">回到玩家视角</button></div>`);
  const bar=$("dreamFlightBar"), label=$("flightStage"), note=$("flightNote"), button=$("flightView");
  let active, frame, timer;
  const ease=(a,b,t)=>{const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x);};
  function follow(on) {
    if(!active)return;
    active.tracking=on;
    document.body.classList.toggle("dreamTracking",on);
    button.textContent=on?"回到玩家视角":"跟拍起飞";
    note.textContent=on?"回到玩家视角后，变形仍会继续":"变形仍在进行，可随时跟拍";
    if(!on)window.__campusWorld?.dreamView?.(null);
    if(on)window.__campusDesktop?.release?.();
  }
  button.onclick=()=>{if(active && !active.done)follow(!active.tracking);button.blur();};
  // Walking or opening the studio always releases the cinematic view.
  window.addEventListener("keydown",e=>{
    if(active?.tracking && ["KeyW","KeyS","KeyA","KeyD","Space","Escape","F2"].includes(e.code)){
      follow(false);
      if(e.code==="Escape"){e.stopImmediatePropagation();e.preventDefault();}
    }
  },true);
  function clear() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    bar.hidden=true;
    if(!active)return;
    follow(false);
    active.mech?.dispose();
    active.wing?.setHidden(false);
    active=null;
  }
  // Fit the actual moving panel corners to the 58° spectator camera. The
  // room clock determines every pose, including the first frame on late join.
  function camera(block,t,rise) {
    const {scale,panels}=active.mech;
    const [x,cy,z]=block.pivot,[width,height,depth]=block.size;
    const floor=cy-height/2, overview=t>=14.65;
    const turn=ease(0,9,t), ascent=ease(10.8,13.6,t);
    const angle=overview ? .24-.19*ease(14.65,16,t) : -.42+.64*turn-.38*ascent;
    const pitch=overview ? .97 : .58-.35*turn-.48*ascent;
    const yaw=block.yaw+angle, sa=Math.sin(angle), ca=Math.cos(angle);
    const sp=Math.sin(pitch), cp=Math.cos(pitch);
    const aspect=innerWidth/Math.max(1,innerHeight), fit=1.16/Math.tan(29*Math.PI/180);
    const chase=overview ? 0 : Math.max(0,t-11.12)**2*6;
    const assembled=ease(2.3,7.4,t);
    const y=overview ? Math.max(1,floor) :
      cy*(1-assembled)+(floor+scale*33+rise)*assembled+scale*9*Math.sin(assembled*Math.PI);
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
      for(const {node,size} of panels.pieces) {
        node.updateMatrix();
        const m=node.matrix.elements;
        for(let i=0;i<8;i++) {
          const u=size[0]*(i&1 ? .5 : -.5), v=size[1]*(i&2 ? .5 : -.5), w=size[2]*(i&4 ? .5 : -.5);
          fitPoint(m[0]*u+m[4]*v+m[8]*w+m[12],
                   m[1]*u+m[5]*v+m[9]*w+m[13]+floor-y,
                   m[2]*u+m[6]*v+m[10]*w+m[14]+chase);
        }
      }
      // The independently authored limbs fill empty cells in sparse buildings.
      const wake=ease(2.95,6.85,t)*scale;
      const core=(floor+32*scale+rise-y)*ease(1.5,2.95,t);
      const reach=36-8*ease(6.5,8,t), exhaust=20*ease(10.7,11.9,t);
      for(const side of [-1,1])for(const face of [-1,1])for(const level of [-1,1])
        fitPoint(side*reach*wake,core+(level*34-(level<0?exhaust:0))*wake,face*11*wake);
      distance*=1+1.5*ease(12.75,14.65,t);
    }
    const eye=[px+Math.sin(yaw)*cp*distance,y+sp*distance,pz+Math.cos(yaw)*cp*distance];
    window.__campusWorld.dreamView(eye,[px,y,pz]);
  }
  function progress(t,stage) {
    const heading=active.block.name+" · "+stage;
    if(label.textContent!==heading)label.textContent=heading;
    $("flightProgress").value=t;
  }
  function finish(failed=false) {
    follow(false);
    active.mech?.dispose();
    active.mech=null;
    active.done=true;
    button.hidden=true;
    if(failed) {
      active.wing?.setHidden(false);
      label.textContent=active.block.name+" · 动画未能加载";
      note.textContent="本机保留原楼，请重新进入房间同步";
    } else {
      progress(16,"已飞离校园");
      note.textContent="原址保持空地 · 房主可用小愿召回";
    }
    bar.hidden=!failed && !active.showResult;
    bar.classList.add("complete");
    if(!bar.hidden)timer=setTimeout(()=>{bar.hidden=true;},failed?6000:3100);
    window.__campusRequestRender?.();
  }
  function tick() {
    if(!active || active.done)return;
    if(!window.__campusDream)return clear();
    const {id,block,started}=active, world=window.__campusWorld, K=window.__campusMobKit;
    const t=Math.max(0,(performance.now()-started)*.001);
    let panels;
    try {
      const wing=active.wing ||= world?.dreamBuilding?.(id);
      if(!wing || !K) {
        if(performance.now()-active.waiting>20000)return finish(true);
        frame=requestAnimationFrame(tick);
        return;
      }
      if(t>=16) {
        if(!active.mech)wing.setHidden(true);
        return finish();
      }
      const first=!active.mech;
      if(first) {
        panels=window.__dreamPanels.build(K,wing.roots,block.pivot,block.yaw);
        active.mech=window.__dreamMech.build(K,panels,block.pivot,block.yaw,block.size);
      }
      const rise=active.mech.update(t);
      if(active.tracking)camera(block,t,rise);
      if(first) {
        // Hide the original only once an actual frame can replace it.
        K.scene.add(active.mech.root);
        wing.setHidden(true);
      }
    } catch(error) {
      if(!active.mech)panels?.dispose();
      console.warn("Dream flight rendering failed",error.name);
      return finish(true);
    }
    progress(t,t<1.5?"准备变形":t<4.5?"楼体展开":t<7.9?"机甲组装中":t<10.8?"引擎蓄能":
      t<12?"点火":t<14.65?"正在升空":"回看原址");
    window.__campusRequestRender?.();
    frame=requestAnimationFrame(tick);
  }
  function sync(state) {
    const flight=state?.buildingFlight, block=building(flight?.building);
    if(!block || !Number.isFinite(flight.elapsedMs))return clear();
    const id=flight.building, now=performance.now(), started=now-Math.max(0,flight.elapsedMs);
    if(active && active.room===state.instance && id===active.id) {
      if(!active.done) {
        active.started=Math.min(active.started,started);
        if(flight.elapsedMs>=16000){cancelAnimationFrame(frame);tick();}
      }
      return;
    }
    clear();
    active={room:state.instance,id,block,started,waiting:now,showResult:flight.elapsedMs<16000};
    bar.classList.remove("complete");
    bar.hidden=button.hidden=false;
    $("flightProgress").value=Math.max(0,Math.min(flight.elapsedMs*.001,16));
    label.textContent=block.name+" · 等待场景";
    follow(flight.elapsedMs<13000 && !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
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
  window.__dreamFlight={sync,focus,get tracking(){return !!active?.tracking;}};
})();
