// Local creator tool. Only the room owner controller can arm it or supply a hit.
(() => {
  "use strict";
  let active=false, hit=null, dispose, frame, lastDraw=0;
  const TAU=2*Math.PI;

  // Turn profiles around +Y. Keep the lacquer, metal bands, spiral and faceted
  // crystal in a single geometry. Attribute 3 controls the metallic highlight.
  function model(K,glove=false) {
    const vertices=[], colors=[];
    const brass=[.99,.57,.135,1], pale=[1,.84,.44,1], midnight=[.023,.048,.12,.75];
    const jade=[.016,.40,.43,.72], heart=[.08,.96,1,-1];
    const ring=(angle,y,r)=>[Math.sin(angle)*r,y,Math.cos(angle)*r];
    function band(color,a,b,c,d) {
      vertices.push(...a,...b,...c,...a,...c,...d);
      for(let i=0;i<6;i++) colors.push(...color);
    }
    function turn(color,profile,n=18) {
      for(let j=1;j<profile.length;j++)for(let i=0;i<n;i++) {
        const a=i*TAU/n, b=(i+1)*TAU/n;
        band(color,ring(a,...profile[j-1]),ring(b,...profile[j-1]),ring(b,...profile[j]),ring(a,...profile[j]));
      }
    }
    if(glove) {
      turn([.98,.89,.64,.08],[[-.073,.013],[-.057,.057],[.015,.065],[.058,.046],[.067,.001]]);
      turn(brass,[[-.068,.034],[-.059,.056],[-.049,.057]]);
    } else {
      turn(midnight,[[-.17,.018],[-.14,.03],[.1,.026],[.36,.015],[.47,.022]]);
      turn(brass,[[-.20,0],[-.179,.034],[-.153,.035],[-.144,.027]]);
      turn(jade,[[-.15,.032],[-.133,.034],[.08,.03],[.097,.025]]);
      turn(pale,[[.082,.032],[.096,.041],[.106,.04],[.12,.023]]);
      for(let i=0;i<100;i++) {
        const coil=(i,h)=>ring(i*.22,.115+i*.0032+h,.026-.00009*i);
        band(brass,coil(i,0),coil(i+1,0),coil(i+1,.009),coil(i,.009));
      }
      turn(brass,[[.423,.021],[.44,.036],[.454,.031],[.484,.049],[.49,.046],[.493,0]]);
      turn(jade,[[.441,.037],[.449,.036]]);
      turn(heart,[[.478,0],[.537,.064],[.589,.044],[.695,0]],7);
      // Gilded prongs arch around the teal crystal.
      for(let i=0;i<5;i++) {
        const a=i*TAU/5;
        let last;
        for(let j=0;j<=12;j++) {
          const u=j/12, h=.459+u*.16, r=.03+.039*Math.sin(u*2.52);
          const edge=side=>ring(a+.52*u+side*.23*(1-u),h,r);
          const pair=[edge(-1),edge(1)];
          if(last)band(pale,...last,pair[1],pair[0]);
          last=pair;
        }
      }
    }
    const geometry=new K.BufferGeo();
    geometry.setAttribute("position",new K.F32(vertices,3));
    geometry.setAttribute("finish",new K.F32(colors,4));
    const material=new K.Shader({
      side:K.DoubleSide,
      vertexShader:`
        attribute vec4 finish;
        varying vec4 tint;
        varying vec3 eye;
        void main(){
          tint=finish;
          vec4 p=modelViewMatrix*vec4(position,1.);
          eye=-p.xyz;
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        varying vec4 tint;
        varying vec3 eye;
        void main(){
          vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
          vec3 e=normalize(eye), l=normalize(vec3(-.45,.89,.28));
          float edge=pow(1.-clamp(dot(n,e),0.,1.),2.);
          float spec=pow(max(dot(normalize(l+e),n),0.),21.);
          vec3 col=tint.rgb*(.47+.65*max(dot(n,l),0.))+vec3(1.,.96,.79)*spec*abs(tint.w);
          col+=vec3(.27,.62,.89)*edge*.54;
          if(tint.w<0.)col+=vec3(.11,.52,.74)+vec3(.85,.81,.55)*edge;
          gl_FragColor=vec4(col,1.);
          #include <colorspace_fragment>
        }`
    });
    return new K.Mesh(geometry,material);
  }

  function build(K) {
    const root=new K.Group(), stick=model(K), glove=model(K,true);
    root.name="Dream Wand";
    root.add(stick);
    stick.add(glove);
    const time={value:0}, start={value:new K.Vector3()}, end={value:new K.Vector3()};
    const quad=new K.BufferGeo();
    quad.setAttribute("position",new K.F32([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
    quad.setIndex([0,1,2,0,2,3]);
    function effect(order,vertex,fragment) {
      const common="uniform vec3 start, end; uniform float time; varying vec2 v;";
      const mesh=new K.Mesh(quad,new K.Shader({
        uniforms:{start,end,time},side:K.DoubleSide,transparent:true,forceSinglePass:true,
        depthWrite:false,depthTest:order!==3,
        vertexShader:common+" void main(){v=position.xy;"+vertex+"}",
        fragmentShader:common+" void main(){"+fragment+"\n#include <colorspace_fragment>\n}"
      }));
      mesh.frustumCulled=false;
      mesh.renderOrder=order;
      root.add(mesh);
      return mesh;
    }
    const glow=effect(2,`
      vec4 c=viewMatrix*vec4(start,1.);
      c.xy+=v*.15;
      gl_Position=projectionMatrix*c;`,`
      float r=length(v);
      float light=exp(-5.*r)*.95+exp(-64.*abs(v.x*v.y))*.35;
      gl_FragColor=vec4(.18,.98,1.,light*(1.-smoothstep(.33,.99,r))); `);
    // Camera-facing ribbon, widened at the far end for a fine luminous core
    // even on long casts. Depth testing keeps the ray behind solid walls.
    const beam=effect(1,`
      vec3 a=(viewMatrix*vec4(start,1.)).xyz;
      vec3 b=(viewMatrix*vec4(end,1.)).xyz;
      vec3 p=mix(a,b,v.y*.5+.5);
      vec2 d=a.xy*b.z-b.xy*a.z;
      p.xy+=normalize(vec2(-d.y,d.x)+vec2(.000001))*v.x*max(.016,-p.z*.009);
      gl_Position=projectionMatrix*vec4(p,1.);`,`
      float x=abs(v.x), core=1.-smoothstep(.0,.22,x);
      float pulse=pow(.5+.5*cos(v.y*14.-time*6.),8.);
      float a=(core+.36*exp(-x*3.)+pulse*.23)*(1.-smoothstep(.51,1.,x));
      gl_FragColor=vec4(mix(vec3(.04,.89,1.),vec3(.94,1.,1.),core),a);`);
    const marker=effect(3,`
      vec4 c=viewMatrix*vec4(end,1.);
      c.xy+=v*max(.05,-c.z*.058/projectionMatrix[1][1]);
      gl_Position=projectionMatrix*c;`,`
      float r=length(v), a=atan(v.y,v.x)+time*.42;
      float ring=1.-smoothstep(.023,.068,abs(r-.59));
      float bands=(1.-smoothstep(.02,.061,abs(r-.81)))*smoothstep(.12,.31,cos(4.*a));
      float star=exp(-86.*abs(v.x*v.y))*(1.-smoothstep(.09,.53,r));
      float lit=max(max(ring,bands),star);
      float edge=.48*exp(-12.*abs(r-.59))+.39*exp(-3.*r);
      vec3 c=mix(vec3(.012,.12,.21),vec3(.26,1.,.94),lit);
      gl_FragColor=vec4(mix(c,vec3(1.,.86,.38),max(star,bands)),min(1.,edge+lit));`);

    const up=new K.Vector3(0,1,0), direction=new K.Vector3(), offset=new K.Vector3();
    let actor, shoulder, hand;
    const before=K.scene.onBeforeRender;
    // The walking camera is computed after the character pose. Use the actual
    // render camera here, so the first-person grip and beam never trail a turn.
    function pose(renderer,scene,camera,...rest) {
      before?.call(this,renderer,scene,camera,...rest);
      const world=window.__campusWorld, body=world?.getActorRoot?.();
      root.visible=active && !!body && camera.isPerspectiveCamera && world.isWalking();
      if(!root.visible)return;
      if(actor!==body){
        actor=body;
        shoulder=body.getObjectByName("ShoulderR");
        hand=body.getObjectByName("HandR");
      }
      time.value=performance.now()*.001;
      const sway=.011*Math.sin(time.value*2.8);
      if(hit)end.value.fromArray(hit);
      const first=glove.visible=world.firstPerson || !body.visible;
      const aiming=!!hit && (!first || offset.copy(end.value).applyMatrix4(camera.matrixWorldInverse).z < -camera.near);
      if(first) {
        const p=camera.projectionMatrix.elements, d=.38;
        stick.position.set(.57*d/p[0],(-.82+sway)*d/p[5],-d);
        camera.localToWorld(stick.position);
        stick.scale.setScalar(Math.min(.76,.59/p[5]));
        direction.set(-.23,.59,-1).applyQuaternion(camera.quaternion);
      } else {
        if(shoulder && hand){
          const tilt=hit ? Math.atan2(hit[1]-body.position.y-.84,
            Math.hypot(hit[0]-body.position.x,hit[2]-body.position.z)) : 0;
          shoulder.rotation.x=hit ? -1.06-Math.max(-.75,Math.min(.8,tilt)) : -.69+sway;
          shoulder.rotation.z=-.23;
          shoulder.updateMatrixWorld(true);
          hand.getWorldPosition(stick.position);
        } else {
          stick.position.set(-.23,.51,.24);
          body.localToWorld(stick.position);
        }
        stick.scale.setScalar(1);
        direction.set(-.31,.84+sway,.59).applyQuaternion(body.quaternion);
      }
      if(aiming) {
        direction.subVectors(end.value,stick.position);
        stick.scale.setScalar(Math.min(stick.scale.x,Math.max(.16,direction.length()*1.3)));
      }
      if(direction.lengthSq()<1e-8)camera.getWorldDirection(direction);
      direction.normalize();
      stick.quaternion.setFromUnitVectors(up,direction);
      stick.rotateY(time.value*.59);
      offset.copy(direction).multiplyScalar(.695*stick.scale.x);
      start.value.copy(stick.position).add(offset);
      beam.visible=marker.visible=aiming;
      root.updateMatrixWorld(true);
    }
    K.scene.add(root);
    K.scene.onBeforeRender=pose;
    return ()=>{
      if(K.scene.onBeforeRender===pose)K.scene.onBeforeRender=before;
      root.removeFromParent();
      quad.dispose();
      for(const item of [stick,glove,beam,marker,glow])item.material.dispose();
      stick.geometry.dispose();
      glove.geometry.dispose();
    };
  }

  function tick(now=performance.now()){
    if(!active)return;
    if(!dispose && window.__campusMobKit)dispose=build(window.__campusMobKit);
    // The main loop already renders movement. Limit idle pulses on high-Hz displays.
    if(now-lastDraw>=33) {
      lastDraw=now;
      window.__campusRequestRender?.();
    }
    frame=requestAnimationFrame(tick);
  }
  function faceHit(camera,now,reset,facing){
    const body=window.__campusWorld?.getActorRoot?.();
    if(!body || !hit || window.__campusWorld.firstPerson)return facing;
    const x=hit[0]-body.position.x, z=hit[2]-body.position.z;
    return x*x+z*z>.04 ? Math.atan2(x,z) : facing;
  }
  function setActive(value){
    if(active===!!value)return;
    active=!!value;
    if(active){
      window.__campusHands?.select("empty");
      tick();
    } else {
      point(null);
      cancelAnimationFrame(frame);
      dispose?.();
      dispose=null;
      window.__campusRequestRender?.();
    }
  }
  function point(position){
    hit=active && Array.isArray(position) && position.length===3 && position.every(Number.isFinite)
      ? position.slice() : null;
    // Let the existing actor motor ease toward the selected object while the
    // camera remains under player control. Don't overwrite another action.
    if(hit && !window.__campusSwordTurn)window.__campusSwordTurn=faceHit;
    else if(!hit && window.__campusSwordTurn===faceHit)window.__campusSwordTurn=null;
  }
  window.__dreamWand={setActive,point};
})();
