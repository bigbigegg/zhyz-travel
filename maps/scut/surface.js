// University Town has no external image textures. The fourth per-vertex byte
// selects a surface treatment. Use the original grain with Three scene lights.
import * as T from 'three'
export function campusMaterial(){
  const material=new T.MeshStandardMaterial({side:T.DoubleSide,flatShading:true,roughness:.86})
  let state=12345
  const noise=Uint8Array.from({length:65536},()=>{
    state=(Math.imul(state,1664525)+1013904223)>>>0
    return state>>>24
  })
  const grain=new T.DataTexture(noise,256,256,T.RedFormat)
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  grain.magFilter=T.LinearFilter
  grain.minFilter=T.LinearMipmapLinearFilter
  grain.generateMipmaps=true
  grain.needsUpdate=true
  material.onBeforeCompile=shader=>{
    shader.uniforms.townGrain={value:grain}
    shader.vertexShader='attribute vec4 townMat; varying vec4 scutMat; varying vec3 scutPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      scutMat=townMat;
      vec4 scutWorld=vec4(position,1.);
      #ifdef USE_INSTANCING
        scutWorld=instanceMatrix*scutWorld;
      #endif
      scutPoint=scutWorld.xyz;
    `)
    shader.fragmentShader=`
      varying vec4 scutMat;
      varying vec3 scutPoint;
      uniform sampler2D townGrain;
      float campusGrain(vec2 p){return texture2D(townGrain,p/256.).r-.5;}
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      vec3 scutN=normalize(cross(dFdx(scutPoint),dFdy(scutPoint)));
      vec3 townRGB=scutMat.rgb/255.;
      int kind=int(scutMat.w+.5);
      vec2 campusXY=vec2(scutPoint.x+188.,351.-scutPoint.z);
      vec2 surface=abs(scutN.y)>.55?campusXY:vec2(abs(scutN.x)>.65?campusXY.y:campusXY.x,scutPoint.y);
      float zoom=1.-smoothstep(15.,100.,distance(cameraPosition,scutPoint));
      float speckle=campusGrain(surface*73.)*zoom;
      float shade=campusGrain(surface*.9)*.22+campusGrain(surface*11.)*.18;
      if(kind==3){
        townRGB=mix(townRGB,vec3(.32,.45,.24),.38);
        shade+=.46*campusGrain(surface*.22)+.62*speckle;
      }
      if(kind==4||kind==6)shade+=speckle*.6+campusGrain(surface*vec2(2.8,1.7))*.21;
      if(kind==2||kind==11)shade+=.24*campusGrain(campusXY*.24);
      if(kind==9)shade+=.45*zoom*campusGrain(vec2(34.,2.8)*surface);
      if(kind==10||kind==5){
        vec2 dims=kind==10?vec2(.24,.078):vec2(.8,.5);
        vec2 st=surface/dims;
        st.x+=.5*mod(floor(st.y),2.);
        vec2 delta=abs(fract(st+.5)-.5)*dims;
        vec2 aa=max(fwidth(surface),vec2(.001));
        vec2 joints=1.-smoothstep(vec2(.004)-aa,vec2(.004)+aa,delta);
        float fading=1.-smoothstep(.1,.65,max(aa.x/dims.x,aa.y/dims.y));
        shade+=fading*campusGrain(floor(st)+.5)*.22+.32*speckle;
        townRGB=mix(townRGB,kind==10?vec3(.62,.54,.46):townRGB*.4,fading*max(joints.x,joints.y)*.66);
      }
      if(kind==1||kind==7){
        float f=1.-abs(dot(normalize(cameraPosition-scutPoint),scutN));
        if(kind==1){
          shade+=.22*campusGrain(surface*vec2(2.,14.));
          townRGB=mix(townRGB,vec3(.27,.53,.61),.43);
        }
        townRGB=mix(townRGB,vec3(.68,.83,.92),.15+.58*f*f*f);
      }
      diffuseColor.rgb=pow(max(townRGB,vec3(0.)),vec3(2.16))*max(.2,1.+shade);
    `).replace('#include <emissivemap_fragment>',`
      if(kind==12)totalEmissiveRadiance+=townRGB;
      if(kind==2||kind==11)totalEmissiveRadiance+=diffuseColor.rgb*.16;
    `)
  }
  return material
}
