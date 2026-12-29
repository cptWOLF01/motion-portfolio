const el=id=>document.getElementById(id)
const board=el('keyboard'),hero=el('hero'),about=el('about'),contact=el('contact')
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
const mix=(a,b,t)=>a+(b-a)*t
const walker=document.createTreeWalker(about,NodeFilter.SHOW_TEXT)
const nodes=[]
while(walker.nextNode())nodes.push(walker.currentNode)
for(const node of nodes){
 node.replaceWith(...node.textContent.split(/(\s+)/).map(word=>{
  if(!word.trim())return word
  const span=document.createElement('span')
  span.textContent=word
  return span
 }))
}
const words=[...about.querySelectorAll('span,img,svg')]
// Icons and trailing punctuation appear with their adjoining word.
let wordCount=0
const ranks=words.map(node=>{
 if(node.matches('span')&&/[a-z]/i.test(node.textContent))wordCount++
 return Math.max(0,wordCount-1)
})
function openingCount(){
 const lineHeight=parseFloat(getComputedStyle(about).lineHeight)
 const first=words[0].offsetTop
 const midpoint=about.clientWidth/2
 const stop=words.findIndex(node=>{
  const row=Math.round((node.offsetTop-first)/lineHeight)
  return row>1||(row===1&&node.offsetLeft+node.offsetWidth/2>midpoint)
 })
 return stop<0?wordCount:ranks[stop]
}
const intro=document.querySelector('h1 span')
const homeIntro=el('home-intro')
const lines=[...hero.querySelectorAll('div')]
const portrait=matchMedia('(max-width:850px) and (orientation:portrait)')
let progress=0,started=false,layout,oldCount=-1
history.scrollRestoration=location.pathname.endsWith('work.html')?'auto':'manual'
export const page=location.pathname.endsWith("project.html")?"work":location.pathname.match(/(about|work|resume|contact)\.html$/)?.[1]||'home'
export const plain=!['home','about'].includes(page)
document.title='Himanshu Mahire — '+page[0].toUpperCase()+page.slice(1)
for(const link of document.querySelectorAll('nav a')){
 if(link.textContent.toLowerCase()===page)link.setAttribute('aria-current','page')
}
if(plain){
 document.body.className='finished plain'
 document.body.dataset.page=page
 if(page!=='contact')el(page).hidden=false
}
let previousScroll=-1,settled=false
function measure(){
 settled=false
 const w=innerWidth,h=innerHeight
 hero.style.transform='translateY(-50%)'
 for(const line of lines)line.style.transform=''
 const offsets=lines.map((line,i)=>{
  const range=document.createRange()
  range.setStart(intro.firstChild,i?9:0)
  range.setEnd(intro.firstChild,i?15:8)
  const from=range.getBoundingClientRect(),to=line.getBoundingClientRect()
  const scale=from.width/to.width
  return [from.left-to.left,from.top+from.height/2-to.top-to.height*scale/2,scale]
 })
 const narrow=portrait.matches
 if(page==='home'){
  homeIntro.style.top=(hero.offsetTop+hero.offsetHeight/2)+'px'
  document.body.style.setProperty('--intro-edge',homeIntro.offsetTop+homeIntro.offsetHeight+'px')
 }
 const base=board.offsetWidth
 const center=narrow?Math.max(168,h*.245):Math.max(98,h*.373)
 const top=center+Math.min(w*(narrow?.15:.102),h*(narrow?.1:.169))+h*.04
 const overflow=Math.max(0,top+about.offsetHeight-h*.94)
 const opening=page==='about'?openingCount():0
 const readStart=0
 const readEnd=readStart+Math.round((wordCount-opening)*100/1.5)
 const bioExit=readEnd+h*.28
 const gap=Math.max(92,h*.2)
 el('space').style.height=(page==='about'?bioExit+h+gap:h)+'px'
 oldCount=-1
 layout={opening,readStart,readEnd,bioExit,w,h,offsets,narrow,base,origin:board.offsetTop+board.offsetHeight/2,top,center,overflow,heroY:hero.offsetTop}
}
let pendingMeasure=0
function scheduleMeasure(){
 if(!started||pendingMeasure)return
 pendingMeasure=requestAnimationFrame(()=>{
  pendingMeasure=0
  if(started)measure()
 })
}
window.addEventListener('resize',()=>{
 if(!started)return
 // Soft browser chrome changes innerHeight while scrolling on phones.
 if(matchMedia('(pointer:coarse)').matches&&layout.w===innerWidth&&Math.abs(innerHeight-layout.h)<180)return
 scheduleMeasure()
})
document.fonts.ready.then(scheduleMeasure)
export function restart(){
 started=false;progress=0;oldCount=-1
 el('space').style.height=''
 scrollTo(0,0)
 board.style.opacity=1
 board.style.visibility='visible'
 board.style.transform=''
 for(const item of [hero,el('hint'),about])item.style.opacity=0
}
export function transition(time,dt){
 if(time<0||intro.textContent.length<15)return 0
 if(!started){
  started=true
  document.body.classList.add('finished')
  document.body.dataset.page=page
  measure()
  if(page==='about'&&location.hash==='#skills')el('skills').scrollIntoView({block:'start'})
 }
 const yScroll=scrollY
 if(settled&&previousScroll===yScroll)return board.style.visibility==='hidden'?0:1
 previousScroll=yScroll
 const {w,h,offsets,narrow,base,origin,top,center,overflow,heroY}=layout
 const split=ease(time/1250)
 const {opening,readEnd}=layout
 const bio=page==='about'
 const target=bio?clamp(scrollY/Math.max(1,readEnd)):0
 progress+=(target-progress)*(1-Math.exp(-dt/125))
 if(Math.abs(progress-target)<.000001)progress=target
 const move=bio?split:0
 const exitScroll=Math.max(0,scrollY-(bio?layout.bioExit:0))
 const exit=ease(exitScroll/(h*.65))
 const reveal=progress
 const travel=overflow*ease((Math.max(progress,target)-.4)/.6)
 // Move the fixed bio at the same speed as the incoming Achievements heading.
 const lift=travel+(bio?Math.min(exitScroll,h):exit*h*.35)
 const scale=mix(1,.91,move)
 hero.style.opacity=1-exit
 hero.style.transform='translateY(-50%) translateY('+((center-heroY)*move-lift)+'px) scale('+scale+')'
 lines.forEach((line,i)=>{
  const [x,y,s]=offsets[i],p=ease((time-i*90)/1140)
  line.style.transform='translate('+x*(1-p)+'px,'+y*(1-p)+'px) scale('+mix(s,1,p)+')'
 })
 hero.querySelector('small').style.opacity=ease((time-740)/500)
 const hint=el('hint')
 hint.style.opacity=ease((time-1050)/550)*(1-exit)*(narrow?1-move:1)
 hint.style.translate='0 '+(-lift)+'px'
 if(!bio){
  if(homeIntro.inert!==(exit===1))homeIntro.inert=exit===1
  homeIntro.style.opacity=1-exit
  homeIntro.style.transform='translateY('+(-lift)+'px)'
 }
 const x=mix(.5,bio&&narrow?.54:.751,split)
 const y=mix(origin,bio?(narrow?h*.54:h*.425):heroY,split)
 const dest=bio?(narrow?Math.min(w*1.03,h*.64):Math.min(w*.65,h*1.12)):Math.min(w*(narrow?.612:.57),h*.95)
 const width=mix(mix(base,dest,split),narrow?w*.68:dest*.91,move)
 board.style.transform='translate(-50%,0) translate('+((mix(x,narrow?.79:.757,move)-.5)*w)+'px,'+(mix(y,center,move)-lift-origin)+'px) scale('+width/base+')'
 board.style.opacity=1-exit
 board.style.visibility=exit===1?'hidden':'visible'
 settled=time>1600&&progress===target
 const count=opening+(wordCount-opening)*reveal
 about.style.opacity=move*(1-exit)
 if(Math.abs(count-oldCount)>.003){
  words.forEach((word,i)=>{
   const r=ranks[i]
   if(oldCount<0||r<=Math.max(count,oldCount)&&r+1>=Math.min(count,oldCount))word.style.opacity=ease(count-r)
  })
  oldCount=count
 }
 about.style.transform='translateY('+(top-lift+24*(1-move))+'px)'
 return exit===1?0:split
}
