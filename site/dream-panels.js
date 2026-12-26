// Slice the static, indexed campus meshes in the building's own coordinate system.
// Only the borrowed materials outlive the effect. Nothing on the campus is reparented.
(() => {
  "use strict";

  // Split long floor slabs and roof triangles at the cell boundaries. The two
  // halves share the same cut point, including UVs and custom shader attributes.
  function splitMesh(K, part, planes, cells) {
    const {source, matrix, points} = part;
    const {attributes, index} = source.geometry;
    const count = attributes.position.count;
    const cuts = [], bins = Array.from({length:18}, () => []);
    const ids = new Uint8Array(count);
    for (const [axis, limit, stride] of planes) {
      for (let i=0; i<count; i++) if (points[3*i+axis] >= limit) ids[i] += stride;
    }

    // Recursive depth is fixed at five planes, only for straddling triangles.
    function clip(poly, plane, id) {
      if (poly.length < 3) return;
      if (plane === planes.length) {
        for (let j=2; j<poly.length; j++) bins[id].push(poly[0],poly[j-1],poly[j]);
        return;
      }
      const [axis, limit, stride] = planes[plane];
      let below=false, above=false;
      for (const i of poly) {
        const coord=points[3*i+axis];
        if (coord<limit) below=true;
        if (coord>limit) above=true;
      }
      if (!below || !above) return clip(poly,plane+1,below?id:id+stride);
      const lo=[], hi=[];
      let a=poly[poly.length-1], da=points[3*a+axis]-limit;
      for (const b of poly) {
        const db=points[3*b+axis]-limit;
        if (da*db<0) {
          const f=da/(da-db), cut=count+cuts.length;
          cuts.push({a,b,f});
          for (let k=0; k<3; k++) {
            points.push(k===axis ? limit : points[3*a+k]*(1-f)+points[3*b+k]*f);
          }
          lo.push(cut);
          hi.push(cut);
        }
        if (db<=0) lo.push(b);
        if (db>=0) hi.push(b);
        a=b;
        da=db;
      }
      clip(lo,plane+1,id);
      clip(hi,plane+1,id+stride);
    }

    for (let i=0; i<index.count; i+=3) {
      const a=index.array[i], b=index.array[i+1], c=index.array[i+2];
      if (ids[a]===ids[b] && ids[a]===ids[c]) bins[ids[a]].push(a,b,c);
      else clip([a,b,c],0,0);
    }

    // Compact each piece so it uploads and bounds only its own vertices.
    // The campus uses plain, non-interleaved BufferAttributes (including
    // normalized Uint8 whiteTint). No GPU buffer is shared with the original.
    const remap = new Uint32Array(count+cuts.length);
    const batches=[];
    for (let id=0; id<bins.length; id++) {
      const faces=bins[id];
      if (!faces.length) continue;
      const {node,min,max}=cells[id];
      const vertices=[];
      remap.fill(0);
      for (let i=0; i<faces.length; i++) {
        const v=faces[i];
        if (!remap[v]) {
          remap[v]=vertices.push(v);
          for (let k=0; k<3; k++) {
            const p=points[3*v+k];
            if (p<min[k]) min[k]=p;
            if (p>max[k]) max[k]=p;
          }
        }
        faces[i]=remap[v]-1;
      }
      const geometry=new K.BufferGeo();
      geometry.setIndex(faces);
      const mesh=new K.Mesh(geometry,source.material);
      mesh.matrixAutoUpdate=false;
      mesh.matrix.copy(matrix);
      mesh.receiveShadow=source.receiveShadow;
      mesh.castShadow=source.castShadow;
      node.add(mesh);
      batches.push({geometry,vertices});
    }
    for (const [name, attr] of Object.entries(attributes)) {
      const width=attr.itemSize, Type=attr.array.constructor;
      const values=cuts.length ? new Type((count+cuts.length)*width) : attr.array;
      if (cuts.length) {
        values.set(attr.array);
        const integer=attr.normalized;
        let n=count*width;
        for (const {a,b,f} of cuts) {
          for (let k=0; k<width; k++) {
            const v=values[a*width+k]*(1-f)+values[b*width+k]*f;
            values[n++]=integer ? Math.round(v) : v;
          }
        }
      }
      for (const {geometry,vertices} of batches) {
        const array=new Type(vertices.length*width);
        let n=0;
        for (let i=0; i<vertices.length; i++) {
          const offset=vertices[i]*width;
          for (let k=0; k<width; k++) array[n++]=values[offset+k];
        }
        geometry.setAttribute(name,new attr.constructor(array,width,attr.normalized));
      }
    }
  }

  function build(K,roots,pivot,yaw) {
    const frame=new K.Group();
    frame.position.fromArray(pivot);
    frame.rotation.y=yaw;
    frame.updateMatrix();
    const inverse=frame.matrix.clone().invert();
    const parts=[], low=[Infinity,Infinity,Infinity], high=low.map(v=>-v);
    const p=new K.Vector3();
    for (const root of roots) root.traverse(source=>{
      if (!source.isMesh || source.isInstancedMesh) return;
      const {attributes,index}=source.geometry;
      if (!index || Object.values(attributes).some(a=>a.isInterleavedBufferAttribute)) {
        throw new Error("Unsupported campus vertex layout");
      }
      const matrix=inverse.clone().multiply(source.matrixWorld);
      const points=new Array(attributes.position.count*3);
      for (let i=0; i<attributes.position.count; i++) {
        p.fromBufferAttribute(attributes.position,i).applyMatrix4(matrix).toArray(points,3*i);
        for (let k=0; k<3; k++) {
          const v=points[3*i+k];
          if (v<low[k]) low[k]=v;
          if (v>high[k]) high[k]=v;
        }
      }
      parts.push({source,matrix,points});
    });
    const cells=Array.from({length:18},()=>({
      node:new K.Group(),min:[Infinity,Infinity,Infinity],max:[-Infinity,-Infinity,-Infinity]
    }));
    const pieces=[];
    function dispose() {
      for (const {node} of cells) {
        node.removeFromParent();
        for (const mesh of node.children) mesh.geometry.dispose();
        node.clear();
      }
    }
    const at=(k,f)=>low[k]+(high[k]-low[k])*f;
    // A courtyard may leave the central column empty at half depth. Split
    // through its occupied portion while keeping enough of the side wings.
    const x1=at(0,1/3),x2=at(0,2/3),y2=at(1,2/3);
    let rear=Infinity,front=-Infinity;
    for(const {points} of parts)for(let i=0;i<points.length;i+=3) {
      if(points[i]<x1 || points[i]>x2 || points[i+1]>y2)continue;
      const z=points[i+2];
      if(z<rear)rear=z;
      if(z>front)front=z;
    }
    const split=rear<front ? Math.max(at(2,.34),Math.min(at(2,.66),(rear+front)/2)) : at(2,.5);
    const planes=[[0,x1,1],[0,x2,1],[1,at(1,1/3),3],[1,y2,3],[2,split,9]];
    try {
      for (const part of parts) splitMesh(K,part,planes,cells);
      cells.forEach(({node,min,max},id)=>{
        if (!node.children.length) return;
        const center=min.map((v,k)=>(v+max[k])/2), size=min.map((v,k)=>max[k]-v);
        node.position.fromArray(center);
        for (const mesh of node.children) {
          for (let k=0; k<3; k++) mesh.matrix.elements[12+k]-=center[k];
        }
        pieces.push({node,center,size,ix:id%3,iy:Math.floor(id/3)%3,iz:Math.floor(id/9)});
      });
      if(!pieces.length || !low.every(Number.isFinite) || !high.every(Number.isFinite))
        throw new Error("No usable building geometry");
      return {pieces,dispose};
    } catch(error) {
      dispose();
      throw error;
    }
  }

  window.__dreamPanels={build};
})();
