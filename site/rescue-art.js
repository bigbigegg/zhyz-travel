// Static parts of each prop share a single vertex-coloured mesh.
export function buildScene(K,[fires,gates,seats,safe,x,park]){
  const root=new K.Group();
  K.scene.add(root);
  const white=0xf3f3df,red=0xdd3026,blue=0x203046,steel=0x90a5af,gold=0xffcc42;
  const dark=0x16202c,alloy=0xd0deeb;
  const surface=new K.Basic({vertexColors:true,side:K.DoubleSide});
  function model(x,z,build){
    const points=[],colors=[];
    function box(c,x,y,z,w,h,d){
      const rgb=[c>>16,(c>>8)&255,c&255].map(n=>(n/255)**2.2);
      for(const [face,light] of [[ [0,1,3,2],.72],[[4,5,7,6],.92],[[0,4,6,2],.62],[[1,5,7,3],.8],[[2,3,7,6],1],[[0,1,5,4],.5]]){
        for(const k of [0,1,2,0,2,3]){
          const i=face[k];
          points.push(x+((i&1) ? .5 : -.5)*w,y+((i&2) ? .5 : -.5)*h,z+((i&4) ? .5 : -.5)*d);
          colors.push(...rgb.map(v=>v*light));
        }
      }
    }
    build(box);
    const g=new K.BufferGeo();
    g.setAttribute("position",new K.F32(points,3));
    g.setAttribute("color",new K.F32(colors,3));
    const m=new K.Mesh(g,surface);
    root.add(m);m.position.set(x,.27,z);
    return m;
  }
  const truck=model(x,199,b=>{
    b(0x111a22,0,.31,0,2.35,.21,6.04);
    b(blue,0,.62,0,2.5,.45,6.1);
    b(red,0,1.5,0,2.55,1.65,5.9);
    b(white,0,2.41,0,2.6,.17,6);
    b(blue,0,1.85,-2.13,2.59,.87,1.74);
    b(white,0,1.22,0,2.62,.18,5.94);
    b(steel,0,.62,3,2.62,.22,.22);
    b(dark,0,.68,3.13,1.8,.08,.09);
    b(0x20252b,0,1.27,3.08,.49,.052,.04);
    for(const side of [-1,1]){
      b(dark,1.12*side,.93,3,.31,.47,.12);
      b(0xff391e,1.12*side,1.04,3.07,.22,.14,.04);
      b(0xffb523,1.12*side,.87,3.07,.22,.09,.04);
      b(red,1.19*side,2.43,2.74,.16,.23,.28);
      b(white,1.26*side,2.32,0,.07,.08,5.7);
      b(blue,1.35*side,1.94,-2.58,.28,.36,.16);
      for(let i=0;i<6;i++)b(i%2?gold:red,side*(.1+i*.15),.61,3.12,.14,.125,.04);
    }
    b(blue,0,1.52,2.99,1.94,1.45,.1);
    for(let i=0;i<12;i++)b(steel,0,.94+i*.105,3.05,1.78,.087,.04);
    for(const side of [-1,1]){
      b(side>0?0x29bfff:0xff462c,.8*side,2.61,-2.1,.75,.22,.45);
      b(white,.45*side,2.6,.74,.1,.2,4.2);
      b(gold,1.13*side,1.53,2.99,.15,1.45,.05);

      for(const z of [-.5,.8,2.1]){
        b(blue,1.29*side,1.65,z,.06,1.04,1.15);
        for(let i=0;i<8;i++)b(steel,1.33*side,1.26+i*.115,z,.03,.095,1.04);
      }
    }
    for(let i=0;i<12;i++)b(steel,0,2.6,-1+i*.34,.86,.07,.08);
  });
  model(40,158,b=>{
    b(blue,0,2.4,-3.5,15,4.8,.26);
    b(0x3a5264,0,2.4,0,15,4.8,.28);
    b(white,0,4.9,-1.55,15.7,.26,4.6);
    b(red,0,4.58,.18,15,.4,.12);
    for(let i=-7;i<=7;i++)b(steel,i,2.17,.15,.07,4.28,.06);
    for(const side of [-1,1]){
      b(blue,side*7.45,2.4,-1.8,.2,4.8,3.6);
      b(gold,side*2.5,2.1,.21,.16,4.2,.1);
      for(let i=0;i<6;i++)b(white,side*1.1,1.8+i*.22,.22,1.7,.09,.08);
    }
    for(const [a,z] of fires){
      b(0x936647,a-40,.43,z-158,1.4,.86,1);
      for(const side of [-1,1])b(0x493b33,a-40+.48*side,.45,z-158,.1,.91,1.05);
    }
  });
  const door=model(...gates[0],b=>{
    b(blue,0,1.5,.23,2.8,3,.08);
    for(let i=0;i<9;i++)b(0xb97a49,0,.2+i*.32,.3,2.6,.26,.1);
  });
  const ladder=model(...gates[1],b=>{
    for(const a of [-.5,.5])b(gold,a,2.2,.55,.1,4.4,.1);
    for(let i=0;i<12;i++)b(white,0,.2+i*.36,.54,1,.09,.09);
  });
  model(...safe,b=>{
    for(const a of [-3,3]){
      b(0x54ffb9,a,.06,0,.16,.1,6);
      b(0x54ffb9,0,.06,a,6,.1,.16);
    }
    for(const a of [-2.9,2.9]){
      b(white,a,.7,-2.9,.1,1.4,.1);
      b(0x0a9076,a,1.7,-2.9,1,1,.08);
      b(white,a,1.7,-2.84,.64,.2,.06);b(white,a,1.7,-2.84,.2,.64,.06);
    }
    b(0x19b994,0,.05,0,5.9,.06,5.9);
    b(white,0,.1,0,3,.05,1);b(white,0,.1,0,1,.05,3);
  });
  model(x,park,b=>{
    for(const side of [-1,1])for(let i=0;i<14;i++)b(gold,side*2,.03,i*2,.14,.05,1.3);
  });
  const people=seats.map(([a,z],i)=>model(a,i===2?z:158.6,b=>{
    b(0x234567,0,.2,.16,.5,.3,.6);b(i===2?0x48b6ed:gold,0,.58,0,.56,.6,.4);
    b(0xffcf9c,0,1,0,.51,.44,.44);b(blue,0,1.24,0,.56,.16,.49);
    for(const v of [-.13,.13])b(blue,v,1,.23,.06,.07,.04);
  }));
  function particle(stops){
    const canvas=document.createElement("canvas");canvas.width=canvas.height=96;
    const ctx=canvas.getContext("2d"),g=ctx.createRadialGradient(48,48,0,48,48,48);
    stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));
    ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
    const map=new K.CanvasTex(canvas);map.colorSpace=K.SRGB;
    const mat=new K.SpriteMat({map,transparent:true,depthWrite:false});
    return ()=>{const o=new K.Sprite(mat);root.add(o);return o};
  }
  // All smoke and flame billboards share one geometry, animated in the vertex shader.
  const plumeGeo=new K.BufferGeo(),centres=[],corners=[],parts=[];
  const strengths=new Float32Array(fires.length);
  fires.forEach(([x,z],index)=>{
    for(let j=0;j<8;j++)for(const k of [0,1,2,2,1,3]){
      centres.push(x,0,z);
      corners.push((k&1)-.5,(k>>1)-.5);
      parts.push(index,j);
    }
  });
  plumeGeo.setAttribute("position",new K.F32(centres,3));
  plumeGeo.setAttribute("corner",new K.F32(corners,2));
  plumeGeo.setAttribute("part",new K.F32(parts,2));
  const plumeMat=new K.Shader({
    uniforms:{clock:{value:0},power:{value:strengths}},
    transparent:true,depthWrite:false,
    vertexShader:`uniform float clock,power[${fires.length}];
      attribute vec2 corner,part;
      varying vec2 uvFire; varying float smoke,fade,intensity,phase;
      void main(){
        float hp=power[int(part.x)];
        if(hp<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
        smoke=step(4.5,part.y);
        float seed=part.y+.31*part.x;
        float age=fract(clock*mix(1.35,.33,smoke)+seed*.618);
        intensity=hp;
        phase=seed*5.+clock*(4.+hp*3.);
        float amp=.21+hp*.98;
        float stem=part.y==0.?0.:age;
        float rise=stem*(.7+hp*2.6);
        float gust=sin(phase+stem*3.)*(.05+hp*.17)*stem;
        float branch=(part.y-2.)*(.055+.3*hp);
        vec3 centre=position+vec3(mix(branch+gust,age*2.,smoke),
          1.+amp*mix(rise,1.4+age*6.,smoke),cos(seed*7.+clock)*amp*.49);
        vec4 eye=modelViewMatrix*vec4(centre,1.);
        float size=mix((.84+.84*hp)*(1.-stem*.55),2.4+age*3.,smoke)*amp;
        fade=smoothstep(.35,2.,-eye.z)*(1.-smoke*age*.84);
        uvFire=corner*2.;
        eye.xy+=corner*size*vec2(1.,mix(1.+hp*1.23,1.,smoke));
        eye.x+=gust*corner.y;
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`varying vec2 uvFire;varying float smoke,fade,intensity,phase;
      void main(){
        vec2 p=uvFire;
        if(smoke<.5){
          float tip=smoothstep(-.6,.95,p.y);
          p.x+=tip*(.11+.12*intensity)*sin(phase+5.*p.y);
          p.x*=1.+tip*tip*(1.+intensity*2.);
          p.y+=.085*sin(8.*p.x+phase);
        }
        float d=dot(p,p);
        vec3 flame=mix(vec3(1.,.98,.69),vec3(1.,.24,.04),smoothstep(.01,.56,d));
        gl_FragColor=vec4(mix(flame,vec3(.19,.18,.22),smoke),
          (1.-smoothstep(.02,1.,d))*fade*(.94-.25*smoke));
      }`
  });
  const plumes=new K.Mesh(plumeGeo,plumeMat);
  plumes.frustumCulled=false;root.add(plumes);
  const glow=particle(["#ffffff","#ff4b36","#ff000000"]);
  const beacon=glow();

  const spray=particle(["#ffffff","#d4f6ffab","#b0ccff00"]);
  const mist=Array.from({length:6},()=>Array.from({length:5},spray));
  // One reusable mesh covers the last 24 impacts, regardless of crew size.
  const capacity=24,patchGeo=new K.BufferGeo(),patchVerts=[];
  for(let n=0;n<capacity;n++)for(const k of [0,1,2,2,1,3])
    patchVerts.push((k&1)*2-1,(k>>1)*2-1,n);
  patchGeo.setAttribute("position",new K.F32(patchVerts,3));
  const impacts=new Float32Array(capacity*4);
  const wetMat=new K.Shader({
    transparent:true,depthWrite:false,side:K.DoubleSide,
    uniforms:{clock:{value:0},hits:{value:impacts}},
    vertexShader:`uniform vec4 hits[24];uniform float clock;
      varying vec2 patchUV;varying float age;
      void main(){
        vec4 hit=hits[int(position.z)];
        age=clock-hit.z;
        if(hit.w==0.||age>3.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        patchUV=position.xy;
        vec2 p=hit.xy+position.xy*hit.w;
        gl_Position=projectionMatrix*viewMatrix*vec4(p.x,.284,p.y,1.);
      }`,
    fragmentShader:`varying vec2 patchUV;varying float age;
      void main(){
        float d=length(patchUV);
        float r=d+.042*sin(13.*patchUV.x)*cos(16.*patchUV.y);
        float wet=(1.-smoothstep(.45,.88,r))*(1.-smoothstep(.6,3.5,age));
        float ring=(1.-smoothstep(.008,.052,abs(d-.08-age*1.9)))*(1.-smoothstep(.05,.46,age));
        gl_FragColor=vec4(mix(vec3(.045,.14,.18),vec3(.72,.94,1.),ring),.125*wet+.65*ring);
      }`
  });
  const patches=new K.Mesh(patchGeo,wetMat);
  patches.frustumCulled=false;patches.renderOrder=-1;root.add(patches);
  const nextSplash=new Float64Array(6);
  let cursor=0,expire=0;
  function splash(slot,t,tx,tz,radius){
    if(t<nextSplash[slot])return;
    nextSplash[slot]=t+.17;
    impacts.set([tx,tz,t,radius],cursor*4);
    cursor=(cursor+1)%capacity;expire=t+3.5;
    patches.visible=true;
  }
  // Revolved metal, rubber and enamel profiles. Bake facet lighting into one draw per prop.
  function turned(build){
    const points=[],colors=[];
    function profile(c,x,y,z,rings,vertical=false){
      const rgb=[c>>16,(c>>8)&255,c&255].map(n=>(n/255)**2.2);
      for(let i=0;i<24;i++){
        for(let r=1;r<rings.length;r++){
          for(const k of [0,1,2,2,1,3]){
            const a=(i+(k&1))*Math.PI/12,[h,radius]=rings[r-1+(k>>1)];
            const u=Math.sin(a),v=Math.cos(a);
            points.push(x+radius*u,y+(vertical?h:v*radius),z+(vertical?v*radius:h));
            const light=.48+.48*Math.max(0,v*.85-u*.5)+.45*Math.pow(Math.max(0,v*.85-u*.52),35);
            colors.push(...rgb.map(col=>col*light));
          }
        }
      }
    }
    build(profile);
    const g=new K.BufferGeo();
    g.setAttribute("position",new K.F32(points,3));g.setAttribute("color",new K.F32(colors,3));
    return new K.Mesh(g,surface);
  }
  const tyres=[];
  const tyre=turned(f=>{
    f(0x172029,0,0,0,[[-.19,0],[-.19,.43],[-.152,.5],[.152,.5],[.19,.43],[.19,0]]);
    f(steel,0,0,0,[[.19,0],[.19,.32],[.215,.30],[.215,.24],[.203,.218],[.203,0]]);
    f(blue,0,0,0,[[.203,0],[.203,.138],[.249,.12],[.249,0]]);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      f(0x3b4046,Math.cos(a)*.18,Math.sin(a)*.18,0,[[.203,.027],[.216,.027],[.216,0]]);
    }
  });
  for(const side of [-1,1])for(const z of [-2,1.1,2.1]){
    const hub=new K.Group(),rim=tyre.clone();
    truck.add(hub);hub.add(rim);hub.position.set(side*1.17,.5,z);
    rim.rotation.y=side*Math.PI/2;
    tyres.push({hub,rim,side,z});
  }
  let spin=0,previousTime=0;
  const gun=turned(f=>{
    function band(c,z,h,r){f(c,0,.082,0,[[z,0],[z,r*.89],[z+.006,r],[z+h-.006,r],[z+h,r*.89],[z+h,0]])}
    band(dark,-.17,.18,.039);band(alloy,-.09,.08,.055);
    band(red,-.01,.23,.056);band(steel,.20,.13,.046);
    band(dark,.29,.145,.067);band(gold,.35,.035,.069);
    band(alloy,.43,.03,.059);band(dark,.46,.024,.044);
    for(let i=0;i<6;i++)band(dark,.02+i*.024,.014,.058);
    f(dark,0,0,0,[[-.09,0],[-.09,.037],[.074,.03]],true);
  });
  const handle=model(0,0,b=>{
    for(const a of [-.062,.062])b(steel,a,.15,.13,.017,.145,.023);
    b(red,0,.224,.13,.16,.03,.04);
    b(gold,0,-.073,0,.076,.017,.072);
  });
  gun.add(handle);handle.position.set(0,0,0);
  const pack=turned(f=>{
    f(gold,0,0,-.25,[[.305,0],[.32,.062],[.35,.083],[.39,.09],[.694,.09],[.73,.075],[.753,.036],[.755,0]],true);
    for(const h of [.39,.62])f(dark,0,0,-.25,[[h,.091],[h+.045,.091]],true);
    f(alloy,0,0,-.25,[[.74,.029],[.79,.029],[.79,0]],true);
    f(red,0,0,-.25,[[.779,.041],[.798,.041],[.798,0]],true);
    f(0xff4726,0,0,0,[[.97,0],[.97,.218],[.994,.218],[1,.169],[1.062,.158],[1.115,.12],[1.148,.065],[1.15,0]],true);
    f(0xf9f14b,0,0,0,[[1.012,.17],[1.04,.166]],true);
  });
  const harness=model(0,0,b=>{
    b(dark,0,.51,-.198,.232,.352,.048);
    for(const a of [-1,1]){
      b(blue,a*.101,.54,-.222,.032,.38,.04);
      b(gold,a*.101,.633,-.244,.021,.07,.01);
    }
    b(dark,0,1.066,.154,.094,.1,.025);
    b(gold,0,1.07,.17,.062,.057,.01);
    b(steel,0,1.09,-.147,.033,.11,.038);
  });
  pack.add(harness);harness.position.set(0,0,0);
  const outfitted=new WeakSet();
  function dress(actor){
    const pear=actor.getObjectByName("Pear");
    if(!pear||outfitted.has(pear))return;
    outfitted.add(pear);
    // Keep the existing skin material above the collar, including live tint changes.
    for(const name of ["Silhouette","ArmR","ArmL","LegR","LegL"]){
      const o=actor.getObjectByName(name);
      if(!o)continue;
      const mat=o.material.clone(),base=o.material.onBeforeCompile;
      const body=name==="Silhouette",arm=name.startsWith("Arm");
      const cut=body?"vSuit.y":arm?"vSuit.y + .78":"vSuit.y";
      mat.customProgramCacheKey=()=>"fire-kit-"+name;
      mat.onBeforeCompile=shader=>{
        base.call(mat,shader);
        shader.vertexShader="varying vec3 vSuit;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvSuit=position;");
        shader.fragmentShader="varying vec3 vSuit;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float h=${cut};
          if(${body?"h<.707":"true"}){
            vec3 fabric=vec3(.022,.052,.096);
            float band=${body?"min(abs(h-.387),abs(h-.594))":arm?"abs(h-.539)":"abs(h-.145)"};
            if(band<.032)fabric=vec3(.88,.92,.032);
            if(band<.012)fabric=vec3(.84,.91,.93);
            ${body?"if(abs(abs(vSuit.x)-.1)<.018&&h>.46)fabric=vec3(.013,.018,.028);if(abs(h-.46)<.025||abs(vSuit.x)<.008)fabric=vec3(.01,.018,.025);":arm?"if(h<.49)fabric=vec3(.008,.012,.02);":"if(h<.1)fabric=vec3(.008,.012,.02);"}
            diffuseColor.rgb=fabric;
          }`);
      };
      o.material=mat;
    }
    pear.add(pack.clone());
  }
  const guns=Array.from({length:6},()=>{const o=gun.clone();root.add(o);return o});
  function makeJet(){
    const g=new K.BufferGeo(),verts=[];
    for(let row=0;row<20;row++)for(let i=0;i<12;i++)for(const k of [0,1,2,2,1,3]){
      const a=(i+(k&1))*Math.PI/6;
      verts.push(Math.cos(a),Math.sin(a),(row+(k>>1))/20);
    }
    g.setAttribute("position",new K.F32(verts,3));
    const m=new K.Shader({transparent:true,depthWrite:false,side:K.DoubleSide,
      uniforms:{clock:{value:0},fan:{value:0},width:{value:0},lift:{value:0},reach:{value:0}},
      vertexShader:`uniform float width,fan,reach,lift; varying vec3 v;
      void main(){v=position;float z=position.z*reach;
        vec4 p=modelMatrix*vec4(position.xy*(width+z*(.003+fan*.15)),z,1.);
        p.y+=lift*position.z*(1.-position.z);
        gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader:`uniform float clock,fan; varying vec3 v;
      void main(){
        float a=atan(v.y,v.x);
        float ripple=sin(a*43.+v.z*8.+sin(a*19.-clock*8.));
        float foam=sin(54.*v.z-clock*35.+ripple+sin(a*23.));
        float l=.5+.24*ripple+.24*foam;
        float opacity=fan>.1?(.13+.38*l)*(1.-v.z*.89):.72+.25*l;
        gl_FragColor=vec4(mix(vec3(.31,.74,.97),vec3(.98,1.,1.),l),opacity);
      }`});
    const obj=new K.Mesh(g,m);obj.frustumCulled=false;root.add(obj);return obj;
  }
  const jets=Array.from({length:6},makeJet);
  // One dashboard atlas. Only refresh the LCD and needles on state changes.
  const cab=model(x,199,b=>{
    // Full cabin shell, including the surfaces visible at extreme pitch angles.
    b(0x202c37,0,2.64,-2.03,2.74,.16,2.96);
    b(0x354450,0,2.546,-2.08,2.32,.035,2.58);
    b(0x101820,0,.66,-2.04,2.72,.25,3.02);
    b(0x29343c,0,1.62,-.62,2.68,1.94,.14);
    b(0x17232e,0,1.03,-3.36,2.7,.69,.28);
    b(0x384753,0,1.13,-1.78,.65,.21,.71);
    b(0x2a3541,0,1.56,-1.39,.67,.95,.18);
    b(0x111b22,0,1.16,-2.72,.14,.66,.18);
    b(0x121c25,0,1.23,-3.16,2.72,.46,.62);
    b(0x2c3946,0,2.49,-2.81,.46,.11,.32);
    b(0xffefcc,0,2.426,-2.81,.32,.016,.16);
    for(let i=0;i<11;i++)b(0x2e3941,0,.796,-2.35-i*.072,1.02,.022,.028);
    for(const side of [-1,1]){
      b(0x20313f,side*1.25,1.12,-2.05,.17,.86,2.75);
      b(0x27323d,side*1.26,2,-1,.15,1.17,.59);
      b(0x151c21,side*1.18,2.46,-2.12,.21,.22,2.67);
      b(0x56636b,side*.99,2.51,-2.08,.045,.042,2.62);
      b(0x212c36,side*.64,2.42,-3.18,.63,.054,.39);
      b(0x181f26,side*.15,.942,-3.09,.138,.078,.22);
      for(let n=0;n<4;n++)b(steel,side*.15,.984,-3.16+n*.045,.12,.007,.009);
      b(0x13202c,side*.94,1.23,-2.49,.36,.49,.95);
      b(0x53616d,side*.94,1.488,-2.49,.31,.035,.84);
    }
    b(0x3e4952,0,1.495,-3.18,2.63,.025,.48);
    b(0x931e1c,0,1.48,-3.51,2.72,.085,.18);
    b(0x222a32,0,2.66,-3.38,2.8,.22,.42);
    b(0x10171c,0,2.54,-3.41,2.7,.036,.1);
    b(0x151d24,0,1.354,-3.015,1.62,.42,.14);
    b(0x313941,0,1.56,-3.02,1.64,.034,.2);
    b(0x202b34,0,1.58,-2.929,1.19,.26,.052);
    b(0xcc3920,0,1.706,-2.90,1.17,.006,.008);
    for(const side of [-1,1]){
      b(0x222b33,side*1.17,2,-3.37,.155,1.38,.17);
      b(0x0c151c,side*1.077,2,-3.39,.031,1.34,.12);
      b(0x56616a,side*1.13,2,-3.28,.012,1.12,.018);
      b(0x931e1c,side*1.28,1.33,-2,.16,.59,2);
      b(dark,side*1.28,1.54,-2,.18,.09,2);
      b(0x171f26,side*1.44,1.92,-3.56,.29,.55,.09);
      b(0x384651,side*1.31,1.71,-3.58,.4,.045,.055);
      b(0x11181e,side*.955,1.4,-3,.225,.205,.09);
      for(let i=0;i<6;i++)b(0x485056,side*.955,1.33+i*.028,-2.95,.2,.011,.03);
      b(0x101417,side*.55,1.523,-3.393,.89,.016,.026);
    }
  });
  function panel(w,h,wide,high,x,y,z){
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    const tex=new K.CanvasTex(canvas);tex.colorSpace=K.SRGB;
    const g=new K.BufferGeo();
    g.setAttribute("position",new K.F32([-wide,-high,0,wide,-high,0,wide,high,0,-wide,high,0],3));
    g.setAttribute("uv",new K.F32([0,0,1,0,1,1,0,1],2));g.setIndex([0,1,2,0,2,3]);
    const mesh=new K.Mesh(g,new K.Basic({map:tex,toneMapped:false}));
    mesh.position.set(x,y,z);cab.add(mesh);
    return [canvas.getContext("2d"),tex];
  }
  for(const side of [-1,1]){
    const [m]=panel(96,192,.125,.247,side*1.44,1.92,-3.506);
    const sky=m.createLinearGradient(0,0,0,192);
    for(const [at,c] of [[0,"#7695ab"],[.44,"#d4e3e8"],[.45,"#4c6659"],[1,"#80917c"]])sky.addColorStop(at,c);
    m.fillStyle=sky;m.fillRect(0,0,96,192);
    m.fillStyle="#922b26";m.fillRect(side<0?74:0,46,22,146);
    m.fillStyle="#29323b";m.fillRect(0,138,96,5);
  }
  const [ctx,texture]=panel(1536,320,.573,.113,0,1.58,-2.90);
  const cyan="#78effa",orange="#ff8650";
  function dial(x,label,reading,power){
    ctx.save();ctx.translate(x,151);
    const radial=ctx.createRadialGradient(0,0,5,0,0,131);
    radial.addColorStop(0,"#263440");radial.addColorStop(.91,"#07121b");
    radial.addColorStop(.92,"#58656c");radial.addColorStop(.97,"#29323b");radial.addColorStop(1,"#899198");
    ctx.fillStyle=radial;ctx.beginPath();ctx.arc(0,0,131,0,7);ctx.fill();
    for(let i=0;i<=40;i++){
      ctx.save();ctx.rotate((i/40-.5)*4.6);ctx.fillStyle=i>34?orange:i%5? "#59828d":cyan;
      ctx.fillRect(-2,-113,4,i%5?7:16);ctx.restore();
    }
    ctx.fillStyle="#deebef";ctx.font="bold 22px system-ui";ctx.fillText(label,0,66);
    ctx.fillStyle=cyan;ctx.font="bold 30px monospace";ctx.fillText(reading,0,35);
    ctx.rotate((power-.5)*4.6);ctx.fillStyle=orange;ctx.fillRect(-3,-95,6,101);
    ctx.fillStyle="#b9cbd4";ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();ctx.restore();
  }
  let lastPanel="";
  function dashboard(speed,pumping){
    const kmh=Math.round(Math.abs(speed)*3.6);
    const gear=speed<-.05?"R":speed>.05?"D":"N";
    const key=gear+kmh+":"+pumping;
    if(key===lastPanel)return;
    lastPanel=key;
    ctx.fillStyle="#0b131c";ctx.fillRect(0,0,1536,320);ctx.textAlign="center";
    dial(477,"km/h",String(kmh).padStart(2,"0"),kmh/80);
    dial(1059,"泵压 MPa",pumping?"0.8":"0.0",pumping ? .68 : 0);
    ctx.fillStyle="#152d38";ctx.fillRect(635,38,266,211);
    ctx.fillStyle=cyan;ctx.font="bold 28px system-ui";ctx.fillText("消防救援",768,82);
    ctx.fillStyle=pumping?cyan:orange;ctx.font="bold 35px system-ui";
    ctx.fillText(pumping?"水炮开启":gear==="R"?"倒车":gear==="D"?"出勤中":"待命",768,151);
    ctx.font="bold 20px monospace";ctx.fillStyle="#b3d5dc";ctx.fillText("GEAR    /    "+gear,768,211);
    for(const offset of [34,1238]){
      ctx.fillStyle="#29363f";ctx.fillRect(offset,41,264,203);
      for(let j=0;j<3;j++)for(let i=0;i<4;i++){
        ctx.fillStyle="#0b151d";ctx.fillRect(offset+9+i*63,52+j*63,56,56);
        ctx.fillStyle=i===3?orange:cyan;ctx.fillRect(offset+24+i*63,63+j*63,25,5);
        ctx.fillStyle="#90a7ac";ctx.fillRect(offset+32+i*63,83+j*63,10,14);
      }
    }
    texture.needsUpdate=true;
  }
  const wheel=turned(f=>{
    f(0x171f27,0,0,0,[[-.026,.165],[-.014,.191],[.014,.191],[.026,.165],[.014,.142],[-.014,.142],[-.026,.165]]);
    f(0x435260,0,0,0,[[-.03,0],[-.03,.072],[.018,.072],[.032,.061],[.032,0]]);
    f(alloy,0,0,0,[[.032,.041],[.035,.046],[.035,.039]]);
  });
  const spokes=model(0,0,b=>{
    b(0x344251,0,0,0,.34,.046,.03);
    b(blue,0,-.11,0,.05,.15,.03);
    for(const sign of [-1,1]){
      b(dark,sign*.122,0,.018,.06,.041,.014);
      b(steel,sign*.107,-.014,.026,.021,.004,.004);
      b(dark,sign*.162,0,.004,.044,.096,.049);
    }
    b(red,0,.167,.002,.018,.045,.063);
  });
  spokes.position.set(0,0,0);wheel.add(spokes);
  wheel.position.set(0,1.392,-2.786);wheel.rotation.x=-.37;cab.add(wheel);
  const cannon=turned(f=>{
    f(0xab241c,0,0,0,[[0,0],[0,.09],[.05,.116],[.17,.116],[.2,.096],[.5,.084]]);
    f(alloy,0,0,0,[[.16,.118],[.19,.118],[.21,.097],[.39,.097],[.404,.082]]);
    f(dark,0,0,0,[[.4,.09],[.427,.104],[.583,.104],[.61,.088],[.7,.075],[.7,0]]);
    for(const h of [.45,.49,.53])f(steel,0,0,0,[[h,.105],[h+.015,.105]]);
    f(gold,0,0,0,[[.62,.09],[.666,.09],[.68,.079]]);
    f(blue,0,0,0,[[0,0],[-.15,.062],[-.42,.062]],true);
  });
  root.add(cannon);
  const speeds=[18,17,16,15,14];
  function lift(start,end,speed){
    return 4.905*((start.x-end[0])**2+(start.z-end[2])**2)/(speed*speed);
  }
  function pointNozzle(o,end,speed){
    o.lookAt(end[0],end[1]+lift(o.position,end,speed),end[2]);
  }
  // Sweep padded sleeves and individual curled fingers into one view-only mesh.
  function gloves(){
    const vertices=[],colors=[],sides=12;
    const rubber=0x19212b,leather=0x46515a,pad=0x313d47,cloth=0x21344e;
    function tube(color,rings){
      const rgb=[color>>16,(color>>8)&255,color&255].map(v=>(v/255)**2.2);
      let previous;
      const axis=new K.Vector3(),side=new K.Vector3(),normal=new K.Vector3();
      const delta=r=>new K.Vector3(...r.slice(0,3));
      for(let i=0;i<rings.length;i++){
        const p=rings[i],ring=[];
        axis.subVectors(delta(rings[Math.min(i+1,rings.length-1)]),delta(rings[Math.max(i-1,0)])).normalize();
        if(!i)side.set(0,1,0);
        side.addScaledVector(axis,-axis.dot(side)).normalize();
        normal.crossVectors(axis,side);
        for(let j=0;j<sides;j++){
          const phi=j*Math.PI*2/sides;
          const n=side.clone().multiplyScalar(Math.cos(phi)).addScaledVector(normal,Math.sin(phi));
          const shade=.52+.45*Math.max(0,n.y*.84+n.x*.32-n.z*.39);
          ring.push([p[0]+n.x*p[3],p[1]+n.y*p[3],p[2]+n.z*p[3],shade]);
        }
        if(previous)for(let j=0;j<sides;j++){
          const k=(j+1)%sides;
          for(const v of [previous[j],previous[k],ring[j],ring[j],previous[k],ring[k]]){
            vertices.push(v[0],v[1],v[2]);colors.push(...rgb.map(c=>c*v[3]));
          }
        }
        previous=ring;
      }
    }
    // Grip and fore-end are in the same local coordinates as the nozzle.
    for(const left of [false,true]){
      const wrist=left?[.084,-.006,.213]:[-.071,-.036,-.035];
      const out=left?[.45,-.22,-.07]:[-.22,-.18,-.19];
      const at=(t,r)=>[...wrist.map((v,i)=>v+out[i]*t),r];
      tube(cloth,[at(.06,.059),at(.25,.077),at(.55,.082),at(1,.1),at(1.48,.112)]);
      tube(rubber,[at(.02,.052),at(.09,.066),at(.17,.065)]);
      tube(0xe4f45a,[at(.21,.076),at(.33,.085)]);
      tube(0xd6e1db,[at(.25,.081),at(.29,.084)]);
      if(left){
        tube(pad,[at(.09,.05),[.066,.023,.226,.057],[.037,.034,.235,.052],[.008,.034,.242,.039]]);
        for(let i=0;i<4;i++){
          const z=.181+i*.033;
          tube(leather,[[.048,.047,z,.018],[.018,.026,z,.019],[-.023,.031,z,.018],[-.049,.063,z,.016],[-.053,.085,z,.011],[-.054,.092,z,0]]);
        }
        tube(leather,[[.094,.002,.19,.028],[.068,.06,.186,.026],[.054,.105,.211,.024],[.04,.128,.25,.02],[.033,.13,.267,0]]);
      }else{
        tube(pad,[at(.08,.049),[-.057,-.01,-.03,.061],[-.035,.002,.005,.052],[0,0,.019,.032]]);
        for(let i=0;i<4;i++){
          const y=.038-i*.028;
          tube(leather,[[-.045,y,-.002,.016],[-.035,y,.035,.016],[0,y,.047,.015],[.036,y,.031,.014],[.043,y,-.003,.012],[.043,y,-.012,0]]);
        }
        tube(leather,[[-.054,-.018,-.06,.029],[-.028,.022,-.058,.023],[.021,.029,-.043,.02],[.04,.023,-.02,.017],[.04,.022,.001,0]]);
      }
    }
    const g=new K.BufferGeo();
    g.setAttribute("position",new K.F32(vertices,3));g.setAttribute("color",new K.F32(colors,3));
    return new K.Mesh(g,surface);
  }
  const grip=gloves();
  grip.visible=false;root.add(grip);
  const hands=new WeakMap();
  // Called by the main renderer after the walk camera has finished moving.
  // Keep the viewmodel in camera space, even between network / effect frames.
  let localGun=null,localJet=null,localEnd=null,localSpeed=18;
  function firstView(camera){
    grip.visible=!!localGun && window.__campusWorld.firstPerson;
    if(!grip.visible)return;
    localGun.position.set(.224,-.22,-.55).applyQuaternion(camera.quaternion).add(camera.position);
    localGun.rotation.set(-.078,Math.PI+.135,0,"YXZ");
    localGun.quaternion.premultiply(camera.quaternion);
    grip.position.copy(localGun.position);
    grip.quaternion.copy(localGun.quaternion);
    if(localJet&&localEnd){
      localGun.localToWorld(localJet.position.set(0,.082,.484));
      localJet.lookAt(...localEnd);
      const u=localJet.material.uniforms;
      u.lift.value=lift(localJet.position,localEnd,localSpeed);
      u.reach.value=Math.hypot(localEnd[0]-localJet.position.x,localEnd[1]-localJet.position.y,localEnd[2]-localJet.position.z);
    }
  }
  function update(s,now,me,stream,fan,body){
    const w=window.__campusWorld,t=now/1000;
    localGun=localJet=localEnd=null;grip.visible=false;
    wetMat.uniforms.clock.value=t;patches.visible=t<expire;
    const mounted=s.driver===me;
    const cs=Math.cos(body.yaw),sn=Math.sin(body.yaw);
    truck.position.set(body.x,.27,body.z);
    cab.position.copy(truck.position);
    truck.rotation.y=cab.rotation.y=body.yaw;
    truck.visible=beacon.visible=!mounted||body.chase;
    spin=(spin+s.speed*Math.min(t-previousTime,.12)/.5)%(Math.PI*2);previousTime=t;
    if(truck.visible)for(const {hub,rim,side,z} of tyres){
      hub.rotation.y=z<0?body.wheel:0;
      rim.rotation.z=-spin*side;
    }
    cab.visible=mounted&&!body.chase;
    if(cab.visible){
      dashboard(s.speed,!!stream);
      wheel.rotation.z=body.wheel*5.2;
    }
    cannon.position.set(body.x+.65*cs-3.32*sn,1.98,body.z-.65*sn-3.32*cs);
    const target=mounted?stream:s.team[s.driver]?.[5];
    if(target)pointNozzle(cannon,target,31);
    else cannon.lookAt(body.x-12*sn,2,body.z-12*cs);
    const flash=Math.sin(t*12)*.8;
    beacon.position.set(body.x+flash*cs-2*sn,2.85,body.z-flash*sn-2*cs);
    beacon.scale.setScalar(1.4+Math.sin(t*21)*.6);
    door.visible=!s.gates[0];ladder.visible=s.gates[1];
    people.forEach((o,i)=>{
      const carrier=s.victims[i],a=carrier===me?w.getActorRoot():w.getRemoteGroup(carrier);
      o.visible=carrier!==-1;
      if(carrier>0 && a){
        a.getWorldPosition(o.position);
        o.position.y+=.78;o.position.z-=Math.cos(a.rotation.y)*.45;o.position.x-=Math.sin(a.rotation.y)*.45;
      }else o.position.set(seats[i][0],i===1?3:.27,i===2?164:158.6);
    });
    plumeMat.uniforms.clock.value=t;
    let burning=false;
    for(let i=0;i<strengths.length;i++){
      strengths[i]=s.fires[i]/100;
      if(s.fires[i])burning=true;
    }
    plumes.visible=burning;
    jets.forEach(j=>j.visible=false);
    mist.forEach(row=>row.forEach(o=>o.visible=false));
    guns.forEach(g=>g.visible=false);
    let count=0;
    for(const [id,stats] of Object.entries(s.team)){
      const end=+id===me?stream:stats[3]!==-1&&s.phase==="active"?stats[5]:null;
      const a=+id===me?w.getActorRoot():w.getRemoteGroup(+id);
      const vehicle=+id===s.driver;
      const slot=count++,gun=guns[slot];
      if(a&&!hands.has(a)){
        dress(a);
        const hand=a.getObjectByName("HandR");
        if(hand)hands.set(a,hand);
      }
      const pattern=vehicle?0:+id===me?fan:stats[6];
      const speed=vehicle?31:speeds[pattern];
      if(!vehicle){
        const hand=hands.get(a);
        if(!hand||s.victims.includes(+id))continue;
        gun.visible=true;
        if(+id===me)localGun=gun;
        if(+id!==me||!w.firstPerson){
          hand.getWorldPosition(gun.position);
          if(end)pointNozzle(gun,end,speed);
          else gun.rotation.set(.21,a.rotation.y,0,"YXZ");
        }
      }
      if(!end)continue;
      const j=jets[slot],[tx,ty,tz]=end;
      j.visible=true;
      if(+id===me&&!vehicle){localJet=j;localEnd=end;localSpeed=speed}
      const ground=ty<=.31;
      if(ground)splash(slot,t,tx,tz,vehicle?1.52:.84+pattern*.24);
      if(vehicle)cannon.localToWorld(j.position.set(0,0,.705));
      else gun.localToWorld(j.position.set(0,.082,.484));
      const u=j.material.uniforms;
      u.fan.value=pattern;u.lift.value=lift(j.position,end,speed);
      u.clock.value=t;u.width.value=vehicle ? .092 : .036;
      mist[count-1].forEach((o,i)=>{
        o.visible=true;
        const f=(t*2+i*.2)%1;
        const angle=i*2.4+slot,span=f*(vehicle?1.24:.74+pattern*.16);
        o.position.set(tx+Math.sin(angle)*span,ty+4*f*(1-f)*(ground?(vehicle ? .69 : .38):.72),tz+Math.cos(angle)*span);
        const size=(vehicle ? .52 : .32)*(1-f);
        o.scale.set(size,size*(ground?1.6:1),1);
      });
      j.lookAt(tx,ty,tz);u.reach.value=Math.hypot(tx-j.position.x,tz-j.position.z,j.position.y-ty);
    }
  };
  update.firstView=firstView;
  return update;
}
