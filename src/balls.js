import Matter from 'matter-js'
const {Engine,Bodies,Body,Composite}=Matter
const canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
const engine=Engine.create({enableSleeping:true})
const icons=[]
import svg0 from 'devicon/icons/react/react-original.svg?raw'; icons.push(svg0)
import svg1 from 'devicon/icons/docker/docker-plain.svg?raw'; icons.push(svg1)
import svg2 from 'devicon/icons/java/java-plain.svg?raw'; icons.push(svg2)
import svg3 from 'devicon/icons/github/github-original.svg?raw'; icons.push(svg3)
import svg4 from 'devicon/icons/javascript/javascript-plain.svg?raw'; icons.push(svg4)
import svg5 from 'devicon/icons/python/python-plain.svg?raw'; icons.push(svg5)
import svg6 from 'devicon/icons/git/git-plain.svg?raw'; icons.push(svg6)
import svg7 from 'devicon/icons/react/react-original.svg?raw'; icons.push(svg7)
import svg8 from 'devicon/icons/typescript/typescript-plain.svg?raw'; icons.push(svg8)
import svg9 from 'devicon/icons/html5/html5-plain.svg?raw'; icons.push(svg9)
import svg10 from 'devicon/icons/css3/css3-plain.svg?raw'; icons.push(svg10)
const textures=icons.map(svg=>['#fcfcfa','#ff5716','#28282b'].map((color,i)=>{
 const tile=document.createElement('canvas')
 tile.width=tile.height=160
 const g=tile.getContext('2d')
 g.beginPath();g.arc(80,80,77,0,2*Math.PI)
 g.fillStyle=color;g.fill()
 const shade=g.createRadialGradient(66,50,12,80,80,79)
 shade.addColorStop(0,'#ffffff18');shade.addColorStop(.72,'#00000000')
 shade.addColorStop(.95,'#00000048');shade.addColorStop(1,'#ffffff42')
 g.fillStyle=shade;g.fill();g.strokeStyle='#ffffff66';g.lineWidth=3;g.stroke()
 const pic=new Image()
 pic.onload=()=>{
  g.filter=i?'brightness(0) invert(1)':'brightness(0.14)'
  g.drawImage(pic,34,34,92,92)
 }
 pic.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 return tile
}))
let offscreen=false,footerVisible=false
let floor,drop=0,viewY=0,w,h,size,total,balls,acc=0,lean=0,tilt=0,until=0
let released=location.hash==='#home'
try{released ||= sessionStorage.getItem('home-balls')==='released'}catch{}
export function replayBalls(){
 released=false
 try{sessionStorage.removeItem('home-balls')}catch{}
}
const rand=Math.random
export function reset(){
 offscreen=false
 drop=viewY=0
 w=innerWidth;h=innerHeight
 const d=Math.min(2,devicePixelRatio)
 canvas.width=w*d;canvas.height=h*d;c.setTransform(d,0,0,d,0,0)
 size=Math.max(21,Math.min(56,w*.039+10,h*.065))
 total=Math.round(.9*Math.min(205,Math.round(w*h*.196/(size*size))))
 Composite.clear(engine.world,false);Engine.clear(engine)
 balls=[]
 const wall=(...args)=>Bodies.rectangle(...args,{isStatic:true})
 floor=wall(w/2,h+100,w+400,200)
 Composite.add(engine.world,[floor,wall(-100,0,200,40*h),wall(w+100,0,200,40*h)])
}
function spawn(){
 const i=balls.length,r=size*(.34+rand()*.32)
 let x=r+rand()*(w-2*r)
 if(i<total*.85){
  if(Math.abs(x-w/2)<Math.min(w*.4,h*.28))x=rand()*.17*w+(rand()<.5?0:.83*w)
 }
 // Returning to Home or resizing should only create balls near Contact.
 const startY=drop>0?drop+h*.44:0
 const ball=Bodies.circle(Math.max(r,Math.min(w-r,x)),startY-r-rand()*h*(drop>0?.25:.65),r,{restitution:.48,friction:.11,frictionAir:.009,sleepThreshold:45})
 ball.texture=textures[i%icons.length][Math.floor(rand()*3)]
 Body.setAngularVelocity(ball,(rand()-.5)*.09)
 Body.setVelocity(ball,{x:(w/2-x)*.007,y:rand()*4})
 balls.push(ball);Composite.add(engine.world,ball)
}
window.addEventListener('pointermove',e=>{
 if(offscreen||!balls||e.target.closest?.("#keyboard"))return
 lean=(e.clientX/w-.5)*1.35;until=performance.now()+520
 for(const b of balls){
  const dx=b.position.x-e.clientX,dy=b.position.y-viewY-e.clientY,dist=Math.hypot(dx,dy)
  Matter.Sleeping.set(b,false)
  if(dist<size*2.2){
   const power=1-dist/(size*2.2)
   Body.setVelocity(b,{x:Math.sign(dx)*power*13,y:-power*Math.min(size*.45,18)})
  }
 }
})
const button=document.querySelector('#tilt')
function listen(){
 window.addEventListener('deviceorientation',e=>{
  const angle=(screen.orientation?.angle||0)*Math.PI/180
  tilt=Math.max(-.65,Math.min(.65,(e.gamma*Math.cos(angle)+e.beta*Math.sin(angle))/43))
  if(Math.abs(tilt)>.08)for(const b of balls||[])Matter.Sleeping.set(b,false)
 })
}
if(navigator.maxTouchPoints && window.DeviceOrientationEvent?.requestPermission){
 button.hidden=false
 button.onclick=async()=>{
  if(await DeviceOrientationEvent.requestPermission()==='granted')listen()
  button.hidden=true
 }
}else if(navigator.maxTouchPoints)listen()

const footer=document.getElementById('contact')
export function watchContact(wake){
 new IntersectionObserver(([entry])=>{
  footerVisible=entry.isIntersecting
  wake()
 },{rootMargin:'300px 0px'}).observe(footer)
 new ResizeObserver(wake).observe(footer)
}
// The camera follows the document. Only the floor moves when Home releases the pile.
function updateFloor(){
 const home=(document.body.dataset.page||'home')==='home'
 const bottom=footer.getBoundingClientRect().bottom
 const distance=home&&released?Math.max(0,Math.round(bottom+scrollY-h)):0
 viewY=home?scrollY:h-bottom
 canvas.classList.toggle('in-front',!home||distance>0)
 if(distance===drop)return
 Body.setPosition(floor,{x:w/2,y:h+distance+100})
 for(const ball of balls){
  Matter.Sleeping.set(ball,false)
  if(drop>0){
   // Keep settled bodies anchored to Contact when its layout changes.
   Body.translate(ball,{x:0,y:distance-drop})
  }else{
   Body.setVelocity(ball,{x:ball.velocity.x+(rand()-.5)*2,y:rand()*2})
  }
 }
 drop=distance
}
export function simulate(dt,time){
 const home=(document.body.dataset.page||'home')==='home'
 if(!home&&!footerVisible){
  if(!offscreen)c.clearRect(0,0,w,h)
  offscreen=true
  return false
 }
 if(home&&offscreen&&!footerVisible&&w===innerWidth&&h===innerHeight)return false
 if(w!==innerWidth)reset()
 else if(h!==innerHeight){
  // Mobile browser controls can change the viewport height during a scroll.
  const delta=innerHeight-h
  h=innerHeight
  const d=Math.min(2,devicePixelRatio)
  canvas.height=h*d
  c.setTransform(d,0,0,d,0,0)
  Body.translate(floor,{x:0,y:delta})
  for(const ball of balls)Body.translate(ball,{x:0,y:delta})
 }
 if(!released&&document.body.dataset.page==='home'&&document.body.classList.contains('finished')&&(time>=10200||scrollY>0)){
  released=true
  try{sessionStorage.setItem('home-balls','released')}catch{}
 }
 updateFloor()
 const now=performance.now()
 if(now>until)lean*=.95
 engine.gravity.x=now<until?lean:lean+tilt
 if(released&&!footer.offsetHeight)return false
 for(let n=0;n<4&&balls.length<total*Math.min(1,time/3600);n++)spawn()
 // Once the entire pile is near Contact, skip physics and canvas clears
 // while scrolling through the story, projects and profile.
 if(drop>0&&drop-viewY>h*1.5&&balls.length===total&&
    (offscreen||balls.every(b=>b.position.y-b.circleRadius>drop))){
  if(!offscreen)c.clearRect(0,0,w,h)
  offscreen=true
  return
 }
 offscreen=false
 acc+=dt
 while(acc>=1000/60){Engine.update(engine,1000/60);acc-=1000/60}
 c.clearRect(0,0,w,h)
 if(!home&&footer.getBoundingClientRect().top>=h)return true
 for(const b of balls){
  const {x,y}=b.position,r=b.circleRadius
  if(y-viewY-r>h||y-viewY+r<0)continue
  c.save()
  c.translate(x,y-viewY)
  c.rotate(.42*Math.sin(b.angle))
  c.drawImage(b.texture,-r,-r,r*2,r*2)
  c.restore()
 }
 return true
}
