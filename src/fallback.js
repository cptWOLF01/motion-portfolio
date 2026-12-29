import {Vector3} from 'three'
// Software projection for devices without WebGL2.
export function drawFallback(canvas,model,camera,keys){
 const ctx=canvas.getContext('2d')
 ctx.clearRect(0,0,1800,600)
 const faces=[]
 for(const part of [model.children[0],...keys]){
  const {height=.69,w=18.85,label,dark}=part.userData
  const cap=label!==undefined
  const project=(x,y,z)=>{
   const p=new Vector3(x,y,z).applyMatrix4(part.matrixWorld).project(camera)
   return [(1+p.x)*900,(1-p.y)*300,p.z]
  }
  const corners=[]
  for(const side of [-1,1]){
   const inset=cap?(side===1?.29:.06):0
   for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])
    corners.push(project(a*(w-inset)/2,side*height/2,b*((cap?1:6.95)-inset)/2))
  }
  const color='#'+part.material.color.getHexString()
  for(const ids of [[4,5,6,7],[3,2,1,0],[7,6,2,3],[5,4,0,1],[6,5,1,2],[4,7,3,0]]){
   const pts=ids.map(i=>corners[i])
   const [a,b,,d]=pts
   if((b[0]-a[0])*(d[1]-a[1])<(b[1]-a[1])*(d[0]-a[0]))continue
   faces.push({cap,pts,color,dark,label:ids[0]===4&&ids[1]===5?label:null,z:pts.reduce((s,p)=>s+p[2],0)})
  }
 }
 const order=camera.position.clone().applyQuaternion(model.quaternion.clone().invert()).y>0?1:-1
 faces.sort((a,b)=>order*(Number(a.cap)-Number(b.cap))||b.z-a.z)
 for(const {pts,color,dark,label} of faces){
  const [a,b,,d]=pts
  ctx.beginPath()
  for(const p of pts)ctx.lineTo(p[0],p[1])
  ctx.closePath()
  ctx.fillStyle=color;ctx.fill()
  if(label==null){
   const gradient=ctx.createLinearGradient(a[0],a[1],d[0],d[1])
   gradient.addColorStop(0,'#0004');gradient.addColorStop(1,'#000c')
   ctx.fillStyle=gradient;ctx.fill()
  }else{
   ctx.save()
   const width=Math.hypot(b[0]-a[0],b[1]-a[1])
   const unit=Math.min(65,width)
   ctx.setTransform((b[0]-a[0])/width,(b[1]-a[1])/width,(d[0]-a[0])/unit,(d[1]-a[1])/unit,a[0],a[1])
   ctx.fillStyle=dark?'white':'#171515'
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.font='bold '+unit*(label.length===1?.46:.34)+'px Arial'
   ctx.fillText(label,width/2,unit/2,width*.9)
   ctx.restore()
  }
 }
}


