// Compile the six allowed unit solids into one indexed batch per opacity class.
// The material program is fixed; room data supplies only numbers and RGB colours.
(() => {
  "use strict";
  const tau=Math.PI*2, rad=tau/360, {sin,cos}=Math;
  const templates=new Map();
  const shapes=["box","sphere","cone","cylinder","torus","diamond"];
  const finishes=["matte","metal","glow","glass"];
  const triple=a=>Array.isArray(a) && a.length===3 && a.every(Number.isFinite);

  function cost(parts,flight=false) {
    if(!Array.isArray(parts) || !parts.length || parts.length>32)return 0;
    let count=0;
    for(const p of parts) {
      if(!p || !shapes.includes(p.shape) || !triple(p.at) || !triple(p.size) ||
         p.size.some(v=>v<=0) || typeof p.color!=="string" || !/^#[0-9a-f]{6}$/i.test(p.color) ||
         (p.rotate!=null && !triple(p.rotate)) || !finishes.includes(p.finish??"matte"))return 0;
      const n=p.radial??1;
      if(!Number.isInteger(n) || n<1 || n>16)return 0;
      if(p.row!==undefined && (!flight || !Number.isInteger(p.row?.count) || p.row.count<1 ||
         p.row.count>16 || !triple(p.row.step)))return 0;
      if(p.mirrorX!==undefined && (!flight || typeof p.mirrorX!=="boolean"))return 0;
      count+=n*(p.row?.count??1)*(p.mirrorX?2:1);
    }
    return count<=64 ? count : 0;
  }

  // Centred on the origin with full unit extents along each axis. Winding is
  // outward. Split vertices at sharp edges so normals stay crisp under scaling.
  function template(shape) {
    if(templates.has(shape))return templates.get(shape);
    const vertices=[], indices=[];
    function point(x,y,z,nx,ny,nz) {
      vertices.push(x,y,z,nx,ny,nz);
      return vertices.length/6-1;
    }
    function quad(a,b,c,d) {
      indices.push(a,b,c,a,c,d);
    }
    function strip(a,b,n) {
      for(let i=0;i<n;i++) {
        const j=(i+1)%n;
        quad(a+i,a+j,b+j,b+i);
      }
    }
    if(shape==="box") {
      // A narrow rounded bevel catches light while preserving the six flat faces.
      const grid=[-.5,-.46,.46,.5];
      for(let axis=0;axis<3;axis++)for(const sign of [-1,1]) {
        for(let j=0;j<4;j++)for(let i=0;i<4;i++) {
          const q=[];
          q[axis]=sign*.5;
          q[(axis+1)%3]=sign*grid[i];
          q[(axis+2)%3]=grid[j];
          const inner=q.map(v=>Math.min(.46,Math.max(-.46,v)));
          const n=q.map((v,k)=>v-inner[k]), len=Math.hypot(...n);
          const k=point(...inner.map((v,i)=>v+.04*n[i]/len),...n);
          if(i && j)quad(k-5,k-4,k,k-1);
        }
      }
    } else if(shape==="diamond") {
      for(const sign of [-1,1])for(let i=0;i<4;i++) {
        const a=i*tau/4,b=(i+sign)*tau/4;
        const n=[sin(a)+sin(b),sign,cos(a)+cos(b)];
        indices.push(point(0,.5*sign,0,...n),point(.5*sin(a),0,.5*cos(a),...n),
                     point(.5*sin(b),0,.5*cos(b),...n));
      }
    } else if(shape==="torus") {
      // XY ring. The hole is 44% of the diameter; size.z sets tube depth.
      const n=32,m=12;
      for(let j=0;j<m;j++)for(let i=0;i<n;i++) {
        const a=tau*i/n,b=tau*j/m,r=.36+.14*cos(b);
        point(r*cos(a),r*sin(a),.5*sin(b),cos(a)*cos(b),sin(a)*cos(b),.28*sin(b));
      }
      for(let j=0;j<m;j++)strip(j*n,((j+1)%m)*n,n);
    } else {
      const sphere=shape==="sphere", cone=shape==="cone";
      const n=24, rings=sphere?11:cone?1:2;
      for(let j=0;j<rings;j++) {
        const a=Math.PI*((j+1)/12-.5), r=sphere ? .5*cos(a) : .5, y=sphere ? .5*sin(a) : j-.5;
        for(let i=0;i<n;i++) {
          const x=r*sin(tau*i/n),z=r*cos(tau*i/n);
          point(x,y,z,x,sphere ? y : cone ? .25 : 0,z);
        }
        if(j)strip((j-1)*n,j*n,n);
      }
      for(const sign of [-1,1]) {
        const tip=cone && sign>0, cap=!sphere && !tip;
        const center=tip ? null : point(0,.5*sign,0,0,sign,0);
        let base=sign<0 ? 0 : (rings-1)*n;
        if(cap) {
          base=center+1;
          for(let i=0;i<n;i++)point(.5*sin(tau*i/n),.5*sign,.5*cos(tau*i/n),0,sign,0);
        }
        for(let i=0;i<n;i++) {
          const a=tau*(i+.5)/n;
          const pole=tip ? point(0,.5,0,sin(a),.5,cos(a)) : center;
          indices.push(pole,base+i,base+(i+sign+n)%n);
        }
      }
    }
    const result={vertices,indices};
    templates.set(shape,result);
    return result;
  }

  function batch() {
    return {positions:[],normals:[],paints:[],indices:[],solids:[]};
  }

  function append(out,part,bounds) {
    const {vertices,indices}=template(part.shape);
    const [w,h,d]=part.size, [x,y,z]=part.at;
    const rgb=parseInt(part.color.slice(1),16);
    const color=[16,8,0].map(shift=>Math.pow(((rgb>>shift)&255)/255,2.2));
    const finish=finishes.indexOf(part.finish??"matte");
    const [rx,ry,rz]=(part.rotate??[0,0,0]).map(a=>a*rad);
    const sx=sin(rx),cx=cos(rx),sy=sin(ry),cy=cos(ry),sz=sin(rz),cz=cos(rz);
    // Three.js XYZ Euler rotation, followed by a radial turn about the model's Y.
    const xx=cy*cz, xy=-cy*sz, xz=sy;
    const yx=cx*sz+sx*sy*cz, yy=cx*cz-sx*sy*sz, yz=-sx*cy;
    const zx=sx*sz-cx*sy*cz, zy=sx*cz+cx*sy*sz, zz=cx*cy;
    const copies=part.radial??1;
    for(let k=0;k<copies;k++) {
      const c=cos(tau*k/copies),s=sin(tau*k/copies);
      const ax=c*xx+s*zx, ay=c*xy+s*zy, az=c*xz+s*zz;
      const bx=c*zx-s*xx, by=c*zy-s*xy, bz=c*zz-s*xz;
      const offset=out ? out.positions.length/3 : 0;
      for(let i=0;i<vertices.length;i+=6) {
        const u=w*vertices[i],v=h*vertices[i+1],t=d*vertices[i+2];
        const X=c*x+s*z+ax*u+ay*v+az*t, Y=y+yx*u+yy*v+yz*t, Z=c*z-s*x+bx*u+by*v+bz*t;
        bounds.low=Math.min(bounds.low,Y);
        bounds.high=Math.max(bounds.high,Y);
        bounds.radius2=Math.max(bounds.radius2,X*X+Z*Z);
        if(bounds.min) {
          const {min,max}=bounds;
          min[0]=Math.min(min[0],X);min[1]=Math.min(min[1],Y);min[2]=Math.min(min[2],Z);
          max[0]=Math.max(max[0],X);max[1]=Math.max(max[1],Y);max[2]=Math.max(max[2],Z);
        }
        if(!out)continue;
        out.positions.push(X,Y,Z);
        const a=vertices[i+3]/w,b=vertices[i+4]/h,f=vertices[i+5]/d;
        out.normals.push(ax*a+ay*b+az*f,yx*a+yy*b+yz*f,bx*a+by*b+bz*f);
        out.paints.push(color[0],color[1],color[2],finish);
      }
      if(out) {
        out.solids.push({joint:part.joint,offset,end:out.positions.length/3,x:c*x+s*z,y,z:c*z-s*x,w,d});
        for(const index of indices)out.indices.push(offset+index);
      }
    }
  }

  const vertexShader=`
    #ifdef WALKING
      attribute float diagonal;
      uniform vec4 gait;
    #endif
    attribute vec4 paint;
    varying vec4 tint;
    varying vec3 n,eye;
    void main(){
      tint=paint;
      n=normalMatrix*normal;
      vec3 point=position;
      #ifdef WALKING
        // Alternate planted and swinging diagonal pairs. Keep the torso's
        // weight shift separate so the planted hooves remain on the ground.
        if(diagonal==0.) point.y+=gait.w;
        else {
          point.z+=diagonal*gait.x;
          point.y+=diagonal>0. ? gait.y : gait.z;
        }
      #endif
      vec4 p=modelViewMatrix*vec4(point,1.);
      eye=-p.xyz;
      gl_Position=projectionMatrix*p;
    }`;
  const fragmentShader=`
    varying vec4 tint;
    varying vec3 n,eye;
    void main(){
      vec3 N=normalize(n), V=normalize(eye);
      vec3 L=normalize(vec3(-.42,.84,.52)), H=normalize(L+V);
      float lit=clamp(.42+.58*dot(N,L),0.,1.);
      float spec=max(0.,dot(N,H)), edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
      vec3 base=tint.rgb, white=vec3(1.,.97,.9), sky=vec3(.56,.77,1.);
      vec3 c=base*mix(.31*sky,white,lit)+white*.11*pow(spec,16.)+sky*.11*edge;
      float alpha=1.;
      if(tint.a>2.5){
        c=base*(.58+.36*lit)+sky*edge*.8+white*pow(spec,96.);
        alpha=.34+.57*edge+.24*pow(spec,48.);
      }else if(tint.a>1.5){
        c=base*1.56+vec3(.12+.14*lit)+edge*.3;
      }else if(tint.a>.5){
        vec3 R=reflect(-V,N);
        float band=smoothstep(-.14,.02,R.y)*(1.-smoothstep(.05,.55,R.y));
        c=base*(.32+.43*lit+.46*R.y*R.y+band)+sky*edge*.56;
        c+=white*(.22*band+pow(spec,72.)+.27*pow(spec,12.));
      }
      gl_FragColor=vec4(c,alpha);
      #include <colorspace_fragment>
    }`;

  function mesh(kit,out,bounds,item,glass) {
    const {positions:p,normals:n,paints,indices}=out;
    // Internal articulated joints have a fixed local pivot and dimensions.
    // Flying forms can be long, flat or asymmetric. Use one scale and
    // the same bounding centre for opaque parts, glass and the studio.
    const {min,max}=bounds;
    const origin=min ? min.map((v,i)=>(v+max[i])/2) : [0,item?bounds.low:0,0];
    const vertical=min ? item.height/Math.max(...max.map((v,i)=>v-min[i])) :
      item ? item.height/(bounds.high-bounds.low) : 1;
    const horizontal=item && !min ? Math.min(vertical,2*item.height/Math.sqrt(bounds.radius2)) : vertical;
    for(let i=0;i<p.length;i+=3) {
      p[i]=(p[i]-origin[0])*horizontal;
      p[i+1]=(p[i+1]-origin[1])*vertical;
      p[i+2]=(p[i+2]-origin[2])*horizontal;
      n[i+1]*=horizontal/vertical;
      const inv=1/Math.hypot(n[i],n[i+1],n[i+2]);
      n[i]*=inv; n[i+1]*=inv; n[i+2]*=inv;
    }
    const geometry=new kit.BufferGeo();
    geometry.setAttribute("position",new kit.F32(p,3));
    geometry.setAttribute("normal",new kit.F32(n,3));
    geometry.setAttribute("paint",new kit.F32(paints,4));
    geometry.setIndex(indices);
    const options={vertexShader,fragmentShader,transparent:glass,depthWrite:!glass};
    if(item?.motion==="walk") {
      // Group whole low, narrow solids by quadrant. Feet and legs in the
      // same corner share one transform, including separate hoof details.
      const signs=new Float32Array(p.length/3), unit=bounds.high-bounds.low;
      for(const {offset,end,x,y,z,w,d} of out.solids) {
        if(y-bounds.low<unit*.31 && Math.abs(x)>unit*.04 && Math.max(w,d)<unit*.56)
          signs.fill(x*(z||1)>0 ? 1 : -1,offset,end);
      }
      geometry.setAttribute("diagonal",new kit.F32(signs,1));
      options.defines={WALKING:1};
      options.uniforms={gait:{value:new Float32Array(4)}};
    }
    const material=new kit.Shader(options);
    const result=new kit.Mesh(geometry,material);
    // Wand picking visits child meshes as well as roots.
    result.name=item ? "DreamProp-"+item.id : "DreamFlightArmor";
    return result;
  }

  function duration(clip){
    return clip.seconds ?? clip.beats*60/clip.bpm;
  }
  function timing(clip){
    const rhythm=clip.bpm ? clip.bpm+" BPM · "+clip.beats+" 拍 · " : "";
    const wait=clip.delay ? " · 延迟 "+clip.delay+" 秒" : "";
    return rhythm+Number(duration(clip).toFixed(3))+" 秒"+(clip.loop===false?"单次":"循环")+wait;
  }

  // Vertices are stored in two opacity batches. Transform rigid ranges from
  // their original positions, so glass, shadows and wand picking stay in sync.
  function rig(item,bounds,batches){
    const {loop=true,tracks,delay=0,beats}=item.animation;
    const seconds=duration(item.animation), end=beats??seconds;
    const sy=item.height/(bounds.high-bounds.low);
    const sx=Math.min(sy,2*item.height/Math.sqrt(bounds.radius2));
    const joints=new Map(),order=[];
    const root=batches[0][0];
    for(const {id,parent,pivot:[x,y,z],keys,blend} of tracks){
      // Both poses obey the joint limits. Mixing before smoothstep keeps
      // every intermediate angle inside the same bounds.
      const frames=keys.map(([time,a,b,c],i)=>{
        const t=time/end*seconds;
        if(!blend)return [t,a,b,c];
        const [w,u,v,r]=blend[i];
        return [t,a*(1-w)+u*w,b*(1-w)+v*w,c*(1-w)+r*w];
      });
      if(loop && frames.at(-1)[0]<seconds)frames.push([seconds,...frames[0].slice(1)]);
      joints.set(id,{parent,frames,x:x*sx,y:(y-bounds.low)*sy,z:z*sx,
        matrix:root.matrix.clone(),rotation:root.rotation.clone()});
    }
    function visit(j){
      if(j.done)return;
      if(j.visiting)throw new Error("Joint cycle");
      j.visiting=true;
      if(j.parent){
        j.base=joints.get(j.parent);
        visit(j.base);
      }
      j.done=true;
      order.push(j);
    }
    for(const j of joints.values())visit(j);
    const groups=batches.map(([mesh,out])=>{
      const {geometry}=mesh,{position,normal}=geometry.attributes;
      return {geometry,position,normal,p:position.array.slice(),n:normal.array.slice(),
        spans:out.solids.filter(s=>s.joint).map(s=>[s.offset*3,s.end*3,joints.get(s.joint)])};
    });
    function update(j,t){
      const {frames,x,y,z,rotation,matrix}=j;
      let i=1;
      while(i<frames.length-1 && t>frames[i][0])i++;
      const a=frames[i-1], b=frames[i];
      const u=Math.min(1,(t-a[0])/(b[0]-a[0])), f=u*u*(3-2*u);
      rotation.set((a[1]+(b[1]-a[1])*f)*rad,(a[2]+(b[2]-a[2])*f)*rad,(a[3]+(b[3]-a[3])*f)*rad,"XYZ");
      matrix.makeRotationFromEuler(rotation);
      const m=matrix.elements;
      // T(pivot) R T(-pivot) in the common rest frame, then the parent's motion.
      matrix.setPosition(x-m[0]*x-m[4]*y-m[8]*z,y-m[1]*x-m[5]*y-m[9]*z,z-m[2]*x-m[6]*y-m[10]*z);
      if(j.base)matrix.premultiply(j.base.matrix);
    }
    function apply({geometry,position,normal,p,n,spans}){
      if(!spans.length)return;
      const pos=position.array,norm=normal.array;
      for(const [start,end,joint] of spans){
        const m=joint.matrix.elements;
        for(let i=start;i<end;i+=3){
          const x=p[i],y=p[i+1],z=p[i+2],a=n[i],b=n[i+1],c=n[i+2];
          for(let k=0;k<3;k++){
            pos[i+k]=m[k]*x+m[k+4]*y+m[k+8]*z+m[k+12];
            norm[i+k]=m[k]*a+m[k+4]*b+m[k+8]*c;
          }
        }
      }
      position.needsUpdate=normal.needsUpdate=true;
      geometry.boundingSphere=geometry.boundingBox=null;
    }
    let previous;
    return elapsed=>{
      const local=Math.max(0,elapsed-delay);
      const t=loop ? local%seconds : Math.min(seconds,local);
      if(previous!==t){
        for(const joint of order)update(joint,t);
        for(const group of groups)apply(group);
        previous=t;
      }
      return loop || t<seconds;
    };
  }

  function build(kit,item) {
    const opaque=batch(), glass=batch(), bounds={low:Infinity,high:-Infinity,radius2:0};
    if(item.fit==="span"){
      bounds.min=[Infinity,Infinity,Infinity];
      bounds.max=[-Infinity,-Infinity,-Infinity];
    }
    if(item.fit==="span" && !cost(item.parts,true))throw new Error("Invalid flight geometry");
    for(const part of item.parts) {
      const out=part.finish==="glass"?glass:opaque;
      if(item.fit!=="span" || !(part.mirrorX || part.row)){
        append(out,part,bounds);
        continue;
      }
      // Mirror locally before radial replication. Reflecting XYZ Euler
      // rotations across X preserves pitch and reverses yaw and roll.
      for(let i=0;i<(part.row?.count??1);i++) {
        const at=i ? part.at.map((x,k)=>x+i*part.row.step[k]) : part.at;
        append(out,{...part,at},bounds);
        if(part.mirrorX) {
          const [x,y,z]=at,[a,b,c]=part.rotate??[0,0,0];
          append(out,{...part,at:[-x,y,z],rotate:[a,-b,-c]},bounds);
        }
      }
    }
    const body=opaque.indices.length ? mesh(kit,opaque,bounds,item,false) : null;
    const pane=glass.indices.length ? mesh(kit,glass,bounds,item,true) : null;
    if(body && pane)body.add(pane);
    const pose=item.animation ? rig(item,bounds,[[body,opaque],[pane,glass]].filter(([m])=>m)) : null;
    return {mesh:body||pane,glass:body && pane,pose};
  }
  // Fit the diagnostic cameras before the new mesh exists, without GPU allocations.
  function radius(item) {
    const bounds={low:Infinity,high:-Infinity,radius2:0};
    for(const part of item.parts)append(null,part,bounds);
    return item.height*Math.min(2,Math.sqrt(bounds.radius2)/(bounds.high-bounds.low));
  }
  function rigid(kit,parts) {
    const group=batch(), bounds={low:Infinity,high:-Infinity,radius2:0};
    for(const part of parts)append(group,part,bounds);
    return mesh(kit,group,bounds,null,false);
  }
  window.__dreamModel={cost,build,radius,rigid,duration,timing};
})();
