// Building-local rig. All moving joints use metres, Y up and +Z forward.
// Both custom and legacy forms use the same fixed material program.
(() => {
  "use strict";
  const {sin,cos,PI}=Math;
  const mix=(a,b,t)=>a+(b-a)*t, phase=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
  const ease=(a,b,t)=>{const u=phase(a,b,t);return u*u*(3-2*u);};
  const ivory="#F7EAD1", steel="#455673", graphite="#18253C", black="#081727",
    red="#DE4737", amber="#F4B14F", light="#3DF4FF", white="#E1FFFF";

  // A custom body has its own silhouette. It never inherits humanoid armour,
  // sockets or proportions. The real facade folds into the forming core.
  function authored(K,panels,pivot,yaw,size,appearance) {
    const model=window.__dreamModel;
    const root=new K.Group(), rig=new K.Group(), resources=new Set();
    const scale=Math.max(.55,Math.min(1.55,Math.sqrt(Math.hypot(...size)/70)));
    const [width,height,depth]=size;
    root.name="DreamFlight";
    root.position.set(pivot[0],pivot[1]-height/2,pivot[2]);
    root.rotation.y=yaw;
    root.add(rig);
    function owned(mesh) {
      mesh.traverse(node=>{
        if(!node.isMesh)return;
        resources.add(node.geometry); resources.add(node.material);
      });
      return mesh;
    }
    function release() {
      for(const asset of resources)asset.dispose();
      resources.clear();
    }
    let body, rings, jet;
    const boxes=[];
    try {
      body=owned(model.build(K,{fit:"span",height:63,parts:appearance.parts}).mesh);
      body.traverse(node=>{
        node.name="DreamFlightBody";
        node.geometry.computeBoundingBox();
        boxes.push(node.geometry.boundingBox);
      });
      rig.add(body);
      rings=[0,1,2].map(i=>{
        const ring=owned(model.rigid(K,[{shape:"torus",at:[0,0,0],size:[2,2,.11],
          rotate:[90,0,0],color:i===1?amber:light,finish:"glow"}]));
        ring.name="DreamFlightShockwave";
        root.add(ring);
        return ring;
      });
      jet=owned(model.rigid(K,[
        {shape:"cone",at:[0,-6,0],size:[6,13,6],rotate:[180,0,0],color:light,finish:"glow"},
        {shape:"cone",at:[0,-3,0],size:[6.6,7,6.6],rotate:[180,0,0],color:white,finish:"glow"}
      ]));
      jet.name="DreamFlightThrust";
      jet.position.y=Math.min(...boxes.map(b=>b.min.y))+.4;
      rig.add(jet);
    } catch(error) {release();throw error;}
    const pieces=panels.pieces.map(({node,center,ix,iy,iz})=>{
      root.add(node);
      return {node,center,origin:node.quaternion.clone(),side:ix-1,level:iy-1,face:iz*2-1,
        delay:(ix===1?0:.38)+.18*iy+.25*iz};
    });
    function update(t) {
      const open=ease(1.45,3.95,t), wake=ease(3.1,7.05,t);
      const charge=ease(9,10.7,t), thrust=ease(10.8,11.64,t), up=Math.max(0,t-11.12);
      const rise=16*up*up+3.1*up*up*up;
      const lift=38+1.4*sin(t*1.8)-3*charge*(1-thrust);
      rig.visible=wake>0;
      rig.scale.setScalar(scale*Math.max(.001,wake));
      rig.position.set(0,rise+scale*lift,-up*up*6);
      rig.rotation.set(.12*(1-wake)+.045*sin(t*1.7)-.42*thrust,
        .64*(1-wake)-.26*ease(7.1,10.8,t),.048*sin(t*2.1)+.16*thrust);
      jet.visible=t>9.48;
      jet.scale.y=(.05+.6*charge+1.3*thrust)*(.95+.08*sin(38*t));
      for(const {node,center,origin,side,level,face,delay} of pieces) {
        const k=ease(3.12+delay,6.65+delay,t), fan=open*(1-k);
        node.visible=k<1;
        if(!node.visible)continue;
        node.position.set(center[0]*(1-k)+side*fan*scale*9,
          mix(center[1]+height/2,rig.position.y,k)+scale*(fan*(16+level*3)+sin(k*PI)*7),
          center[2]*(1-k)+face*fan*scale*7);
        node.quaternion.copy(origin);
        node.rotateZ(-side*.5*fan);
        node.rotateY(face*side*1.1*fan);
        node.scale.setScalar(Math.max(.001,1-k));
      }
      for(const [i,ring] of rings.entries()){
        const at=t-.19*i, f=at<8?phase(.6,5.65,at):phase(10.36,12.85,at);
        ring.visible=f>0 && f<1;
        ring.position.y=scale*(at<8 ? 2+30*f : 2.6+i*.5);
        const r=at<8 ? .52*Math.hypot(width,depth)*(1-f)+.05 : 47*scale*f+.1;
        ring.scale.set(r,.25+.42*sin(PI*f),r);
      }
      rig.updateMatrix();
      return rise;
    }
    const point=new K.Vector3();
    function corners(include) {
      if(!rig.visible)return;
      function box(min,max) {
        for(let i=0;i<8;i++) {
          point.set((i&1?min:max).x,(i&2?min:max).y,(i&4?min:max).z).applyMatrix4(rig.matrix);
          include(point.x,point.y,point.z);
        }
      }
      for(const bounds of boxes)box(bounds.min,bounds.max);
      if(jet.visible)box({x:-3.5,y:jet.position.y-13*jet.scale.y,z:-3.5},{x:3.5,y:jet.position.y+1,z:3.5});
    }
    function dispose() {
      root.removeFromParent();
      panels.dispose();
      release();
    }
    const span=axis=>Math.max(...boxes.map(b=>b.max[axis]))-Math.min(...boxes.map(b=>b.min[axis]));
    // Give flatter bodies a view from above, and longer ones a side view.
    const flat=1-ease(.18,.7,span("y")/63);
    const profile=ease(.7,1.8,span("z")/Math.max(.1,span("x")));
    return {root,scale,panels,update,dispose,corners,flat,profile};
  }

  // Legacy rigs have the same plates in the same order. Only the hierarchy
  // and animation transforms are per building, never the GPU buffers.
  const pools=new WeakMap();
  function build(K,panels,pivot,yaw,size,appearance) {
    if(appearance)return authored(K,panels,pivot,yaw,size,appearance);
    const pool=pools.get(K)||{templates:[],users:0};
    pools.set(K,pool);
    pool.users++;
    let released=false;
    function release() {
      if(released)return;
      released=true;
      if(--pool.users)return;
      pools.delete(K);
      for(const mesh of pool.templates){mesh.material.dispose();mesh.geometry.dispose();}
      pool.templates.length=0;
    }
    try {return assemble(K,panels,pivot,yaw,size,pool.templates,release);}
    catch(error){release();throw error;}
  }

  function assemble(K,panels,pivot,yaw,size,templates,release) {
    let plateIndex=0;
    const root=new K.Group(), sockets=new Map();
    const [width,height,depth]=size;
    const scale=Math.max(.55,Math.min(1.55,Math.sqrt(Math.hypot(...size)/70)));
    const floor=pivot[1]-height/2;
    root.name="DreamFlight";
    root.position.set(pivot[0],floor,pivot[2]);
    root.rotation.y=yaw;
    function joint(parent,x,y,z) {
      const bone=new K.Group();
      bone.position.set(x,y,z);
      parent.add(bone);
      return bone;
    }
    function plate(bone,fn) {
      const i=plateIndex++;
      if(templates[i]){
        const mesh=templates[i].clone();
        bone.add(mesh);
        return mesh;
      }
      const list=[];
      const add=(color,x,y,z,w,h,d,roll=0,pitch=0,shape="box",turn=0)=>{
        list.push({color,at:[x,y,z],size:[w,h,d],shape,rotate:[pitch,turn,roll],
          finish:color===light||color===white ? "glow" : color===ivory||color===red ? "matte" : "metal"});
      };
      fn(add);
      const mesh=window.__dreamModel.rigid(K,list);
      bone.add(mesh);
      templates.push(mesh.clone());
      return mesh;
    }
    function socket(key,parent,x,y,z,w,h,d,roll=0,turn=0,pitch=0) {
      const target=joint(parent,x,y,z);
      target.rotation.set(pitch,turn,roll);
      sockets.set(key,{target,span:[w,h,d]});
    }

    const rig=joint(root,0,0,0), hip=joint(rig,0,28,0), chest=joint(hip,0,4,0);
    plate(hip,add=>{
      add(graphite,0,0,0,14,5,8);
      add(steel,0,3,0,9.5,7,7,0,0,"cylinder");
      for(let i=0;i<3;i++)add(black,0,2+i*1.6,0,10.4,.8,8,0,0,"cylinder");
      add(red,0,0,4,5,3.5,2);
      add(amber,0,0,5.1,2.8,1.5,.4);
      for(const s of [-1,1])add(ivory,s*5,-1.1,3.4,4.2,6.2,2.5,9*s,-12);
    });
    plate(chest,add=>{
      add(graphite,0,6.7,0,15.6,12,9.8);
      add(steel,0,11,0,20,5.6,8);
      add(black,0,13.9,0,5,3.8,5,0,0,"cylinder");
      for(const s of [-1,1]) {
        add(ivory,s*7.1,8.7,3.7,5.6,8,4,-14*s);
        add(red,s*5.8,10.8,5.5,10.3,3.2,2.8,18*s);
        add(amber,s*6,8.4,6.2,9.6,.68,1.3,18*s);
        for(let k=0;k<3;k++)add(steel,s*6.9,3.5+k*1.25,5.3,2.1,.7,1.1,15*s);
        add(graphite,s*5.6,9,-6,5.4,14,6);
        add(steel,s*5.6,1,-6,4.8,4,4.8,0,0,"cylinder");
        add(light,s*5.6,-1.05,-6,4.4,.55,4.4,0,0,"cylinder");
      }
      // Nested turbine with twelve lug bolts.
      add(black,0,6.8,6,8.1,3,8.1,0,90,"cylinder");
      add(amber,0,6.8,7.6,7.8,7.8,1,0,0,"torus");
      add(light,0,6.8,7.85,5.5,5.5,1.1,0,0,"torus");
      add(white,0,6.8,8,2.55,2.55,1.3,0,0,"sphere");
      for(let k=0;k<12;k++)add(graphite,sin(k*PI/6)*3.5,6.8+cos(k*PI/6)*3.5,8.14,.46,.46,.4);
    });
    socket("100",hip,0,3,-3.3,13,5.1,4.6);
    socket("101",hip,0,4.3,3.15,9.6,3.8,2.4);
    socket("110",chest,0,7.4,-4.4,14,10,6);
    socket("111",chest,0,7.4,4.7,12.8,7.8,2.4);
    socket("120",chest,0,12.3,-5.4,17.4,5.6,4.2);
    socket("121",chest,0,12.7,3.5,14.5,3,3.4);
    const head=joint(chest,0,15,0);
    plate(head,add=>{
      add(steel,0,3.8,0,8.5,7.6,7.8);
      add(ivory,0,6.2,0,9,3.9,8.2);
      add(black,0,4.1,3.7,8.9,3.8,2.4);
      add(ivory,0,6.3,4,9.55,1.8,2,-0,-7);
      add(amber,0,7.8,1,1.55,2.8,6.8,0,5);
      add(steel,0,2,3.8,4.8,3,2.7);
      add(red,0,.65,4.5,2.6,1.7,1.5);
      for(const s of [-1,1]) {
        add(light,s*2.05,4.08,5.05,3.15,1,1,8*s);
        add(white,s*2.05,4.1,5.52,2.1,.32,.26,8*s);
        add(ivory,s*3.48,1.87,3.3,1.6,3.7,2.4,-12*s);
        add(red,s*4.52,4.1,.55,2,5,4.5);
        add(amber,s*5,7,.5,.57,6,.7,-8*s);
        add(light,s*5.4,10,.5,.64,.85,.67);
      }
      for(let k=-1;k<=1;k++)add(black,k*.8,1.8,5.2,.36,1.3,.38);
    });

    const legs=[], arms=[], fins=[], jets=[];
    for(const s of [-1,1]) {
      const key=s<0?"0":"2";
      const upper=joint(hip,s*5.5,0,0), lower=joint(upper,0,-12,0), boot=joint(lower,0,-13,0);
      legs.push({upper,lower,boot,s});
      plate(upper,add=>{
        add(black,0,-6,0,5.8,11.2,5.8);
        add(steel,0,-5.7,0,6.6,7,6.6);
        add(ivory,s*2.5,-4.75,1,2.2,7.8,5.7,-6*s);
        add(amber,0,-7.7,3.35,5.6,.88,.64);
        add(graphite,0,-12,0,7.8,7.6,7.8,90,0,"cylinder");
      });
      plate(lower,add=>{
        add(graphite,0,-7,0,6.3,12.4,7.5);
        add(ivory,0,-1,3.5,6.3,6,3.3,0,10);
        add(red,0,-1,5.25,4,2.2,.65);
        add(steel,0,-8,-4.15,4.4,10,3.2);
        add(light,s*3.3,-7.7,3.8,.48,7.2,.76);
        add(amber,0,-12.3,3.6,6.9,.9,1.6);
      });
      plate(boot,add=>{
        add(graphite,0,-1,1.9,8.5,3.2,13.6);
        add(red,0,.55,5.1,8.3,3.7,7.2,0,10);
        add(black,0,-2.4,2.1,8.8,1.18,13.6);
        add(light,0,-1.4,8.75,5.8,.49,.38);
        add(steel,0,-1.4,-2,6.7,3.2,6.7,0,0,"cylinder");
      });
      socket(key+"00",upper,0,-6,2.5,5.6,7.6,3.8);
      socket(key+"01",lower,0,-7.46,2.7,6.6,9.6,4.6);
      const arm=joint(chest,s*12.3,10.3,0), fore=joint(arm,0,-11,0);
      arms.push({arm,fore,s});
      plate(arm,add=>{
        add(black,0,-5.2,0,5,13,5);
        add(steel,0,-10.5,0,6,6.4,6,90,0,"cylinder");
        add(ivory,0,.8,0,10,7.9,11);
        add(red,0,3.55,0,10.8,3.2,11.5,-9*s);
        add(amber,s*4.9,.7,0,1.2,5.2,11.4);
        add(graphite,0,.4,5.55,7,2,1.1);
        for(let i=-1;i<=1;i++)add(light,i*1.9,.5,6.18,1.1,.56,.27,-18*s);
      });
      plate(fore,add=>{
        add(steel,0,-4.6,0,6,10,7);
        add(ivory,s*2.4,-4.5,0,2,10,8);
        add(red,0,-8.7,0,7.5,2.8,8.4);
        add(black,0,-11.6,0,5.8,4.2,6.9);
        for(let j=-1;j<=1;j++)add(steel,j*1.8,-12.4,2.6,1.55,3.2,2.4);
        add(graphite,-s*2.65,-11.1,2,2.7,3.6,3,15*s);
      });
      socket(key+"10",arm,0,-5,2.3,5.9,7.9,3);
      socket(key+"11",fore,0,-4.4,2.7,6.3,7.6,3.2);
      const fin=joint(chest,s*6.4,10.2,-6.5);
      fins.push({fin,s});
      plate(fin,add=>{
        add(graphite,0,9.5,0,6.3,21,4.6);
        add(red,0,19.5,0,7,4.5,5);
        add(amber,s*3,9,0,1.13,21,5.7);
        add(light,0,17.3,2.6,5.8,.7,.6);
      });
      socket(key+"20",fin,0,9.5,2.4,5.3,14.6,2.8);
      socket(key+"21",arm,0,2.6,-1.15,9.7,3.8,10.5,-s*.16);
      for(const [mount,x,y,z] of [[boot,0,-3,-2],[chest,5.6*s,-1.4,-6]]) {
        const jet=joint(mount,x,y,z);
        jets.push(jet);
        plate(jet,add=>{
          add(light,0,-5,0,4.35,10,4.35,0,180,"cone");
          add(white,0,-2.8,0,4.65,6.2,4.65,0,180,"cone");
          add(amber,0,-.35,0,5.5,5.5,.88,0,90,"torus");
        });
      }
    }

    // Articulated landmarks above define the final local poses. During assembly,
    // convert them back into the building's space, so chunks never jump parents.
    const worldPos=new K.Vector3(), baseQ=root.quaternion.clone().invert(), q=root.quaternion.clone();
    const inverseRoot=root.matrix.clone(), tmpScale=new K.Vector3();
    const fragments=panels.pieces.map(({node,center,size,ix,iy,iz})=>{
      const {target,span}=sockets.get(""+ix+iy+iz);
      root.add(node);
      // Thin roof edges should remain trim, not stretch to fill a whole limb.
      const end=span.map((v,i)=>scale*Math.min(4,v/Math.max(.1,size[i]))), origin=node.quaternion.clone();
      return {node,center,end,origin,target,side:ix-1,level:iy-1,face:iz*2-1,delay:(ix===1?0:.45)+.23*iy+.22*iz};
    });
    const rings=[];
    for(let i=0;i<3;i++) {
      const ring=joint(root,0,2.45+i*.4,0);
      rings.push(ring);
      plate(ring,add=>add(i===1?amber:light,0,0,0,2,2,.16,0,90,"torus")).name="DreamFlightShockwave";
    }
    function update(t) {
      const open=ease(1.45,3.95,t), wake=ease(2.95,6.85,t);
      const flex=ease(6.4,8.2,t), charge=ease(9.1,10.75,t), thrust=ease(10.8,11.64,t);
      const squat=charge*(1-thrust), up=Math.max(0,t-11.12);
      const rise=16*up*up+3.1*up*up*up;
      const lift=3.7+2.2*sin(PI*flex)+.54*sin(t*2.8);
      rig.visible=wake>0;
      rig.scale.setScalar(scale*Math.max(.01,wake));
      rig.position.set(0,rise+scale*(lift+28*(1-wake)),-up*up*6);
      rig.rotation.y=(1-flex)*.28-.22*ease(8.3,9.2,t)+.37*thrust;
      hip.position.y=28-4*squat;
      chest.rotation.x=.19*squat-.12*thrust;
      head.rotation.y=-.33+.46*flex+.34*sin(t*.85);
      head.rotation.x=-.36*(1-flex)+.2*squat-.33*thrust;
      for(const {upper,lower,boot,s} of legs) {
        upper.rotation.z=s*(.17+.31*(1-flex));
        upper.rotation.x=-.12-.55*squat+(s<0?-.43:.25)*thrust;
        lower.rotation.x=.21+1.08*squat+.38*thrust;
        boot.rotation.set(-upper.rotation.x-lower.rotation.x+.39*thrust,s*.16,-upper.rotation.z);
      }
      for(const {arm,fore,s} of arms) {
        arm.rotation.z=s*(.16+1.1*(1-flex)+.44*squat+.16*thrust);
        arm.rotation.x=.17+.51*squat+(s>0?3.16:.12)*thrust;
        fore.rotation.x=-.49-.71*squat+.41*thrust;
        fore.rotation.y=-s*.14;
      }
      for(const {fin,s} of fins)fin.rotation.z=-s*(.27+.59*flex+.51*squat-.59*thrust);
      for(const [i,j] of jets.entries()) {
        j.visible=t>9.48;
        j.scale.y=(.02+.32*charge+1.75*thrust)*(.9+.12*sin(38*t+i));
      }
      for(const [i,r] of rings.entries()){
        const at=t-.17*i;
        const f=at<8?phase(.6,4.4,at):phase(10.36,12.85,at);
        r.visible=f>0 && f<1;
        r.position.y=scale*(2.45+i*.4);
        const radius=at<8 ? .52*Math.hypot(width,depth)*(1-f)+.05 : 47*scale*f+.1;
        r.scale.set(radius,.15+.35*sin(PI*f),radius);
      }
      rig.updateWorldMatrix(true,true);
      inverseRoot.copy(root.matrixWorld).invert();
      for(const {node,center,end,origin,target,side,level,face,delay} of fragments) {
        const k=ease(3.32+delay,6.84+delay,t), fan=open*(1-k);
        target.matrixWorld.decompose(worldPos,q,tmpScale);
        worldPos.applyMatrix4(inverseRoot);
        node.position.set(mix(center[0],worldPos.x,k)+side*fan*scale*8.5,
          mix(center[1]+height/2,worldPos.y,k)+scale*(fan*(16+level*3)+sin(k*PI)*5),
          mix(center[2],worldPos.z,k)+face*fan*scale*6.4);
        q.premultiply(baseQ);
        node.quaternion.copy(origin).slerp(q,k);
        node.rotateZ(-side*.31*fan);
        node.rotateY(face*side*.37*fan);
        node.scale.set(mix(1,end[0],k),mix(1,end[1],k),mix(1,end[2],k));
      }
      return rise;
    }
    function dispose() {
      root.removeFromParent();
      panels.dispose();
      release();
    }
    return {root,scale,panels,update,dispose};
  }
  window.__dreamMech={build};
})();
