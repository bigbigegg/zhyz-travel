// Offscreen world views only. No reads from the game's canvas or the browser UI.
(() => {
  "use strict";
  const width=480, height=300, stride=width*4;

  function viewScene(kit, roots, privateRoots) {
    const world=kit.scene, scene=new kit.Scene();
    for(const key of ["background","backgroundIntensity","backgroundBlurriness","environment",
                       "environmentIntensity","fog"])scene[key]=world[key];
    scene.backgroundRotation.copy(world.backgroundRotation);
    scene.environmentRotation.copy(world.environmentRotation);
    // Borrow only map, sky, ground, extension NPCs and named game effects. Avoid
    // add(): reparenting would remove these nodes from the live multiplayer scene.
    const allowed=new Set(roots);
    for(const node of world.children) {
      if(node.isLight || node.name==="DreamWeather" || node.name.startsWith("DreamProp-") ||
         node.name.startsWith("DreamTerrain-"))allowed.add(node);
    }
    scene.children=Array.from(allowed).filter(root=>{
      for(let node=root;node;node=node.parent)if(privateRoots.has(node))return false;
      return true;
    });
    return scene;
  }

  function renderViews(kit, source, {x,y,z,height:size,half,yaw=0}) {
    const {renderer,roots}=source, privateRoots=new Set(source.privateRoots);
    const scene=viewScene(kit,roots,privateRoots);
    const h=Number.isFinite(size) && size>0 ? Math.max(.45,size) : 5;
    const camera=new kit.PerspectiveCamera(46,width/height,.04,4500);
    // The walker's frustum moves out-of-view campus meshes to layer 1.
    camera.layers.enable(1);
    const previous=renderer.getRenderTarget(), face=renderer.getActiveCubeFace();
    const mip=renderer.getActiveMipmapLevel(), shadow=renderer.shadowMap;
    const auto=shadow.autoUpdate, needs=shadow.needsUpdate;
    const target=new kit.RenderTarget(width,height,{colorSpace:kit.SRGB});
    const hidden=[], frames=[];
    try {
      // Also exclude avatars nested inside an allowed group. Nameplates and
      // chat bubbles are Sprite nodes, including on NPC groups.
      scene.traverseVisible(node=>{
        if(node.isSprite || privateRoots.has(node)) {
          hidden.push(node);
          node.visible=false;
        }
      });
      shadow.autoUpdate=shadow.needsUpdate=false;
      renderer.setRenderTarget(target);
      // Front and side follow the creation's initial heading. North stays up overhead.
      const a=yaw*Math.PI/180, f=2.05*Math.cos(a), s=2.05*Math.sin(a);
      for(const [dx,dy,dz] of [[s,.86,f],[f,.86,-s],[0,2.36,0]]) {
        camera.position.set(x+dx*h,y+dy*h,z+dz*h);
        if(!dx && !dz)camera.up.set(0,0,-1);
        camera.lookAt(x,y+h*.5,z);
        if(half) {
          // Exclude foreground campus surfaces (e.g. tree canopies) between
          // the camera and the nearest edge of the before/after envelope.
          const distance=Math.hypot(dx,dy-.5,dz);
          const depth=(Math.abs(dx)*half[0]+(dy-.5)*half[1]+Math.abs(dz)*half[2])/distance;
          camera.near=Math.max(.04,distance*h-depth-h*.08);
          camera.updateProjectionMatrix();
        }
        renderer.clear();
        renderer.render(scene,camera);
        const pixels=new Uint8Array(stride*height);
        renderer.readRenderTargetPixels(target,0,0,width,height,pixels);
        frames.push(pixels);
      }
    } finally {
      for(const node of hidden)node.visible=true;
      shadow.autoUpdate=auto;
      shadow.needsUpdate=needs;
      renderer.setRenderTarget(previous,face,mip);
      target.dispose();
    }
    return frames;
  }

  async function jpeg(pixels) {
    const canvas=document.createElement("canvas");
    canvas.width=width;
    canvas.height=height;
    const ctx=canvas.getContext("2d",{alpha:false}), image=ctx.createImageData(width,height);
    // WebGL readback starts at the bottom row, ImageData at the top.
    for(let row=0;row<height;row++) {
      const start=row*stride;
      image.data.set(pixels.subarray(start,start+stride),(height-1-row)*stride);
    }
    ctx.putImageData(image,0,0);
    // These two palettes in dream-world.js are applied after Three renders.
    // Match them on this private image only, never on the live game canvas.
    const light=document.body.dataset.dream;
    if(light==="sunset" || light==="dream") {
      ctx.filter=light==="sunset" ? "sepia(.45) saturate(1.45) hue-rotate(-22deg)" :
        "hue-rotate(43deg) saturate(1.35) brightness(1.16)";
      ctx.drawImage(canvas,0,0);
    }
    for(const quality of [.85,.68,.48]) {
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",quality));
      if(blob?.type==="image/jpeg" && blob.size>0 && blob.size<140*1024)return blob;
    }
    return null;
  }

  async function capture(focus) {
    if(!window.__campusDream || !focus || ![focus.x,focus.y,focus.z].every(Number.isFinite))return [];
    try {
      const kit=window.__campusMobKit, source=window.__campusWorld?.dreamCaptureSource?.();
      if(!kit || !source?.renderer || !Array.isArray(source.roots) || !Array.isArray(source.privateRoots) ||
         source.renderer.getContext().isContextLost())return [];
      // All three reads happen before yielding, even if the caller applies a
      // new room snapshot immediately after starting this capture.
      const frames=renderViews(kit,source,focus);
      const result=await Promise.all(frames.map(jpeg));
      return result.every(Boolean) ? result : [];
    } catch {
      // Thumbnails are optional; a failed capture must never block a release.
      return [];
    }
  }
  window.__dreamCameras={capture};
})();
