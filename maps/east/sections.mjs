import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import * as T from 'three'
import fs from 'node:fs'
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
let idx=0;const rows=[],folder=process.argv[2]+'/'
const fd=fs.openSync(folder+'triangles.bin','w')
for(const file of ['campus_core','campus_outer']){
const {scene}=await loader.parseAsync(fs.readFileSync(folder+file+'.glb').buffer,'')
scene.updateMatrixWorld(true)
for(const o of scene.children){
 const name=o.userData.name||o.name

 o.traverse(n=>{
 if(!n.isMesh)return
 const geom=n.geometry
 const tri=new Float32Array(geom.index.count*3),pt=new T.Vector3()
 for(let i=0;i<geom.index.count;i++)pt.fromBufferAttribute(geom.attributes.position,geom.index.getX(i)).applyMatrix4(n.matrixWorld).toArray(tri,i*3)
 fs.writeSync(fd,tri)
 rows.push([idx,name,n.material.name,tri.length/9])
 })
 idx++
}
}
fs.closeSync(fd)
fs.writeFileSync(folder+'triangles.json',JSON.stringify(rows))
