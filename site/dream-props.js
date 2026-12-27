// Room decorations use world metres. Model and sculpture meshes are pickable;
// particle billboards never intercept the wand.
(() => {
  "use strict";
  const props=new Map(), tau=2*Math.PI;
  let frame, lastDraw=0;

  function smooth(a,b,x) {
    const t=Math.min(1,Math.max(0,(x-a)/(b-a)));
    return t*t*(3-2*t);
  }

  function bodyTint(color) {
    // The shader works in linear RGB. Alpha selects the original brown palette
    // when the room has no custom paint, leaving black available as a color.
    if(typeof color!=="string" || !/^#[0-9a-f]{6}$/i.test(color))return new Float32Array(4);
    const hex=parseInt(color.slice(1),16);
    const linear=[16,8,0].map(shift=>{
      const v=((hex>>shift)&255)/255;
      return v<=.04045 ? v/12.92 : ((v+.055)/1.055)**2.4;
    });
    return new Float32Array([...linear,1]);
  }

  function sculpture(kit,height,color) {
    // A continuous helical crease winds up a rounded cone and fades into a curled peak.
    const sides=48, rings=72, positions=[], folds=[], indices=[];
    for(let j=0;j<rings;j++) {
      const y=j/rings, curl=.21*y**12-.065*smooth(.55,.85,y);
      const foot=.71+.29*Math.sqrt(1-Math.max(0,1-y/.15)**2);
      const radius=.55*foot*(1-y**1.7);
      for(let i=0;i<sides;i++) {
        const a=tau*i/sides;
        const fold=smooth(.055,.24,y)*(1-smooth(.78,.96,y))*
          (.5+.5*Math.cos(tau*3.3*y-a))**4;
        const r=radius*(1-.27*fold);
        positions.push(height*(curl+r*Math.sin(a)),height*y,height*r*Math.cos(a));
        folds.push(fold);
        const k=j*sides+i, next=j*sides+(i+1)%sides;
        if(j)indices.push(k-sides,next-sides,k, k,next-sides,next);
      }
    }
    const base=rings*sides, tip=base+1;
    positions.push(0,0,0,.145*height,height,0);
    folds.push(0,0);
    for(let i=0;i<sides;i++) {
      const next=(i+1)%sides, top=base-sides;
      indices.push(base,next,i, top+i,top+next,tip);
    }
    const geo=new kit.BufferGeo();
    geo.setAttribute("position",new kit.F32(positions,3));
    geo.setAttribute("fold",new kit.F32(folds,1));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const material=new kit.Shader({
      uniforms:{height:{value:height},bodyTint:{value:bodyTint(color)}},
      vertexShader:`
        uniform float height;
        attribute float fold;
        varying vec3 p,n,eye;
        varying vec2 front;
        varying float crease;
        void main(){
          p=position/height;
          n=normalMatrix*normal;
          crease=fold;
          vec2 toward=cameraPosition.xz-modelMatrix[3].xz;
          front=toward/max(.001,length(toward));
          vec4 pos=modelViewMatrix*vec4(position,1.);
          eye=-pos.xyz;
          gl_Position=projectionMatrix*pos;
        }`,
      fragmentShader:`
        uniform vec4 bodyTint;
        varying vec3 p,n,eye;
        varying vec2 front;
        varying float crease;
        float oval(vec2 q,vec2 size){
          float d=length(q/size), w=max(.018,fwidth(d)*.7);
          return 1.-smoothstep(1.-w,1.+w,d);
        }
        void main(){
          vec3 N=normalize(n), V=normalize(eye), L=normalize(vec3(-.46,.82,.46));
          float sun=clamp(.37+.63*dot(N,L),0.,1.);
          vec3 c=mix(vec3(.10,.024,.012),vec3(.54,.19,.056),sun);
          vec3 shine=vec3(.27,.15,.07), rim=vec3(.18,.069,.022);
          if(bodyTint.a>.5){
            c=bodyTint.rgb*mix(.21,1.15,sun);
            shine=.18*bodyTint.rgb+vec3(.20);
            rim=.28*bodyTint.rgb+vec3(.045);
          }
          float gloss=max(0.,dot(N,normalize(L+V)));
          c+=shine*(pow(gloss,42.)+.22*pow(gloss,8.));
          c*=mix(.56,1.,smoothstep(0.,.11,p.y))*(1.-.39*crease);
          c+=rim*pow(1.-clamp(dot(N,V),0.,1.),3.);
          // Paint a small smiling face on the side facing each viewer.
          if(dot(p.xz,front)>0.){
            vec2 q=vec2(.41*dot(p.xz,vec2(front.y,-front.x))/max(.01,length(p.xz)),p.y-.44);
            vec2 cheek=vec2(abs(q.x),q.y);
            c=mix(c,vec3(1.,.23,.13),.77*oval(cheek-vec2(.192,-.032),vec2(.044,.021)));
            vec2 e=cheek-vec2(.113,.032);
            c=mix(c,vec3(1.,.87,.65),oval(e,vec2(.059,.078)));
            e.x+=.008;
            c=mix(c,vec3(.027,.009,.014),oval(e,vec2(.043,.059)));
            e.x*=sign(q.x);
            c=mix(c,vec3(1.),oval(e-vec2(-.014,.025),vec2(.015))+.6*oval(e-vec2(.015,-.019),vec2(.007)));
            vec2 m=q+vec2(0.,.038);
            float mouth=oval(m,vec2(.064,.056))*(1.-smoothstep(.002,.012,m.y-3.*m.x*m.x));
            c=mix(c,mix(vec3(.055,.006,.009),vec3(1.,.18,.17),
                        oval(m+vec2(.006,.057),vec2(.05,.024))),mouth);
          }
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`
    });
    return new kit.Mesh(geo,material);
  }

  // A single batch of depth-tested billboards. No per-frame geometry allocations.
  function foam(kit,height) {
    const geo=new kit.BufferGeo(), positions=[], uvs=[], indices=[];
    for(let i=0;i<16;i++) {
      const a=2.4*i, k=i*4;
      for(let j=0;j<4;j++)positions.push(Math.sin(a),i/16,Math.cos(a));
      uvs.push(-1,-1,1,-1,1,1,-1,1);
      indices.push(k,k+1,k+2,k,k+2,k+3);
    }
    geo.setAttribute("position",new kit.F32(positions,3));
    geo.setAttribute("uv",new kit.F32(uvs,2));
    geo.setIndex(indices);
    const material=new kit.Shader({
      transparent:true,depthWrite:false,uniforms:{time:{value:0},height:{value:height}},
      vertexShader:`
        varying vec2 v;
        varying float fade;
        uniform float time,height;
        void main(){
          float seed=position.y, life=fract(seed+time*(.24+.08*position.x));
          float start=.15+.74*fract(seed*7.);
          vec3 p=vec3(0.,start+life*.72,0.);
          p.xz=position.xz*(.55*(1.-pow(start,1.7))+.05+.054*sin(life*8.+seed*24.));
          vec4 eye=modelViewMatrix*vec4(height*p,1.);
          float size=(.018+.033*fract(seed*5.))*(.72+.52*life);
          eye.xy+=uv*height*size;
          gl_Position=projectionMatrix*eye;
          v=uv;
          fade=smoothstep(0.,.12,life)*(1.-smoothstep(.85,1.,life));
        }`,
      fragmentShader:`
        varying vec2 v;
        varying float fade;
        void main(){
          float r=length(v), rim=smoothstep(.55,.93,r);
          float shine=1.-smoothstep(.11,.19,length(v-vec2(-.35,.50)));
          shine+=1.-smoothstep(.04,.10,length(v-vec2(-.58,.21)));
          vec3 c=mix(vec3(.33,.86,.67),vec3(1.,.76,.25),.5-.5*v.y);
          gl_FragColor=vec4(mix(c,vec3(1.),shine),fade*(.14+.64*rim+shine)*(1.-smoothstep(.9,1.,r)));
          #include <colorspace_fragment>
        }`
    });
    const mesh=new kit.Mesh(geo,material);
    mesh.raycast=()=>{};
    mesh.frustumCulled=false;
    return mesh;
  }

  function validWalk(path) {
    return path && [path.x,path.z,path.dx,path.dz,path.legMs,path.turnMs,path.elapsedMs].every(Number.isFinite) &&
      path.legMs>=2000 && path.legMs<=6000 && path.turnMs===700 && path.elapsedMs>=0 &&
      Math.abs(Math.hypot(path.dx,path.dz)-path.legMs/1000)<.001;
  }
  function walk(item,now) {
    const {mesh,height,route:r}=item, half=r.legMs+r.turnMs;
    const elapsed=Math.max(0,now-item.started);
    const back=elapsed%(half*2)>=half, local=elapsed%half;
    const turn=smooth(r.legMs,half,local), distance=Math.min(1,local/r.legMs);
    const t=back ? 1-distance : distance;
    mesh.position.set(r.x+t*r.dx,item.baseY,r.z+t*r.dz);
    mesh.rotation.y=Math.atan2(r.dx,r.dz)+Math.PI*((back?1:0)+turn);
    // Each stance slides the hoof backwards at the exact ground speed.
    const stride=Math.max(.14,height*.28), phase=(local*.001/stride)%2;
    const weight=smooth(0,150,local)*(1-smooth(r.legMs-150,r.legMs,local));
    const step=Math.sin(Math.PI*phase), gait=mesh.material.uniforms.gait.value;
    gait[0]=(Math.abs(phase-1)-.5)*stride*weight;
    gait[1]=Math.max(0,-step)*height*.085*weight;
    gait[2]=Math.max(0,step)*height*.085*weight;
    gait[3]=step*step*height*.019*weight;
    if(item.glass)item.glass.material.uniforms.gait.value.set(gait);
  }
  function pose(item,seconds) {
    const {mesh,baseY,height,yaw,motion}=item;
    if(motion==="walk")return walk(item,seconds*1000);
    const lift=motion==="float" || motion==="floatSpin";
    const turn=motion==="spin" || motion==="floatSpin";
    mesh.position.y=baseY+(lift ? height*.075*(1-Math.cos(seconds*1.8)) : 0);
    mesh.rotation.y=yaw+(turn ? seconds*tau/10 : 0);
  }
  function animate(now) {
    if(now-lastDraw>=33) {
      lastDraw=now;
      let active=false;
      for(const item of props.values()) {
        if(item.pose)item.playing=item.pose((now-item.started)/1000);
        active ||= !!item.effect || item.motion!=="none" || !!item.playing;
        if(item.effect)item.effect.material.uniforms.time.value=now*.001;
        if(item.motion!=="none")pose(item,now*.001);
      }
      window.__campusRequestRender?.();
      if(!active){frame=null;return;}
    }
    frame=window.requestAnimationFrame(animate);
  }
  function release(mesh) {
    mesh.removeFromParent();
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
  function sync(array=[]) {
    const kit=window.__campusMobKit;
    const incoming=new Map();
    const now=window.performance?.now() ?? lastDraw;
    let budget=192;
    for(const item of array) {
      if(!kit || !item || item.height<=0 || ![item.x,item.y,item.z,item.height].every(Number.isFinite))continue;
      let key=item.kind;
      if(item.kind==="model") {
        const cost=window.__dreamModel?.cost(item.parts);
        if(!cost || cost>budget || item.height<.2 || item.height>40 ||
           !Number.isFinite(item.yaw??0) || !["none","float","spin","floatSpin","walk"].includes(item.motion??"none") ||
           (item.motion==="walk" && (!validWalk(item.walk) || item.height>3)))continue;
        budget-=cost;
        key=(item.motion==="walk"?"walk:":"")+JSON.stringify([item.parts,item.animation]);
      } else if(item.kind!=="poop")continue;
      incoming.set(item.id,{...item,key});
    }
    let changed=false, animated=false;
    for(const [id,{mesh,glass,effect,height,key}] of props) {
      const next=incoming.get(id);
      if(next && next.key===key && height===next.height && mesh.parent===kit.scene)continue;
      if(effect)release(effect);
      if(glass)release(glass);
      release(mesh);
      props.delete(id);
      changed=true;
    }
    for(const [id,data] of incoming) {
      const {height,x,y,z,bubbles,key}=data;
      let item=props.get(id);
      if(!item) {
        const {mesh,glass,pose:animateParts}=data.kind==="model" ? window.__dreamModel.build(kit,data) : {mesh:sculpture(kit,height,data.color)};
        mesh.name="DreamProp-"+id;
        kit.scene.add(mesh);
        item={mesh,height,glass,key,color:data.color,motion:"none",pose:animateParts};
        props.set(id,item);
        changed=true;
      }
      const {mesh,effect}=item, p=mesh.position;
      if(data.kind==="poop" && data.color!==item.color){
        mesh.material.uniforms.bodyTint.value=bodyTint(data.color);
        item.color=data.color;
        changed=true;
      }
      mesh.userData ||= {};
      mesh.userData.dreamLabel=data.name || id;
      if(item.glass)item.glass.userData.dreamLabel=mesh.userData.dreamLabel;
      const motion=data.kind==="model" ? data.motion??"none" : "none";
      const yaw=data.kind==="model" ? (data.yaw??0)*tau/360 : 0;
      if(motion==="walk" || x!==p.x || y!==item.baseY || z!==p.z || yaw!==item.yaw || motion!==item.motion) {
        p.set(x,y,z);
        item.baseY=y;
        item.yaw=yaw;
        item.motion=motion;
        if(motion==="walk") {
          item.route=data.walk;
          item.started=now-item.route.elapsedMs;
          walk(item,now);
        } else if(data.kind==="model")pose(item,lastDraw*.001);
        changed=true;
      }
      if(item.pose){
        item.started=now-(data.elapsedMs||0);
        item.playing=item.pose((now-item.started)/1000);
        changed=true;
      }
      if(!!effect!==!!bubbles) {
        if(effect)release(effect);
        item.effect=bubbles ? foam(kit,height) : null;
        if(item.effect)mesh.add(item.effect);
        changed=true;
      }
      animated ||= !!bubbles || motion!=="none" || !!item.playing;
    }
    if(animated && frame==null)frame=window.requestAnimationFrame(animate);
    if(!animated && frame!=null) {
      window.cancelAnimationFrame(frame);
      frame=null;
    }
    if(changed)window.__campusRequestRender?.();
    return props.size;
  }
  function position(id) {
    const p=props.get(id)?.mesh.position;
    return p ? [p.x,p.y,p.z] : null;
  }
  window.__dreamProps={sync,position,sculpture};
})();
