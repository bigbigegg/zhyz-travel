// The static layer is cached by createRadar alongside the current wave's routes.
import {createRadar} from '../shared.js'
import {map,places,northGate,gateAngle,trackCenter,square,fieldBridge,courtHall,plazaSteps} from './layout.js'
import {courtOutlines,courtPath,fenceLine} from './courts.js'
import {climb,openFloor} from './hill.js'
import collision from './collision.json' with {type:'json'}

const labels=[
  ['北校门',-81,-100],['教学区',124,-37],['田径场',trackCenter.x,trackCenter.z-20],
  ['礼堂',4,-57],['篮球场',-59,-51],['架空球场',-57,30],['体育馆',-17,47],
  ['鱼塘',-19,-4],[places[0][0],square.x-13,20],['天文台',29,26],
  ['高一楼',78,-18],['实验楼',138,-13],['高二楼',106,22],['高三楼',102,64],
  ['图书馆',47,85],['学生饭堂',52,132],['宿舍区',138,104]
]
const raised=b=>courtHall(b)||b.kind==='arc'||b.kind==='bridge'||openFloor(b)
const closed=points=>[...points,points[0]]
const track=r=>[1,-1].flatMap(s=>Array.from({length:41},(_,i)=>{
  const a=i*Math.PI/40
  return [trackCenter.x+s*r*Math.cos(a),trackCenter.z+s*(43.2+r*Math.sin(a))]
}))

function contours(stroke){
  // Intersect the same terrain triangles as player movement with 2 m intervals.
  for(const [points,ys] of collision.terrain){
    for(let h=2;h<=Math.max(...ys);h+=2){
      const line=[]
      for(let i=0;i<3;i++){
        const j=(i+1)%3
        if((ys[i]<h)===(ys[j]<h))continue
        const t=(h-ys[i])/(ys[j]-ys[i])
        line.push(points[i].map((v,k)=>v+(points[j][k]-v)*t))
      }
      if(line.length===2)stroke(line,'#c2e28566',.43)
    }
  }
}

function detail(c,fill,stroke,large){
  const path='#688283',edge='#bbded4'
  const ring=(x,z,r,color,w)=>{
    c.beginPath();c.arc(x,z,r,0,2*Math.PI);c.strokeStyle=color;c.lineWidth=w;c.stroke()
  }
  if(large){
    c.save()
    c.beginPath()
    for(const [x,z] of map.boundary)c.lineTo(x,z)
    c.closePath();c.clip()
    contours(stroke)
    c.restore()
  }
  stroke(climb,path,6.4)
  stroke(climb,'#c9d8aa',.75)
  for(const b of map.buildings.filter(raised)){
    fill(b.points,courtHall(b)?'#357575':'#709695b0')
    c.setLineDash([2,1])
    stroke(closed(b.points),edge,.65)
    c.setLineDash([])
  }
  // Derive the curved entrance from the baked treads, including the landing.
  for(let i=0;i<plazaSteps.count;i+=large?3:6){
    const [footprint]=collision.steps[i]
    stroke(footprint.slice(0,footprint.length/2),'#e9c698',large ? .52 : 1)
  }
  ring(26,15.8,3.8,edge,1)
  ring(square.x,square.z,11,path,3)
  ring(square.x,square.z,9.3,edge,.45)
  ring(square.x,square.z,1.65,'#edbd70',3.2)
  c.save();c.translate(northGate.x,northGate.z);c.rotate(-gateAngle)
  c.fillStyle=edge;c.fillRect(3.8,1.9,6.4,4.4);c.fillRect(.81,.2,2.88,6.3)
  c.restore()

  if(large){
    for(const r of [39.2,42.4])stroke(closed(track(r)),'#efdcc562',.34)
    const {x,z}=trackCenter
    const pitch=[[x-34,z-53.6],[x+34,z-53.6],[x+34,z+53.6],[x-34,z+53.6]]
    stroke(closed(pitch),edge,.47)
    stroke([[x-34,z],[x+34,z]],edge,.47)
    ring(x,z,9.15,edge,.47)
    for(const y of [-19,-3.8,14.7,30.5,46.3]){
      stroke([[-70.5,y-7],[-45.9,y-7],[-45.9,y+7],[-70.5,y+7],[-70.5,y-7]],'#8ccdc1',.45)
      stroke([[-58.2,y-7],[-58.2,y+7]],'#8ccdc1',.45)
      ring(-58.2,y,1.65,'#8ccdc1',.45)
    }
  }
  stroke(closed(track(45.6)),'#e2b294',.7)
  stroke(closed(track(36)),'#e2b294',.7)
  for(const court of courts)stroke(closed(court),edge,.45)
  stroke(courtPath,path,3.24)
  stroke(fenceLine,'#8fbeba',.9)
  const {west,east,z,width}=fieldBridge
  stroke([[-79,z],[-8,z]],'#34524f',width+1.4)
  stroke([[-79,z],[-8,z]],'#91a596',width)
  stroke([[west,z],[east,z]],edge,width)
}
const courts=map.courts.map((outline,i)=>courtOutlines[i]??outline)
const plan={...map,track:track(46),pitch:track(36),courts,detail,
  buildings:map.buildings.filter(b=>!raised(b)),
  roads:[
    ...map.roads.filter((_,i)=>i!==2),
    {points:[[-11,-29],[-40,-24],[-69,-31],[-79,-30]],width:5},
    {points:[[21,16],[42,30],[56,31]],width:8},
    {points:[[28,10],[32,1],[50,-6]],width:6},
    {points:[[71.3,71.9],[69.5,56]],width:4.5}
  ]
}
export const radar=createRadar(plan,labels)
