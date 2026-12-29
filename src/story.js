import './styles/story.css'
import {featuredProjects} from './featured.js'
import {homeProfile} from './about.js'
import {createSwitch} from './switch.js'

// A condensed display alphabet with a shared stroke weight and rounded counters.
const letters={
 F:'M0 0H96V29H34V42H87V70H34V100H0Z',
 R:'M0 0H72Q99 0 99 31Q99 56 78 62L100 100H61L39 66H34V100H0ZM34 27V41H59Q66 41 66 34T59 27Z',
 O:'M25 0H75Q100 0 100 25V75Q100 100 75 100H25Q0 100 0 75V25Q0 0 25 0M39 30Q34 30 34 36V64Q34 70 39 70H61Q66 70 66 64V36Q66 30 61 30Z',
 M:'M0 100V0H31L52 37 73 0H104V100H72V54L52 86 32 54V100Z',
 P:'M0 0H70Q99 0 99 34Q99 70 70 70H34V100H0ZM34 28V43H58Q65 43 65 35T58 28Z',
 L:'M0 0H34V70H91V100H0Z',
 A:'M0 100L35 0H71L106 100H71L67 86H38L34 100ZM45 61H60L52 33Z',
 Y:'M0 0H37L53 32 69 0H106L70 63V100H36V63Z',
 I:'M0 0H34V100H0Z',
 N:'M0 100V0H31L66 45V0H99V100H69L33 55V100Z',
 G:'M26 0H97V28H41Q34 28 34 35V65Q34 72 41 72H66V61H49V39H99V100H26Q0 100 0 74V26Q0 0 26 0',
 E:'M0 0H94V28H34V38H87V62H34V72H94V100H0Z',
 S:'M28 0H93V28H39Q29 28 35 36L75 39Q98 41 98 69Q98 100 69 100H2V72H61Q70 72 64 64L22 61Q0 58 0 31Q0 0 28 0',
 T:'M0 0H100V30H67V100H33V30H0Z',
 B:'M0 0H71Q98 0 98 26Q98 44 85 49Q100 54 100 74Q100 100 72 100H0ZM34 24V39H59Q66 39 66 31T59 24ZM34 61V76H59Q67 76 67 68T59 61Z',
 U:'M0 0H34V64Q34 71 41 71H59Q66 71 66 64V0H100V73Q100 100 73 100H27Q0 100 0 73Z',
 D:'M0 0H67Q100 0 100 33V67Q100 100 67 100H0ZM34 30V70H56Q66 70 66 60V40Q66 30 56 30Z',
 H:'M0 0H34V35H66V0H100V100H66V65H34V100H0Z'
}
function display(text){
 let x=0
 const shapes=[...text].map(char=>{
  if(char===' '){x+=18;return ''}
  const path='<path transform="translate('+x+' 0)" d="'+letters[char]+'"/>'
  x+=({I:34,L:91,A:106,Y:106,M:104,E:94,F:96}[char]||100)+5
  return path
 }).join('')
 return '<svg aria-hidden="true" viewBox="0 0 '+(x-5)+' 100" preserveAspectRatio="none" fill-rule="evenodd">'+shapes+'</svg>'
}
export function addStory(){
 const story=document.createElement('article')
 story.id='story'
 story.setAttribute('aria-label','From playing games to building them.')
 story.innerHTML=`<div class="story-stage">
  <div class="story-copy">
   <div>${display('FROM')}<p>I started gaming at ten.<br>Soon I wanted to know how games worked.</p></div>
   <div>${display('PLAYING GAMES')}</div>
   <div>${display('TO')}<p>Today I build web apps, mobile apps and games. I’m designing a matchmaking engine to make competitive play fairer.</p></div>
   <div><p>Himanshu Mahire<br><em>Software Developer</em></p>${display('BUILDING THEM')}<span></span></div>
  </div>
  <div class="switch-art" role="group" tabindex="0" aria-label="Mechanical switch. Drag sideways or use arrow keys to rotate. Home resets the view."><span aria-hidden="true">↔ Drag to rotate</span></div>
 </div>`
 document.getElementById('space').after(story,featuredProjects(),homeProfile())
 const stage=story.querySelector('.story-stage')
 const art=story.querySelector('.switch-art')
 const board=document.querySelector('#home-intro .model')
 const intro=document.querySelector('#home-intro')
 const buildWord=stage.querySelector('.story-copy>div:last-child svg')
 // Separate the word from the rest of the line for the scroll highlight.
 for(const path of [...buildWord.children].slice(0,8))path.classList.add('build-letter')
 const rows=[...story.querySelectorAll('.story-copy>div')]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 let draw,frame=0,pos=null,last=0,visible=false
 const rowProgress=[]
 let previousEnter=-1,lastScroll=-1
 let yaw=0,angle=0,drag=null,phase=0,lastPaint=0,previousProgress=-1,previousExit=-1,turn=true
 art.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  turn=false
  art.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,start:e.clientX,angle:yaw}
  art.classList.add('dragging')
 })
 art.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return
  yaw=drag.angle+(e.clientX-drag.start)*Math.PI*2/art.clientWidth
  request()
 })
 art.addEventListener('lostpointercapture',()=>{
  drag=null
  art.classList.remove('dragging')
 })
 art.addEventListener('keydown',e=>{
  if(e.key==='Home'){yaw=0;phase=0;turn=true}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=(e.key==='ArrowLeft'?-1:1)*Math.PI/8
  else return
  if(e.key!=='Home')turn=false
  e.preventDefault()
  request()
 })
 function update(now){
  frame=0
  if(!visible||!story.offsetHeight)return

  const rect=story.getBoundingClientRect(),h=stage.offsetHeight
  const travel=Math.max(1,rect.height-h)
  const exit=reduced.matches?0:smooth((innerHeight-rect.top)/(innerHeight*.74))
  if(exit!==previousExit){
   previousExit=exit
   board.style.transform='translateY('+(-exit*38)+'px) rotate('+(-exit*17)+'deg) scale('+(1-.17*exit)+')'
   intro.style.setProperty('--depart',exit)
  }
  if(rect.bottom<=0)return
  const target=-rect.top
  const dt=last?Math.min(56,now-last):16
  last=now
  pos=target
  const enter=reduced.matches?1:smooth((pos/h+.9)/.88)
  const progress=reduced.matches?1:Math.min(1,Math.max(0,(pos+h*.08)/(travel*.88+h*.08)))
  // Finish every row before the stage pins, independent of switch timing.
  rows.forEach((row,i)=>{
   const t=reduced.matches?1:smooth((pos/h+.72-i*.07)/.47)
   if(rowProgress[i]===t)return
   rowProgress[i]=t
   row.style.opacity=t
   row.style.transform='translate3d('+((i%2?1:-1)*(1-t)*4)+'%, '+((1-t)*36)+'px,0)'
   row.style.clipPath=t===1?'none':'inset(0 0 '+((1-t)*100)+'% 0)'
  })
  if(enter!==previousEnter){
   art.style.opacity=smooth(enter*1.6)
   art.style.transform='translate3d(0,'+((1-enter)*12)+'%,0)'
  }
  previousEnter=enter
  if(previousProgress!==progress){
   stage.style.setProperty('--glow',progress)
   buildWord.style.setProperty('--warm',smooth(progress*2)*100+'%')
   previousProgress=progress
  }
  if(rect.top>=innerHeight)return
  if(draw===undefined)draw=createSwitch(art)
  angle+=reduced.matches?yaw-angle:(yaw-angle)*(1-Math.exp(-dt/50))
  const auto=turn&&!drag&&!reduced.matches&&enter>.1&&rect.bottom>h*.28
  if(auto)phase+=dt*.00089
  const moving=Math.abs(yaw-angle)>.001
  if(!auto||moving||now-lastPaint>30||lastScroll!==scrollY){
   draw?.(progress,enter,angle+.42*Math.sin(phase)*enter)
   lastPaint=now
   lastScroll=scrollY
  }
  if(auto||moving)request()
 }
 function request(){if(visible&&!frame)frame=requestAnimationFrame(update)}
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(!visible){
   pos=null;last=0
   if(entry.boundingClientRect?.top>=innerHeight){
    previousExit=previousProgress=-1
    board.style.transform=''
    intro.style.removeProperty('--depart')
    stage.style.removeProperty('--glow')
    buildWord.style.removeProperty('--warm')
   }
  }
  request()
 },{rootMargin:'150px 0px'}).observe(story)
 new ResizeObserver(request).observe(art)
 addEventListener('scroll',request,{passive:true})
 addEventListener('resize',request)
 reduced.addEventListener('change',request)

}

