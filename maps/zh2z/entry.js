import {collisionWorld} from '../shared.js'
import * as T from 'three'
import {kit} from './draw.js'
import {architecture} from './buildings.js'
import {ground} from './ground.js'
import {garden} from './garden.js'
import {places,locationName,gateAngle,createWorld} from './layout.js'
import collision from './collision.json' with {type:'json'}
export {locationName,places}
export {radar} from './radar.js'
export const spawn = [[20,.08,-9],-1]
export const casualSpawn = [[places[0][1],.08,places[0][2]],gateAngle]

const world=createWorld()
export const groundHeight=(x,z)=>world.groundHeight(x,z)+.08

// One indexed surface for the camera, shots, placement probes and character
// motor. Use the server's exact triangles, including the curved stair landings.
function terrainMesh(){
  const positions=[],indices=[]
  for(const [points,levels] of [...collision.terrain,...collision.steps]){
    const offset=positions.length/3
    for(const [i,[x,z]] of points.entries())positions.push(x,levels[i]+.08,z)
    // The projected winding must face up in Three's right-handed X/Z plane.
    const contour=points.map(([x,z])=>new T.Vector2(x,-z))
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(contour,[]))
      indices.push(offset+a,offset+b,offset+c)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setIndex(indices)
  geometry.computeBoundingBox()
  return {o:{geometry,matrixWorld:new T.Matrix4()},box:geometry.boundingBox}
}

export function build(){
  const scene=new T.Group(), draw=kit(scene)
  ground(draw,world)
  architecture(draw,world)
  garden(draw,world,scene)
  draw.finish()
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{o.matrixAutoUpdate=false})
  const geometry=collisionWorld(collision)
  geometry.solid.push(terrainMesh())
  return {scene,geometry,update(){}}
}
