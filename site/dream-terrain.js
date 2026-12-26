// The same local axes drive the walkable plane and its single procedural mesh.
// The room protocol caps this list at twelve surfaces.
(() => {
  "use strict";
  const pieces = new Map();
  let pending;

  function ground(pos, limit, floor) {
    for (const {data:t} of pieces.values()) {
      const x = pos.x-t.x, z = pos.z-t.z;
      const along = x*t.dx + z*t.dz, across = z*t.dx - x*t.dz;
      // A tiny tolerance keeps rotated shared edges closed after serialization.
      if (along < -1e-5 || along > t.length+1e-5 || Math.abs(across) > t.width/2+1e-5) continue;
      const y = t.y + t.rise*Math.min(1,Math.max(0,along/t.length));
      if (y <= limit && y > floor) floor = y;
    }
    return floor;
  }

  // One-way surfaces: walking underneath never pushes the capsule sideways,
  // and the motor only lands on a sampled floor while descending.
  function slide(prev, next, air, config, contact) {}

  const vertexShader = `
    attribute float layer;
    varying float part;
    varying vec3 localPos, worldPos;
    void main() {
      part=layer;
      localPos=position;
      worldPos=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;
  const fragmentShader = `
    uniform float span, halfWidth, slope;
    varying float part;
    varying vec3 localPos, worldPos;
    float hash(vec2 p) {
      vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p) {
      vec2 f=fract(p), i=floor(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                 mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float line(float d,float w) {
      float aa=max(fwidth(d),.0001);
      return 1.-smoothstep(w-aa*.5,w+aa*.5,abs(d));
    }
    void main() {
      vec2 p=localPos.xz;
      vec3 n=normalize(cross(dFdx(worldPos),dFdy(worldPos)));
      vec3 eye=normalize(cameraPosition-worldPos);
      float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);
      float sun=max(0.,dot(n,normalize(vec3(.42,1.,.54))));
      float edge=min(min(p.x,span-p.x),halfWidth-abs(p.y));
      float depth=p.x*slope-localPos.y;
      float grain=noise(p*3.7)*.12+noise(p*17.)*.06;
      float alpha=1.;
      vec3 tint=vec3(.66,.96,1.), color;
      #ifdef GRASS
        tint=vec3(.93,1.,.59);
        color=mix(vec3(.13,.41,.30),vec3(.63,.84,.29),
                  .54*noise(p*.73)+.31*noise(p*5.)+grain);
        if(part>2.5) color=mix(vec3(.23,.54,.20),tint,clamp(-depth*5.,0.,1.));
      #endif
      #ifdef STONE
        tint=vec3(1.,.83,.54);
        vec2 tile=p/vec2(1.4,.78);
        tile.x+=.5*mod(floor(tile.y),2.);
        vec2 seam=.5-abs(fract(tile)-.5);
        color=vec3(.43,.50,.61)+.11*hash(floor(tile))+grain;
        color*=1.-.42*line(min(seam.x,seam.y),.014);
      #endif
      #ifdef ICE
        vec2 uv=p*1.35;
        float frost=abs(noise(uv)+.24*noise(uv*3.)-.66);
        color=mix(vec3(.25,.66,.84),vec3(.84,.98,1.),grain+noise(uv*.31)*.7);
        color+=.27*line(frost,.01)+.19*rim;
      #endif
      #ifdef GLASS
        vec2 joint=abs(fract(p*.5+.5)-.5);
        float glint=line(min(joint.x,joint.y),.006)+line(fract(p.x*.28+p.y*.36)-.5,.018)*.25;
        color=mix(vec3(.17,.56,.70),tint,.24+rim+.35*glint);
        alpha=clamp(.39+rim*.55+.28*glint,.38,.97);
      #endif
      if(part>.5 && part<2.5) {
        color=part>1.5 ? mix(vec3(.16,.16,.29),vec3(.49,.48,.62),sun+grain)
                       : color*.52+.07;
        alpha=part>1.5 ? 1. : .92;
      }
      color*=.78+.24*sun;
      // Inlaid strip follows the surface perimeter and wraps below the lip.
      float inlay=part<.5 ? line(edge-.095,.027) : part<1.5 ? line(depth-.075,.018) : 0.;
      color=mix(color,tint,inlay);
      gl_FragColor=vec4(color*color,mix(alpha,1.,inlay));
      #include <colorspace_fragment>
    }`;

  function create(kit,t) {
    const positions=[], layers=[], L=t.length, W=t.width/2, slope=t.rise/L;
    const point=(u,v,h=0)=>[u,slope*u+h,v];
    function triangle(layer,a,b,c) {
      positions.push(...a,...b,...c);
      layers.push(layer,layer,layer);
    }
    function quad(layer,a,b,c,d) {
      triangle(layer,a,b,c);
      triangle(layer,c,d,a);
    }
    const rect=h=>[point(0,-W,h),point(0,W,h),point(L,W,h),point(L,-W,h)];
    const top=rect(0), lip=rect(-.22);
    quad(0,...top);
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      quad(1,top[i],lip[i],lip[j],top[j]);
    }
    // Stable facets and tufts across viewers, reconnects and rollbacks.
    let seed=3917;
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    if(t.shape==="island") {
      const depth=Math.min(6,Math.min(L,W*2)*.47);
      const tip=point(.46*L,.05*W,-depth-.22);
      const border=[], facets=[];
      for(let i=0;i<4;i++) {
        const a=lip[i], b=lip[(i+1)%4];
        const n=Math.max(3,Math.ceil((i%2 ? L : W*2)/1.75));
        for(let j=0;j<n;j++) {
          const x=a[0]+(b[0]-a[0])*j/n, z=a[2]+(b[2]-a[2])*j/n;
          const shrink=.65+.31*rand();
          border.push(point(x,z,-.22));
          facets.push(point(L*.5+(x-L*.5)*shrink,z*shrink,-.22-depth*(.18+.4*rand())));
        }
      }
      for(let i=0;i<facets.length;i++) {
        const j=(i+1)%facets.length;
        quad(2,border[i],facets[i],facets[j],border[j]);
        triangle(2,facets[i],tip,facets[j]);
      }
    } else quad(1,...lip.reverse());
    if(t.material==="grass") {
      for(let i=0;i<Math.min(480,L*W*5);i++) {
        const x=.2+rand()*(L-.4), z=(rand()-.5)*(W*2-.4);
        for(const d of [-1,0,1]) {
          triangle(3,point(x-.036,z-.032),point(x+.036,z+.032),
                   point(x+.092*d,z-.055*d,.08+rand()*.11));
        }
      }
    }
    const geo=new kit.BufferGeo();
    geo.setAttribute("position",new kit.F32(positions,3));
    geo.setAttribute("layer",new kit.F32(layers,1));
    const glass=t.material==="glass";
    const material=new kit.Shader({
      vertexShader,fragmentShader,side:kit.DoubleSide,transparent:glass,depthWrite:!glass,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
      defines:{[t.material.toUpperCase()]:1},
      uniforms:{span:{value:L},halfWidth:{value:W},slope:{value:slope}}
    });
    const mesh=new kit.Mesh(geo,material);
    mesh.name="DreamTerrain-"+t.id;
    mesh.position.set(t.x,t.y,t.z);
    mesh.rotation.y=Math.atan2(-t.dz,t.dx);
    kit.scene.add(mesh);
    return mesh;
  }

  function draw() {
    pending=null;
    const kit=window.__campusMobKit;
    if(!kit && pieces.size) {
      pending=window.requestAnimationFrame?.(draw);
      return;
    }
    for(const piece of pieces.values()) piece.mesh ||= create(kit,piece.data);
    window.__campusRequestRender?.();
  }
  const properties=["shape","material","x","y","z","dx","dz","length","width","rise"];
  function sync(array=[]) {
    const incoming=new Map(array.map(item=>[item.id,item]));
    let changed=false;
    for(const [id,{data,mesh}] of pieces) {
      const updated=incoming.get(id);
      if(updated && properties.every(key=>updated[key]===data[key]))continue;
      if(mesh) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      pieces.delete(id);
      changed=true;
    }
    for(const [id,data] of incoming) {
      if(pieces.has(id))continue;
      pieces.set(id,{data:{...data}});
      changed=true;
    }
    if(!changed && ![...pieces.values()].some(piece=>!piece.mesh))return;
    if(pending!=null)window.cancelAnimationFrame?.(pending);
    draw();
    if(changed)window.__campusWorld?.recheckFooting?.();
  }
  window.__dreamTerrain={sync,ground,slide};
})();
