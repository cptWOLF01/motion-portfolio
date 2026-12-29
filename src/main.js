import './theme.js'
import {setupHome} from './home.js'
import {showWork} from './work.js'
import {showAbout,closingLine} from './about.js'
import {restart,transition,page,plain} from './motion.js'
import {reset,simulate,replayBalls,watchContact} from './balls.js'
import {addStory} from './story.js'
const get=id=>document.getElementById(id)
const sound=get('sound'), track=get('track'), name=document.querySelector('h1 span')
const mobile=matchMedia('(max-width:650px)')
import {setupKeyboard} from './keyboard.js'
const keyboard=plain?null:setupKeyboard()
const home=page==='home'?setupHome():null
let ctx,enabled=false
function clickKey(char,audible){
 keyboard?.press(char)
 if(!enabled||!ctx||!audible)return
 const rate=ctx.sampleRate, buffer=ctx.createBuffer(1,Math.floor(rate*.13),rate)
 const samples=buffer.getChannelData(0), pitch=(char===' '?260:420)+Math.random()*100
 for(let j=0;j<samples.length;j++){
  const t=j/rate, u=t>.062?t-.062:t
  const noise=Math.random()-.5
  samples[j]=(t>.062?.34:.65)*(noise*Math.exp(-u*540)+
   .34*Math.sin(6.283*pitch*u)*Math.exp(-u*83)+
   (.22*Math.sin(6.283*pitch*3.7*u)+noise*.45)*Math.exp(-u*215))
 }
 const src=ctx.createBufferSource()
 src.buffer=buffer
 src.connect(ctx.destination)
 src.start()
}
function audio(on){
 if(!window.AudioContext)return
 ctx??=new AudioContext()
 if(on)ctx.resume().catch(()=>{})
 enabled=on
 sound.setAttribute('aria-pressed',on)
 get('label').textContent=on?'Sound on':'Sound off'
}
sound.onclick=()=>{audio(!enabled);if(enabled)clickKey(' ',true)}
window.addEventListener('pointerdown',e=>{
 if(!ctx&&!e.target.closest('#sound'))audio(true)
})
keyboard?.bindTyping(code=>{if(!ctx)audio(true);clickKey(code,true)})
const title='HIMANSHU MAHIRE'
let start,last,typed,stroke,previous
let scheduled=0
function requestFrame(){
 if(!scheduled&&!document.hidden)scheduled=requestAnimationFrame(plain?background:frame)
}
function background(now){
 scheduled=0
 const moving=simulate(Math.min(64,now-last||16),now)
 last=now
 if(moving)requestFrame()
}
function replay(){
 home?.reset()
 restart()
 keyboard.resetView()
 start=performance.now()
 typed=stroke=previous=0
 name.textContent=''
 document.body.className=''
 reset()
 requestFrame()
}
if(page==='home')document.querySelector('.brand').addEventListener('click',event=>{
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
 event.preventDefault()
 if(!document.body.classList.contains('finished'))showHero()
 window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
})
get('replay').onclick=()=>{
 if(page!=='home')location.href='./index.html'
 else {replayBalls();replay()}
}
function updateName(){
 if(home)return
 const text=title.slice(0,typed)
 const next=mobile.matches&&innerHeight>490?text.replace(' ','\n'):text
 if(name.textContent!==next)name.textContent=next
}
mobile.addEventListener('change',updateName)
matchMedia('(max-height:490px)').addEventListener('change',updateName)
function frame(now){
 scheduled=0
 const elapsed=Math.max(0,now-start)
 const count=Math.min(100,1+Math.floor(elapsed/48))
 if(count!==previous){
  previous=count
  document.querySelector('strong').textContent=count+'%'
  track.setAttribute('aria-valuenow',count)
  track.firstChild.style.transform='scaleX('+count/100+')'
 }
 if(elapsed<4800&&elapsed>=stroke){
  clickKey('BEYOND YOUR DREAMS'[Math.floor(elapsed/140)%18],false)
  stroke=elapsed+90+Math.random()*70
 }
 if(elapsed>5200&&typed<title.length){
  if(!document.body.classList.contains('done'))document.body.classList.add('done')
  if(typed<title.length&&elapsed>5450+typed*167){
   clickKey(title[typed++],true)
   updateName()
  }
 }
 const dt=Math.min(64,now-last||16)
 const spin=home?home.update(elapsed,typed):transition(elapsed-8300,dt)
 if(spin||elapsed<9900||scrollY===0)keyboard.animateKeys(now,spin,dt,home?.pose)
 const moving=simulate(dt,elapsed)
 last=now
 if(moving||spin||elapsed<10400||typed<title.length)requestFrame()
}
function showHero(){
 document.body.classList.add('done')
 typed=title.length
 start=performance.now()-10500
 updateName()
 requestFrame()
}
if(page==='contact')get('space').insertAdjacentHTML('afterend',closingLine)
if(page==='resume'){
 for(const number of [1,2]){
  const image=new Image(1273,1800)
  image.alt='Himanshu Mahire résumé, page '+number+' of 2'
  image.src='./resume-'+number+'.png'
  document.querySelector('.resume-preview').append(image)
 }
}
if(page==='work')showWork()
if(page==='home')addStory()
if(page==='about')showAbout()
if(!plain){
 replay()
 if(page==='about'||location.hash==='#home')showHero()
}else reset()
watchContact(requestFrame)
window.addEventListener('scroll',requestFrame,{passive:true})
window.addEventListener('resize',requestFrame)
document.addEventListener('visibilitychange',requestFrame)
requestFrame()
