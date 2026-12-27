// A local, on-demand model viewer. No live scene objects or uploaded images.
(() => {
  "use strict";
  const width=640,height=400;
  const views=[["正面",0],["斜侧",43],["背面",180]];
  const rad=Math.PI/180;

  function stage(kit) {
    // Opaque studio backdrop, separate from both the model and the game world.
    const geo=new kit.BufferGeo();
    geo.setAttribute("position",new kit.F32([-1,-1,0,3,-1,0,-1,3,0],3));
    const mat=new kit.Shader({
      depthWrite:false,depthTest:false,
      vertexShader:`
        varying vec2 p;
        void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}`,
      fragmentShader:`
        varying vec2 p;
        void main(){
          vec2 q=p*vec2(1.6,1.);
          float halo=exp(-1.15*dot(q,q));
          vec3 c=mix(vec3(.004,.012,.028),vec3(.034,.105,.16),halo);
          vec2 dotPos=fract(q*6.+.5)-.5;
          c+=vec3(.023,.044,.057)*(1.-smoothstep(.018,.06,length(dotPos)))*(.95-halo*.78);
          float r=length(vec2(q.x,(q.y+.78)*5.));
          c+=vec3(.012,.068,.080)*exp(-1.45*r*r);
          c+=vec3(.048,.21,.18)*exp(-118.*abs(r-.79));
          c+=vec3(.015,.06,.067)*exp(-64.*abs(r-.9));
          c*=1.-.6*exp(-8.*r*r);
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`
    });
    const plane=new kit.Mesh(geo,mat);
    plane.frustumCulled=false;
    plane.renderOrder=-1;
    return plane;
  }

  // Fit all vertices in the camera's local axes, including offset and glass parts.
  function frameModel(kit,model,angle) {
    const camera=new kit.PerspectiveCamera(34,width/height,.001,500);
    const theta=angle*rad, tilt=(angle>0 && angle<90 ? 19 : 7)*rad;
    camera.position.set(Math.sin(theta)*Math.cos(tilt),Math.sin(tilt),Math.cos(theta)*Math.cos(tilt));
    camera.lookAt(0,0,0);
    const inverse=camera.quaternion.clone().invert();
    const p=new kit.Vector3(), low=new kit.Vector3(Infinity,Infinity,Infinity);
    const high=new kit.Vector3(-Infinity,-Infinity,-Infinity);
    model.traverse(node=>{
      const a=node.geometry.attributes.position;
      for(let i=0;i<a.count;i++) {
        p.fromBufferAttribute(a,i).applyQuaternion(model.quaternion).applyQuaternion(inverse);
        low.min(p);
        high.max(p);
      }
    });
    const extent=high.clone().sub(low);
    const center=low.add(high).multiplyScalar(.5);
    const half=Math.max(extent.x/camera.aspect,extent.y)*.5;
    center.z=high.z+half/(.81*Math.tan(camera.fov*rad*.5));
    camera.position.copy(center.applyQuaternion(camera.quaternion));
    return camera;
  }

  function draw(canvas,item,angle,time) {
    const kit=window.__campusMobKit;
    const renderer=window.__campusWorld?.dreamCaptureSource?.()?.renderer;
    if(!kit || !renderer || renderer.getContext().isContextLost())return false;
    const target=renderer.getRenderTarget(), face=renderer.getActiveCubeFace(), mip=renderer.getActiveMipmapLevel();
    const shadow=renderer.shadowMap, auto=shadow.autoUpdate, needs=shadow.needsUpdate;
    const scene=new kit.Scene(), rt=new kit.RenderTarget(width,height,{colorSpace:kit.SRGB});
    const pixels=new Uint8Array(width*height*4);
    try {
      // The normalized span is just a camera scale. Flight bodies have no authored height.
      const {mesh,pose}=item.kind==="flight" ? window.__dreamModel.build(kit,{...item,fit:"span",height:5}) :
        item.kind==="poop" ? {mesh:window.__dreamProps.sculpture(kit,item.height,item.color)} :
        window.__dreamModel.build(kit,item);
      pose?.(time);
      mesh.name="DreamProp-"+item.id;
      // The camera buttons refer to the sculpture, independent of room heading.
      scene.add(mesh);
      scene.add(stage(kit));
      const camera=frameModel(kit,mesh,angle);
      shadow.autoUpdate=shadow.needsUpdate=false;
      renderer.setRenderTarget(rt);
      renderer.clear();
      renderer.render(scene,camera);
      renderer.readRenderTargetPixels(rt,0,0,width,height,pixels);
    } finally {
      shadow.autoUpdate=auto;
      shadow.needsUpdate=needs;
      renderer.setRenderTarget(target,face,mip);
      rt.dispose();
      scene.traverse(node=>{
        if(!node.isMesh)return;
        node.geometry.dispose();
        node.material.dispose();
      });
    }
    const ctx=canvas.getContext("2d",{alpha:false});
    const image=ctx.createImageData(width,height), stride=width*4;
    for(let i=0;i<height;i++)image.data.set(pixels.subarray(i*stride,(i+1)*stride),(height-i-1)*stride);
    ctx.putImageData(image,0,0);
    return true;
  }

  function element(tag,text) {
    const node=document.createElement(tag);
    if(text!=null)node.textContent=text;
    return node;
  }
  function button(text,action) {
    const b=element("button",text);
    b.type="button";
    b.onclick=action;
    return b;
  }
  function mount(host,items) {
    const css=element("style",`
      #extModels{margin:12px 0;border:1px solid var(--rim);border-radius:12px;overflow:hidden;background:#0e2333}
      #extModels header,#extModels footer,#extModels [role=group]{display:flex;align-items:center;gap:6px}
      #extModels header,#extModels footer{padding:8px 10px;justify-content:space-between;flex-wrap:wrap}
      #extModels header strong{font-size:13px;min-width:0;flex:1 1 100px;line-height:1.35}
      #extModels small,#extModels [role=group] span{color:var(--sub);letter-spacing:normal;font:500 12px/1.5 system-ui}
      #extModels canvas{position:static;display:block;width:100%;height:auto;aspect-ratio:8/5;pointer-events:none}
      #extModels [role=group]{font-variant-numeric:tabular-nums}
      #extEditor #extModels button{padding:4px 7px;font-size:12px;min-width:27px}
      #extEditor #extModels header button{font-size:16px;line-height:1.05}
      #extEditor #extModels button[aria-pressed=true]{background:#216059;color:#c1fff2;border-color:#87f3d887}
      #extModels label{display:flex;align-items:center;gap:10px;padding:4px 12px 12px;font-size:12px}
      #extModels input[type=range]{flex:1;min-width:0;accent-color:var(--mint)}
      #extModels output{display:block;padding:12px;color:var(--sub);font-size:12px}
    `);
    const header=element("header"), title=element("strong"), nav=element("div"), counter=element("span");
    const canvas=element("canvas"), foot=element("footer"), stats=element("small"), controls=element("div");
    const note=element("output","暂时无法绘制造型，可继续检查草稿和发布。");
    let index=0, view=items[0].kind==="flight" ? 1 : 0;
    canvas.width=width;
    canvas.height=height;
    canvas.setAttribute("role","img");
    nav.setAttribute("role","group");
    controls.setAttribute("role","group");
    nav.setAttribute("aria-label","切换造物");
    controls.setAttribute("aria-label","切换预览视角");
    const previous=button("‹",()=>switchItem(-1)), next=button("›",()=>switchItem(1));
    previous.setAttribute("aria-label","上一件造物");
    next.setAttribute("aria-label","下一件造物");
    nav.append(previous,counter,next);
    nav.hidden=items.length<2;
    header.append(title,nav);
    const buttons=views.map(([label],i)=>button(label,()=>{
      if(i!==view || canvas.hidden) {
        view=i;
        render();
      }
    }));
    controls.append(...buttons);
    foot.append(stats,controls);
    const timeline=element("label"),scrub=element("input"),stamp=element("small");
    scrub.type="range";scrub.min=0;scrub.max=1000;scrub.value=0;
    scrub.setAttribute("aria-label","预览动作进度");
    scrub.oninput=()=>render();
    timeline.append("动作预览",scrub,stamp);
    host.replaceChildren(css,header,canvas,note,foot,timeline);
    function switchItem(step) {
      index=(index+step+items.length)%items.length;
      scrub.value=0;
      if(items[index].kind==="flight")view=1;
      render();
    }
    function render() {
      const item=items[index];
      const flight=item.kind==="flight";
      const label=flight ? item.buildingName+" · "+item.name : item.name || item.id;
      title.textContent="造型预览 · "+label;
      stats.textContent=(flight ? "自定义机甲" : "高 "+item.height+" 米")+" · "+(item.kind==="poop" ?
        "便便 · "+(item.color || "默认棕色") : window.__dreamModel.cost(item.parts,flight)+" 个部件");
      counter.textContent=(index+1)+" / "+items.length;
      buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===view)));
      canvas.setAttribute("aria-label",label+" · "+views[view][0]+"预览");
      try {
        timeline.hidden=!item.animation;
        const clip=item.animation, delay=clip?.delay??0;
        const seconds=clip ? window.__dreamModel.duration(clip)+delay : 0;
        const time=seconds*Number(scrub.value)/1000;
        const beat=clip?.bpm ? " · "+((time-delay)*clip.bpm/60).toFixed(1)+" 拍" : "";
        stamp.textContent=time.toFixed(2)+" / "+Number(seconds.toFixed(2))+" 秒"+(time<delay?" · 等待":beat);
        if(clip)stats.textContent+=" · "+window.__dreamModel.timing(clip);
        canvas.hidden=!draw(canvas,item,flight && view===1 ? 62 : views[view][1],time);
      } catch {
        canvas.hidden=true;
      }
      note.hidden=!canvas.hidden;
    }
    render();
  }
  function show(array) {
    const host=document.getElementById("extModels");
    if(!host)return;
    host.hidden=true;
    host.replaceChildren();
    try {
      const items=array?.filter(item=>item?.kind==="poop" ?
        window.__dreamProps?.sculpture && Number.isInteger(item.height) && item.height>=1 && item.height<=12 :
        item?.kind==="flight" ? window.__dreamModel?.cost(item.parts,true) :
        item?.kind==="model" && Number.isFinite(item.height) &&
        item.height>=.2 && item.height<=40 && window.__dreamModel?.cost(item.parts));
      if(!items?.length)return;
      mount(host,items);
      host.hidden=false;
      return items[0];
    } catch {
      host.replaceChildren();
    }
  }
  window.__dreamPreview={show};
})();
