// SDK 2 presentation only. The server owns all choices, timers and world changes.
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const style = document.createElement("style");
  style.textContent = `
    body.mode-dream.walking[data-dream="sunset"] #stage canvas{filter:sepia(.45) saturate(1.45) hue-rotate(-22deg)}
    body.mode-dream.walking[data-dream="dream"] #stage canvas{filter:hue-rotate(43deg) saturate(1.35) brightness(1.16)}
    #dreamTask,#dreamPin,#dreamChoices{background:linear-gradient(105deg,#071724ed,#10283bd9);
      border:1px solid #a1ddd733;border-radius:10px;box-shadow:0 6px 22px #02102035}
    #dreamTask{top:108px;left:20px;padding:10px 14px;width:min(286px,28vw);overflow-wrap:anywhere}
    #dreamTask b{display:block;font-size:14px;color:#96f4de}#dreamTask span{display:block;margin-top:4px}
    #dreamTask small{color:#ffda92;font-size:12px;font-variant-numeric:tabular-nums}
    #dreamPin{color:#ffe5b0;transform:translate(-50%,-50%);padding:5px 10px}
    #dreamChoices{left:50%;bottom:20%;transform:translateX(-50%);padding:9px 13px;width:max-content;
      max-width:70vw;text-align:center;color:#d0e9f4}
    #dreamChoices section{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:7px}
    #dreamHUD #dreamChoices button{background:#14444d;border:1px solid #81eee058;color:#fff;border-radius:6px}
    #dreamHUD #dreamChoices button:hover{background:#20656e}
  `;
  document.head.append(style);
  $("dreamHUD").insertAdjacentHTML("beforeend",`
    <div id="dreamTask" hidden><b></b><span></span><small></small></div>
    <div id="dreamPin" hidden></div>
    <div id="dreamChoices" hidden>全队共同决定 · 按数字键选择，最先选择生效<section></section></div>`);
  const task=$("dreamTask"), pin=$("dreamPin"), choices=$("dreamChoices");
  let state, channel, received, oldNight, weather, particles, frame, interval;

  // One depth-tested draw call, with billboard particles wrapped around the camera
  // in world coordinates. Walls occlude distant flakes as the player moves.
  function makeParticles(kit, kind) {
    const geo=new kit.BufferGeo(), positions=[], uvs=[], indices=[];
    const rain=kind==="rain", stars=kind==="stars", flies=kind==="fireflies";
    const count=rain ? 2100 : flies ? 420 : 1150;
    for(let i=0;i<count;i++) {
      const x=Math.random(), y=Math.random(), z=Math.random(), k=i*4;
      for(let j=0;j<4;j++)positions.push(x,y,z);
      uvs.push(-1,-1,1,-1,1,1,-1,1);
      indices.push(k,k+1,k+2,k,k+2,k+3);
    }
    geo.setAttribute("position",new kit.F32(positions,3));
    geo.setAttribute("uv",new kit.F32(uvs,2));
    geo.setIndex(indices);
    const material = new kit.Shader({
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
    if(kind===weather)return;
    weather=kind;
    cancelAnimationFrame(frame);
    if(particles) {
      particles.removeFromParent();
      particles.geometry.dispose();
      particles.material.dispose();
      particles=null;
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
    const prop=state.props?.[0];
    const entry=state.entry || (prop && [prop.x,prop.y,prop.z]);
    if(entry && p && (!state.finished || prop)) {
      const [x,y,z]=entry, dx=x-p[0], dz=z-p[2];
      const target=world.project(x,y+(!state.entry && prop ? prop.height+.45 : 1.2),z), dist=Math.ceil(Math.hypot(dx,y-p[1],dz))+" m";
      info.push((Math.abs(dx)>Math.abs(dz)?(dx>0?"东":"西"):(dz>0?"南":"北"))+" "+dist);
      if(target?.visible && target.x>42 && target.x<innerWidth-42 && target.y>72 && target.y<innerHeight-92) {
        pin.hidden=false;
        pin.textContent="◇ "+dist;
        pin.style.left=target.x+"px"; pin.style.top=target.y+"px";
      }
    }
    const elapsed=Math.floor((performance.now()-received)/1000);
    for(const [name,seconds] of Object.entries(state.timers).sort((a,b)=>a[1]-b[1]).slice(0,2)){
      info.push(name+" "+Math.max(0,seconds-elapsed)+" 秒");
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
  window.__roomDream={sync(next,socket) {
    const incoming=next?.sdk==="2" ? next : null;
    if(incoming===state)return;
    channel=socket;
    state=incoming;
    received=performance.now();
    clearInterval(interval);
    window.__dreamTerrain?.sync(state?.terrain || []);
    objects();
    atmosphere(state);
    task.hidden=pin.hidden=choices.hidden=true;
    if(!state)return;
    task.hidden=!state.objective && !state.props?.length && !Object.keys(state.timers).length;
    task.querySelector("b").textContent=(state.finished?"已结束 · ":"")+state.title;
    const prop=state.props?.[0];
    task.querySelector("span").textContent=state.objective || (prop ? prop.height+" 米高的"+(prop.bubbles?"冒泡":"")+"便便" : "");
    choices.hidden=!state.options.length;
    choices.querySelector("section").replaceChildren(...state.options.map((option,i)=>{
      const button=document.createElement("button"), key=document.createElement("kbd");
      key.textContent=String(i+5);
      button.append(key,option.text);
      button.onclick=()=>choose(option);
      return button;
    }));
    update();
    if(!task.hidden && (!state.finished || prop))interval=setInterval(update,150);
  }};
})();
