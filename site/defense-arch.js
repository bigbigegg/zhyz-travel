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
  const walls=config.barriers.map(([pos,max,kind])=>{
    const root=new Group();
    root.position.fromArray(pos);root.rotation.y=config.wallYaw;base.add(root);
    const pieces=[];
    // Losing one third of durability tears away a distinct layer.
    for(let row=0;row<3;row++){
      const layer=model("tower-wall-"+kind+row,(part,box,oval,face)=>{
        if(kind==="bags"){
          for(let j=0;j<4;j++){
            const x=(j-1.5)*.62+(row%2?.054:-.026);
            const y=.154+.277*row;
            oval(x,y,0,.357,.195,.379,[0x99865e,0x807451,0x716749][(j+row)%3],.05*Math.sin(j+row),9);
            for(const side of [-1,1])box(x+.023,y,side*.354,.32,.018,.017,0xc1ac7d);
          }
        }else if(kind==="timber"){
          const y=.19+row*.32;
          box(0,y,0,2.53,.295,.52,[0x835231,0xac7948,0x946340][row],.023);
          for(const x of [-1.03,0,1.03]){
            box(x,y,0,.102,.331,.566,slate);
            for(const side of [-1,1])part(x,y,side*.288,.05,.036,.05,alloy,6,1,true);
          }
          for(let i=0;i<7;i++)for(const side of [-1,1])
            box(.8*Math.sin(i*13+row),y+.1*Math.cos(3*i),side*.262,.18+.04*i,.013,.008,0x66381f);
        }else{
          const y=.19+.34*row,w=[.43,.29,.21][row],h=[.29,.21,.21][row];
          part(0,y,0,2.54,.35,w*2,0x919794,4,h/w);
          if(row===2)for(const side of [-1,1]){
            const z=side*.216;
            box(0,y,z,2.45,.22,.018,dark);
            for(let i=0;i<7;i++){
              const x=i*.33-1.16;
              const a=[x,y-.104,z*1.06],b=[x+.15,y-.104,z*1.06],
                c=[x+.27,y+.104,z*1.06],d=[x+.12,y+.104,z*1.06];
              face(a,b,c,yellow);face(a,c,d,yellow);
            }
          }
          if(!row)for(const side of [-1,1])part(side*.94,.435,0,.041,.73,.041,0x633e2b,7);
        }
      });
      pieces.push(layer);root.add(layer);
    }
    return {root,pieces,max,kind,pos,until:0};
  });
  function damage(i,hp,animate){
    const w=walls[i];
    w.root.visible=hp>0;
    w.pieces.forEach((mesh,row)=>mesh.visible=hp>w.max*row/3);
    if(!animate)return;
    w.until=performance.now()+160;
    const color=w.kind==="bags"?0x99865e:w.kind==="timber"?0x835231:steel;
    for(let j=0;j<(hp?3:12);j++){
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
    for(const g of stations){
      g.root.visible=near;
      g.receiver.position.z=.24-.075*Math.max(0,(g.kick-now)/87);
    }
    for(const w of walls)w.root.rotation.x=.043*Math.max(0,(w.until-now)/160);
  }
  return {camera,damage,shot,frame};
};
