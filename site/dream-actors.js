// SDK 2 appearances replace only the skin of a networked extension NPC.
// The remote actor owns position, culling and nameplate; this module owns the GPU resources.
(() => {
  "use strict";
  const mounted=new Map();
  let actors=new Map(), models=new Map();

  function prepare(model) {
    const kit=window.__campusMobKit;
    if(!kit || !model || model.failed)return null;
    if(!model.mesh) {
      try {
        const {mesh}=window.__dreamModel.build(kit,model.appearance);
        // The model builder tags both opaque and glass batches as props by
        // default. The wand must resolve either batch through its NPC parent.
        mesh.traverse(node=>{node.name="DreamActor";});
        model.mesh=mesh;
      } catch {
        // Avoid retrying a broken appearance every frame. Keep the native actor.
        model.failed=true;
        return null;
      }
    }
    return model.mesh;
  }

  function release(remote) {
    const binding=mounted.get(remote);
    if(!binding)return;
    binding.mesh.removeFromParent();
    remote.actor.root.visible=true;
    remote.label.sprite.position.y=binding.labelY;
    mounted.delete(remote);
  }

  function sync(locations=[]) {
    const next=new Map(), used=new Map();
    let budget=192;
    if(window.__campusDream && Array.isArray(locations))for(const row of locations) {
      const look=row?.appearance;
      if(!look || !Number.isInteger(row.id) || row.id<61000 || row.id>=61030 || next.has(row.id) ||
         ![row.x,row.y,row.z,look.height].every(Number.isFinite) || look.height<.5 || look.height>3)continue;
      const cost=window.__dreamModel?.cost(look.parts);
      if(!cost || cost>32 || cost>budget)continue;
      budget-=cost;
      const key=JSON.stringify([look.height,look.parts]);
      const model=used.get(key) || models.get(key) || {appearance:look};
      used.set(key,model);
      prepare(model);
      next.set(row.id,{model,x:row.x,y:row.y,z:row.z});
    }
    for(const [remote,binding] of mounted) {
      if(next.get(binding.id)?.model!==binding.model)release(remote);
    }
    for(const [key,model] of models) {
      if(!used.has(key))model.mesh?.traverse(node=>{
        node.geometry.dispose();
        node.material.dispose();
      });
    }
    const changed=actors.size!==next.size || [...next].some(([id,row])=>actors.get(id)?.model!==row.model);
    actors=next;
    models=used;
    if(changed)window.__campusRequestRender?.();
  }

  function has(id) {
    return !!(window.__campusDream && prepare(actors.get(id)?.model));
  }
  function loaded() {
    let count=0;
    for(const id of actors.keys())if(has(id))count++;
    return count;
  }

  function pose(remote,entry,id,player,dt) {
    if(entry.kind!=="extension" || !has(id)) {
      release(remote);
      return false;
    }
    const {model}=actors.get(id);
    const {group,actor,label}=remote;
    let binding=mounted.get(remote);
    const attach=!binding || binding.id!==id || binding.model!==model;
    if(attach) {
      release(remote);
      // Three clones share the immutable geometry and material for this design.
      const mesh=model.mesh.clone();
      group.add(mesh);
      binding={id,mesh,model,labelY:label.sprite.position.y};
      mounted.set(remote,binding);
      label.sprite.position.y=model.appearance.height+.28;
    }
    // The core refreshes visibility after every car/pose update.
    actor.root.visible=false;
    if(!player)return false;
    const {mesh}=binding;
    const dx=player.x-group.position.x, dz=player.z-group.position.z;
    const near=dx*dx+dz*dz<64 && Math.abs(player.y-group.position.y)<2.5;
    const goal=near ? Math.atan2(dx,dz)-group.rotation.y : 0;
    const delta=goal-mesh.rotation.y;
    const turn=Math.atan2(Math.sin(delta),Math.cos(delta));
    if(attach || Math.abs(turn)<.005) {
      mesh.rotation.y=goal;
      return false;
    }
    mesh.rotation.y+=turn*(1-Math.exp(-dt*10));
    return true;
  }

  // Three-view captures can happen synchronously before the first render,
  // including for an NPC outside the viewer's 15 nearest visible actors.
  function captureRoots() {
    const roots=new Map();
    for(const [id,item] of actors) {
      if(!has(id))continue;
      const view=item.model.mesh.clone();
      view.position.set(item.x,item.y,item.z);
      roots.set(id,view);
    }
    return roots;
  }

  window.__dreamActors={sync,has,loaded,pose,release,captureRoots};
})();
