import * as T from 'three'
export function collisionWorld(collision){
  const solid=[]
  function add(geometry){
    geometry.computeBoundingBox()
    solid.push({o:{geometry,matrixWorld:new T.Matrix4()},box:geometry.boundingBox})
  }
  function prism(points,base,top){
    const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
    add(new T.ExtrudeGeometry(shape,{depth:top-base,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,base,0))
  }
  prism(collision.boundary,-.5,.08)
  for(const [base,top,x,z,r] of collision.obstacles){
    if(Array.isArray(x))prism(x,base,top)
    else add(new T.CylinderGeometry(r,r,top-base,10).translate(x,(base+top)/2,z))
  }
  return {solid,plants:new Map()}
}
const colors=['#ff8764','#fbce66','#cb9aff']
export function createRadar(map,labels,factor=1,dx=0,dz=0){
let cache
const project=([x,,z])=>[x*factor+dx,z*factor+dz]
function trace(ctx,points){
  ctx.beginPath()
  for(const [x,z] of points)ctx.lineTo(x,z)
}
function baseMap(routes,config,large){
  const layer=document.createElement('canvas')
  layer.width=1260;layer.height=900
  const c=layer.getContext('2d')
  c.setTransform(3,0,0,3,540,396)
  c.lineCap=c.lineJoin='round'
  c.fillStyle='#061721ed';c.fillRect(-180,-132,420,300)
  const fill=(points,color)=>{
    trace(c,points);c.closePath();c.fillStyle=color;c.fill()
  }
  const stroke=(points,color,w)=>{
    trace(c,points);c.strokeStyle=color;c.lineWidth=w;c.stroke()
  }
  c.save();c.translate(dx,dz);c.scale(factor,factor)
  fill(map.boundary,'#1a4344')
  stroke([...map.boundary,map.boundary[0]],'#538583',1)
  for(const {points,width} of map.roads)stroke(points,'#436461',width)
  if(map.plaza){
  fill(map.plaza,'#516e6c')
  fill(map.track,'#915951');fill(map.pitch,'#366d59')
  for(const court of map.courts)fill(court,'#427880')
  fill(map.island,'#295345')
  fill(map.pond,'#247596')
  }else for(const lake of map.lakes)fill(lake,'#19719a')
  for(const b of map.buildings){
    fill(b.points.map(([x,z])=>[x+2,z+3]),'#102c33')
    fill(b.points,'#8aa6a6')
    stroke([...b.points,b.points[0]],'#ccded5',.55)
  }
  map.detail?.(c,fill,stroke,large)
  c.restore()
  for(let x=-180;x<=240;x+=20)stroke([[x,-132],[x,168]],'#d6ffff18',.45)
  for(let z=-120;z<168;z+=20)stroke([[-180,z],[240,z]],'#d6ffff18',.45)
  for(const i of routes){
    const points=config.roads[i].map(project)
    stroke(points,'#0b1624',large?4:7)
    stroke(points,colors[i%3],large?2:4)
    c.setLineDash([.5,7]);stroke(points,'#fff',1.3);c.setLineDash([])
    const [x,z]=points[0]
    c.beginPath();c.arc(x,z,large?3:6,0,Math.PI*2);c.fillStyle=colors[i%3];c.fill()
  }
  c.textAlign='center';c.lineWidth=large?2.8:4;c.strokeStyle='#081b26'
  for(const [label,x,z] of labels.slice(0,large?labels.length:3)){
    c.font='bold '+(large?7:15)+'px system-ui'
    c.strokeText(label,x,z);c.fillStyle='#edfffe';c.fillText(label,x,z)
  }
  c.font='bold '+(large?7:13)+'px system-ui'
  c.fillStyle='#90d9d6';c.fillText('↑ N',213,-104)
  return layer
}

return function radar(c,player,yaw,config,s,large){
  const canvas=c.canvas
  const scale=large?3:1
  if(canvas.width!==420*scale){canvas.width=420*scale;canvas.height=300*scale}
  if(!config||!s)return
  const routes=config.escape?[]:s.routes||[0,1,2],key=routes.join()+large
  if(cache?.key!==key||cache.config!==config)cache={key,config,layer:baseMap(routes,config,large)}
  c.save();c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(cache.layer,0,0,canvas.width,canvas.height)
  c.setTransform(scale,0,0,scale,180*scale,132*scale)
  function mark(p,color,r,diamond=false){
    const [x,z]=project(p)
    c.save();c.translate(x,z);c.fillStyle=color;c.strokeStyle='#061b27';c.lineWidth=large?1:1.8
    if(!large)r*=1.85
    c.beginPath()
    if(diamond){c.rotate(Math.PI/4);c.rect(-r,-r,2*r,2*r)}
    else c.arc(0,0,r,0,Math.PI*2)
    c.fill();c.stroke();c.restore()
  }
  for(const [lane] of s.rifts||[])mark(config.rifts[lane][0],'#c362ff',3,true)
  for(const [,,,p] of s.towers||[])mark(p,'#69acf4',2.1,true)
  for(const [,p] of s.crates||[])mark(p,'#ffc445',2.4,true)
  for(const p of window.__campusWorld?.getRemotePlayers?.()||[]){
    const enemy=p[6]==='zombie'
    mark(p,enemy?'#ff405c':'#67ff9e',enemy?1.9:2.7,enemy)
  }
  if(!config.casual){
  const home=config.roads[0].at(-1)
  mark(home,'#47ffe3',3.7,!config.escape)
  if(config.escape){
    const [x,z]=project(home)
    const size=large?7:14
    c.save();c.translate(x,z)
    c.strokeStyle='#47ffe3';c.lineWidth=large?1:1.5
    trace(c,[[0,0],[-size*2,-size*2],[-size*3,-size*2]]);c.stroke()
    c.textAlign='right';c.font='bold '+size+'px system-ui'
    c.lineWidth=large?3:5;c.strokeStyle='#091d29';c.fillStyle='#93ffed'
    const label=large?'出生点 · 商店':'出生点'
    c.strokeText(label,-size*3,-size*1.65);c.fillText(label,-size*3,-size*1.65)
    c.restore()
    mark(config.depot,'#a6ff93',2.4)
  }
  if(large){
    const [x,z]=project(config.depot)
    c.strokeStyle='#9affbb';c.lineWidth=1
    trace(c,[[x,z],[52,-33],[75,-33]]);c.stroke()
    c.fillStyle='#091d29';c.fillRect(52,-39,33,11)
    c.fillStyle='#9affbb';c.font='bold 7px system-ui';c.fillText("弹药箱",56,-31)
  }
  }
  c.translate(...project([player[0],0,-player[1]]));c.rotate(-yaw)
  if(!large)c.scale(1.8,1.8)
  trace(c,[[-1,0],[-11,-16],[11,-16],[1,0]]);c.fillStyle='#bcffff60';c.fill()
  trace(c,[[0,-7],[4,4],[0,2],[-4,4]]);c.closePath()
  c.strokeStyle='#062636';c.lineWidth=2;c.stroke();c.fillStyle='#fff';c.fill()
  c.restore()
}
}
