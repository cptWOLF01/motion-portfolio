import {diagram,inspectMap} from "./diagrams.js"
import arcade from './arcade-studies.json'

const match={
 title:'From a waiting pool to two teams',metric:'5 vs 5',unit:'Team format',
 layers:[
  ['Queue','Player profile','Read skill, uncertainty and match history.','Wait time','Track how long each player has waited.'],
  ['Selection','Policy','Compare arrival order, Elo and adaptive selection.','Candidate pool','Identify ten players for the match.'],
  ['Team allocation','Team balance','Compare the two sides using estimated skill.','Rating confidence','Account for players with little match history.'],
  ['Evaluation','Match quality','Compare the skill gap across teams.','Queue cost','Measure how long players waited for that split.']
 ],
 actors:['Player','Queue','Policy','Teams','Benchmark'],
 steps:['01|Join the queue','12|Send profiles and waiting times','23|Select a group of ten','34|Report the split and team ratings','14|Report queue time','42|Repeat with another selection policy'],
 flow:[['Queue','Are ten players available?','Evaluate the group.','Keep collecting players.'],['Ratings','Is the rating uncertain?','Consider confidence alongside skill.','Use the established estimate.'],['Evaluation','Is there another policy to test?','Replay the same arrivals.','Compare balance and waiting time.']],
 note:'Two teams with identical average ratings can carry very different levels of uncertainty.',
 detail:'Imagine nine regular players and one newcomer. The newcomer’s estimate may shift after only a few games. A split that looks even on paper can still put most of the uncertainty on one team.',
 result:'The benchmark makes the cost of a tighter match visible. A smaller team rating gap can be weighed against the extra time players spend waiting.',
 next:'Replay a quiet queue and a peak-hour queue. Compare the longest waits as well as the median, especially for players at the edges of the skill range.'
}
const sentinel={
 repo:'Sentinel-AI-Powered-Drone-Security-Analyst',
 title:'How Sentinel turns drone footage into searchable evidence',metric:'3 entries',unit:'Blue truck · sample replay',
 layers:[
  ['Capture','Video input','Read a live camera or a saved drone recording.','Frame index','Keep the source, frame number and time for replay.'],
  ['Scene analysis','Object tracking','YOLO detections are associated across frames. One truck can appear in hundreds of frames.','Scene description','Optional vision-language review adds context to the observations.'],
  ['Gate history','Direction','Compare each track with the configured line to record entries and exits.','Vehicle crops','Collect views of the vehicle for plate checks.'],
  ['Identity','Plate evidence','Use verified annotations or two matching OCR reads. The latter is still provisional.','Visit linking','Check for an earlier entry with a recorded exit. Similar appearance alone produces a review candidate.'],
  ['Memory','SQLite index','Keep the current recording version, events and conversation state available locally.','Evidence','Retain timestamps, crossing records and links back to the footage.'],
  ['Operator console','Briefing','Summarize observations and offer a spoken recap.','Follow-up questions','Retrieve matching events and open the relevant recording at the reported time.'],
  ['Response','Policy checks','Evaluate location, time and dwell rules independently of a vehicle match.','Fleet simulation','Review the incident and projected flight reserve before approving a simulated inspection.']
 ],
 actors:['Drone video','Vision pipeline','Gate analysis','Local memory','Operator'],
 steps:['01|Send timestamped frames','12|Pass truck tracks and vehicle crops','23|Save entry at 08:14 with verified plate DEMO42','23|Record exit at 08:26','12|Report another crossing at 11:37','23|Look up earlier visits for the plate','32|Return the completed morning visit','23|Link the second entry and record its 11:51 exit','12|Detect a new entry at 16:05','23|Store visit three with its source frame','43|Ask what the drone saw','34|Summarize the blue truck and its three entries','43|Ask when it entered','34|Return 08:14, 11:37 and 16:05 with replay links','40|Open the third entry in the recording'],
 flow:[
  ['Gate crossing','Did the truck cross inward?','Record one entry with the source frame and timestamp.','Record an exit if it crossed outward. Otherwise keep tracking.'],
  ['Plate evidence','Is there a verified plate?','Use the verified plate for this site.','Check two plate crops for matching OCR reads.'],
  ['Identity check','Is a plate ID available?','Look up earlier entries for this vehicle class and plate.','Keep the crossing. Flag visual similarities for review only.'],
  ['Visit history','Did a prior matching visit end?','Link this entry to the earlier visit.','Keep a separate entry without asserting a return.'],
  ['Evidence quality','Were both plates verified?','Mark a verified return with its timestamps.','Mark a provisional OCR match for operator review.'],
  ['Briefing','Did the operator request evidence?','Open the recording at the selected entry time.','Keep the time-stamped visit summary available.']
 ],
 note:'A track follows a vehicle across frames. An entry records a crossing. A return needs evidence linking a new entry to a completed visit.',
 detail:'Two blue trucks can look alike. Sentinel keeps visual similarity separate from plate evidence. Two matching OCR reads support a provisional link. A verified return requires verified plate evidence on both visits. If the plate is unreadable, the crossing still belongs in the timeline.',
 result:'An operator can read or listen to a recap, ask when a vehicle appeared and check the relevant footage. The visit history preserves the difference between one continuous sighting and several trips through the gate.',
 next:'Replay the same recording with verified plates, OCR alone and no plate evidence. Compare missed crossings, false links and the time it takes an operator to find the original frames.'
}
const monkey={
 title:'From a jump to a completed level',metric:'50',unit:'Campaign levels',
 layers:[
  ['Controls','Movement','Read the player’s direction.','Actions','Handle a jump or an air dash.'],
  ['World update','Platforms','Resolve movement and landing.','Room hazards','Account for vents and patrolling obstacles.'],
  ['Puzzle state','Fruit order','Check the next collection target.','Exit','Check the puzzle state when the player reaches the goal.'],
  ['Progression','Level completion','Finish the current room.','Campaign','Advance to the next challenge.']
 ],
 actors:['Player','Controls','World','Puzzle','Campaign'],
 steps:['01|Press jump','12|Apply movement','23|Report contact with fruit','32|Update the next target','23|Check the exit condition','34|Complete the room'],
 flow:[['Movement','Did the player land?','Continue from the platform.','Continue the airborne movement.'],['Collection','Is this the next fruit?','Advance the collection order.','Keep the current target.'],['Exit','Is the fruit sequence complete?','Finish at the exit.','Find the remaining fruit.']],
 note:'The route is part of the puzzle. The nearest fruit may be the wrong one to collect first.',
 detail:'A jump has two jobs. It must reach a platform and leave the player in position for the next fruit. Vents and patrols change when to move, while an air dash changes which platform is reachable.',
 result:'The sample campaign introduces the movement and ordering rules before players take on the longer sequence of rooms.',
 next:'Watch where first-time players retry a room. Separate missed landings from wrong collection choices before adjusting the layout.'
}
const cases=[match,sentinel,arcade.pothole,monkey,arcade.ticket,arcade.edulib,arcade.ble,arcade.health,arcade.movie,arcade.site]
const extras=[[],['OpenCV','YOLO','SQLite','FastAPI'],[],[],[],['Spring Boot'],['Android'],['Python'],['Python'],[]]
extras.splice(9,0,['TypeScript','Docker'])
cases.splice(9,0,{
 id:'flowforge-ai',repo:true,title:'From a draft to a recoverable run',metric:'100/100',unit:'mock runs completed',
 desc:'FlowForge AI is a visual workflow builder. For example, one payment webhook can send a receipt, notify the customer of a failure or simply record an unknown status.',
 problem:'If a worker stops just after sending an email, starting over could send a duplicate. The operator needs to see which actions finished and which deliveries are uncertain.',
 build:'Start with a blank canvas or describe the workflow in plain language. Local rules or an optional Qwen3 model produce an inactive draft. Simulate it with mock inputs, inspect the route and publish when ready.',
 detail:'Manual runs, signed webhooks and Quartz schedules feed a PostgreSQL queue. Separate workers execute the steps. If delivery is uncertain, a person reviews the action before retrying it.',
 result:'In a local test, one API and a worker with 12 execution slots completed all 100 concurrent mock workflows in 5.835 seconds, including client polling. The test used simulated endpoints.',
 next:'Measure queue wait separately from execution time. Under the burst, dispatch latency at the 95th percentile rose from 30 ms at low load to 968 ms.',
 note:'Drafting and execution are separate. Generating a workflow cannot activate it or send a message.',
 layers:[['Design','React Flow','Build a graph','Local AI','Suggest an inactive draft'],['Publish','Spring Boot','Validate the graph','PostgreSQL','Store a version'],['Execute','Worker','Claim a lease','Connectors','Perform actions'],['Monitor','Checkpoints','Record progress','SSE','Stream saved events']],
 actors:['Webhook','API','PostgreSQL','Worker','Mail service'],
 steps:['01|Send signed paid event','12|Store run and job','21|Confirm queued run','10|Acknowledge request','32|Claim job lease','23|Return version and input','32|Record paid branch','34|Send receipt','43|Confirm delivery','32|Save completion','21|Read timeline events'],
 flow:[['Publish','Does the draft pass validation?','Activate this version.','Return the draft for correction.'],['Webhook','Is the signature valid?','Queue the event.','Reject the request.'],['Claim','Is a worker available?','Lease the job.','Keep waiting in the queue.'],['Route','Is the status paid?','Send a receipt.','Email on failure. Log other states.'],['Delivery','Is delivery confirmed?','Save the completed step.','Review uncertain delivery before retrying.']]
})
const icons={'Spring Boot':'spring','React Native':'react',Tailwind:'tailwindcss'}
const symbols={
 BLE:'M5 6l12 11-5 5V2l5 5L5 18',
 SQL:'M3 6a9 4 0 1 0 18 0a9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
 GPS:'M12 2v5m0 10v5M2 12h5m10 0h5M12 4a8 8 0 1 0 .01 0',
 YOLO:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6m5-7h8v8H8z',
 Chatbot:'M3 4h18v13H9l-6 4zM7 10h10',
 Healthcare:'M12 3v18M3 12h18',Mobile:'M6 2h12v20H6zM10 18h4',
 'Real-time alerts':'M2 12h5l3-8 4 16 3-8h5',
 '3D stadium':'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10',
 AI:'M5 5h14v14H5zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z',
 CRUD:'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4',
 Dashboard:'M3 3h7v9H3zM14 3h7v5h-7zM3 16h7v5H3zM14 12h7v9h-7z',
 GSAP:'M14 2L4 14h7l-1 8 10-12h-7z',
 'TF-IDF':'M4 20V9m8 11V3m8 17v-7'
}
function tech(t){
 const slug=icons[t]||t.toLowerCase().replace(/[.-]/g,'')
 const mark=symbols[t]? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${symbols[t]}"/></svg>`:`<img src="./tech/${slug}.svg" alt="">`
 return `<span>${mark}${t}</span>`
}
export function github(name,url){
 return `<a class="repo" href="${url}" target="_blank" rel="noopener" aria-label="Open ${name} on GitHub"><img src="./tech/github.svg" alt="">GitHub ↗</a>`
}
const number=i=>String(i+1).padStart(2,'0')
export function renderStudy(root,i,name,stack,url,summary,brief){
 const d=cases[i]
 const tags=new Set([...(stack?stack.split(' · '):[]),...extras[i],...d.tags||[]])
 const sections=[['The problem',d.problem||brief[0]],['How it works',d.build||brief[1]],['Engineering decisions',d.detail],['Outcome',d.result],['Next steps',d.next]]
 if(brief)sections.splice(3,0,['Implementation notes',d.id?brief.slice(1).join(' '):brief[2]])
 root.innerHTML=`<div class="case-bar"><a href="./work.html">← All work</a>${github(name,url)}</div>
 <div class="case-head"><h2 id="study-title">${name}</h2><div><b>${d.metric}</b>${d.unit}</div></div>
 <div class="blueprint">
 <div class="views" role="group" aria-label="System diagrams">${['System architecture','Sequence','Flow'].map(label=>`<button aria-controls="diagram">${label}</button>`).join('')}</div>
 <h3>${d.title}</h3><small>${d.repo?'Project walkthrough':'Conceptual model'}</small>
 <button class="pause-map"></button>
 <div class="diagram-guide"></div>
 <div class="map-key"><span>Source / actor</span><span>Component</span><span>Data store</span><button aria-pressed="false">Enlarge</button></div>
 <div id="diagram" tabindex="0" aria-label="Scrollable diagram"></div>
 <div class="inspect" aria-live="polite"></div>
 <details><summary>Diagram details</summary><div class="transcript"></div></details>
 <p><strong>Design note</strong> ${d.note}</p></div>
 ${i===1?'<div class="visit-log"><small>Illustrative replay · fictional plate DEMO42</small><h3>When did the blue truck enter?</h3><p>The drone saw the truck enter the gate three times. It left after the first two visits. The last entry has no recorded exit.</p><div class="visits"><div>08:14<span>First entry · left 08:26</span></div><div>11:37<span>Returned · left 11:51</span></div><div>16:05<span>Third entry · exit unknown</span></div></div></div>':''}
 <h3>Tech stack</h3><div class="technologies">${Array.from(tags,tech).join('')}</div>
 ${d.badge?`<p class="award">★ ${d.badge}</p>`:''}
 <div class="case-copy">
 <div><h3>${d.projectTitle||'Overview'}</h3><p>${d.desc||summary}</p></div>
 ${sections.map(([title,text])=>`<div><h3>${title}</h3><p>${text}</p>${title==='Outcome'?'<p class="demo-note">The animations illustrate how the system works. They don’t show the actual project running.</p>':''}</div>`).join('')}
 ${brief?'<div class="visual"><canvas aria-hidden="true"></canvas><button class="toggle"></button></div>':''}
 ${d.game?`<div><h3>${d.game}</h3><p>${d.hint}</p><a target="_blank" rel="noopener" href="https://himanshu-mahire-arcade.vercel.app/?return=${d.id}">Play in Arcade ↗</a></div>`:''}
 </div>`
 const pause=root.querySelector('.pause-map')
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function syncMotion(){
  root.classList.toggle('paused',paused)
  pause.textContent=paused?'▶ Play data flow':'Ⅱ Pause data flow'
 }
 pause.onclick=()=>{paused=!paused;syncMotion()}
 syncMotion()
 const controls=root.querySelectorAll('.views button')
 function select(view){
  root.querySelector('.diagram-guide').textContent=[
   'Select a component to trace its connections.',
   'Follow the numbered messages in time order. Arrows point to the recipient.',
   'Follow the matching branch at each decision. A branch can stop, retry or skip a later check.'
  ][view]
  controls.forEach((button,n)=>button.setAttribute('aria-pressed',n===view))
  const panel=root.querySelector('#diagram')
  panel.dataset.view=view
  panel.innerHTML=diagram(d,i,view)
  const key=root.querySelector('.map-key'),info=root.querySelector('.inspect')
  key.hidden=info.hidden=view!==0
  const zoom=key.querySelector('button')
  function enlarge(on){
   panel.classList.toggle('large',on)
   zoom.setAttribute('aria-pressed',on)
   zoom.textContent=on?'Reset size':'Enlarge'
  }
  enlarge(false)
  zoom.onclick=()=>enlarge(!panel.classList.contains('large'))
  if(!view)inspectMap(panel,info,i)
  panel.scrollLeft=0
  const rows=view===0?d.layers.map(([title,a,b,c,e])=>[title,a+' — '+b,c+' — '+e]):view===1?d.steps.map(step=>{
   const [path,text]=step.split('|')
   return [d.actors[path[0]]+' → '+d.actors[path[1]],text]
  }):d.flow.map(([stage,q,y,n])=>[stage+' · '+q,'Yes — '+y,'No — '+n])
  root.querySelector('.transcript').innerHTML=rows.map(([title,...texts],j)=>'<h4>'+number(j)+' / '+title+'</h4>'+texts.map(t=>'<p>'+t+'</p>').join('')).join('')
 }
 controls.forEach((button,n)=>button.onclick=()=>select(n))
 select(0)
}
