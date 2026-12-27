// SDK 2 presentation only. The server owns all choices, timers and world changes.
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const style = document.createElement("style");
  style.textContent = `
    body.mode-dream.walking[data-dream="sunset"] #stage canvas{filter:sepia(.45) saturate(1.45) hue-rotate(-22deg)}
    body.mode-dream.walking[data-dream="dream"] #stage canvas{filter:hue-rotate(43deg) saturate(1.35) brightness(1.16)}
    /* A full-canvas hue shift would recolor custom models and particle palettes. */
    body.mode-dream.walking[data-dream="dream"][data-authored-colors] #stage canvas{filter:brightness(1.06)}
    body.mode-dream.walking[data-dream="sunset"][data-authored-colors] #stage canvas{filter:saturate(1.08)}
    #dreamTask,#dreamPin,#dreamChoices{background:linear-gradient(105deg,#071724ed,#10283bd9);
      border:1px solid #a1ddd733;border-radius:10px;box-shadow:0 6px 22px #02102035}
    #dreamTask{top:108px;left:20px;padding:10px 14px;width:min(286px,28vw);overflow-wrap:anywhere}
    #dreamTask b{display:block;font-size:14px;color:#96f4de}#dreamTask span{display:block;margin-top:4px}
    #dreamTask small{color:#ffda92;font-size:12px;font-variant-numeric:tabular-nums}
    #dreamHUD :is(#dreamNext,#dreamApproach){margin-top:6px;padding:5px 9px;border:1px solid #94dacb55;color:#adf6e4;
      border-radius:7px;background:#143c46;font-size:12px;max-width:100%;overflow-wrap:anywhere}
    #dreamHUD #dreamApproach:hover{background:#20656e}
    #dreamTask #dreamTrack{display:flex;align-items:center;gap:8px;font-size:12px;margin:6px 0}
    #dreamTrack progress{accent-color:#88edcf;min-width:28px;flex:1;height:8px}
    #dreamLife{font-size:12px;line-height:1.5;color:#d8e7f3;margin-top:6px;font-variant-numeric:tabular-nums}
    #dreamLife i{display:block;border-radius:4px;background:#ffffff26;margin-top:3px;height:4px;overflow:hidden}
    #dreamLife em{display:block;height:100%;background:#88edcf;transition:width .15s}
    body.mode-dream:has(#dreamLife:not([hidden])) #campus-hp{display:none}
    #dreamWound{inset:0;box-shadow:inset 0 0 95px #fa4f397a;display:grid;place-items:center;
      color:white;text-shadow:0 2px 12px black;font-size:19px}
    #dreamWound[data-down]{background:#160c19a3}
    @media(max-width:690px),(max-height:500px){#dreamTask{top:66px;left:10px;width:min(235px,43vw);padding:7px 10px;font-size:12px}}
    #dreamPin{color:#ffe5b0;transform:translate(-50%,-50%);padding:5px 10px}
    #dreamChoices{left:50%;bottom:20%;transform:translateX(-50%);padding:9px 13px;width:max-content;
      max-width:70vw;text-align:center;color:#d0e9f4}
    #dreamChoices section{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:7px}
    #dreamHUD #dreamChoices button{background:#14444d;border:1px solid #81eee058;color:#fff;border-radius:6px}
    #dreamHUD #dreamChoices button:hover{background:#20656e}
  `;
  document.head.append(style);
  $("dreamHUD").insertAdjacentHTML("beforeend",`
    <div id="dreamTask" hidden><b></b><span></span>
      <div id="dreamTrack" hidden><label for="dreamProgress"></label><progress id="dreamProgress"></progress></div>
      <small></small>
      <div id="dreamLife" hidden><strong></strong><i><em></em></i></div>
      <button id="dreamApproach" hidden>前往任务楼层的门外 ›</button>
      <button id="dreamNext" hidden></button></div>
    <div id="dreamWound" hidden role="status"></div>
    <div id="dreamPin" hidden></div>
    <div id="dreamChoices" hidden>全队共同决定 · 按数字键选择，最先选择生效<section></section></div>`);
  const task=$("dreamTask"), pin=$("dreamPin"), choices=$("dreamChoices");
  let state, channel, received, oldNight, weather, particle, particles, frame, interval;
  let targets=[], focus;
  const nextTarget=$("dreamNext");
  const approach=$("dreamApproach"), track=$("dreamTrack"), life=$("dreamLife"), wound=$("dreamWound");
  let woundTimer, selfId, hp=null;
  function drawLife(){
    life.hidden=hp==null || !(state?.maxEnemies || state?.scene?.teams[selfId]) || state.finished;
    if(life.hidden)return;
    life.querySelector("strong").textContent=!state.maxEnemies ? "生命 "+hp+" / 100" : "生命 "+hp+" / 100　·　感染者 "+state.enemies+
      (state.waves ? "　·　第 "+state.waves+" 波" : "");
    const bar=life.querySelector("em");
    bar.style.width=hp+"%";
    bar.style.background=hp<35?"#ff837d":hp<65?"#ffda92":"#88edcf";
  }
  function health(value,revive=0,damage=0){
    hp=value;
    drawLife();
    clearTimeout(woundTimer);
    wound.toggleAttribute("data-down",!!revive);
    wound.hidden=!revive && !damage;
    wound.textContent=revive ? "你倒下了 · "+revive+" 秒后复活" : damage ? "生命 −"+damage : "";
    if(!revive && damage)woundTimer=setTimeout(()=>wound.hidden=true,560);
  }
  function destination(){
    return focus?.npc?.approach || (focus?.entry && state.questStatus==="inactive" && state.approach);
  }
  approach.onclick=()=>{
    const world=window.__campusWorld;
    const pose=destination();
    if(!pose || !world?.isWalking?.())return;
    const [x,y,z,heading]=pose, {npc}=focus;
    const yaw=npc ? Math.atan2(npc.x-x,npc.z-z) : heading;
    if(world.teleportPlayer(x,z,y,yaw)){
      world.getActorRoot?.()?.position.set(x,y,z);
      world.syncMovement?.();
      window.__campusRequestRender?.();
      approach.hidden=true;
      approach.blur();
    }
  };
  function propDefinition(prop) {
    // A walker's live X/Z and clock change on every snapshot. Compare the
    // route itself, retaining its origin, endpoints, floor and appearance.
    if(!prop.walk)return JSON.stringify(prop);
    const {x,z,walk:{elapsedMs,...route},...rest}=prop;
    return JSON.stringify({...rest,walk:route});
  }
  function navigation(previous) {
    targets=[];
    if(state?.entry)targets.push({key:"entry",entry:state.entry});
    for(const npc of state?.npcLocations || [])targets.push({key:"npc:"+npc.id,npc});
    for(const prop of state?.props || [])targets.push({key:"prop:"+prop.id,prop});
    let key=state?.instance===previous?.instance ? focus?.key : null;
    if(state?.entry && !previous?.entry)key="entry";
    if(!state?.entry && state?.props?.length && state.revision!==previous?.revision) {
      const old=new Map((previous?.props || []).map(p=>[p.id,p]));
      const changed=state.props.find(p=>!old.has(p.id)) ||
        state.props.find(p=>propDefinition(p)!==propDefinition(old.get(p.id)));
      if(changed)key="prop:"+changed.id;
    }
    focus=targets.find(t=>t.key===key) || targets[0];
  }
  function describeFocus() {
    const {npc,prop}=focus || {};
    const label=npc ? npc.name+" · "+npc.place : prop ?
      (prop.name || prop.kind==="model" ? (prop.name || prop.id)+" · 高 "+prop.height+" 米" : prop.height+" 米高的"+(prop.bubbles?"冒泡":"")+"便便") : "";
    task.querySelector("span").textContent=[state.objective,label].filter(Boolean).join(" · ");
    approach.hidden=!destination();
    if(!approach.hidden)approach.textContent=!npc ? "前往任务楼层的门外 ›" :
      npc.origin==="canteen2" ? "前往二饭堂门廊 ›" : "前往角色门外 ›";
    nextTarget.hidden=targets.length<2;
    if(!nextTarget.hidden) {
      const kind=targets.every(t=>t.prop)?"造物":targets.every(t=>t.npc)?"角色":"目标";
      nextTarget.textContent=(targets.indexOf(focus)+1)+"/"+targets.length+"　切换"+kind+" ›";
    }
  }
  nextTarget.onclick=()=>{
    if(targets.length<2)return;
    focus=targets[(targets.indexOf(focus)+1)%targets.length];
    describeFocus();
    update();
  };

  const shapes=["heart","star","diamond","circle","petal","polygon"];
  function starStyle(next) {
    const p=next?.particle;
    if(next?.weather!=="stars" || !p || !shapes.includes(p.shape) ||
       typeof p.color!=="string" || !/^#[0-9a-f]{6}$/i.test(p.color) ||
       !Number.isFinite(p.size) || p.size<.5 || p.size>3)return null;
    const points=[];
    if(p.shape==="polygon") {
      if(!Array.isArray(p.points) || p.points.length<3 || p.points.length>16)return null;
      for(const pair of p.points) {
        if(!Array.isArray(pair) || pair.length!==2 || !Number.isFinite(pair[0]) ||
           !Number.isFinite(pair[1]) || Math.max(Math.abs(pair[0]),Math.abs(pair[1]))>1)return null;
        points.push(pair[0],pair[1]);
      }
    } else if(p.points!==undefined)return null;
    return {shape:p.shape,color:p.color.toLowerCase(),size:p.size,points};
  }
  function styleStars(material,style) {
    const u=material.uniforms;
    u.shape.value=shapes.indexOf(style.shape);
    u.particleSize.value=style.size;
    u.pointCount.value=style.points.length/2;
    u.points.value.fill(0);
    u.points.value.set(style.points);
    // CSS sRGB to linear before Three applies its output color space.
    u.tint.value=[1,3,5].map(i=>{
      const x=parseInt(style.color.slice(i,i+2),16)/255;
      return x<=.04045 ? x/12.92 : ((x+.055)/1.055)**2.4;
    });
  }
  function meteorMaterial(kit,style) {
    const material=new kit.Shader({
      transparent:true,depthWrite:false,depthTest:true,
      uniforms:{time:{value:0},shape:{value:0},particleSize:{value:1},tint:{value:null},
        pointCount:{value:0},points:{value:new Float32Array(32)}},
      vertexShader:`
        uniform float time, particleSize;
        varying vec2 v, wake;
        varying float alpha;
        void main(){
          float phase=position.z*57.;
          vec3 box=vec3(36.,22.,36.);
          vec3 velocity=vec3(-1.8,-3.2-position.x,-.6);
          vec3 d=mod(position*box+velocity*time-cameraPosition+box*.5,box)-box*.5;
          vec4 eye=viewMatrix*vec4(cameraPosition+d,1.);
          // Orient the long edge of the quad along the projected trail.
          // The silhouette itself uses screen coordinates, so it stays upright.
          vec3 motion=mat3(viewMatrix)*velocity;
          vec2 dir=-motion.xy-eye.xy*motion.z/max(.01,-eye.z);
          dir=length(dir)>.01 ? normalize(dir) : vec2(0.,1.);
          wake=uv*vec2(1.45,2.4)+vec2(0.,.95);
          v=dir*wake.y+vec2(dir.y,-dir.x)*wake.x;
          float radius=.154*(.75+.48*position.y)*particleSize;
          eye.xy+=v*min(max(radius,-eye.z*.016*particleSize),max(0.,-eye.z*.073));
          alpha=smoothstep(.65,2.6,-eye.z)*(1.-smoothstep(10.,18.,length(d)))
            *(.89+.11*sin(phase+time*2.));
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        uniform int shape, pointCount;
        uniform vec2 points[16];
        uniform vec3 tint;
        varying vec2 v, wake;
        varying float alpha;
        // Signed distance to a closed contour. Even-odd crossings support
        // concave shapes and either winding, in the same upright frame as v.
        float polygonDistance(vec2 p){
          float d2=64.;
          bool inside=false;
          vec2 a=points[pointCount-1];
          for(int i=0;i<16;i++){
            if(i>=pointCount)break;
            vec2 b=points[i], e=b-a, q=p-a;
            vec2 delta=q-e*clamp(dot(q,e)/max(dot(e,e),1.e-8),0.,1.);
            d2=min(d2,dot(delta,delta));
            if((a.y>p.y)!=(b.y>p.y) && ((e.x*q.y>e.y*q.x)==(e.y>0.)))inside=!inside;
            a=b;
          }
          return inside ? -sqrt(d2) : sqrt(d2);
        }
        float outline(vec2 p){
          if(shape==0){
            // Two round lobes tangent to the diagonals meeting at the tip.
            vec2 q=vec2(abs(p.x),p.y*.94)-vec2(.355,.255);
            return (q.x+q.y>0. ? length(q) : (q.x-q.y)*.707107)-.40;
          }
          if(shape==1){
            float a=abs(mod(atan(p.x,p.y+.00001)+.628319,1.256637)-.628319);
            vec2 q=length(p)*vec2(sin(a),cos(a));
            return dot(q-vec2(0.,.85),vec2(.932,.363));
          }
          if(shape==2)return (abs(p.x)*1.28+abs(p.y)-.86)*.62;
          if(shape==3)return length(p)-.65;
          if(shape==5)return polygonDistance(p);
          vec2 q=mat2(.866,-.5,.5,.866)*p;
          q.x=(q.x+.18*q.y*q.y)*1.72/max(.5,1.-.35*q.y);
          return (length(q)-.78)*.68;
        }
        void main(){
          float d=outline(v);
          float aa=max(.015,.72*fwidth(d));
          float body=1.-smoothstep(-aa,aa,d);
          float halo=.40*exp(-4.2*max(0.,d))*(1.-smoothstep(1.,1.44,length(v)));
          float streak=exp(-abs(wake.x)*7.)*smoothstep(.1,.65,wake.y)
            *(1.-smoothstep(.6,3.3,wake.y));
          float light=clamp(.09*(v.y+.7)+.30*exp(-10.*abs(d)),0.,.4);
          vec3 color=mix(tint,vec3(1.),light*body+.27*streak);
          gl_FragColor=vec4(color,alpha*max(body,max(halo,.80*streak)));
          #include <colorspace_fragment>
        }`
    });
    styleStars(material,style);
    return material;
  }

  // One depth-tested draw call, with billboard particles wrapped around the camera
  // in world coordinates. Walls occlude distant flakes as the player moves.
  function makeParticles(kit, kind) {
    const geo=new kit.BufferGeo(), positions=[], uvs=[], indices=[];
    const rain=kind==="rain", stars=kind==="stars", flies=kind==="fireflies";
    const count=rain ? 2100 : flies ? 420 : particle ? 760 : 1150;
    for(let i=0;i<count;i++) {
      const x=Math.random(), y=Math.random(), z=Math.random(), k=i*4;
      for(let j=0;j<4;j++)positions.push(x,y,z);
      uvs.push(-1,-1,1,-1,1,1,-1,1);
      indices.push(k,k+1,k+2,k,k+2,k+3);
    }
    geo.setAttribute("position",new kit.F32(positions,3));
    geo.setAttribute("uv",new kit.F32(uvs,2));
    geo.setIndex(indices);
    const material = particle ? meteorMaterial(kit,particle) : new kit.Shader({
      transparent:true,depthWrite:false,uniforms:{time:{value:0}},
      vertexShader:`
        varying vec2 v; varying float alpha;
        uniform float time;
        void main(){
          v=uv;
          float t=time, phase=position.z*57.0;
          vec3 box=vec3(36.,22.,36.);
          vec3 p=position*box;
          p+=${flies ? "vec3(sin(phase+t),sin(phase+t*1.4)*.45,cos(t+phase))" :
            rain ? "vec3(t*1.2,-t*13.,0.)" :
            stars ? "vec3(-t*1.3,-t*(2.6+position.x),0.)" :
            "vec3(sin(t+phase)*.45+t*.3,-t*(.8+position.z),cos(t+phase)*.36)"};
          vec3 d=mod(p-cameraPosition+box*.5,box)-box*.5;
          vec4 eye=viewMatrix*vec4(cameraPosition+d,1.);
          float size=(.6+position.x)*${rain ? ".012" : flies ? ".132" : stars ? ".122" : ".041"};
          eye.xy+=v*size*vec2(1.,${rain ? "19." : "1."});
          alpha=smoothstep(.4,2.,-eye.z)*(1.-smoothstep(10.,18.,length(d)))
            *${flies||stars ? "(.64+.36*sin(phase+t*2.))" : "1."};
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        varying vec2 v; varying float alpha;
        void main(){
          float r=length(v);
          float glow=${stars ? "exp(-r*4.)+.85*exp(-abs(v.x*v.y)*100.)*(1.-smoothstep(.12,.97,r))" :
            flies ? "exp(-r*3.2)+.75*exp(-r*16.)" :
            rain ? ".52*(1.-smoothstep(.2,1.,abs(v.x)))*(1.-abs(v.y))" : "1.-smoothstep(.28,1.,r)"};
          gl_FragColor=vec4(${flies ? "1.,.95,.28" : stars ? "1.,.85,.55" : ".78,.9,1."},alpha*glow);
          #include <colorspace_fragment>
        }`
    });
    const mesh=new kit.Mesh(geo,material);
    mesh.name="DreamWeather";
    mesh.frustumCulled=false;
    kit.scene.add(mesh);
    return mesh;
  }
  function animate(now) {
    const kit=window.__campusMobKit;
    if(kit && !particles)particles=makeParticles(kit,weather);
    if(particles)particles.material.uniforms.time.value=now*.001;
    window.__campusRequestRender?.();
    frame=requestAnimationFrame(animate);
  }
  function atmosphere(next) {
    const body=document.body, night=body.classList.contains("night");
    if(next && oldNight==null)oldNight=night;
    const want=next ? ["night","dream"].includes(next.light) : oldNight;
    if(want!=null && want!==night)$("night")?.click();
    if(next)body.dataset.dream=next.light;
    else { delete body.dataset.dream; oldNight=null; }
    const kind=next?.weather || "clear";
    const style=starStyle(next);
    if(style || next?.buildingFlights?.some(f=>f.appearance) || next?.props?.some(p=>p.color || p.parts) || next?.npcLocations?.some(a=>a.appearance))
      body.dataset.authoredColors="true";
    else delete body.dataset.authoredColors;
    if(kind===weather && !!style===!!particle) {
      if(style && (style.shape!==particle.shape || style.color!==particle.color || style.size!==particle.size ||
                   style.points.length!==particle.points.length || style.points.some((x,i)=>x!==particle.points[i]))) {
        particle=style;
        if(particles)styleStars(particles.material,style);
      }
      return;
    }
    weather=kind;
    particle=style;
    cancelAnimationFrame(frame);
    if(particles) {
      particles.removeFromParent();
      particles.geometry.dispose();
      particles.material.dispose();
      particles=null;
      if(kind==="clear")window.__campusRequestRender?.();
    }
    if(kind!=="clear")animate(performance.now());
  }
  let retry;
  function objects() {
    cancelAnimationFrame(retry);
    const props = state?.props || [];
    if (window.__dreamProps.sync(props) < props.length && !window.__campusMobKit)
      retry = requestAnimationFrame(objects);
  }
  function update() {
    pin.hidden=true;
    const world=window.__campusWorld, p=world?.getPlayer()?.position;
    if(!state || document.hidden)return;
    const info=[];
    const {npc,prop}=focus || {}, item=npc || prop;
    let entry=focus?.entry || (prop?.walk && window.__dreamProps.position?.(prop.id)) || (item && [item.x,item.y,item.z]);
    if(focus?.entry && p && state.questStatus && state.entries?.length) {
      const gap=q=>Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]);
      entry=state.entries.reduce((a,b)=>gap(a)<gap(b)?a:b);
    }
    if(entry && p && (!state.finished || item)) {
      const [x,y,z]=entry, dx=x-p[0], dz=z-p[2];
      const distance=Math.hypot(dx,y-p[1],dz), dist=Math.ceil(distance)+" m";
      info.push((Math.abs(dx)>Math.abs(dz)?(dx>0?"东":"西"):(dz>0?"南":"北"))+" "+dist);
      // Near the actor, leave its face and native nameplate unobstructed.
      const offset=npc ? (npc.appearance?.height || 1.8)+.85 : prop ? prop.height+.45 : 1.2;
      const target=npc && distance<9 ? null : world.project(x,y+offset,z);
      if(target?.visible && target.x>42 && target.x<innerWidth-42 && target.y>72 && target.y<innerHeight-92) {
        pin.hidden=false;
        pin.textContent=(npc?"◇ 角色 ":focus.entry && state.questStatus?"◇ 入口 ":"◇ ")+dist;
        pin.style.left=target.x+"px"; pin.style.top=target.y+"px";
      }
    }
    const elapsed=Math.floor((performance.now()-received)/1000);
    for(const [name,seconds] of Object.entries(state.timers).sort((a,b)=>a[1]-b[1]).slice(0,2)){
      const timer=state.waveTimers?.length===1 && state.waveTimers[0]===name ? "增援" : name;
      info.push(timer+" "+Math.max(0,seconds-elapsed)+" 秒");
    }
    task.querySelector("small").textContent=info.join(" · ");
  }
  function choose(option) {
    if(!state || !option)return;
    channel.send(JSON.stringify(["ext_choice",state.instance,state.revision,{id:state.choiceId,option:option.id}]));
  }
  window.addEventListener("keydown",e=>{
    if(!state || e.repeat || e.isComposing || e.ctrlKey || e.altKey || e.metaKey ||
        !/^Digit[5-8]$/.test(e.code) || !choices.getClientRects().length ||
        document.querySelector("dialog[open]") || e.target?.matches?.("input,textarea,select,[contenteditable]"))return;
    const option=state.options[Number(e.code.slice(-1))-5];
    if(option){e.preventDefault();e.stopImmediatePropagation();choose(option);}
  },true);
  window.__roomDream={health,sync(next,socket,id) {
    selfId=id;
    channel=socket;
    const previous=state;
    state=next?.sdk==="2" ? next : null;
    window.__dreamFlight?.sync(state);
    window.__dreamActors?.sync(state?.npcLocations || []);
    if(state===previous)return;
    navigation(previous);
    if(!state?.maxEnemies && !state?.scene)health(null);
    else drawLife();
    received=performance.now();
    clearInterval(interval);
    window.__dreamTerrain?.sync(state?.terrain || []);
    objects();
    atmosphere(state);
    task.hidden=pin.hidden=choices.hidden=true;
    if(!state)return;
    task.hidden=!state.objective && !state.scene && !state.maxEnemies && !targets.length && !Object.keys(state.timers).length;
    track.hidden=!state.questStatus;
    if(!track.hidden) {
      const n=state.visited.length;
      track.querySelector("label").textContent="全队探索 "+n+" / "+state.goal;
      $("dreamProgress").max=state.goal;
      $("dreamProgress").value=n;
    }
    task.querySelector("b").textContent=(state.finished?"已结束 · ":"")+state.title;
    describeFocus();
    choices.hidden=!state.options.length;
    choices.querySelector("section").replaceChildren(...state.options.map((option,i)=>{
      const button=document.createElement("button"), key=document.createElement("kbd");
      key.textContent=String(i+5);
      button.append(key,option.text);
      button.onclick=()=>choose(option);
      return button;
    }));
    update();
    if(!task.hidden && (!state.finished || targets.some(t=>!t.entry)))interval=setInterval(update,150);
  }};
})();
