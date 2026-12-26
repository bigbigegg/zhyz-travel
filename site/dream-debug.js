// Single-use, owner-only view comparisons. No image or log is sent to the model.
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  let session, job, urls = [];

  function clear() {
    job?.abort();
    job = null;
    for (const url of urls) URL.revokeObjectURL(url);
    urls = [];
    $("extViews").replaceChildren();
    $("extCompare").open = false;
    $("extCompare").hidden = true;
    $("extViewStatus").textContent = "";
  }

  function sync(instance) {
    if (instance === session) return;
    session = instance;
    clear();
  }

  function changed(before=[], after=[]) {
    const original = new Map(before.map(o=>[o.id,o]));
    for (const obj of after) {
      if (JSON.stringify(obj) !== JSON.stringify(original.get(obj.id))) return obj;
      original.delete(obj.id);
    }
    return original.values().next().value;
  }

  function flightFocus(prev, next) {
    if(!window.__dreamFlight?.focus)return;
    const forms=s=>new Map((s.buildingFlights ?? (s.buildingFlight ? [s.buildingFlight] : []))
      .map(f=>[f.building,JSON.stringify(f.appearance??null)]));
    const before=forms(prev), after=forms(next);
    // Ignore elapsed time and reordering. A redesigned craft replays at its site.
    const frames=[...new Set([...before.keys(),...after.keys()])].filter(id=>before.get(id)!==after.get(id))
      .map(id=>window.__dreamFlight.focus(id)).filter(Boolean);
    if(frames.length<2)return frames[0];
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
    for(const {x,y,z,height,half} of frames){
      [x,y+height/2,z].forEach((center,i)=>{
        lo[i]=Math.min(lo[i],center-half[i]);
        hi[i]=Math.max(hi[i],center+half[i]);
      });
    }
    const half=hi.map((v,i)=>(v-lo[i])/2);
    const height=Math.max(4,half[1]*1.6,half[0]*1.28,half[2]*1.28);
    return {x:lo[0]+half[0],y:lo[1]+half[1]-height/2,z:lo[2]+half[2],height,yaw:0,half};
  }

  function focusPoint(prev, next) {
    const flight=flightFocus(prev,next);
    if(flight)return flight;
    const prop = changed(prev.props, next.props);
    if (prop?.kind==="model" && window.__dreamModel?.radius) {
      // Both shots use the new subject's framing (the deleted model on removal).
      // Fit its neighbours first. An oversized predecessor may be cropped, even
      // when it reused the same id. Bound width as well as height for flat models.
      const top=p=>p.y+p.height*(p.motion?.startsWith("float") ? 1.15 : 1);
      const size=(width,height,depth)=>Math.max(height,width*.64,depth*.76);
      const radius=window.__dreamModel.radius(prop);
      let x0=prop.x-radius,x1=prop.x+radius,z0=prop.z-radius,z1=prop.z+radius,y0=prop.y,y1=top(prop);
      const maxSize=2*size(x1-x0,y1-y0,z1-z0);
      for(const p of [...(next.props||[]),...(prev.props||[])]) {
        if(p===prop || p.kind!=="model" || p.height>prop.height*(p.id===prop.id ? 2 : 1.5) ||
           Math.hypot(p.x-prop.x,p.z-prop.z,p.y-prop.y)>prop.height)continue;
        const r=window.__dreamModel.radius(p);
        const left=Math.min(x0,p.x-r), right=Math.max(x1,p.x+r);
        const back=Math.min(z0,p.z-r), front=Math.max(z1,p.z+r);
        const low=Math.min(y0,p.y), high=Math.max(y1,top(p));
        if(size(right-left,high-low,front-back)>maxSize)continue;
        x0=left; x1=right; z0=back; z1=front; y0=low; y1=high;
      }
      const height=size(x1-x0,y1-y0,z1-z0);
      return {x:(x1+x0)/2,y:(y1+y0-height)/2,z:(z1+z0)/2,height,yaw:prop.yaw,
              half:[(x1-x0)/2,(y1-y0)/2,(z1-z0)/2]};
    }
    if (prop) return prop;
    const actor = changed(prev.npcLocations, next.npcLocations);
    if (actor) {
      const height = actor.appearance?.height || 1.8;
      // Clip foreground ceilings above a covered entrance or an indoor NPC.
      const radius = actor.appearance && window.__dreamModel?.radius ?
        window.__dreamModel.radius(actor.appearance) : height*.35;
      return {x:actor.x, y:actor.y, z:actor.z, height, yaw:0, half:[radius,height/2,radius]};
    }
    const deck = changed(prev.terrain, next.terrain);
    if (deck) return {x:deck.x+deck.dx*deck.length/2, y:deck.y, z:deck.z+deck.dz*deck.length/2,
      height:Math.max(deck.length*.55,deck.width*.55,deck.rise,3)};
    const point = next.entry || prev.entry || window.__campusWorld?.getPlayer()?.position;
    if (point) return {x:point[0],y:point[1],z:point[2],height:5};
  }

  function gallery(before, after) {
    const view = $("extViews");
    for (const [index,angle] of ["正面","侧面","俯视"].entries()) {
      for (const [label,images] of [["变更前",before],["变更后",after]]) {
        const pic = document.createElement("img"), box = document.createElement("div");
        pic.src = URL.createObjectURL(images[index]);
        urls.push(pic.src);
        pic.alt = angle + " · " + label;
        box.append(pic.alt,pic);
        view.append(box);
      }
    }
    $("extCompare").hidden = false;
  }

  function counts() {
    const nodes = window.__campusMobKit?.scene.children || [];
    const count = name => nodes.filter(node=>node.visible && node.isMesh && node.name.startsWith(name)).length;
    return {props:count("DreamProp-"), terrain:count("DreamTerrain-")};
  }

  // Read the old world synchronously, then return a callback to read the new world.
  // JPEG encoding and upload run after both views have been rendered offscreen.
  function begin(room, prev, next, socket) {
    if (!session || next.instance !== session || !next.revision || next.revision === prev.revision) return;
    clear();
    const controller = job = new AbortController();
    const enabled = $("extCapture").checked;
    const focus = enabled && focusPoint(prev, next);
    const status = $("extViewStatus");
    const before = enabled && window.__dreamCameras.capture(focus);
    status.textContent = enabled ? "正在生成三视角对照图…" : "本次未拍摄";
    return async () => {
      const actual = counts();
      const actors = next.npcLocations?.filter(item=>item.appearance).length || 0;
      const loaded = window.__dreamActors?.loaded() || 0;
      if (actors || loaded) actual.actors = loaded;
      const missing = actual.props !== (next.props?.length || 0) || actual.terrain !== (next.terrain?.length || 0)
        || actors !== loaded;
      let outcome = "off";
      try {
        if (!enabled) return;
        outcome = "capture_failed";
        const [oldViews, newViews] = await Promise.all([before,window.__dreamCameras.capture(focus)]);
        if (controller !== job) return;
        if (oldViews.length !== 3 || newViews.length !== 3) {
          status.textContent = "拍摄未完成，未保存对照图";
          return;
        }
        gallery(oldViews, newViews);
        status.textContent = "对照图已生成，正在保存…";
        outcome = "upload_failed";
        const body = new FormData();
        oldViews.forEach((blob,i)=>body.append("b"+i,blob,"before.jpg"));
        newViews.forEach((blob,i)=>body.append("a"+i,blob,"after.jpg"));
        const path = "/api/admin/dream-capture/" + room + "/" + next.instance + "/" + next.revision;
        const timeout = setTimeout(()=>controller.abort(), 20000);
        try {
          const response = await fetch(path,{method:"POST",body,headers:{"X-Dream-Capture":"1"},
            credentials:"same-origin",redirect:"error",signal:controller.signal});
          if (response.ok && (await response.json()).ok) outcome = "saved";
        } finally { clearTimeout(timeout); }
      } catch {
        // A failed diagnostic must never prevent a game update.
      } finally {
        if (controller === job) {
          if (outcome === "saved") status.textContent = "修订 " + next.revision + " · 已保存 3 组对照图";
          if (outcome === "upload_failed") status.textContent = "对照图保存未完成，仅本机可查看";
          if (outcome === "capture_failed") status.textContent = "拍摄未完成，未保存对照图";
          if (missing) status.textContent = (actors !== loaded ? "角色造型未全部加载" : "场景物体未全部加载") + " · " + status.textContent;
          socket.send(JSON.stringify(["ext_render",session,next.revision,{...actual,status:missing?"render_failed":outcome}]));
        }
      }
    };
  }
  window.__dreamDebug = {sync,begin};
})();
