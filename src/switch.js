import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {softwareRenderer} from './switch-software.js'

const tau=Math.PI*2
const mix=T.MathUtils.lerp
const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)

// Sweep a rounded square around the switch axis. The profile returns along
// the inside wall to form a hollow keycap with a rolled lower lip.
function shell(profile){
 const points=[],indices=[],n=48
 for(const [level,[y,size,r]] of profile.entries()){
  for(let i=0;i<n;i++){
   const q=Math.floor(i/12),a=(q+i%12/11)*Math.PI/2
   const x=(q===0||q===3?1:-1)*(size-r)+r*Math.cos(a)
   const z=(q<2?1:-1)*(size-r)+r*Math.sin(a)
   points.push(x,y,z)
   if(level){
    const k=(level-1)*n+i,l=(level-1)*n+(i+1)%n
    indices.push(k,k+n,l,l,k+n,l+n)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setIndex(indices)
 geo.computeVertexNormals()
 return geo
}

function studio(){
 // HDR softboxes, a narrow silver strip and two amber lights for the edge reflections.
 const w=512,h=256,pixels=new Float32Array(w*h*4)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x/w,v=y/h
  const panel=(a,b,c,d)=>Math.exp(-(((u-a)/c)**8+((v-b)/d)**8))
  const white=.024+8*panel(.12,.68,.045,.21)+3*panel(.55,.85,.19,.05)
   +6*panel(.74,.53,.018,.36)+4*panel(.42,.47,.045,.16)+2*panel(.27,.25,.24,.012)
  const warm=9*panel(.91,.5,.022,.26)+5*panel(.32,.46,.016,.35)
  pixels.set([white+warm,white+warm*.27,white*1.05+warm*.035,1],4*(y*w+x))
 }
 const map=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.FloatType)
 map.mapping=T.EquirectangularReflectionMapping
 map.needsUpdate=true
 return map
}
export function createSwitch(host){
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true}):softwareRenderer(canvas)
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.05
 const world=new T.Scene(),camera=new T.OrthographicCamera(-2,2,4,-4,.1,60)
 if(gl)world.environment=studio()
 camera.position.set(0,6.2,20)
 camera.lookAt(0,0,0)
 function light(x,y,z,color,power){
  const lamp=new T.DirectionalLight(color,power)
  lamp.position.set(x,y,z)
  world.add(lamp)
 }
 light(-4,8,4,0xfff7eb,2.3)
 light(4,1,-4,0xff7b19,3.5)
 light(1,5,-3,0xeaf2ff,1.3)
 const root=new T.Group()
 world.add(root)
 function group(name){
  const part=new T.Group()
  part.name=name
  root.add(part)
  return part
 }
 const cap=group('Play key'),stem=group('Slider'),spring=group('Spring')
 const base=group('Lower shell'),lid=group('Switch cover'),pins=group('Contact pins')
 const material=(color,metalness,roughness,extra={})=>new T.MeshStandardMaterial({color,metalness,roughness,...extra})
 const resin=material(0x19191c,.46,.28),edge=material(0x353437,.65,.22)
 const gold=material(0xe58b3b,.91,.18),steel=material(0x979491,.98,.24)
 const amber=new T.MeshPhysicalMaterial({color:0xff5904,roughness:.21,metalness:.28,clearcoat:1,emissive:0x721000})
 const glass=new T.MeshPhysicalMaterial({color:0x555555,roughness:.12,metalness:.65,transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide,clearcoat:1})
 const rim=material(0xb7b0ab,.9,.13,{transparent:true,opacity:.78})
 const black=new T.MeshPhysicalMaterial({color:0x191819,metalness:.48,roughness:.24,clearcoat:.95})
 function mesh(parent,geo,mat,x=0,y=0,z=0){
  const obj=new T.Mesh(geo,mat)
  obj.position.set(x,y,z);parent.add(obj)
  return obj
 }
 function box(parent,mat,w,h,d,x,y,z,r=.035){
  return mesh(parent,new RoundedBoxGeometry(w,h,d,gl?2:1,r),mat,x,y,z)
 }
 const lip=[0,1.54,.21]
 mesh(cap,shell([lip,[.045,1.57,.24],[.14,1.56,.24],[.98,1.28,.23],[1.075,1.24,.2],[1.12,1.18,.18],[1.02,1.14,.17],[.94,1.18,.18],[.09,1.46,.18],[.01,1.48,.19],lip]),glass)
 mesh(cap,shell([[.004,1.54,.21],[.03,1.565,.235],[.055,1.568,.24]]),rim)
 box(cap,black,2.46,.19,2.46,0,1.055,0,.094)
 mesh(cap,shell([[1.065,1.236,.19],[1.115,1.222,.18],[1.135,1.203,.17]]),rim)
 // Hollow socket inside the keycap.
 for(const s of [-1,1]){
  box(cap,glass,.09,.82,.79,s*.36,.57,0)
  box(cap,glass,.64,.82,.09,0,.57,s*.35)
 }
 const play=new T.Shape()
 play.moveTo(-.28,-.42);play.quadraticCurveTo(-.39,-.47,-.39,-.34)
 play.lineTo(-.39,.34);play.quadraticCurveTo(-.39,.47,-.28,.42)
 play.lineTo(.44,.07);play.quadraticCurveTo(.56,0,.44,-.07);play.closePath()
 const glyph=mesh(cap,new T.ExtrudeGeometry(play,{depth:.012,bevelSegments:3,bevelThickness:.012,bevelSize:.018}),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),.06,1.159,0)
 glyph.rotation.x=-Math.PI/2
 box(stem,amber,1.29,.36,1.03,0,.04,0,.065)
 box(stem,amber,.29,.68,.83,0,.52,0,.025)
 box(stem,amber,.83,.68,.29,0,.52,0,.025)
 for(const s of [-1,1])box(stem,amber,.17,.48,1.01,s*.57,-.12,0)
 mesh(stem,new T.CylinderGeometry(.24,.2,.48,40),amber,0,-.3)
 const coils=8
 class Helix extends T.Curve{
  getPoint(t,out=new T.Vector3()){
   const a=t*coils*tau
   return out.set(.303*Math.cos(a),t,.303*Math.sin(a))
  }
 }
 const wire=mesh(spring,new T.TubeGeometry(new Helix(),256,.029,10,false),steel)
 const positions=wire.geometry.attributes.position,original=positions.array.slice()
 // Open upper guide and locking tabs.
 const guide=[0,1.29,.13]
 mesh(lid,shell([guide,[.09,1.29,.13],[.44,1.1,.13],[.49,1.04,.12],[.49,.81,.09],[.44,.76,.09],[0,.76,.09],guide]),resin)
 for(const s of [-1,1]){
  box(lid,edge,.22,.45,1.38,s*1.1,.23,0)
  box(lid,resin,.68,.32,.13,0,-.075,s*1.25)
  box(base,edge,2.64,.105,.16,0,.02,s*1.24)
  box(base,edge,.16,.105,2.36,s*1.24,.02,0)
  box(base,resin,2.33,.71,.18,0,-.35,s*1.08)
  box(base,resin,.2,.71,2.05,s*1.08,-.35,0)
  box(base,resin,.24,.29,1.56,s*1.22,-.21,0)
  box(base,edge,.82,.25,.14,0,-.21,s*1.16)
  for(const x of [-.84,.84]){
   box(base,edge,.17,.56,.11,x,-.34,s*1.18)
   box(base,resin,.25,.14,.17,x,-.17,s*1.22)
  }
  box(pins,gold,.125,.79,.092,s*.7,-.34,s*.32,.02)
  box(pins,gold,.29,.18,.14,s*.7,-.045,s*.32,.025)
  box(base,gold,.14,.68,.42,s*.74,-.25,0).rotation.z=s*.17
  box(base,gold,.35,.095,.42,s*.61,.08,0)
 }
 box(base,resin,2.32,.23,2.32,0,-.7,0,.1)
 mesh(base,new T.CylinderGeometry(.18,.24,.52,32),resin,0,-.42)
 mesh(base,new T.CylinderGeometry(.31,.25,.24,32),resin,0,-.87)
 host.append(canvas)
 let lastWidth,lastHeight,lastP,lastEnter,lastYaw,lastLength
 return (p,entrance,yaw=0)=>{
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  if(w===lastWidth&&h===lastHeight&&p===lastP&&entrance===lastEnter&&yaw===lastYaw)return
  lastP=p;lastEnter=entrance;lastYaw=yaw
  if(w!==lastWidth||h!==lastHeight){
   lastWidth=w;lastHeight=h
   renderer.setPixelRatio?.(Math.min(1.65,devicePixelRatio,Math.sqrt(720000/(w*h))))
   renderer.setSize(w,h,false)
   const half=Math.max(4.36,2.36*h/w)
   camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right
   camera.updateProjectionMatrix()
  }
  const open=ease(p,0,.96),slide=ease(p,.12,.93),uncoil=ease(p,.22,.94)
  root.rotation.y=yaw+mix(-1.08,.42,entrance)+.38*Math.sin(open*Math.PI)
  root.rotation.z=-.12*(1-entrance)
  root.scale.setScalar((1.02+.07*(1-open))*(.85+.15*entrance))
  cap.position.y=.16+2.16*open
  cap.rotation.x=.175*open
  cap.rotation.y=-.32*open
  stem.position.y=-.05+.52*open-.34*slide
  base.position.y=-.64-1.58*slide
  lid.position.y=base.position.y+.31*uncoil
  pins.position.y=base.position.y-.76-.09*uncoil
  spring.position.y=base.position.y-.16+.54*uncoil
  const length=stem.position.y-.15-spring.position.y-.49*uncoil
  // Stretch only the helix centreline, preserving circular wire thickness.
  if(length!==lastLength){
   lastLength=length
   for(let i=0;i<positions.count;i++)positions.setY(i,original[i*3+1]+Math.floor(i/11)/256*(length-1))
   positions.needsUpdate=true
  }
  wire.frustumCulled=false
  renderer.render(world,camera)
 }
}
