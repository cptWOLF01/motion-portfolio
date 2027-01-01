import './styles/featured.css'
import {featuredData} from './work.js'
const words=['FAIR PLAY','SENTINEL','FLOW FORGE','ROAD SCAN']
const url=repo=>'./project.html?project='+encodeURIComponent(repo)
const art=i=>i===2?'<span class="art flow-art"></span>':'<span class="art" style="--row:'+(i===3?2:i)*50+'%"></span>'
const features=[
 {type:'Game systems',angle:-5,summary:'Builds two teams of five using player skill, confidence in each rating and time spent waiting for a match.',stack:['Java','Spring Boot'],color:'#76b9ff',tint:'#102e57'},
 {type:'Drone video analysis',angle:4,summary:'Summarizes drone footage and links repeat vehicle visits using plate evidence. Ask when a truck returned and jump to the original frames.',stack:['Python','OpenCV','FastAPI','SQLite'],color:'#ff7468',tint:'#531b1d'},
 {type:'Workflow automation',angle:-5,summary:'Draft a workflow in plain language, simulate it with sample events and trace each step from trigger to delivery.',stack:['Java','Spring Boot','React','PostgreSQL'],color:'#65ffda',tint:'#09443e'},
 {type:'Computer vision',angle:-3,summary:'Combines repeated dashcam sightings into one mapped pothole, then uses the reports to compare road quality across routes.',stack:['Python','YOLO','OpenCV','GPS'],color:'#ffdb36',tint:'#4a3806'}
]
function scenery(i){
 const pattern=[
  '<g transform="rotate(-16 600 240)"><ellipse cx="600" cy="240" rx="600" ry="180"/><ellipse cx="600" cy="240" rx="573" ry="163" stroke-dasharray="2 6"/><ellipse cx="600" cy="240" rx="504" ry="129"/></g>',
  '<circle cx="600" cy="240" r="340"/><circle cx="600" cy="240" r="433" stroke-dasharray="2 6" stroke-width="6"/><circle cx="600" cy="240" r="454"/><path d="M600 0V480M0 240H1200M130 0L1070 480M130 480L1070 0"/>',
  '<path d="M0 240H600C840 240 800 86 980 86H1200M600 240H1200M600 240C840 240 800 394 980 394H1200" stroke-width="2" stroke-dasharray="6 5"/><circle cx="124" cy="240" r="35"/><circle cx="1080" cy="86" r="25"/><circle cx="1080" cy="394" r="25"/>',
  '<path d="M-60 505L435 0M765 0L1260 505M-30 505L465 0M735 0L1230 505"/><path d="M60 505L507 0M693 0L1140 505" stroke-dasharray="36 23" stroke-width="5"/>'
 ]
 return '<svg class="graphic" aria-hidden="true" viewBox="0 0 1200 480" fill="none" stroke="currentColor" preserveAspectRatio="none">'+pattern[i]+'</svg>'
}
function createSlide(scene,i){
 const [name,,,,repo]=featuredData[i],f=features[i],word=words[i]
 const icon={React:'react',PostgreSQL:'postgresql',Java:'java','Spring Boot':'spring',Python:'python',OpenCV:'opencv',FastAPI:'fastapi',SQLite:'sqlite'}
 const tags=f.stack.map(t=>'<span>'+(icon[t]?'<img alt="" src="./tech/'+icon[t]+'.svg">':'')+t+'</span>').join('')
 const slide=document.createElement('article')
 slide.className='slide'
 slide.style.cssText='--angle:'+f.angle+'deg;--accent:'+f.color+';--tint:'+f.tint
 slide.innerHTML=`
  <a class="plate" href="${url(repo)}" aria-label="View ${name} case study">
   ${scenery(i)}
   <svg class="letters" aria-hidden="true" viewBox="0 0 1200 200" preserveAspectRatio="none"><text x="27" y="166" textLength="1146" lengthAdjust="spacingAndGlyphs">${word}</text></svg>
   ${art(i)}
   <small>Selected work</small><small class="index">${i===featuredData.length-1?'Experience ↓':'Scroll ↓'}</small>
  </a>
  <div class="project-info">
   <div><span class="kind">${f.type}</span><h2>${name}</h2></div>
   <div><p>${f.summary}</p><div class="tech">${tags}</div></div>
   <div class="study-links">
    <a href="${url(repo)}">View case study <span aria-hidden="true">↗</span></a>
    <a class="git" aria-label="${name} on GitHub" title="GitHub repository" target="_blank" rel="noopener" href="https://github.com/cptWOLF01/${repo}"><img src="./tech/github.svg" alt=""></a>
   </div>
  </div>`
 scene.append(slide)
return {
  slide,plate:slide.querySelector('.plate'),art:slide.querySelector('.art'),
  letters:slide.querySelector('.letters'),graphic:slide.querySelector('.graphic'),
  info:[...slide.querySelectorAll('.project-info > div')]
 }
}


export function featuredProjects(){
 const wrapper=document.createElement('div')
 wrapper.className='home-projects'
 wrapper.innerHTML='<h2 id="projects-title">Projects<span>.</span></h2><a class="all-projects" href="./work.html">View all projects <span aria-hidden="true">↗</span></a>'
 const root=document.createElement('div')
 wrapper.firstElementChild.after(root)
 root.id='featured'
 root.style.setProperty('--poster', 'url(./pair-1.png)')
 root.setAttribute('role','region')
 root.setAttribute('aria-labelledby','projects-title')
 root.innerHTML=`<div class="project-stage">
 <div class="take"></div>
 <div class="project-controls">
  <span class="project-count" aria-live="polite"></span>
  <div class="project-progress"></div>
  <button aria-label="Previous project">←</button><button aria-label="Next project">→</button>
 </div></div>`
 const scene=root.querySelector('.take'),stage=root.firstElementChild
 const slides=featuredData.map((_,i)=>createSlide(scene,i))
 const total=slides.length
 root.style.setProperty('--slide-count',total)
 const indicator=root.querySelector('.project-progress')
 const count=root.querySelector('.project-count')
 const compact=matchMedia('(max-height:560px)')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const buttons=featuredData.map(([name],i)=>{
  const b=document.createElement('button')
  b.setAttribute('aria-label',name)
  b.onclick=()=>jump(i)
  indicator.append(b)
  return b
 })
 let position=0,current=-1,frame=0,visible=false
 function render(i){
  if(i===current)return
  if(current>=0)slides[current].art.style.translate=''
  if(current>=0&&!reduce.matches&&!compact.matches){
   slides[i].info.forEach((node,n)=>{
    node.getAnimations().forEach(animation=>animation.cancel())
    node.animate([{opacity:.75,transform:'translateY('+(current<i?9:-9)+'px)'},{opacity:1,transform:'none'}],{duration:200+n*45,easing:'ease-out'})
   })
  }
  current=i
  count.textContent=[i+1,total].map(n=>String(n).padStart(2,'0')).join(' / ')
  root.style.setProperty('--ink',features[i].color)
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 }
const clamp=v=>Math.max(0,Math.min(1,v))
const smooth=v=>clamp(v)**2*(3-2*clamp(v))
function paintTour(value){
 position=value
 const active=Math.round(value)
 render(active)
 // Both posters are positioned from one shared coordinate, including in reverse.
 const v=reduce.matches?active:value
 const left=Math.floor(v),t=v-left
 const cut=100*(1-t)
 slides.forEach(({slide,plate,art,letters,graphic,info},i)=>{
  const d=i-v,offset=Math.abs(d)
  const inert=!compact.matches&&i!==active,hidden=!compact.matches&&offset>=1
  if(slide.inert!==inert)slide.inert=inert
  if(slide.hidden!==hidden)slide.hidden=hidden
  if(compact.matches){
   for(const node of [plate,art,graphic,letters,...info])node.removeAttribute('style')
   art.style.setProperty('--row',(i===3?2:i)*50+'%')
   return
  }
  if(offset>=1)return
  const incoming=i>left
  const slant=Math.sin(t*Math.PI)*5
  plate.style.clipPath=incoming?'polygon('+(cut+slant)+'% 0,100% 0,100% 100%,'+(cut-slant)+'% 100%)':'none'
  // The two poster centres travel with the wipe, with a little extra depth at the edges.
  art.style.transform='translate3d('+(d*58)+'cqw,'+(d*5)+'%,0) rotate('+(features[i].angle+d*12)+'deg) scale('+(1-.27*offset)+')'
  letters.style.transform='translate3d('+(d*36)+'%,0,0) scale('+(1+.1*offset)+')'
  letters.style.opacity=1-.9*smooth(offset*2)
  graphic.style.transform='translate3d('+(d*12)+'%,0,0) rotate('+(d*10)+'deg) scale('+(1+.27*offset)+')'

 })

 indicator.style.setProperty('--progress',(v*100)+'%')
}

 // Use document scroll so Home flows naturally into Experience and Contact.

 function travel(){return Math.max(1,root.offsetHeight-stage.offsetHeight)}
 function jump(i){
  const top=scrollY+root.getBoundingClientRect().top+travel()*((i+total)%total)/(total-1)
  window.scrollTo({top,behavior:reduce.matches?'instant':'smooth'})
 }
 function update(){
  frame=0
  if(!visible||!root.offsetHeight)return
  const bounds=root.getBoundingClientRect()
  document.body.classList.toggle('over-projects',bounds.top<120&&bounds.bottom>0)
  const progress=(total-1)*clamp(-bounds.top/travel())
  if(position!==progress||refresh)paintTour(progress)
  refresh=false
 }
 function request(){if(visible&&!frame)frame=requestAnimationFrame(update)}
 let refresh=true
 function onScroll(){request()}
 function invalidate(){refresh=true;request()}
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(!visible)document.body.classList.remove('over-projects')
  refresh=true
  request()
 }).observe(root)
 new ResizeObserver(invalidate).observe(stage)
 window.addEventListener('scroll',onScroll,{passive:true})
 compact.addEventListener('change',invalidate)
 reduce.addEventListener('change',invalidate)
 const [prev,next]=root.querySelectorAll('.project-controls>button')
 prev.onclick=()=>jump(current-1)
 next.onclick=()=>jump(current+1)
 root.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
  e.preventDefault()
  jump(current+(e.key==='ArrowRight'?1:-1))
 })
 let drag=null
 scene.addEventListener('pointerdown',e=>{if(e.isPrimary)drag=[e.clientX,e.clientY]})
 scene.addEventListener('pointercancel',()=>drag=null)
 scene.addEventListener('dragstart',e=>e.preventDefault())
 scene.addEventListener('click',e=>{
  const start=drag
  drag=null
  if(!start||!e.detail)return
  const dx=start[0]-e.clientX
  if(Math.abs(dx)>Math.max(40,Math.abs(start[1]-e.clientY))){
   e.preventDefault()
   jump(current+Math.sign(dx))
  }
 },true)
 scene.addEventListener('pointermove',e=>{
  if(reduce.matches||e.pointerType!=='mouse'||e.buttons)return
  if(!visible||frame)return
  const {plate,art}=slides[current]
  const rect=plate.getBoundingClientRect()
  art.style.translate=plate.contains(e.target)?((e.clientX-rect.left)/rect.width-.5)*24+'px '+((e.clientY-rect.top)/rect.height-.5)*18+'px':''
 })
 scene.addEventListener('pointerleave',()=>slides[current].art.style.translate='')
 paintTour(0)
 return wrapper
}
