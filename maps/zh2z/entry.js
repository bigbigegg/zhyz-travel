import {collisionWorld,createRadar} from '../shared.js'
import * as T from 'three'
import {kit} from './draw.js'
import {architecture} from './buildings.js'
import {ground} from './ground.js'
import {garden} from './garden.js'
import {map, places, locationName} from './layout.js'
import collision from './collision.json' with {type:'json'}
export {locationName, places}
export const spawn = [[24,.08,-9],-1.86]

export function build(){
  const scene=new T.Group(), draw=kit(scene)
  const baked={post(){},wall(){}}
  ground(draw,baked)
  architecture(draw,baked)
  garden(draw,baked,scene)
  draw.finish()
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  const update=()=>{}
  return {scene,geometry:collisionWorld(collision),update}
}
export const radar=createRadar(map,[['北校门',-63,-97],['教学区',129,-12],['田径场',-122,7],['图书馆',44,85],['礼堂',5,-52],['篮球场',-53,-58],['宿舍区',137,100],['中心广场',19,-24]])
