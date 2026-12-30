// Only the rescue room builds the incident scene and binds controls.
window.initRescue = function initRescue() {
  if (document.body.classList.contains("rescuing")) return;
  document.body.classList.add("rescuing");
  const style=document.createElement("style");
  style.textContent=`
  body.rescuing :is(#campusLive .bar button[id$="-live"],#car-look-section,#team-fab,#campus-hp,#walkHeader,#walkExit,#walkPanel,#weaponDial,#lookDot,#tools,#tourBox:not(.map-expanded)){display:none!important}
  #incident{position:fixed;inset:0;pointer-events:none;z-index:15;color:#fff;font:650 15px/1.6 system-ui;text-shadow:0 2px 5px #10131c}
  #incident header,#incident footer,#incident aside,#incident article{position:absolute;background:linear-gradient(120deg,#111e2bf5,#142135c9);padding:12px 22px;border-radius:6px}
  #incident header,#incident footer,#incident article{left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap}
  #incident header{top:16px;border-top:3px solid #ff854e}
  #incident b{font:800 22px/1.2 system-ui;color:#ffc186}
  #incident footer{bottom:5%;font-size:17px;border-left:3px solid #ff983c}
  #incident article{top:25%;padding:20px 36px;border-top:4px solid #ff7436;background:#101c2ef2}
  #incident article b{font-size:32px;letter-spacing:.08em}
  #incident aside{bottom:5%;right:2%;font-variant-numeric:tabular-nums;color:#a6e8ff}
  #incident aside{right:3vw;bottom:6vh;width:clamp(220px,18vw,352px);padding:16px 20px;color:white;transform:skewX(-4deg);background:linear-gradient(100deg,transparent,#0a1928ad 40%,#0a1928dc);border-radius:0;border-right:4px solid #75ddff;font-size:clamp(15px,1.1vw,21px)}
  #incident aside section{display:flex;align-items:center;justify-content:space-between;line-height:1.18}
  #incident aside strong{font:900 clamp(46px,4.2vw,80px)/1 Arial;color:#89e3ff;letter-spacing:-.04em}
  #incident aside label{display:flex;justify-content:space-between;margin-top:7px}
  #incident aside em{display:block;height:8px;background:#06162499;margin-top:3px}
  #incident aside u{display:block;height:100%;background:currentColor;transition:width .15s linear}
  #incident aside em:first-of-type{height:12px;mask:repeating-linear-gradient(to right,black 0 calc(5% - 2px),transparent calc(5% - 2px) 5%)}
  @media(max-width:1150px){#incident footer{bottom:1%;font-size:14px;padding:6px 12px}#incident aside{bottom:10%;transform:scale(.84);transform-origin:right bottom}}
  #incident.inCab footer{bottom:26%;font-size:15px;padding:8px 16px}
  #incident.inCab aside{transform:scale(.8);transform-origin:right bottom;right:1%}
  #incident i{position:absolute;left:50%;top:35%;transform:translate(-50%,-50%);width:16px;height:16px;border-radius:50%;border:2px solid white;box-shadow:0 0 4px #132536}
  #incident small{color:#c2d2df;font-size:13px}
  #incident span{position:absolute;top:0;left:0;font-size:13px;padding:2px 8px;background:#101a2edb;border-bottom:2px solid currentColor;border-radius:4px}
  `;
  const hud=document.createElement("div");
  hud.id="incident"; hud.hidden=true;
  hud.innerHTML="<header></header><article></article><aside></aside><footer></footer><i></i>";
  document.head.append(style);document.body.append(hud);
  const [top,card,meters,hint,dot]=hud.children;
  const send=(...args)=>window.__campusNet.rescue(...args);
  const world=()=>window.__campusWorld;
  let me,layout,s,art,scene,holding=false,next=0,choice,notice=0,restart=0;
  const active=()=>s?.phase==="active";
  const driving=()=>me && s?.driver===me;
  const blocked=()=>window.__campusModeOpen || document.querySelector("#cover,#name-prompt,dialog[open],#liveCard:not([hidden]),#tourBox.map-expanded") ||
    document.activeElement?.matches("input,textarea,select,[contenteditable=true]");
  const ranges=[19,17,15,12,10],patterns=["直流","窄雾","中雾","扩散","宽雾"];
  let fan=0,lastWheel=-Infinity;
  meters.innerHTML=`<section><div></div><strong></strong></section>
    <em><u></u></em><label>氧气 <output></output></label><em><u></u></em>
    <label>热度 <output></output></label><em><u></u></em>`;
  const bars=meters.querySelectorAll("u"),readouts=meters.querySelectorAll("output");
  function drawMeters(){
    if(!s?.team[me])return;
    const [water,air,heat]=s.team[me],tank=driving();
    const type=tank?(body.chase?"消防车<br><small>"+(s.speed<-.05?"R":"D")+"　km/h</small>":"车载水炮<br><small>48 m　持续供水</small>"):patterns[fan]+"　"+ranges[fan]+" m<br><small>水量 % · 滚轮调喷幅</small>";
    if(meters.dataset.type!==type){
      meters.dataset.type=type;meters.querySelector("div").innerHTML=type;
    }
    meters.querySelector("strong").textContent=tank?(body.chase?Math.round(Math.abs(s.speed)*3.6):"∞"):water;
    [tank?100:water,air,heat].forEach((v,i)=>{
      bars[i].style.width=v+"%";
      const color=i===2?(v>70?"#ff5846":"#ffa05f"):v<20?"#ff674f":i?"#8bffcc":"#62daff";
      bars[i].style.color=color;
      if(i){readouts[i-1].textContent=v+"%";readouts[i-1].style.color=color}
    });
  }
  function adjust(step){
    fan=Math.min(4,Math.max(0,fan+step));
    next=0;
    drawMeters();
    dot.style.width=16+fan*15+"px";
    dot.style.height=16+fan*8+"px";
  }
  addEventListener("wheel",e=>{
    if(!active()||driving()||blocked()||e.shiftKey||e.ctrlKey||!e.deltaY)return;
    e.stopImmediatePropagation();e.preventDefault();
    if(performance.now()-lastWheel<75)return;
    lastWheel=performance.now();
    adjust(Math.sign(e.deltaY));
  },{capture:true,passive:false});
  let frameAt=0,lastHud="",lastCard="";
  let refill=false,stream=null,linger=0;
  const roof=3.04,keys=new Set();
  const body={x:34,z:199,yaw:0,wheel:0,roll:0,pitch:0};
  function offset(right,back){
    const c=Math.cos(body.yaw),sn=Math.sin(body.yaw);
    return [body.x+right*c+back*sn,body.z-right*sn+back*c];
  }
  function local(x,z){
    const c=Math.cos(body.yaw),sn=Math.sin(body.yaw);
    return [(x-body.x)*c-(z-body.z)*sn,(x-body.x)*sn+(z-body.z)*c];
  }
  function resetTruck(){
    Object.assign(body,{x:s.truckX,z:s.truck,yaw:s.heading,wheel:s.wheel,pitch:0,roll:0});
  }
  let accel=0,lookAt=0,viewAt=0,resetLook=false;
  body.chase=false;
  addEventListener("mousemove",e=>{
    if(driving()&&(e.movementX||e.movementY))lookAt=performance.now();
  },true);
  const vehicle=window.__rescueVehicle={
    get mounted(){return driving()},
    get chase(){return body.chase},
    toggle(){
      body.chase=!body.chase;
      resetLook=true;
      hud.classList.toggle("inCab",!body.chase);
      drawMeters();
    },
    slide(prev,pos,air,config){
      if(!s||driving()||prev.y>=roof-.02)return;
      let [dx,dz]=local(pos.x,pos.z);
      const rx=1.48+config.radius,rz=3.15+config.radius;
      if(Math.abs(dx)>=rx||Math.abs(dz)>=rz)return;
      if(rx-Math.abs(dx)<rz-Math.abs(dz))dx=dx<0?-rx:rx;
      else dz=dz<0?-rz:rz;
      [pos.x,pos.z]=offset(dx,dz);
    },
    ground(pos,height,floor){
      if(!s||driving()||height<roof)return floor;
      const [x,z]=local(pos.x,pos.z);
      return Math.abs(x)<1.52&&Math.abs(z)<3.18?Math.max(floor,roof):floor;
    },
    view(camera,input){
      if(!driving()){scene?.firstView(camera);return}
      world().getActorRoot().visible=false;
      const now=performance.now(),dt=Math.min(.1,(now-viewAt)/1000);
      viewAt=now;
      if(resetLook){
        input.rotation.set(body.chase?0:-.1,0,0,"YXZ");
        resetLook=false;
      }
      if(body.chase){
        const rot=input.rotation;
        rot.y=Math.atan2(Math.sin(rot.y),Math.cos(rot.y));
        rot.x=Math.min(.22,Math.max(-.73,rot.x));
        if(now-lookAt>1500 && Math.abs(s.speed)>1 && !holding && !blocked()){
          const decay=Math.exp(-dt*2);
          rot.x*=decay;rot.y*=decay;
        }
        const yaw=body.yaw+rot.y;
        const pitch=rot.x-.34;
        const boom=9.5+Math.abs(s.speed)*.14;
        const dx=Math.sin(yaw)*Math.cos(pitch),dz=Math.cos(yaw)*Math.cos(pitch);
        const dy=-Math.sin(pitch);
        const origin=[body.x,2.45,body.z];
        const clearance=world().sightDistance({origin,direction:[dx,dy,dz]},boom+.25);
        const arm=Math.max(4.5,Math.min(boom,clearance-.25));
        camera.position.set(body.x+arm*dx,2.45+arm*dy,body.z+arm*dz);
        camera.rotation.set(pitch,yaw,0,"YXZ");
        camera.updateMatrixWorld();
        return;
      }
      const [x,z]=offset(0,-2.23);
      camera.position.set(x,2.2,z);
      const yaw=Math.atan2(Math.sin(input.rotation.y),Math.cos(input.rotation.y));
      input.rotation.y=Math.max(-1.36,Math.min(1.36,yaw));
      input.rotation.x=Math.max(-1.08,Math.min(.99,input.rotation.x));
      camera.rotation.set(input.rotation.x+body.pitch,input.rotation.y+body.yaw,body.roll,"YXZ");
      camera.updateMatrixWorld();
    }
  };
  const artwork=import("./rescue-art.js");
  // One reusable filtered noise loop, created on the first input gesture.
  let audio,volume;
  function prime(){
    if(!window.AudioContext)return;
    if(!audio){
      audio=new AudioContext();
      const buf=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
      const samples=buf.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
      const noise=audio.createBufferSource(),filter=audio.createBiquadFilter();
      filter.type="bandpass";filter.frequency.value=1450;filter.Q.value=.55;
      volume=audio.createGain();volume.gain.value=0;
      noise.buffer=buf;noise.loop=true;
      noise.connect(filter).connect(volume).connect(audio.destination);
      noise.start();
    }
    if(audio.state==="suspended")audio.resume().catch(()=>{});
  }
  function sound(on){
    if(volume)volume.gain.setTargetAtTime(on ? .24 : 0,audio.currentTime,.045);
  }
  function warp(x,z) {
    window.__rescueWarp?.(x,z);
  }
  addEventListener("rescue-event",({detail:[kind,value,...rest]})=>{
    if(kind==="self"){me=value;s=null;stop();return}
    if(kind==="error" && value==="full"){
      hud.hidden=card.hidden=false;
      card.textContent="小队已满，请刷新页面后选择其他模式";return;
    }
    if(kind==="incident"){
      layout=[value,...rest];
      artwork.then(m=>art=m.buildScene);
      return;
    }
    if(kind!=="rescue" || !layout || !value.team[me])return;
    const previous=s;
    s=value;
    if(!previous||!s.driver||previous.driver!==s.driver||Math.hypot(body.x-s.truckX,body.z-s.truck)>5)resetTruck();
    accel=previous?Math.max(-6,Math.min(3,(s.speed-previous.speed)*10)):0;
    if(previous?.phase==="active"&&!active()){restart=performance.now()+3000;stop()}
    const [,,heat,,recall]=s.team[me];
    if(previous?.driver!==s.driver && (driving()||previous?.driver===me)){
      stop();
      body.chase=false;resetLook=true;
      if(driving())warp(...offset(0,-2));
    }

    hud.classList.toggle("inCab",driving()&&!body.chase);
    if(driving())dot.style.width=dot.style.height="16px";
    else if(previous?.driver===me)adjust(0);

    if(active() && previous?.phase!=="active")warp(...offset(3,1));
    else if(previous?.driver===me && !driving()){
      warp(...offset(2.7,-1.7));
      // Keep the walking camera parallel to the truck on the exit side.
      window.__campusMobKit?.camera.rotation.set(-.18,body.yaw,0,"YXZ");
    }
    else if(recall && previous?.team[me]?.[4]!==recall){warp(...layout[3]);notice=performance.now()+3000}
    hud.hidden=false;
    const rescued=s.victims.filter(v=>v===-1).length;
    const key=[s.left,s.fires.filter(Boolean).length,rescued,Object.keys(s.team).length].join("/");
    if(key!==lastHud)top.innerHTML=`<b>${Math.floor(s.left/60)}:${String(s.left%60).padStart(2,"0")}</b>　火点 ${s.fires.filter(Boolean).length}　获救 ${rescued}/3　<small>小队 ${Object.keys(s.team).length}/6</small>`;
    lastHud=key;
    drawMeters();
    hud.style.boxShadow=heat>15?`inset 0 0 120px rgba(255,65,0,${heat/120})`:"";
    card.hidden=active();
    if(!active()&&lastCard!==s.phase)card.innerHTML=`<small>珠海一中　 /　 田径场器材库</small><br><b>${s.phase==="ready"?"烈焰救援":s.phase==="won"?"救援成功　"+s.grade:"救援超时　D"}</b><p>消防车驶入指定位置，扑灭全部火点<br>破门、架梯，将 3 人背到绿色救护区</p><small>WASD 移动　·　左键喷水　·　滚轮调喷幅　·　F 互动　·　双击 Esc 菜单</small>`;
    lastCard=s.phase;
  });
  function stop(){sound(false);holding=false;keys.clear();next=linger=0;stream=null}
  addEventListener("blur",stop);
  addEventListener("pointerdown",e=>{
    if(e.button===0 && active() && !blocked() && (document.pointerLockElement||e.target.closest?.("#stage"))){holding=true;linger=performance.now()+180;next=0;prime()}
  },true);
  addEventListener("pointerup",e=>{if(!e.button){holding=false;next=0}},true);
  addEventListener("pointercancel",stop,true);
  addEventListener("visibilitychange",stop);
  addEventListener("keyup",e=>{if(keys.delete(e.code))next=0},true);
  addEventListener("keydown",e=>{
    if(!s || blocked())return;
    if(e.code==="KeyF"&&!active()){e.preventDefault();e.stopImmediatePropagation();return}
    if(!driving() && active() && ["BracketLeft","BracketRight"].includes(e.code)){
      adjust(e.code==="BracketLeft"?-1:1);
    }else if(driving() && ["KeyW","KeyA","KeyS","KeyD","Space"].includes(e.code)){
      if(!e.repeat){keys.add(e.code);next=0}
    }else if(e.code==="KeyG" && !active()){
      if(!e.repeat){prime();send("start");window.__campusDesktop?.capture()}
    }else if(e.code==="KeyR" && refill && active()){
      if(!e.repeat)send("refill");
    }else if(e.code==="KeyF" && active()){
      if(choice && !e.repeat)send(...choice);
    }else if(!["KeyJ","KeyQ","KeyB","KeyR","KeyE"].includes(e.code))return;
    e.preventDefault();e.stopImmediatePropagation();
  },true);
  const tags=[];
  function mark(index,point,y,text,color){
    let tag=tags[index];
    if(!tag){tag=document.createElement("span");hud.append(tag);tags[index]=tag}
    if(!text){if(!tag.hidden)tag.hidden=true;return}
    const q=world().project(point[0],y,point[1]);
    tag.hidden=!text||!q?.visible||q.x<50||q.x>innerWidth-50||q.y<100||q.y>innerHeight-100;
    if(!tag.hidden){
      if(tag.textContent!==text)tag.textContent=text;
      tag.style.color=color;
      tag.style.transform=`translate(${Math.round(q.x)}px,${Math.round(q.y)}px) translate(-50%,-100%)`;
    }
  }
  function frame(now){
    requestAnimationFrame(frame);
    const elapsed=now-frameAt;
    if(document.hidden||(!active()&&elapsed<50))return;
    if(!document.hasFocus()&&!holding&&!keys.size&&elapsed<100)return;
    frameAt=now;
    const w=world(),p=w?.getPlayer()?.position;
    if(!art||!p||!s||!w.isWalking())return;
    if(!scene){scene=art(window.__campusMobKit,layout);window.__campusHands?.select("empty")}
    const [fires,gates,seats,safe,x,park]=layout,truck=[s.truckX,s.truck];
    const dist=([a,b])=>Math.hypot(p[0]-a,p[2]-b);
    const carrying=s.victims.includes(me);
    if((holding||keys.size)&&blocked())stop();
    const k=1-Math.exp(-elapsed/93);
    body.x+=(s.truckX-body.x)*k;body.z+=(s.truck-body.z)*k;
    body.yaw+=(s.heading-body.yaw)*k;body.wheel+=(s.wheel-body.wheel)*k;
    body.pitch+=(accel*.003-body.pitch)*k*.65;
    body.roll+=(Math.max(-.035,Math.min(.035,s.speed*s.speed*s.wheel*.002))-body.roll)*k*.6;
    if(driving()){
      const [sx,sz]=offset(0,-2);
      if(Math.hypot(p[0]-sx,p[2]-sz)>.08)window.__rescueSeat(sx,sz);
    }else if(p[1]<roof-.02){
      const [dx,dz]=local(p[0],p[2]);
      if(Math.abs(dx)<1.6 && Math.abs(dz)<3.23)
        window.__rescueWarp(...offset(dx<0?-1.95:1.95,dz),true);
    }
    let closest=Infinity,tip="";
    choice=null;
    function offer(action,i,pt,label,range=3.85){
      const d=dist(pt);
      if(d<range && d<closest){choice=[action,i];closest=d;tip="F　"+label}
    }
    const show=active()&&!driving();
    mark(12,[x,park],2.7,driving()&&!s.arrived?"出勤点 "+Math.round(Math.hypot(x-body.x,park-body.z))+" m":"","#ffd77e");
    mark(0,truck,3.3,show&&!carrying?(s.driver?"消防车 · 补给":"消防车 · 水炮"):"","#90dcff");
    mark(1,safe,1.7,show?"✚ 救护区":"","#75ffbd");
    const mounted=driving(),reticle=mounted&&body.chase ? .27 : mounted||w.firstPerson ? .5 : .35;
    const sy=innerHeight*reticle;
    dot.style.top=reticle*100+"%";
    const canSpray=active()&&!carrying&&(mounted||s.team[me][0]>0);
    fires.forEach((pt,i)=>{
      const power=s.fires[i];
      mark(i+2,pt,1.85+power*.032,active()&&power&&dist(pt)<(mounted?48:19)?"火势 "+power:"","#ffac76");
    });
    refill=show&&!carrying&&dist(truck)<4.9;
    if(refill)offer(s.driver?"refill":"truck",0,truck,s.driver?"补给":"登车　·　R 补水补氧",4.9);
    seats.forEach((pt,i)=>{
      const gate=i<2&&!s.gates[i],label=gate?(i?"架设云梯":"破门"):"背起伤员";
      const available=!s.victims[i]&&!s.fires[i]&&!carrying;
      mark(i+9,gate?gates[i]:pt,i===1&&gate?4.7:2.3,show&&available?label:"","#ffe489");
      if(available)offer(gate?"gate":"carry",i,gate?gates[i]:pt,label);
    });
    if(carrying)offer("deliver",0,safe,"安置伤员");
    if(driving()){
      choice=["exit"];
      tip=(s.arrived?"已到场":"距出勤点 "+Math.round(Math.hypot(x-body.x,park-body.z))+" m")+"　·　W/S 前进倒车　A/D 转向　空格刹车　C 视角　F 下车";
    }
    else if(!tip){
      if(carrying)tip="背负伤员　·　前往绿色救护区 "+Math.ceil(dist(safe))+" m";
      else if(!s.arrived)tip="前往消防车 "+Math.ceil(dist(truck))+" m　·　F 登车";
      else if(!s.team[me][0])tip="水量耗尽　·　返回消防车补水";
      else tip="抬高枪口可喷得更远　·　按住左键喷水";
    }
    if(carrying && !choice){
      const ray=w.aimRay(innerWidth*.5,innerHeight*.5);
      if(ray){
        const [dx,,dz]=ray.direction;
        const angle=Math.atan2(safe[0]-p[0],p[2]-safe[1])-Math.atan2(dx,-dz);
        const arrow="↑↗→↘↓↙←↖"[(Math.round(angle*4/Math.PI)+8)%8];
        tip=arrow+"　"+tip;
      }
    }

    if(now<notice)tip="高温撤离　·　救援时间扣除 10 秒";
    if(!active())tip=s.phase==="ready"?"G　接警出发":now<restart?"正在整备…":"G　再次出勤";
    if(hint.textContent!==tip)hint.textContent=tip;
    dot.hidden=!active()||carrying;

    const last=stream;
    stream=null;
    if(canSpray && (holding||now<linger)){
      const ray=w.aimRay(innerWidth/2,sy);
      const muzzle=mounted?offset(.65,-3.32):null;
        const start=mounted?[muzzle[0],1.98,muzzle[1]]:[p[0],p[1]+1,p[2]];
      const reach=mounted?46:ranges[fan]-.5;
      const delta=mounted&&body.chase?ray.direction.map(v=>v*reach):
          ray.direction.map((v,i)=>ray.origin[i]+v*reach-start[i]);
      // Free spray follows the barrel pitch until the ground or effective range.
      const horizontal=Math.max(.001,Math.hypot(delta[0],delta[2]));
      const speed=mounted?31:[18,17,16,15,14][fan];
      const vy=speed*delta[1]/horizontal;
      const ground=(vy+Math.sqrt(vy*vy+19.62*Math.max(0,start[1]-.28)))/9.81;
      const time=Math.min(ground,reach/Math.hypot(speed,vy));
      const k=time*speed/horizontal;
      stream=[start[0]+delta[0]*k,start[1]+vy*time-4.905*time*time,start[2]+delta[2]*k];
      stream=stream.map(v=>+v.toFixed(2));
    }
    if(!!last!==!!stream)sound(!!stream);
    if(active() && (now>=next||!!last!==!!stream)){
      next=now+120;
      if(mounted)send("drive",+keys.has("KeyW")-keys.has("KeyS"),
        +keys.has("KeyA")-keys.has("KeyD"),keys.has("Space"));
      if(stream)send("spray",-2,...stream,mounted?0:fan);
      else if(last||s.team[me][3]!==-1)send("spray",-1);
    }
    scene(s,now,me,stream,mounted?0:fan,body);
    window.__campusRequestRender?.();
  }
  requestAnimationFrame(frame);
};
