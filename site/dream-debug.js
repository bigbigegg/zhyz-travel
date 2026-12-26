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

  function focusPoint(prev, next) {
    const prop = changed(prev.props, next.props);
    if (prop) return prop;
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
    const focus = focusPoint(prev, next);
    const status = $("extViewStatus");
    const before = enabled && window.__dreamCameras.capture(focus);
    status.textContent = enabled ? "正在生成三视角对照图…" : "本次未拍摄";
    return async () => {
      const actual = counts();
      const missing = actual.props !== (next.props?.length || 0) || actual.terrain !== (next.terrain?.length || 0);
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
          if (missing) status.textContent = "场景物体未全部加载 · " + status.textContent;
          socket.send(JSON.stringify(["ext_render",session,next.revision,{...actual,status:missing?"render_failed":outcome}]));
        }
      }
    };
  }
  window.__dreamDebug = {sync,begin};
})();
