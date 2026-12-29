import * as T from 'three'
import {makeKeyboard} from './model.mjs'
import {drawFallback} from './fallback.js'
export function setupKeyboard(){
const {model,keys}=makeKeyboard()
const host=document.querySelector('#keyboard')
const scene=new T.Scene()
scene.add(model)
const camera=new T.PerspectiveCamera(7,3,1,300)
const sun=new T.DirectionalLight(0xfff7ee,2.35)
sun.position.set(-6,12,5)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:30})
sun.shadow.camera.updateProjectionMatrix()
const shadowSize=innerWidth<700?512:1024
sun.shadow.mapSize.set(shadowSize,shadowSize)
sun.shadow.normalBias=.012
sun.shadow.bias=-.00015
sun.shadow.radius=3
const rim=new T.DirectionalLight(0xffffff,1.15)
rim.position.set(7,5,1)
scene.add(sun,rim,new T.HemisphereLight(0xfffaff,0x989698,1.16))
const canvas=document.createElement('canvas')
canvas.title='Drag to rotate · Double-click to reset'
host.append(canvas)
const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
const renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):null
canvas.width=1800;canvas.height=600
const batches=new Map(),labels=new Map()
let lettering
if(renderer){
 const width=Math.min(1350,Math.max(720,Math.round(innerWidth*Math.min(devicePixelRatio,2)*.8/3)*3))
 renderer.setSize(width,width/3,false)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 for(const part of model.children)part.castShadow=part.receiveShadow=true
 // One atlas keeps the legends fixed to the key tops during travel and rotation.
 const atlas=document.createElement('canvas')
 atlas.width=2048;atlas.height=1024
 const ctx=atlas.getContext('2d')
 ctx.textAlign='center';ctx.textBaseline='middle'
 const texture=new T.CanvasTexture(atlas)
 texture.colorSpace=T.SRGBColorSpace
 texture.anisotropy=4
 const ink=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false})
 const labelVertices=[],labelUVs=[],indices=[]
 keys.forEach((key,i)=>{
  const {w,label,height,dark}=key.userData
  if(key.material.color.getHex()===0xff591d)key.material.roughness=.92
  if(label===' ')return
  const col=i%8,row=Math.floor(i/8),width=Math.min(1.55,w-.36)
  ctx.fillStyle=dark?'#fffef9':'#221e1b'
  ctx.font='600 '+(label.length===1?48:36)+'px Arial'
  ctx.fillText(label,256*col+128,80*row+40,width*145)
  const start=labelVertices.length/3
  labels.set(key,{start,height})
  for(let j=0;j<4;j++){
   const u=j%2-.5,v=.5-Math.floor(j/2)
   labelVertices.push(key.position.x+width*u,key.position.y+height/2+.048+.0175*v,key.position.z-.5*v)
   labelUVs.push((256*col+128+u*160*width)/2048,1-(80*row+40-v*80)/1024)
  }
  indices.push(start,start+2,start+1,start+2,start+3,start+1)
 })
 // The atlas uses one dynamic vertex buffer. A press updates just four heights.
 const labelGeometry=new T.BufferGeometry()
 lettering=new T.Float32BufferAttribute(labelVertices,3).setUsage(T.DynamicDrawUsage)
 labelGeometry.setAttribute('position',lettering)
 labelGeometry.setAttribute('uv',new T.Float32BufferAttribute(labelUVs,2))
 labelGeometry.setIndex(indices)
 model.add(new T.Mesh(labelGeometry,ink))
 // Group identical caps into a single draw per size and finish. Keep the
 // originals for raycasting, and the legends in the existing shared atlas.
 const groups=new Map()
 for(const key of keys){
  const id=key.geometry.uuid+key.material.uuid
  if(!groups.has(id))groups.set(id,[])
  groups.get(id).push(key)
 }
 for(const group of groups.values()){
  if(group.length<2)continue
  const batch=new T.InstancedMesh(group[0].geometry,group[0].material,group.length)
  batch.castShadow=batch.receiveShadow=true
  batch.frustumCulled=false
  model.add(batch)
  group.forEach((key,index)=>{
   key.updateMatrix()
   batch.setMatrixAt(index,key.matrix)
   // Keep individual meshes available to the raycaster.
   key.layers.set(1)
   batches.set(key,{batch,index})
  })
 }
}
let autoYaw=0,autoPitch=0,phase=0,drag,lastDraw=0
let yaw=0,pitch=.71,dirty=true
const active=new Map()
const byCode=new Map(keys.map(k=>[k.name,k]))
const ray=new T.Raycaster()
ray.layers.enable(1)
// The case bounds are fixed. Transform one cached box, not every cap and legend.
const bounds=new T.Box3().setFromObject(model)
const box=new T.Box3(),size=new T.Vector3()
function draw(){
 // Frame the rotated case without clipping the end keys.
 camera.position.set(0,0,58)
 camera.lookAt(0,0,0)
 camera.updateMatrixWorld()
 model.rotation.set(pitch+autoPitch,yaw+autoYaw,0,'XYZ')
 model.updateMatrixWorld()
 box.copy(bounds).applyMatrix4(model.matrixWorld).getSize(size)
 camera.position.z=Math.max(58,Math.max(size.x/3,size.y)*8.55+size.z/2)
 camera.updateMatrixWorld()
 if(renderer)renderer.render(scene,camera)
 else drawFallback(canvas,model,camera,keys)
 dirty=false
}
function resetView(){
 phase=autoYaw=autoPitch=0
 yaw=0;pitch=.71;dirty=true
}
function press(code){
 const key=byCode.get(code===' '?'Space':code)
 if(!key)return false
 active.set(key,performance.now())
 return true
}
function animateKeys(time,spin,dt,pose=0){
 if(spin&&!drag&&time-lastDraw>(renderer?14:30)){
  phase+=Math.min(85,time-lastDraw)*(.00039+.00028*pose)
  lastDraw=time
  autoYaw=spin*(1-.62*pose)*(.53+.24*Math.sin(phase))
  autoPitch=pose*.37+spin*(1-.55*pose)*.135*Math.sin(phase*.8)
  dirty=true
 }
 if(!active.size&&!dirty)return
 for(const [key,start] of active){
  const t=Math.max(0,time-start)
  const rise=Math.min(1,Math.max(0,(t-92)/85))
  const depth=t<54?Math.sin(t/54*Math.PI/2):1-rise*rise*(3-2*rise)
  key.position.y=key.userData.base-.56*depth
  const label=labels.get(key)
  if(label){
   for(let j=0;j<4;j++)lettering.setY(label.start+j,key.position.y+label.height/2+.048+.0175*(.5-Math.floor(j/2)))
   lettering.needsUpdate=true
  }
  const instance=batches.get(key)
  if(instance){
   key.updateMatrix()
   instance.batch.setMatrixAt(instance.index,key.matrix)
   instance.batch.instanceMatrix.needsUpdate=true
  }
  if(t>=177)active.delete(key)
 }
 draw()
}
function bindTyping(type){
 window.addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.metaKey)return
  const code=byCode.has(e.code)?e.code:e.code==='Backquote'?'~':e.key.toUpperCase()
  if(byCode.has(code))type(code)
 })

 canvas.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,yaw,pitch,moved:false}
 })
 canvas.addEventListener('pointermove',e=>{
  if(!drag||!canvas.hasPointerCapture(e.pointerId))return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)<4&&!drag.moved)return
  drag.moved=true
  yaw=drag.yaw+dx*Math.PI*2/canvas.clientWidth
  pitch=drag.pitch+dy*Math.PI/canvas.clientHeight
  dirty=true
 })
 canvas.addEventListener('pointerup',e=>{
  if(!drag||!e.isPrimary)return
  const tap=!drag.moved
  drag=null
  if(!tap)return
  const r=canvas.getBoundingClientRect()
  ray.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),camera)
  const hit=ray.intersectObjects(keys,false)[0]?.object
  if(hit?.userData.code)type(hit.name)
 })
 canvas.addEventListener('lostpointercapture',()=>{drag=null})
 canvas.addEventListener('dblclick',resetView)
}
return {press,resetView,bindTyping,animateKeys}
}
