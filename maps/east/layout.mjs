// East campus outdoor sector. Dimensions in metres, library at the origin.
// xy3xy3/sysueast-blender, output/楼群投影核对.csv and 东校园建模核对图.
import {writeFileSync} from 'node:fs'

const boundary=rect(20,-202.5,410,615)
const obstacles=[],buildings=[],roads=[],lakes=[],trees=[]
function rect(x,z,w,d){
  return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
}
function solid(x,z,w,d,top,base=0){obstacles.push([base,top,rect(x,z,w,d)])}
function block(x,z,w,d,levels){
  solid(x,z,w,d,levels*3.8+.65)
  solid(x,z,Math.min(w/3,13),5.7,levels*3.8+2.77,levels*3.8+.65)
  buildings.push({x,z,w,d,levels,points:rect(x,z,w,d)})
}
for(const x of [-185,225])solid(x,-202.5,.2,615,65)
for(const z of [-510,105])solid(20,z,410,.2,65)
solid(0,6.8,90.9,64,28.4)
solid(0,-30.85,69.6,12.6,4.95)
solid(0,-45.8,5.24,17.36,4.95)
buildings.push({points:rect(0,0,90.9,84.2)},{points:rect(0,-474,32,13)})
// The two flights at the front have twelve treads between landings.
for(const side of [-1,1]){
  for(const x of [-50,0,50])solid(x+side*(x===0?10.6:6.6),-322,.44,34,1.18)
  let z=-54.5
  for(let i=1;i<=36;i++){
    const run=.38+((i===12||i===24)?1.835:0)
    solid(6.805*side,z+run/2,8.25,run,.035+4.915*i/36)
    z+=run
  }
  lakes.push(rect(28.47*side,-45.27,35,17.8))
  for(const x of [3.5,8.6,12.7]){
    for(const dz of [-2.5,2.5])solid(x*side,-474+dz,1.38,1.38,9)
  }
  for(const x of [-1,1])solid(44*side,x*36,1.6,1.6,36.25)
}
for(let i=1;i<=4;i++)solid(0,-474,32-1.3*i,15-1.1*i,i*.16)
solid(0,-474,31,8,12,7.9)
// Five teaching wings, the administration complex and the northern labs.
for(let i=0;i<5;i++)block(122+(i%2)*9,-271+i*40,96,17,5)
block(-90,-250,55,27,4)
block(-91,-201,44,53,6)
block(-76,-164,20,21,4)
block(-127,-406,82,23,6)
block(-151,-381,39,22,6)
block(146,-446,88,37,5)
block(194,-419,45,62,7)
block(106,-493,51,21,5)
block(195,-190,27,54,5)
block(202,-114,31,54,6)
block(-150,19,61,28,6)
block(-134,52,65,19,5)
block(0,95,72,18,4)

function road(width,...points){roads.push({width,points})}
road(20,[0,-510],[0,-70])
road(12,[-50,-455],[-50,82],[50,82],[50,-440])
road(11,[-50,-279],[50,-279])
road(30,[-46,-249],[46,-249])
road(12,[-185,-317],[-95,-317],[0,-346],[61,-341],[225,-285])
road(10,[-185,-368],[-85,-368],[-50,-420],[0,-420],[90,-420],[90,-380],[225,-360])
road(9,[-50,-217],[50,-217],[76,-217])
road(12,[-185,-143],[-125,-143],[-50,-143],[0,-143],[50,-143],[177,-143])
road(12,[-185,-73],[225,-73])
road(9,[-125,-143],[-125,-73],[-94,-9],[-94,105])
road(10,[177,-320],[177,-73],[123,9],[78,82],[50,82])
road(9,[50,-91],[177,-91])
road(8,[50,-65],[34,-62],[0,-73],[-50,-73])
road(74,[0,-95],[0,-54.55])
lakes.push([[-185,-291],[-99,-291],[-32,-315],[35,-315],[180,-278],[225,-257],[225,-280],[61,-335],[-8,-340],[-95,-310],[-185,-310]])
lakes.push([[-181,-208],[-135,-204],[-116,-186],[-120,-155],[-165,-155],[-181,-175]])
lakes.push([[-180,-131],[-130,-131],[-133,-95],[-176,-95]])
// Trees are in the collision grid, so avoid roads and tactical routes.
function tree(x,z,h){
  trees.push([x,z,h])
  obstacles.push([0,h*.67,x,z,.19])
}
for(const s of [-1,1]){
  for(let z=-453;z<=-109;z+=10){
    if([-420,-332,-282,-249,-217,-143].some(b=>Math.abs(z-b)<9))continue
    tree(15*s,z,9+(z%3))
    tree(40*s,z,7+Math.abs(z%4))
  }
  for(let x=23;x<170;x+=11){
    if(x>=43&&x<=57||x>=116&&x<=131)continue
    if(x>38)tree(s*x,-83,7.8)
    if(x>54)tree(s*x,-61,8.6)
  }
  for(let z=-47;z<76;z+=10)tree(58*s,z,8+Math.cos(z))
  for(let x=6;x<50;x+=10)tree(x*s,58,9)
}
writeFileSync(new URL('./collision.json',import.meta.url),JSON.stringify(
  {boundary,obstacles,buildings,roads,lakes,trees},(_,v)=>typeof v==='number'?+v.toFixed(3):v)+'\n')
