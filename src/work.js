import {github,renderStudy} from './case-studies.js'
const data=[
['Adaptive Matchmaking','Game systems','Java · Spring Boot','How do you split ten players into two evenly matched teams?','adaptive-matchmaking-engine'],
['Sentinel','Drone security analyst','Python · JavaScript','Search drone footage for repeat visits and replay the evidence.','Sentinel-AI-Powered-Drone-Security-Analyst'],
['Pothole Detection','Computer vision','OpenCV · YOLO','Track a road defect across dashcam frames and map it only once.','Pothole-Detection-Dash-Cam'],
['Monkey Level','2D platformer','Dart · Flutter','Time a jump, collect fruit and find a path through a 50-level campaign.','Monkey-Level-2D'],
['Ticket System','Event platform','Express · Prisma','Create and publish events. The seating graphic imagines the booking experience.','ticket-system'],
['EduLib','Library management','Java · Spring Boot','Follow a book from checkout to return, including overdue fines.','EduLib'],
['NavSafe','Road safety','React Native · BLE','Warn pedestrians when a speeding vehicle approaches using Bluetooth Low Energy.','-Road-Safety-Navigation-BLE-'],
['TheronAI','Healthcare platform','Node.js · Flask','Check symptoms, ask about home remedies and book a checkup.','TheronAI'],
['Movie Recommender','Machine learning','Python · TF-IDF','Find films with similar descriptions using text similarity.','Movie-Recommendation-System']]

function graphic(canvas,index){
 const g=canvas.getContext('2d'),art=canvas.parentElement
const hot=colors[index],white='#fff7e8',dim='#ffffff30',dark='#131314'
const {sin,cos,PI}=Math,tau=PI*2
function line(x,y,u,v,c=dim,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function ring(x,y,r,c=dim,w=1,a=0,b=tau){g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()}
function box(x,y,w,h,c,r=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function label(txt,x,y,c=white,size=14){g.textAlign='center';g.fillStyle=c;g.font='bold '+size+'px monospace';g.fillText(txt,x,y)}
function glow(x,y,r,c=hot){g.shadowColor=c;g.shadowBlur=20;dot(x,y,r,c);g.shadowBlur=0}
function draw(t){
 const w=art.clientWidth,h=art.clientHeight,d=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 g.setTransform(d,0,0,d,0,0)
 g.fillStyle='#101011';g.fillRect(0,0,w,h)
 g.translate(w/2,h/2)
 const scale=Math.min(w/570,h/500)
 g.scale(scale,scale)
 const haze=g.createRadialGradient(0,0,0,0,0,310)
 haze.addColorStop(0,hot+'24');haze.addColorStop(1,'#ff531500')
 g.fillStyle=haze;g.fillRect(-320,-320,640,640)
 for(let i=-480;i<=480;i+=30)for(let j=-360;j<=360;j+=30)dot(i,j,1,'#ffffff23')
 if(index===9){
 const a=Math.floor(t/4)%3,p=t%4/4,yy=(a-1)*128
 const status=['PAID','FAILED','OTHER'][a]
 const node=(x,y,width,name,on)=>{
 box(x-width/2-2,y-36,width+4,72,on?hot:'#457069',13)
 box(x-width/2,y-34,width,68,on?'#103b35':'#101d1c',11)
 label(name,x,y+7,on?hot:'#a0b9b3',21)
 }
 for(let n=-1;n<2;n++){
 const y=n*128
 g.beginPath();g.moveTo(-180,0);g.lineTo(-30,0);g.bezierCurveTo(90,0,15,y,165,y);g.strokeStyle=y===yy?hot:'#42615e';g.lineWidth=3;g.stroke()
 node(177,y,177,['Receipt','Failure mail','Log only'][n+1],y===yy&&p>.73)
 }
 const u=Math.min(1,p/.82),q=Math.max(0,(u-.4)/.6)
 glow(u<.4?-183+153*u/.4:-30+360*q*(1-q)**2+135*q*q*(1-q)+195*q**3,yy*q*q*(3-2*q),8)
 node(-188,0,153,'Webhook',true);node(-30,0,104,'Route',p>.25)
 label('PAYMENT  /  '+status,0,-184,hot,22)
 label(p>.73?'STEP COMPLETE':'ROUTING EVENT',0,211,hot,20)
 return
 }
 const z=t*.85,duration=index===1?3.8:index===7?3.6:2.5,phase=t%(duration*3),stage=Math.floor(phase/duration)
 const steps=[
 ['QUEUE · 10 PLAYERS','BALANCING TEAMS','MATCH READY'],
 ['DRONE VIEW · SAMPLE','VEHICLE HISTORY · SAMPLE','SCENE RECAP · SAMPLE'],
 ['CAMERA FEED','TRACKING DEFECT','GPS TAG SAVED'],
 ['JUMP','COLLECT','NEXT PLATFORM'],
 ['DRAFT EVENT','SET CAPACITY','EVENT PUBLISHED'],
 ['AVAILABLE','CHECKED OUT','RETURNED'],
 ['BLE · SCANNING','VEHICLE IN RANGE','PEDESTRIAN ALERT'],
 ['SYMPTOM CHECKER','AI CHAT · HOME REMEDIES','CHECKUP BOOKING'],
 ['SELECT FILM','COMPARE KEYWORDS','SIMILAR FILMS']
 ]
 label(steps[index][stage],0,214,hot,21)
 g.save();g.translate(0,-23);g.scale(.88,.88)
 if(index===0){
  for(let r of [70,130,192])ring(0,0,r,dim,1)
  for(let i=0;i<120;i++){let a=tau*i/120,r=i%5?202:210;line(197*cos(a),197*sin(a),r*cos(a),r*sin(a),i%5?dim:white)}
  for(let s of [-1,1])for(let i=0;i<5;i++){
   let a=(i-2)*.48,blend=Math.max(0,Math.min(1,(phase-2)/2,(7.5-phase)*2))
   const x=s*(135*cos(a)*(1-blend)+blend*110),y=156*sin(a)+sin(t*3+i)*5*(1-blend),c=blend>.45&&s===1?hot:white
   line(x,y,s*42,0,c+'65',1.5)
   ring(x,y,19,c,1.5);glow(x,y,8,c)
   dot(x+(s*42-x)*(z%1),y*(1-z%1),3,c)
  }
  dot(0,0,42,dark);ring(0,0,42,white,2);label(stage===0?'10':'5v5',0,7,white,25)
 }else if(index===1){
  const local=phase%duration
  const times=['08:14','11:37','16:05']
  if(stage===0){
   box(-360,-124,720,248,'#242934')
   for(let x=-360;x<360;x+=90)line(x,0,x+45,0,dim,4)
   line(0,-125,0,125,hot,4)
   label('GATE 01',0,-150,hot,23)
   const x=-182+local*96
   box(x-83,19,115,74,'#2666be',6)
   for(let a=-72;a<24;a+=12)line(x+a,24,x+a,88,'#498ce2',3)
   box(x+36,20,46,72,'#418ff5',8)
   box(x+57,25,16,62,dark,5)
   g.strokeStyle=hot;g.lineWidth=3;g.strokeRect(x-90,10,180,92)
   label('BLUE TRUCK',x,-24,white,24)
   label(x<0?'APPROACHING':'ENTRY  ·  16:05',0,178,white,27)
  }else{
   label(stage===1?'PLATE  /  DEMO42':'What did the drone see?',0,-159,white,32)
   if(stage===1){
    times.forEach((time,n)=>{
     const y=-68+n*96
     g.globalAlpha=Math.min(1,Math.max(.15,(local-n*.8)*3))
     box(-242,y-42,484,78,'#202737',13)
     dot(-204,y-3,10,'#418ff5')
     label(time,-118,y+6,white,28)
     label(n?'RETURN':'ENTRY',125,y+6,hot,24)
    })
    g.globalAlpha=1
   }else{
    box(-270,-106,540,246,'#202737',20)
    label('Blue truck · DEMO42',0,-43,'#85bdff',32)
    label('Entered the gate 3 times',0,18,white,30)
    label(times.join('   '),0,90,hot,29)
   }
  }
 }else if(index===2){
  for(let i=-6;i<=6;i++)line(i*6,-130,i*68,180,Math.abs(i)===3?white:dim,Math.abs(i)===3?3:1)
  for(let i=0;i<14;i++){let y=((i+z*3)%14/14)**2*310-130;line(-290,y,290,y,dim)}
  for(let i=0;i<2;i++){let a=(z*.42+i*.5)%1,y=-110+a*a*245,x=(i?1:-1)*(25+a*55),r=14+a*27;g.strokeStyle=hot;g.lineWidth=2;g.strokeRect(x-r,y-r*.6,2*r,1.2*r);label('DEFECT',x,y-r*.6-9,hot);g.beginPath();g.ellipse(x,y,r*.76,r*.32,0,0,tau);g.fillStyle='#030303';g.fill()}
  line(-280,-130,280,-130,hot,2);label('CAM 01',0,-152)
 }else if(index===3){
  for(let i=0;i<5;i++){let x=-246+i*105,y=90-i*33;box(x,y,75,14,white);box(x,y+14,75,24,'#784128');box(x+8,y+38,47,12,'#472819');if(i>=phase/7.5*4)glow(x+38,y-61+6*sin(z*3+i),8)}
  const u=phase/7.5*4,x=-210+u*105,y=85-Math.floor(u)*33-103*sin((u%1)*PI)-33*(u%1)
  const pixels=['01111100','11212210','11212110','11222210','01111100','10111010','00101000']
  pixels.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='0')box(x-25+i*7,y-49+j*7,7,7,v==='1'?hot:white)}))
 }else if(index===4){
  box(-98,-127,196,13,hot,5);label('STAGE',0,-143)
  for(let j=0;j<8;j++)for(let i=-9;i<=9;i++){if(Math.abs(i)===4)continue
   let x=i*25,y=j*27-65-i*i*.32,c=stage===2?hot:stage===1&&j<(phase-2.5)*3.2?white:dim
   box(x-8,y,16,18,c,4);box(x-7,y+12,14,2,dark)
  }
 }else if(index===5){
  for(let i=0;i<13;i++){let x=i*34-220,h=145+90*Math.abs(sin(i*13)),u=i===6?Math.min(1,Math.max(0,(phase-2)*2),Math.max(0,(5.5-phase)*2)):0,y=121-h-u*80,c=u>.45?hot:i%3?white:'#77716a'
   box(x,y,30,h,c,4);box(x+4,y+14,22,3,dark);box(x+4,y+21,22,2,dark);label(num(i),x+15,y+h-17,dark,13)}
  line(-250,125,250,125,white,4)
 }else if(index===6){
  const x=-300+phase*78,warning=stage>0,amber='#ffcd58'
  box(-450,-80,900,210,'#273132')
  for(let y of [-80,130])line(-450,y,450,y,dim,4)
  for(let i=-440;i<450;i+=80)line(i,25,i+42,25,dim,5)
  for(let i=-68;i<130;i+=30)box(145,i,92,15,'#c6dad5',2)
  for(let i=0;i<3;i++){
   const p=(t*.8+i/3)%1
   g.globalAlpha=1-p
   ring(x,74,68+p*210,hot,3)
  }
  g.globalAlpha=1
  for(let i=0;i<3;i++)line(x-78-i*18,58+i*16,x-136-i*26,58+i*16,hot,3)
  box(x-65,42,130,64,hot,19)
  box(x-42,47,78,54,dark,13)
  box(x-29,49,46,50,hot,8)
  for(let y of [50,87])box(x+56,y,7,12,white,3)
  if(warning)ring(191,-109,24+12*(1+sin(t*7)),amber,3)
  box(164,-121,54,24,white,11)
  dot(191,-109,16,dark)
  ring(191,-109,17,warning?amber:hot,4)
  box(-240,-207,480,54,warning?amber:hot,14)
  label(warning?'⚠ Speeding car approaching':'Watching for vehicles',0,-171,dark,27)
  label(stage===2?'Wait to cross': 'Bluetooth Low Energy',0,189,stage===2?amber:white,25)
 }else if(index===7){
  const elapsed=phase%duration
  g.globalAlpha=Math.min(1,.65+elapsed*2, .65+(duration-elapsed)*2)
  g.translate(0,12*Math.exp(-elapsed*9))
  box(-267,-201,534,410,'#182133',28)
  box(-232,-158,35,11,hot,3)
  box(-220,-170,11,35,hot,3)
  label(['Select symptoms','TheronAI chat','Book a checkup'][stage],15,-142,white,31)
  line(-236,-112,236,-112)
  if(stage===0){
   ;['Headache','Fatigue','Cough'].forEach((name,i)=>{
    const on=i<2&&elapsed>i*1.15,y=-86+i*90
    box(-226,y,452,71,on?hot:dim,15)
    label(name,-85,y+45,on?dark:white,29)
    ring(178,y+35,16,on?dark:white,2)
    if(on){line(169,y+35,176,y+42,dark,4);line(176,y+42,188,y+28,dark,4)}
   })
  }else if(stage===1){
   box(-185,-87,412,70,hot,19)
   label('Any home remedies?',21,-42,dark,29)
   box(-228,6,434,113,'#30405a',19)
   if(elapsed<.75){
    for(let i=0;i<3;i++)dot(-179+i*25,60+5*sin(t*9-i),6,hot)
   }else{
    label('Let’s look at options',-11,52,white,27)
    label('for your headache.',-11,90,white,27)
   }
   if(elapsed>1.65)label('Schedule a checkup →',0,174,hot,27)
  }else{
   label('Tomorrow',0,-52,white,29)
   ;['09:30','11:00','14:30'].forEach((time,i)=>{
    const selected=i===1&&elapsed>.65
    box(-225+i*154,-14,142,73,selected?hot:dim,13)
    label(time,-154+i*154,32,selected?dark:white,27)
   })
   box(-225,96,450,77,elapsed>1.7?hot:dim,15)
   label(elapsed>1.7?'Checkup confirmed':'Confirm booking',0,145,elapsed>1.7?dark:white,28)
  }
 }else{
  const values=[.96,.82,.68,.51]
  for(let j=0;j<4;j++){
   const y=j*84-136,amount=values[j]*Math.min(1,Math.max(0,(phase-2-j*.23)/1.7))
   box(-250,y-26,76,52,j===0?hot:white,5)
   label(num(j),-212,y+8,dark,24)
   box(-147,y-9,322,18,dim,8)
   if(amount)box(-147,y-9,322*amount,18,hot,8)
   label(amount?Math.round(amount*100)+'%':'—',224,y+7,white,22)
  }
 }
 g.restore()
}
return draw
}
const studies=[
 ['Ten players can have similar average ratings and still end up in a lopsided match. A new player’s rating also carries more uncertainty than a veteran’s.',
  'The engine keeps a skill estimate, uncertainty and match history for each player. It compares several ways of building teams, including first-in-first-out, Elo and an adaptive policy.',
  'Replay the same player pool with different policies and compare team balance against queue time. Local benchmarks give a baseline for those comparisons.'],
 ['A truck can appear in hundreds of frames. An operator needs to know whether it stayed in view or left and came back, and when each visit happened.',
  'Sentinel describes drone footage, records time-stamped gate crossings and links visits using plate evidence. Operators can ask follow-up questions and inspect the original frames.',
  'OpenCV and YOLO process video locally. SQLite indexes the current analysis for each recording. A separate inspection simulator checks fleet availability and return battery before operator approval. It sends no commands to aircraft.'],
 ['A moving dashcam can see a single pothole in dozens of consecutive frames. Counting every sighting would inflate the number of hazards on the map.',
  'The pipeline reads camera frames, runs a detector and tracks candidates across frames. GPS association places observations along the route, and an offline queue supports later uploads.',
  'The test suite includes checks for GPS association and overlapping camera views. A recorded drive can also be used to exercise the pipeline from start to finish.'],
 ['A platform jump has to feel predictable even when the route changes. Monkey Level combines platforming with fruit puzzles across 50 levels.',
  'The player jumps between platforms, collects fruit in order and reaches the exit. Air dashes, vents and patrols change the timing and route in later rooms.',
  'Gameplay tests exercise landing, jumps and collection order. A short sample campaign lets players try the core mechanics before committing to longer chapters.'],
 ['Organizers need to prepare an event before visitors see it. A draft and a public listing have different audiences and permissions.',
  'The application separates account access from event creation, listing and publication. The server uses role checks around organizer actions.',
  'The seat animation illustrates a possible booking flow. The public implementation currently focuses on authentication and event management. Seat holds and checkout are future work.'],
 ['A library desk needs an accurate answer to three questions. Is the book available, who has it and when is it due?',
  'EduLib connects member records, book inventory and borrowing history through a Spring Boot service. Checkout and return operations update circulation records and feed fine calculations.',
  'Desk and fine tests cover the rules behind these operations. Browser checks exercise the interface staff use to manage circulation.'],
 ['A pedestrian at a crossing may have little time to notice a speeding car. NavSafe aims to warn people as the vehicle comes within Bluetooth range.',
  'NavSafe uses Bluetooth Low Energy to discover nearby devices. React Native handles the interface while Android services manage advertising, location and foreground behavior.',
  'The application opens in scan-only mode. Tests check the initial privacy messaging, and real-device trials are important for assessing range and reliability.'],
 ['TheronAI lets users select symptoms, ask an AI chatbot about home remedies and schedule a checkup.',
  'TheronAI connects appointment and record management in a Node.js backend with a separate Flask chatbot service. The chatbot looks up information from stored datasets.',
  'The API and chatbot have separate test scripts. The chat feature is an information lookup tool and has no established clinical accuracy.'],
 ['Someone who knows one film they like should be able to find related titles without building a viewing history.',
  'The model prepares movie text and builds numerical features using word counts or TF-IDF. It compares these features to rank other films by similarity.',
  'The recommendation depends on the quality of the metadata. Comparing results for a film with a rich description and one with a sparse description makes that limitation visible.']
]
const colors=['#599cff','#ff6661','#ffdc2d','#a5ed56','#ff6059','#c7a0ff','#43febe','#78acff','#fff186']
const summaries=[
 'A matchmaking engine that builds two teams of five. It weighs skill, rating uncertainty and time in the queue to keep matches competitive.',
 'Sentinel summarizes what a drone saw and remembers vehicle visits. Ask when a truck returned, review its plate matches and replay each crossing.',
 'A computer vision pipeline that maps potholes from dashcam footage. It tracks each defect across frames to avoid logging the same pothole twice.',
 'A 50-level platform game built in Flutter. Players chain jumps and air dashes to collect fruit in the right order and reach the exit.',
 'An event management platform that lets organizers draft, edit and publish events. Role-based permissions control who can make a listing public.',
 'A library management system that connects books, members and loans. Staff can check availability, record returns and calculate overdue fines.',
 'NavSafe uses Bluetooth Low Energy to alert nearby pedestrians when a speeding vehicle approaches, even without an internet connection.',
 'Check symptoms, ask the AI chatbot about home remedies and book a checkup with a doctor, all in one place.',
 'Pick a film to find five similar titles. The app compares cast, directors, genres and keywords without needing a viewing history.'
]
data.push(['FlowForge AI','Workflow automation','Java · Spring Boot · React · PostgreSQL','','flowforge-ai'])
colors.push('#5fffd1')
summaries.push('Turn a prompt into a workflow, test it with sample data and publish it. Follow each step as it runs and inspect failures before retrying.')
studies.push(['','A worker claims each job for a limited time. It saves progress after each step so another worker can recover interrupted runs.','The editor receives progress over server-sent events. Replaying the timeline reads saved events without sending another email.'])
 const href=repo=>'./project.html?project='+encodeURIComponent(repo)
 function posterFor(card,i,repo){
  card.id=repo
  card.style.setProperty('--accent',colors[i])
  if(i===9){card.dataset.poster='flow';card.style.setProperty('--art','url(./flow.svg)');return}
  const asset=i<6?'pair-'+(Math.floor(i/3)+1):i===6?'traffic':'print'
  card.style.setProperty('--art','url(./'+asset+'.png)')
  card.dataset.poster=asset
  card.style.setProperty('--row',(i%3)*50+'%')
 }

// Keep the original indices for diagrams, animations and poster sprites.
const workOrder=[0,1,9,2,3,4,5,6,7,8]
export const featuredData=workOrder.slice(0,4).map(i=>data[i])

export function showWork(){
 const work=document.querySelector('#work')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const active=new Set(),previews=new Map()
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(isIntersecting){
    target.classList.add('entered')
    active.add(target)
     schedule()
    const preview=previews.get(target);preview.draw(preview.time)
   }else active.delete(target)
  }

 },{threshold:0})
 

 const arcadeRepo='Retro-arcade-potfoio'
 function previewFor(card,i,name){
  const caption=document.createElement('span')
  caption.className='demo-label'
  caption.textContent='Illustrative animation'
  card.querySelector('canvas').after(caption)
  const preview={draw:graphic(card.querySelector('canvas'),i),time:0,paused:reduced.matches}
  previews.set(card,preview)
  const control=card.querySelector('.toggle')
  function syncPreview(){
   control.textContent=preview.paused?'▶':'Ⅱ'
   control.setAttribute('aria-label',(preview.paused?'Play ':'Pause ')+name+' demo')
  }
  syncPreview()
  control.onclick=()=>{preview.paused=!preview.paused;syncPreview();schedule()}
  observer.observe(card)
 }
 const selected=new URLSearchParams(location.search).get('project')
 const index=selected===arcadeRepo?data.length:data.findIndex(row=>row[4]===selected)
 if(index>=0){
  const [name,,stack,,repo]=data[index]||['Retro Arcade Portfolio','','','',arcadeRepo]
  document.title=name+' | Himanshu Mahire'
  work.setAttribute('aria-label',name+' case study')
  const study=document.createElement('article')
  study.id='study'
  study.style.setProperty('--accent',colors[index]||'#ceadff')
  work.append(study)
  renderStudy(study,index,name,stack,'https://github.com/cptWOLF01/'+repo,summaries[index],studies[index])
  if(index<data.length)previewFor(study.querySelector('.visual'),index,name)
  const more=document.createElement('div')
  more.className='more-work'
  more.innerHTML='<div><h3>View More Work</h3><a href="./work.html">View all →</a></div>'
  for(const offset of [1,2]){
   const j=workOrder[(workOrder.indexOf(index)+offset)%workOrder.length]
   const [title,,,,slug]=data[j]
   const link=document.createElement('a')
   link.href=href(slug)
   posterFor(link,j,slug)
   link.innerHTML='<div class="cover"></div>'+title
   more.append(link)
  }
  study.append(more)
 }else{
 workOrder.forEach(i=>{
  const [name,,stack,,repo]=data[i]
  const url='https://github.com/cptWOLF01/'+repo
  const card=document.createElement('article')
  card.className='project'
  posterFor(card,i,repo)
  card.innerHTML=`<div class="project-top"><h2>${name}</h2><div class="stack">${stack}</div></div>
   <div class="project-grid">
    <a class="cover" href="${href(repo)}" aria-label="View ${name} case study"></a>
    <div class="detail">
     <div class="visual"><canvas aria-hidden="true"></canvas><button class="toggle"></button></div>
     <p>${summaries[i]}</p>
     <div class="project-actions"><a class="study-button" href="${href(repo)}" aria-label="View ${name} project">View project <span aria-hidden="true">→</span></a>${github(name,url)}</div>
    </div>
   </div>`
  work.append(card)
  previewFor(card,i,name)
 })
 const arcade=document.createElement('div')
 arcade.className='arcade-study project-actions'
 const arcadeURL='https://github.com/cptWOLF01/Retro-arcade-potfoio'
 arcade.innerHTML=`<a class="study-button" href="${href(arcadeRepo)}">Arcade portfolio case study <span>→</span></a>${github('Arcade portfolio',arcadeURL)}`
 work.append(arcade)
 }
 let last=0,raf=0
 function schedule(){
  if(!raf)raf=requestAnimationFrame(frame)
 }
 function frame(now){
  raf=0
  if(![...active].some(card=>!previews.get(card).paused)){last=0;return}
  if(now-last>30){
   const advance=p=>{
    if(!p||p.paused)return
    p.time+=Math.min(.06,(now-last)/1000)
    p.draw(p.time)
   }
   for(const card of active)advance(previews.get(card))
   last=now
  }
  schedule()
 }
 window.addEventListener('resize',()=>{for(const c of active){const p=previews.get(c);p.draw(p.time)}})
 schedule()
}
