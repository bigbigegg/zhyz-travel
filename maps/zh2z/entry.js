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
  // Keep the building shells, drop distant cosmetic batches at reduced quality.
  const details=scene.children.filter(o=>o.userData.detail)
  for(const o of details)o.computeBoundingSphere()
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  const update=(camera,_,tier)=>{
    const far=tier===3?62:tier===2?100:Infinity
    for(const o of details){
      const b=o.boundingSphere
      o.visible=b.center.distanceToSquared(camera.position)<(far+b.radius)**2
    }
  }
  return {scene,geometry:collisionWorld(collision),update}
}
export const radar=createRadar(map,[['北校门',-63,-97],['教学区',129,-12],['田径场',-122,7],['图书馆',44,85],['礼堂',5,-52],['篮球场',-53,-58],['宿舍区',137,100],['中心广场',19,-24]])
