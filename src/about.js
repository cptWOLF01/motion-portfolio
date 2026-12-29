import './styles/about.css'

const skills=[
 ['Languages',['java:Java','javascript:JavaScript','python:Python','dart:Dart','$data:SQL']],
 ['Web & mobile',['$stack:Full-Stack Development','react:React JS','react:React Native','flutter:Flutter','html5:HTML','css3:CSS','tailwindcss:Tailwind CSS']],
 ['Data & cloud',['amazonwebservices:AWS','mysql:MySQL','mongodb:MongoDB','$chart:Data Analysis','$data:Database Design']],
 ['AI tools',['codex:Codex','claude:Claude','cursor:Cursor','antigravity:Antigravity']],
 ['Design & practice',['$design:UI/UX Wireframing & Prototyping','$code:Code Review','$logic:Problem Solving']]
]
const glyphs={
 data:'M3 6a9 4 0 1 0 18 0a9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
 chart:'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
 design:'M3 4h18v16H3zM3 9h18M10 9v11m3-3 5-5',
 code:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
 stack:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 logic:'M9 18h6m-6 4h6M9 15c0-3-4-3-4-7a7 7 0 0 1 14 0c0 4-4 4-4 7'
}
const heading=(title,number,total=4)=>`<div class="profile-title" data-enter><h2>${title}</h2><small>0${number} / 0${total}</small></div>`
const awards=[
 ['Pothole-Detection-Dash-Cam','Pothole Detection & Road Quality System','IdeaThon · Key2Nirman','Runner-up · 2nd place','Road Scan','We used dashcam footage to estimate pothole depth and mapped each hazard with GPS. Our <em>0–100 Road Quality Index</em> helped compare routes for everyday trips and ambulance journeys.'],
 ['TheronAI','TheronAI','VIT InnoHack 2.0','Top 30 finalist','Theron AI','I built a symptom checker that compares reported symptoms across <em>30+ conditions</em>. Users can review possible matches, ask the chatbot about remedies and book a doctor’s appointment in the same app.']
]
function tile(spec,j){
 const [icon,title]=spec.split(':')
 const mark=icon.startsWith('$')?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[icon.slice(1)]}"/></svg>`:`<img src="./tech/${icon}.svg" alt="">`
 return `<li data-enter style="--delay:${j*42}ms"><div aria-hidden="true">${mark}</div>${title}</li>`
}
const achievements=(n,total)=>` ${heading('Achievements',n,total)}
 ${awards.map(([slug,title,event,result,art,desc],j)=>`
 <a class="profile-row award-row" data-enter href="./project.html?project=${slug}">
  <div class="award-project"><div class="award-art" aria-hidden="true" style="--poster:url(./${j?'print':'pair-1'}.png)" data-art="${art}"></div>
  <div><h3>${title}</h3><p>${event}</p><small>${result}</small></div></div>
  <div><p>${desc}</p><span>View case study ↗</span></div>
 </a>`).join('')}
`
const experience=(n,total)=>` ${heading('Experience',n,total)}
 <div class="profile-row employer" data-enter><div><h3>AI Solution and Technology</h3><p>Software Developer Intern · Frontend</p><small>Jan 2026 — Mar 2026</small></div>
 <p>I built 10+ Flutter screens for Android and iOS, integrated 5+ REST APIs and resolved over 20 bugs.</p></div>
 <div class="profile-row employer" data-enter><div><h3>Outlier AI</h3><p>Freelance Code Reviewer</p><small>Aug 2024 — Jan 2025</small></div>
 <p>I reviewed 100+ code submissions for accuracy and logic, then gave developers feedback on code quality and performance.</p></div>
`

const profileLinks=`<div class="profile-links" data-enter>
 <a href="./about.html">About me <span aria-hidden="true">↗</span></a>
 <a href="./about.html#skills">Skills &amp; tools <span aria-hidden="true">↗</span></a>
</div>`
export const closingLine='<div class="closing-line" data-enter>It’s not about AI. <span>It’s about the mind behind it.</span></div>'

export function homeProfile(){
 const wrapper=document.createElement('div')
 wrapper.className='home-profile'
 wrapper.innerHTML='<div id="profile">'+experience(1,2)+achievements(2,2)+profileLinks+closingLine+'</div>'
 revealRows(wrapper)
 ribbon(wrapper,true)
 return wrapper
}

export function showAbout(){
 const root=document.createElement('div')
 root.id='profile'
 document.querySelector('#space').after(root)
 root.innerHTML=`
 ${achievements(1,4)}
 ${experience(2,4)}
 ${heading('Education',3)}
 <div class="profile-row school" data-enter><div><h3>Keystone School of Engineering</h3><p>B.E. in Computer Engineering · Savitribai Phule Pune University · CGPA 8.5</p><p>ACES Secretary · Event Head, TESSERACT 2k26</p></div><small>2023 — 2027</small></div>
 <div class="profile-row school" data-enter><div><h3>Dhole Patil Junior College</h3><p>Higher Secondary Education · Football and basketball captain</p></div><small>2021 — 2023</small></div>
 <div class="profile-row school" data-enter><div><h3>Mount St. Patrick School</h3><p>Secondary Education · Football captain</p></div><small>2008 — 2021</small></div>
 ${heading('Skills & tools',4)}
 ${skills.map(([title,items])=>`<div class="skill-group"><h3 data-enter>${title}</h3><ul>${items.map(tile).join('')}</ul></div>`).join('')}
 <div class="profile-row personal" data-enter><div><h3>Languages I speak</h3><p>English · Hindi · Marathi</p></div><div><h3>Off the screen</h3><p>Football · Volleyball · Table tennis</p></div></div>`
 root.querySelector('.skill-group').previousElementSibling.id='skills'
 revealRows(root)
 ribbon(root)
}
function revealRows(root){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('arrived')
   reveal.unobserve(entry.target)
  }
 },{rootMargin:'0px 0px -5% 0px'})
 root.querySelectorAll('[data-enter]').forEach(el=>reveal.observe(el))
}

// A twisting strip built from cross-sections along a scroll-driven curve.
function ribbon(root,local=false){
 const canvas=document.createElement('canvas')
 canvas.id='silk'
 canvas.setAttribute('aria-hidden','true')
 if(local)root.prepend(canvas)
 else document.body.querySelector('canvas').before(canvas)
 const g=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let last=scrollY,raf=0,previous=0
 function paint(now){
  raf=0
  const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,1.5)
  const bounds=local?root.getBoundingClientRect():null
  if(local)document.body.classList.toggle('over-profile',bounds.top<120&&bounds.bottom>0)
  if(local&&(bounds.top>=h||bounds.bottom<=0||!bounds.height)){previous=0;return}
  const target=local?h-bounds.top:scrollY
  if(local&&!previous)last=target
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
   canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  }
  const dt=previous?Math.min(50,now-previous):16
  previous=now
  last+=(target-last)*(reduce.matches?1:1-Math.exp(-dt/165))
  const pos=last/h
  g.setTransform(d,0,0,d,0,0)
  g.clearRect(0,0,w,h)
  const end=reduce.matches?1.3:Math.min(1.3,pos*1.45)
  const phase=reduce.matches?0:pos*.55
  const amplitude=Math.min(w*.44,h*.72)
  const width=Math.min(w*.055,h*.065)
  function strip(t){
   const u=t*4.6-phase
   const x=w*.5+amplitude*Math.sin(u)+w*.08*Math.cos(phase)
   const angle=Math.atan2(4.6*amplitude*Math.cos(u),h)
   const twist=Math.cos(t*6-phase*1.45+.6)
   const r=width*twist
   const dx=Math.cos(angle)*r,dy=-Math.sin(angle)*r
   return [x-dx,t*h-dy,x+dx,t*h+dy]
  }
  const sections=[]
  for(let t=-.3;t<end;t+=.009)sections.push(strip(t))
  // Draw continuous silk strands along the length so the rim stays smooth through twists.
  sections.push(strip(end))
  const count=36
  function edge(p,k){
   g.lineTo(p[0]+(p[2]-p[0])*k,p[1]+(p[3]-p[1])*k)
  }
  for(let j=0;j<count;j++){
   const f=j/count
   const shade=Math.round(3+25*Math.exp(-((f-.73)**2)/.032)+12*Math.exp(-f*19))
   const v=j===0||j===count-1?38:shade
   g.fillStyle=g.strokeStyle='rgb('+v+','+v+','+(v+2)+')'
   g.lineWidth=.85
   g.lineJoin='round'
   g.beginPath()
   for(const p of sections)edge(p,f)
   for(let n=sections.length-1;n>=0;n--)edge(sections[n],(j+1)/count)
   g.closePath();g.fill();g.stroke()
  }
  if(Math.abs(target-last)>.15)request()
  else if(!local)previous=0
 }
 function request(){if(!raf)raf=requestAnimationFrame(paint)}
 addEventListener('resize',request)
 addEventListener('scroll',request,{passive:true})
 reduce.addEventListener('change',request)
 new ResizeObserver(request).observe(root)
 request()
}

