import {Matrix4,Matrix3,Vector3} from 'three'

// Orthographic software rasterizer for the same meshes when WebGL2 is unavailable.
// Limit resolution and interpolate depth in screen space to keep CPU cost bounded.
export function softwareRenderer(canvas){
 const ctx=canvas.getContext('2d')
 let image,depth,w,h
 const matrix=new Matrix4(),normalMatrix=new Matrix3(),v=new Vector3()
 function render(world,camera){
  image.data.fill(0)
  depth.fill(Infinity)
  world.updateMatrixWorld()
  camera.updateMatrixWorld()
  const transparent=[]
  world.traverseVisible(obj=>{
   if(!obj.isMesh)return
   if(obj.material.transparent)transparent.push(obj)
   else draw(obj,camera)
  })
  transparent.forEach(obj=>draw(obj,camera))
  ctx.putImageData(image,0,0)
 }
 function draw(obj,camera){
  matrix.multiplyMatrices(camera.matrixWorldInverse,obj.matrixWorld)
  normalMatrix.getNormalMatrix(matrix)
  matrix.premultiply(camera.projectionMatrix)
  const {position,normal}=obj.geometry.attributes,ids=obj.geometry.index?.array
  const points=obj.userData.raster??=new Float32Array(4*position.count)
  const mat=obj.material,color=mat.color.getHex(),alpha=mat.opacity
  for(let i=0;i<position.count;i++){
   const j=i*4
   v.fromBufferAttribute(position,i).applyMatrix4(matrix)
   points[j]=(1+v.x)*w/2;points[j+1]=(1-v.y)*h/2;points[j+2]=v.z
   v.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix)
   const diffuse=Math.max(0,v.y*.75-v.x*.45+v.z*.4)
   const spec=Math.max(0,v.z*.85+v.y*.48-v.x*.21)**24
   points[j+3]=mat.isMeshBasicMaterial?1:.4+diffuse*.75+spec*1.9+Math.pow(1-Math.abs(v.z),4)*1.6
  }
  for(let i=0;i<(ids?.length??position.count);i+=3){
   const a=4*(ids?ids[i]:i),b=4*(ids?ids[i+1]:i+1),c=4*(ids?ids[i+2]:i+2)
   const x=points[a],y=points[a+1],bx=points[b]-x,by=points[b+1]-y,cx=points[c]-x,cy=points[c+1]-y
   const det=bx*cy-by*cx
   if(det>=-1e-6)continue
   const left=Math.max(0,Math.floor(x+Math.min(0,bx,cx))),right=Math.min(w-1,Math.ceil(x+Math.max(0,bx,cx)))
   const top=Math.max(0,Math.floor(y+Math.min(0,by,cy))),bottom=Math.min(h-1,Math.ceil(y+Math.max(0,by,cy)))
   for(let py=top;py<=bottom;py++)for(let px=left;px<=right;px++){
    const u=((px+.5-x)*cy-(py+.5-y)*cx)/det,t=((py+.5-y)*bx-(px+.5-x)*by)/det
    if(u<0||t<0||u+t>1)continue
    const s=1-u-t,k=py*w+px,z=s*points[a+2]+u*points[b+2]+t*points[c+2]
    if(z>=depth[k])continue
    depth[k]=z
    const light=s*points[a+3]+u*points[b+3]+t*points[c+3]
    const shine=Math.max(0,light-1)*76
    for(let ch=0;ch<3;ch++){
     const j=k*4+ch
     image.data[j]=image.data[j]*(1-alpha)+alpha*(((color>>(16-ch*8))&255)*light+shine)
    }
    image.data[k*4+3]=255
   }
  }
 }
 return {render,setSize(width,height){
  const ratio=Math.min(1.5,640/height)
  w=canvas.width=Math.round(width*ratio);h=canvas.height=Math.round(height*ratio)
  image=ctx.createImageData(w,h)
  depth=new Float32Array(w*h)
 }}
}

