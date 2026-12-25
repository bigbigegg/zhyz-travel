// One curved panel per raised shield. Enemy ordnance shares a small sprite pool.
(() => {
  "use strict";
  const panels=new Map(), shots=new Map(), jams=new Map(), pool=[];
  const button=document.getElementById("dfGuard"), text=button.querySelector("b");
  const status=document.getElementById("dfGuardStatus");
  let geometry,texture,ready=0,last="",cooldown=12,hintUntil=0;
  function showStatus(label){
    if(status.textContent===label)return;
    status.hidden=!label;
    status.textContent=label;
  }
  function showCooldown(){
    hintUntil=performance.now()+1100;
  }
  function panel(kit){
    if(!geometry){
      const vertices=[],uv=[],indices=[];
      for(let i=0;i<=28;i++){
        const u=i/28,a=(u-.5)*2*Math.PI/3,j=i*2;
        for(const v of [0,1]){
          vertices.push(1.64*Math.sin(a),.02+v*2.65,1.64*Math.cos(a));
          uv.push(u,v);
        }
        if(i)indices.push(j-2,j-1,j,j,j-1,j+1);
      }
      geometry=new kit.BufferGeo();
      geometry.setAttribute("position",new kit.F32(vertices,3));
      geometry.setAttribute("uv",new kit.F32(uv,2));geometry.setIndex(indices);
    }
    const mat=new kit.Shader({
      transparent:true,depthWrite:false,side:kit.DoubleSide,
      uniforms:{age:{value:0},fade:{value:0},impact:{value:10},sideHit:{value:0},forceHit:{value:0},fp:{value:0}},
      vertexShader:`varying vec2 p,clipXY;
        void main(){
          p=(uv-.5)*2.;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          clipXY=gl_Position.xy;
        }`,
      fragmentShader:`varying vec2 p,clipXY;
        uniform float age,fade,impact,sideHit,forceHit,fp;
        void main(){
          vec2 q=abs(p);
          float edge=1.-max(max(q.x,q.y),dot(q,vec2(.56)));
          if(edge<0.)discard;
          vec2 grid=p*vec2(9.1,7.);
          vec2 cell=vec2(1.73205,1.);
          vec2 a=mod(grid,cell)-cell*.5,b=mod(grid-cell*.5,cell)-cell*.5;
          vec2 h=abs(dot(a,a)<dot(b,b)?a:b);
          float hex=smoothstep(.453,.5,max(dot(h,vec2(.866,.5)),h.y));
          float rim=exp(-edge*13.);
          float trim=1.-smoothstep(.007,.019,edge);
          float dashes=step(.52,fract(p.x*12.+p.y*10.))*exp(-abs(edge-.056)*150.);
          float scan=exp(-abs(p.y+1.2-2.4*fract(age*.46))*21.);
          float wave=0.,core=0.;
          if(impact<.64){
            vec2 offset=(p-vec2(sideHit*.87,.045))*vec2(1.28,1.);
            float radius=length(offset),life=1.-impact/.64;
            float ring=abs(radius-.04-impact*2.54);
            float echo=abs(radius-impact*1.69);
            float pulse=exp(-ring*23.)+.53*exp(-echo*32.);
            core=exp(-radius*5.-impact*10.)*1.55;
            wave=(.78+forceHit*.45)*life*(pulse+hex*exp(-ring*4.)*.93+rim*.66);
          }
          // Keep the clear area on the reticle as the player looks up or down.
          vec2 screen=clipXY*gl_FragCoord.w;
          float outer=fp*smoothstep(.012,.55,dot(screen,screen));
          float detail=mix(1.-.86*exp(-dot(p,p)*5.),.1+.56*outer,fp);
          float light=trim+dashes*.72+wave+core+rim*.34+hex*.36*detail;
          vec3 color=mix(vec3(.009,.20,.87),vec3(.005,.13,.76),fp)+vec3(.42,.87,1.)*light;
          float alpha=fade*min(.95,.046+.044*outer+detail*(.14+hex*.24+scan*.24)+rim*.48+trim+wave*.84+core*.76+dashes*.55);
          gl_FragColor=vec4(color,alpha);
          #include <colorspace_fragment>
        }`
    });
    mat.forceSinglePass=true;
    const mesh=new kit.Mesh(geometry,mat);
    mesh.name="FrontalShield";kit.scene.add(mesh);
    return mesh;
  }
  function remove(id){
    const mesh=panels.get(id)?.mesh;
    if(mesh){mesh.removeFromParent();mesh.material.dispose()}
    panels.delete(id);
  }
  function guard(id,seconds,cd){
    remove(id);
    const start=performance.now(),end=start+seconds*1000;
    if(seconds>0)panels.set(id,{start,end,hit:-1000});
    if(id===window.__defense.self){ready=end+cd*1000;cooldown=cd;last="";hintUntil=0}
    window.__campusRequestRender?.();
  }
  function block(id,damage,side=0){
    const g=panels.get(id);
    const now=performance.now();
    if(g){
      g.total=(now-g.hit<820?g.total:0)+damage;
      g.hit=now;g.side=side;g.force=Math.min(1,damage/24);
    }
    if(id===window.__defense.self){
      window.__campusActionAudio?.gun(damage>=17?14:13);
      if(!matchMedia("(prefers-reduced-motion: reduce)").matches)
        status.animate?.([{transform:"translateX(-50%) scale(1.13)",opacity:1},{transform:"translateX(-50%) scale(1)",opacity:.79}],{duration:245});
    }
    window.__campusRequestRender?.();
    return g?.total??damage;
  }
  function sprite(kit){
    if(!texture){
      const c=document.createElement("canvas");c.width=c.height=64;
      const ctx=c.getContext("2d"),g=ctx.createRadialGradient(32,32,0,32,32,32);
      for(const [n,a] of [[0,1],[.19,1],[.24,.78],[.45,.32],[1,0]])g.addColorStop(n,"rgba(255,255,255,"+a+")");
      ctx.fillStyle=g;ctx.fillRect(0,0,64,64);texture=new kit.CanvasTex(c);
    }
    const node=pool.pop()||new kit.Sprite(new kit.SpriteMat({map:texture,transparent:true,depthWrite:false}));
    kit.scene.add(node);return node;
  }
  function drop(map,id){
    const fx=map.get(id);
    if(!fx)return;
    for(const node of fx.nodes){
      node.removeFromParent();
      if(pool.length<80)pool.push(node);
      else node.material.dispose();
    }
    map.delete(id);
  }
  function projectiles(batch,alert){
    const now=performance.now();
    for(const event of batch){
      const [mode,id]=event;
      if(mode==="jam"){
        const [,,,seconds,towerId]=event;
        drop(jams,towerId);
        jams.set(towerId,{end:now+seconds*1000,nodes:[]});
        continue;
      }
      const [,,a,b,duration,tower,target,kind,second]=event;
      if(mode==="charge"&&!tower&&target===window.__defense.self)alert(duration+1.1,kind);
      drop(shots,id);
      if(mode!=="cancel"){
        const color=kind==="spitter"?0xa4ff23:kind==="lancer"?0xffa320:0xff3417;
        const fx={mode,a,b,start:now,end:now+duration*1000,color,kind,nodes:[]};
        shots.set(id,fx);
        if(mode==="bolt"&&second){
          drop(shots,-id);
          shots.set(-id,{...fx,end:fx.end+second*1000,nodes:[]});
        }
      }
    }
  }
  function draw(kit,fx,i,x,y,z,size,color,opacity){
    const node=fx.nodes[i]??=sprite(kit);
    node.position.set(x,y,z);node.scale.setScalar(size);
    node.material.color.setHex(color);node.material.opacity=opacity;
  }
  function ordnance(kit,now,pos,towers){
    for(const [id,fx] of shots){
      const {start,end,a,b,mode}=fx;
      if(now>=end){drop(shots,id);continue}
      if(Math.hypot(a[0]-pos[0],a[2]-pos[2])>110)continue;
      const t=Math.max(0,(now-start)/(end-start)),charge=mode==="charge";
      const lance=fx.kind==="lancer",acid=fx.kind==="spitter";
      const size=charge ? .65+(lance?2.3:1.5)*t+.16*Math.sin(now*.035) : lance?1.46:acid?.9:1.15;
      for(let i=0;i<(charge?2:6);i++){
        const u=charge?0:Math.max(0,t-Math.max(i-1,0)*(lance?29:16)/(end-start));
        draw(kit,fx,i,a[0]+(b[0]-a[0])*u,a[1]+.93+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,
          size*(i===1 ? .43 : 1-i*.12),i===1?0xfffacc:fx.color,1-i*.12);
      }
    }
    for(const [id,fx] of jams){
      const a=towers.find(t=>t[0]===id)?.[3];
      if(!a||now>=fx.end){drop(jams,id);continue}
      for(let i=0;i<5;i++){
        const angle=now*.005+1.257*i;
        draw(kit,fx,i,a[0]+Math.cos(angle),a[1]+1.1+.6*Math.sin(angle*4),a[2]+Math.sin(angle),
          .86+.33*Math.cos(angle*9),i%2?0xff4230:0xffb336,.88);
      }
    }
  }
  function frame(kit,w,now,pos,first,towers){
    const self=window.__defense.self;
    for(const [id,g] of panels){
      if(now>=g.end){remove(id);continue}
      const own=id===self,actor=own?w.getActorRoot():w.getRemoteGroup(id);
      if(!actor){if(g.mesh)g.mesh.visible=false;continue}
      const mesh=g.mesh??=panel(kit),u=mesh.material.uniforms;
      mesh.visible=true;
      if(own)mesh.position.fromArray(pos);
      else actor.getWorldPosition(mesh.position);
      mesh.rotation.y=actor.rotation.y;
      u.age.value=Math.max(0,(now-g.start)/1000);
      u.fade.value=Math.min(1,.3+u.age.value*6,(g.end-now)/160);
      u.impact.value=Math.max(0,(now-g.hit)/1000);
      u.sideHit.value=g.side||0;
      u.forceHit.value=g.force||0;
      u.fp.value=own&&first?1:0;
    }
    const own=panels.get(self),left=Math.max(0,((own?.end||ready)-now)/1000);
    showStatus(own?"护盾生效中":now<hintUntil&&left?"护盾充能中":"");
    const label=own?left.toFixed(1)+"s":left?Math.ceil(left)+"s":"护盾";
    if(label!==last){
      last=text.textContent=label;
      button.dataset.state=own?"up":left?"cool":"ready";
      button.style.setProperty("--charge",(own?left/5:1-left/cooldown)*100+"%");
    }
    if(shots.size||jams.size)ordnance(kit,now,pos,towers);
    if(panels.size||shots.size||jams.size)window.__campusRequestRender?.();
  }
  function stop(){
    for(const map of [shots,jams])for(const id of map.keys())drop(map,id);
  }
  function clear(){
    stop();last="";ready=hintUntil=0;showStatus("");
    for(const id of panels.keys())remove(id);
    for(const node of pool)node.material.dispose();
    pool.length=0;
    texture?.dispose();geometry?.dispose();texture=geometry=null;
  }
  window.defenseGuard={frame,guard,block,projectiles,stop,clear,showCooldown,
    active:()=>panels.has(window.__defense.self),
    cooling:()=>!panels.has(window.__defense.self)&&performance.now()<ready};
})();
