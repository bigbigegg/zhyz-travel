// Shared geometry and equipment shader. No texture downloads or extra render loop.
window.createArchDefense=function(kit,config,{base,model,add,beam,bloom,muzzleFlash}){
  const {Group,Vector3}=kit;
  const dark=0x171d22,steel=0x798691,slate=0x293742,alloy=0x9da9b3,brass=0xc49453,
    yellow=0xffbb42,ice=0x55ffe0,black=0x070a0e,paint=0x43564f;
  const stations=config.posts.map((pos,index)=>{
    const root=new Group(),pivot=new Group();
    base.add(root);root.position.fromArray(pos);
    const mount=model("tower-emplacement",(part,box)=>{
      part(0,.07,0,1.67,.14,1.67,dark,12,.93);
      part(0,.19,0,1.33,.17,1.33,paint,12,.71);
      for(let i=0;i<12;i++){
        const a=Math.PI*i/6;
        part(.702*Math.cos(a),.145,.702*Math.sin(a),.063,.035,.063,alloy,6);
      }
      part(0,.8,0,.39,1.1,.39,slate,12,.82);
      for(const y of [.36,.45,1.1,1.18])part(0,y,0,.46,.052,.46,y===1.18?yellow:steel,12);
      part(0,1.26,0,.76,.13,.76,dark,12);
      for(const s of [-1,1]){
        box(.26*s,1.41,0,.095,.35,.39,steel);
        box(.47*s,.38,0,.34,.36,.66,paint);
        for(const z of [-.22,.22])box(.47*s,.39,z,.36,.38,.056,slate);
      }
    });
    root.add(mount,pivot);pivot.position.y=config.postHeight-.31;
    const receiver=model("gun-bastion",(part,box,oval,face,ring,hull)=>{
      const tube=(y,z,d,l,c,n=12)=>part(0,y,z,d,l,d,c,n,1,true);
      hull(0,slate,[[-.55,.11,-.105,.078],[-.42,.185,-.14,.135],[.4,.175,-.13,.126],[.61,.12,-.11,.085]]);
      box(0,.136,.063,.266,.035,.76,steel);
      for(let i=0;i<13;i++)box(0,.162,-.27+.047*i,.183,.022,.029,dark,.004);
      tube(0,1.17,.112,1.35,steel);
      tube(0,.82,.201,.58,dark);
      for(let i=0;i<7;i++)tube(0,.64+i*.075,.216,.034,slate);
      tube(0,1.14,.18,.04,brass);
      tube(0,1.79,.142,.25,slate);
      tube(0,1.91,.147,.032,steel);tube(0,1.93,.096,.016,black);
      for(const side of [-1,1]){
        box(side*.214,.015,-.53,.087,.36,.096,dark);
        box(side*.214,.168,-.53,.096,.06,.104,brass);
        box(side*.145,.226,.48,.026,.19,.065,slate);
        box(side*.146,.292,.48,.031,.025,.071,ice);
        for(let j=0;j<6;j++)box(side*.179,.03,-.28+j*.119,.022,.075,.045,black);
        // Sloped armour cheeks with recessed lenses and bolt heads.
        const x=side*.488;
        hull(x,paint,[[.28,.23,-.26,.02],[.36,.24,-.29,.081],[.55,.215,-.28,.225],[.62,.206,-.26,.195]]);
        box(x,-.07,.282,.403,.24,.035,slate);
        box(x,.012,.258,.31,.019,.026,steel);
        for(let i=0;i<4;i++)box(x+side*(.145-i*.054),-.065,.261,.035,.047,.018,i===3?yellow:ice);
        for(const dx of [-.184,.184])part(x+dx,-.152,.252,.033,.032,.033,alloy,6,1,true);
      }
      // Open notch keeps the enemy silhouette and aiming dot unobstructed.
      for(const side of [-1,1])box(.125*side,.316,.48,.065,.022,.065,slate);
      box(0,.16,1.49,.036,.23,.04,dark);
      box(0,.258,1.49,.038,.027,.042,yellow);
      box(.44,-.23,-.04,.34,.46,.5,paint);
      for(const z of [-.18,.095])box(.44,-.23,z,.36,.49,.041,slate);
      for(let i=0;i<8;i++){
        const x=.185+i*.048,y=.04+.068*Math.sin(i*.44);
        part(x,y,-.065,.046,.239,.046,brass,8,1,true);
        part(x,y,-.154,.049,.066,.049,dark,8,1,true);
        part(x,y,.086,.046,.07,.046,0xb96536,8,.22,true);
      }
    });
    receiver.position.y=-.11;
    pivot.add(receiver);
    pivot.rotation.set(.14,index?-.1:.035,0,"YXZ");
    return {root,pivot,receiver,kick:0};
  });
  // One cached mesh per material and damage stage. All straps, face plates,
  // paint, wire and fasteners are baked into that single draw.
  function panel(kind,rows,height){
    return model("tower-arch-"+kind+rows,(part,box,oval,face,ring,hull)=>{
      const bone=0xd8d2b8,rust=0x715338,stone=0x8d9188,drab=0x505643;
      const H=height*rows/3;
      const strip=(x,y,z,w,h,c)=>box(x,y,z,w,h,.018,c,0);
      function slash(x,y,z,w,h,dx,c){
        const a=[x,y,z],b=[x+w,y,z],d=[x+dx,y+h,z],e=[d[0]+w,d[1],z];
        face(a,b,e,c);face(a,e,d,c);
      }
      function bags(row,y,h){
        const count=row%2?5:4;
        for(let i=0;i<count;i++){
          const short=count===5&&(i===0||i===4);
          const x=count===4?(i-1.5)*.64:short?(i===0?-1.11:1.11):(i-2)*.64;
          const fill=[0x96865f,0xa49570,0x837958,0x988961][(i+row*3)%4];
          const w=short?.183:.35;
          const a=y+.5*h+.009*Math.sin(7*i);
          // Flattened cloth section with compressed corners and a pinched seam.
          const fold=(j,z,rise)=>{
            const theta=j*Math.PI/6;
            const puff=v=>Math.sign(v)*Math.pow(Math.abs(v),.53);
            const ripple=.018*Math.sin(j*7+i*13+row+z*20);
            return [x+puff(Math.cos(theta))*w*(1-.18*Math.abs(z)/.42)+ripple*.29,
              a+puff(Math.sin(theta))*h*.535*rise+ripple*rise,z];
          };
          const bands=[[-.412,.08],[-.388,.54],[-.296,.95],[0,1],[.296,.95],[.388,.54],[.412,.08]];
          let prev;
          for(const [z,rise] of bands){
            const loop=Array.from({length:12},(_,j)=>fold(j,z,rise));
            if(prev)for(let j=0;j<12;j++){
              const k=(j+1)%12;
              const shade=.83+.19*Math.sin(j*Math.PI/6)+.06*Math.cos(7*j+i);
              face(prev[j],prev[k],loop[j],fill,shade);face(prev[k],loop[k],loop[j],fill,shade);
            }
            prev=loop;
          }
          for(const side of [-1,1]){
            strip(x,a,side*.411,w*1.65,.035,0xb5a987);
            for(let k=-1;k<=1;k++)strip(x+w*k*.38,a,side*.424,.012,.026,rust);
          }
        }
      }
      if(kind==="bags"||kind==="sand"){
        const step=height/3;
        for(let row=0;row<rows;row++)bags(row,row*step,step);
        if(kind==="sand")for(const x of [-.89,.89]){
          box(x,H/2,0,.102,H+.035,.864,drab);
          for(const side of [-1,1]){
            strip(x,H-.146,side*.442,.132,.104,steel);
            strip(x,H-.146,side*.454,.082,.055,dark);
          }
        }
      }else if(kind==="gabion"){
        // Two earth-filled wire baskets, reinforced frame and canvas lining.
        for(const x of [-.645,.645]){
          box(x,H*.49,0,1.266,H*.98,.91,0x847452,.038);
          box(x,H-.019,0,1.24,.07,.86,0x675538);
          for(let n=0;n<7;n++)oval(x+.47*Math.sin(n*2.3),H,.3*Math.cos(n*4),.16,.055,.11,n%2?0x8f7852:0x574b35,0,6);
          for(const side of [-1,1]){
            const z=side*.46;
            for(let n=-4;n<=4;n++)strip(x+n*.147,H/2,z,.015,H,slate);
            for(let n=0;n<=rows*3;n++)strip(x,n*H/(rows*3),z+side*.01,1.27,.014,steel);
            for(const dx of [-.54,.54])strip(x+dx,H/2,side*.488,.067,H,drab);
            strip(x,H*.55,side*.48,1.28,.092,drab);
            strip(x,H*.55,side*.493,.19,.066,bone);
            box(x,H,side*.44,1.28,.046,.066,steel,0);
          }
        }
      }else{
        const plate=kind==="plate";
        for(const x of [-.97,.97])box(x,.055,0,.39,.11,1.02,dark,.03);
        hull(0,plate?slate:stone,[[-.46,1.25,.055,.19],[-.31,1.29,.033,Math.min(.45,H)],
          [-.24,1.29,.03,H],[.24,1.29,.03,H],[.31,1.29,.033,Math.min(.45,H)],[.46,1.25,.055,.19]]);
        for(const side of [-1,1]){
          for(const x of [-1.104,1.104]){
            box(x,H*.5,side*.31,.17,H,.16,plate?steel:slate,.018);
            for(const y of [.18,H-.089])part(x,y,side*.4,.057,.033,.057,alloy,6,1,true);
            strip(x,H-.18,side*.403,.156,.062,yellow);
          }
          if(rows<2)continue;
          if(plate){
            box(0,H*.64,side*.292,1.928,H*.52,.123,paint,.048);
            for(const x of [-.76,.76]){
              for(let j=0;j<3;j++)strip(x,H*.54+j*.06,side*.357,.254,.025,dark);
              for(let j=0;j<2;j++)strip(x+.2*(x<0?1:-1),H*.53+j*.107,side*.36,.071,.054,j?bone:yellow);
            }
            for(const sign of [-1,1])for(const y of [.49,.66])
              slash(sign<0?-.29:.19,H*y,side*.366,.1,.119,-sign*.24,bone);
          }else{
            box(0,H-.182,side*.285,1.96,.265,.085,slate,.023);
            for(let k=-3;k<=3;k++)slash(k*.25-.123,H-.293,side*.334,.117,.223,.14,yellow);
            for(const x of [-.67,.67])strip(x,.28,side*.332,.35,.079,dark);
          }
        }
        box(0,H+.008,0,2.48,.052,.51,plate?steel:0xb7b9b2,.009);
        if(rows===3)for(const x of [-1.11,1.11]){
          box(x,H+.068,0,.172,.094,.16,dark,.01);
          box(x,H+.13,0,.134,.054,.123,yellow,.008);
        }
      }
    });
  }
  // All soft contact shadows share one transparent draw. The buffer is only
  // rebuilt when a barricade disappears or returns after a boss wave.
  const shadeGeo=new kit.BufferGeo(),shadeMat=new kit.Shader({
    transparent:true,depthWrite:false,side:kit.DoubleSide,
    vertexShader:`attribute vec2 edge; varying vec2 offset;
      void main(){offset=edge;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 offset;
      void main(){
        float r=length(max(abs(offset)-vec2(1.10,.25),vec2(0.)));
        gl_FragColor=vec4(.023,.029,.035,.49*(1.-smoothstep(.03,.62,r)));
      }`
  });
  const shades=new kit.Mesh(shadeGeo,shadeMat);
  shadeMat.forceSinglePass=true;
  const positions=new kit.F32(new Float32Array(config.barriers.length*18),3);
  const edges=new kit.F32(new Float32Array(config.barriers.length*12),2);
  shadeGeo.setAttribute("position",positions);shadeGeo.setAttribute("edge",edges);
  shades.frustumCulled=false;base.add(shades);
  let shadowsDirty=true;
  function syncShadows(){
    let k=0;
    for(const w of walls){
      if(!w.rows)continue;
      const [x,y,z]=w.pos,c=Math.cos(w.root.rotation.y),s=Math.sin(w.root.rotation.y);
      for(const [u,v] of [[-1,-1],[1,-1],[1,1],[1,1],[-1,1],[-1,-1]]){
        const a=1.77*u,b=.93*v;
        positions.setXYZ(k,x+a*c+b*s,y+.021,z-a*s+b*c);
        edges.setXY(k++,a,b);
      }
    }
    shadeGeo.setDrawRange(0,k);
    edges.needsUpdate=positions.needsUpdate=true;
    shadowsDirty=false;
  }
  const walls=config.barriers.map(([pos,max,kind,yaw,height])=>{
    const root=panel(kind,3,height);
    root.position.fromArray(pos);root.rotation.y=yaw;base.add(root);
    return {root,max,kind,pos,height,rows:3,until:0};
  });
  function damage(i,hp,animate,limit=12){
    const w=walls[i],rows=Math.ceil(hp*3/w.max);
    if(w.rows!==rows){
      if(!rows||!w.rows)shadowsDirty=true;
      if(rows)w.root.geometry=panel(w.kind,rows,w.height).geometry;
      w.rows=rows;w.root.visible=rows>0;
    }
    if(!animate)return;
    w.until=performance.now()+160;
    const color=["sand","bags","gabion"].includes(w.kind)?0x99865e:steel;
    for(let j=0;j<Math.min(limit,hp?3:12);j++){
      const chip=model("chips-"+color,(_p,box)=>box(0,0,0,.11,.145,.22,color));
      const [x,y,z]=w.pos;
      add(chip,[x+Math.sin(j*11),y+.69,z],[x+Math.sin(j*9)*1.76,y+1.06,z+Math.cos(j)*1.37],520,.51,"chips");
    }
  }
  const direction=new Vector3(),tip=new Vector3();
  function shot(i,end){
    const g=stations[i];
    g.kick=performance.now()+87;
    direction.fromArray(end).sub(g.root.position);direction.y-=config.postHeight;
    direction.normalize();
    g.pivot.rotation.set(-Math.asin(direction.y),Math.atan2(direction.x,direction.z),0,"YXZ");
    const origin=g.pivot.localToWorld(tip.set(0,-.11,1.94+g.receiver.position.z)).toArray();
    const flame=muzzleFlash(0,3);flame.material=bloom;
    add(flame,origin,origin,66,0,"jet");flame.lookAt(...end);flame.rotateZ(g.kick%6);
    beam(origin,end,"mg",0xffbe5b,.045,74);
  }
  function camera(i,camera){
    const g=stations[i];
    const yaw=Math.atan2(-Math.sin(camera.rotation.y),-Math.cos(camera.rotation.y));
    const heading=Math.max(-1.28,Math.min(1.28,yaw)),pitch=Math.max(-.78,Math.min(.44,camera.rotation.x));
    camera.rotation.set(pitch,heading-Math.PI,0,"YXZ");
    camera.position.copy(g.root.position);camera.position.y+=config.postHeight;
    g.pivot.rotation.set(-pitch,heading,0,"YXZ");
  }
  function frame(now,near){
    shades.visible=near;
    if(shadowsDirty&&near)syncShadows();
    for(const g of stations){
      g.root.visible=near;
      g.receiver.position.z=.24-.075*Math.max(0,(g.kick-now)/87);
    }
    for(const w of walls){
      w.root.visible=near&&w.rows>0;
      if(w.root.visible)w.root.rotation.x=.043*Math.max(0,(w.until-now)/160);
    }
  }
  return {camera,damage,shot,frame,dispose(){shadeGeo.dispose();shadeMat.dispose()}};
};
