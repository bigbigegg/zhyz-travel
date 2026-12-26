// An independent, camera-relative companion. No model downloads or world collisions.
(() => {
  "use strict";
  const tau = Math.PI * 2;
  const sin = Math.sin, cos = Math.cos;
  let visible = false, waiting = 0, guide;

  // The eyes and their reflections follow the curved surface of the pearl.
  const vertexShader = `
    varying vec3 p, n;
    void main(){
      p=position;
      n=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;
  const fragmentShader = `
    varying vec3 p,n;
    uniform vec3 tint;
    uniform float face,blink,glance;
    float disc(vec2 v,vec2 r) {
      float d=length(v/r);
      float edge=max(fwidth(d)*.65,.006);
      return 1.-smoothstep(1.-edge,1.+edge,d);
    }
    void main(){
      vec3 N=normalize(n);
      float lum=clamp(.42+.58*dot(N,normalize(vec3(-.45,.9,.6))),0.,1.);
      float rim=pow(1.-abs(N.z),2.);
      vec3 c=mix(tint*vec3(.25,.36,.76),tint,lum);
      c+=vec3(.24,.91,1.)*rim+.36*pow(max(0.,dot(N,normalize(vec3(-.43,.65,.78)))),32.);
      if(face>.5 && p.z>.0){
        vec2 q=p.xy-vec2(0.,.03);
        float mask=disc(q,vec2(.83,.675));
        vec3 glass=mix(vec3(.018,.14,.26),vec3(.005,.014,.067),clamp(q.y+.67,0.,1.));
        glass+=.12*vec3(.53,.83,1.)*disc(q-vec2(-.23,.36),vec2(.32,.075));
        vec2 eye=vec2(abs(q.x-glance)-.325,q.y-.04);
        glass+=vec3(.026,.34,.48)*exp(-26.*dot(eye,eye));
        glass=mix(glass,vec3(.19,.96,1.),disc(eye,vec2(.101,.028+.196*blink)));
        glass+=vec3(.97)*disc(eye-vec2(-.018,.081*blink),vec2(.062,.066))*blink;
        glass=mix(glass,vec3(1.,.29,.39),.88*disc(vec2(abs(q.x)-.52,q.y+.175),vec2(.115,.056)));
        float smile=disc(vec2(q.x,q.y+.238-q.x*q.x*3.9),vec2(.133,.032));
        glass=mix(glass,vec3(.48,1.,.92),smile);
        c=mix(c,glass,mask);
      }
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`;

  function build(kit) {
    const root = new kit.Group();
    root.name = "Dream guide";
    root.renderOrder = 30000;
    const resources = new Set();
    const base = {transparent:true, depthWrite:false, depthTest:false, toneMapped:false};
    const blink = {value:1}, glance = {value:0};
    function shape(cols,rows,point) {
      const vertices = [], indices = [];
      for (let y=0;y<=rows;y++) for (let x=0;x<=cols;x++) {
        const a = vertices.length/3, b = a+cols+1;
        vertices.push(...point(x/cols*tau,y/rows));
        if (x<cols && y<rows) indices.push(a,b,a+1,b,b+1,a+1);
      }
      const geo = new kit.BufferGeo();
      geo.setAttribute("position",new kit.F32(vertices,3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    }
    const sphere = shape(32,24,(a,v)=>[sin(a)*sin(v*Math.PI),cos(v*Math.PI),cos(a)*sin(v*Math.PI)]);
    // A beveled, four-pointed star with a raised center.
    const star = shape(8,1,(a,v)=>{
      const r = v*(cos(4*a)>.5 ? 1 : .31);
      return [r*sin(a),r*cos(a),.32*(1-v)];
    });
    const shaders = new Map();
    function pearl(rgb,face=false) {
      const key = rgb + ":" + face;
      if (!shaders.has(key)) {
        const tint = new kit.Vector3(...rgb);
        shaders.set(key,new kit.Shader({...base,vertexShader,fragmentShader,
          uniforms:{tint:{value:tint},face:{value:+face},blink,glance}}));
      }
      return shaders.get(key);
    }
    function part(order,geometry,material,x=0,y=0,z=0,w=1,h=w,d=w) {
      const mesh = new kit.Mesh(geometry,material);
      mesh.frustumCulled = false;
      mesh.renderOrder = order;
      mesh.position.set(x,y,z);
      mesh.scale.set(w,h,d);
      root.add(mesh);
      resources.add(geometry);
      resources.add(material);
      return mesh;
    }
    const glow = part(0,shape(4,1,(a,v)=>[2*v*sin(a),2*v*cos(a),0]),new kit.Shader({
      ...base,side:kit.DoubleSide,forceSinglePass:true,vertexShader,
      fragmentShader:`varying vec3 p;
        void main(){
          float a=max(0.,exp(-2.75*dot(p.xy,p.xy))-.009);
          gl_FragColor=vec4(.075,.88,1.,a*.7);
          #include <colorspace_fragment>
        }`
    }));
    const ivory = pearl([1.,1.,.96]), sky = pearl([.29,.91,1.]), lilac = pearl([.79,.49,1.]);
    const gold = new kit.Basic({...base,color:0xffdf87,side:kit.DoubleSide,forceSinglePass:true,fog:false});
    const white = new kit.Basic({...base,color:0xfffcec,side:kit.DoubleSide,forceSinglePass:true,fog:false});
    const feathers=[], hands=[];
    for (const side of [-1,1]) {
      for (let i=0;i<3;i++) {
        const feather = part(i+1,sphere,[ivory,sky,lilac][i],0,0,-.14,.098,.36-.065*i,.086);
        feathers.push({mesh:feather,side,i});
      }
      // Two swept-back ear fins and a pair of tiny suspended feet.
      part(4,sphere,sky,.374*side,.446,-.09,.116,.244,.105).rotation.z=-side*.58;
      part(4,sphere,ivory,.23*side,-.5,-.03,.113,.154,.114).rotation.z=-side*.35;
      hands.push(part(7,sphere,ivory,.49*side,-.29,.21,.114,.171,.123));
    }
    const body = part(5,sphere,pearl([.85,1.,.97],true),0,0,0,.58,.554,.495);
    const badge = part(6,star,gold,0,.427,.34,.083,.11,.095);
    part(7,star,white,0,.427,.37,.036,.052,.04);
    const ring = shape(64,8,(a,v)=>{
      const r = .399 + .016*cos(v*tau);
      return [sin(a)*r,sin(v*tau)*.016,cos(a)*r];
    });
    const halo = part(8,ring,gold,0,.776);
    const moon = part(9,sphere,ivory,0,0,0,.052);
    const sparks = Array.from({length:8},(_,i)=>part(10,star,i%2?gold:white));
    kit.scene.add(root);

    let start=0;
    // Use the first transparent draw to align to the final camera pose in this frame,
    // after mouse input and first/third-person camera transitions have been applied.
    glow.onBeforeRender = (_,scene,camera) => {
      // The walk renderer owns a different camera than the input controller.
      if (!camera.isPerspectiveCamera) return;
      const now=performance.now();
      if (!start) start=now;
      const t=(now-start)*.001, u=Math.min(1,t/1.52);
      const far=(1-u)**3, arc=sin(Math.PI*u), nod=sin(t*2.65);
      const d=Math.max(1.6,camera.near*3)+far*10;
      const p=camera.projectionMatrix.elements;
      const halfW=d/p[0], halfH=d/p[5];
      const portrait=halfW<halfH;
      const x=(portrait ? .41 : .303)+far*.52-.117*arc+.012*sin(t*1.22);
      const y=.10+far*.40-.24*sin(u*tau)*arc+.022*nod;
      root.position.set(x*halfW,y*halfH,-d);
      camera.localToWorld(root.position);
      camera.getWorldQuaternion(root.quaternion);
      root.rotateY(-Math.atan2(x*halfW,d)-.095+.084*sin(t*1.6));
      root.rotateX(Math.atan2(y*halfH,d)+.075*nod);
      root.rotateZ(-.29*arc+.055*sin(t*1.88));
      const size=Math.min(halfW*(portrait ? .146 : .086),halfH*.197);
      root.scale.setScalar(size*(1.6/d)*(1+.13*arc));
      const pulse=t%3.81;
      blink.value=Math.min(1,Math.abs(pulse-2.37)*11,Math.abs((t%9.2)-6.41)*12);
      glance.value=-.025+.05*sin(t*1.03)*cos(t*.64);
      body.scale.y=.554+.014*sin(t*3.05);
      badge.rotation.z=.09*sin(t*2.1);
      const beat=sin(t*13.8)+.48*sin(t*22)*arc;
      for (const {mesh,side,i} of feathers) {
        const angle=.87+.48*i+.25*beat;
        const span=.33-.059*i;
        mesh.rotation.z=-side*angle;
        mesh.rotation.y=side*(.19*beat+.12);
        mesh.position.set(side*(.45+span*sin(angle)),.045+span*cos(angle),-.14);
      }
      hands[0].rotation.z=-.67+.22*nod;
      const wave=Math.max(0,1-Math.abs(t%7-2.1)/.95);
      hands[1].rotation.z=.7+1.45*wave+.32*sin(t*17)*wave;
      hands[1].position.y=-.29+.33*wave;
      hands[1].position.x=.49+.11*wave;
      halo.rotation.set(.26+.066*nod,0,.14*sin(t*2.4));
      halo.position.y=.769+.033*cos(t*2.65);
      moon.position.set(.399*cos(t*2),0,.399*sin(t*2)).applyQuaternion(halo.quaternion).add(halo.position);
      sparks.forEach((s,i)=>{
        const a=i*2.4+t*.46, r=.84+.29*(i%3)/2;
        s.position.set(r*cos(a),r*sin(a)*.91+.09,.21*sin(a));
        const scale=.008+.074*Math.pow(.5+.5*sin(t*3.9+i*12.3),4);
        s.scale.set(scale*.7,scale,scale);
        s.rotation.z=.29*sin(a*2);
      });
      root.updateMatrixWorld(true);
    };
    return {
      show() { start=0; root.visible=true; },
      hide() { root.visible=false; },
      dispose() {
        root.removeFromParent();
        for (const asset of resources) asset.dispose();
      }
    };
  }

  function show() {
    if (visible) return;
    visible=true;
    function attach() {
      if (!visible) return;
      if (!window.__campusMobKit) {
        waiting=requestAnimationFrame(attach);
        return;
      }
      waiting=0;
      guide ||= build(window.__campusMobKit);
      guide.show();
    }
    attach();
  }
  function hide() {
    visible=false;
    if (waiting) cancelAnimationFrame(waiting);
    waiting=0;
    guide?.hide();
  }
  function dispose() {
    hide();
    guide?.dispose();
    guide=null;
  }
  window.__dreamGuide = {show,hide,dispose};
})();
