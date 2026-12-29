import './styles/home.css'

export function setupHome(){
 const root=document.querySelector('#home-intro')
 const board=document.querySelector('#keyboard')
 const main=root.parentElement
 const model=root.querySelector('.model')
 const glyphs=[...root.querySelectorAll('.display-name path')]
 const menu=document.querySelector('#home-menu')
 const header=document.querySelector('header')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
 const tick=()=>root.querySelector('time').textContent=clock.format(new Date())
 tick()
 setInterval(tick,15000)
 function setMenu(open){
  header.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
 }
 menu.onclick=()=>setMenu(!header.classList.contains('open'))
 document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})
 let placed=false,visible=true,shown=0,pose=0,move
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting})
 observer.observe(model)
 function reset(){
  move?.cancel()
  setMenu(false)
  placed=false
  visible=true
  pose=shown=0
  main.prepend(board)
  for(const path of glyphs)path.classList.remove('typed')
 }
 function update(ms,count){
  if(!document.body.classList.contains('done'))return 0
  if(!placed){
   placed=true
   // Start at the loader's visual bounds and finish in the responsive grid.
   const from=board.getBoundingClientRect()
   model.append(board)
   if(!reduced.matches&&ms<6000){
    const dy=from.top+from.height/2-model.getBoundingClientRect().top-model.offsetHeight/2
    move=board.animate([
     {transform:'translateY('+dy+'px) scale('+from.width/board.offsetWidth+') rotate(0deg)'},
     {transform:getComputedStyle(board).transform}
    ],{duration:980,easing:'cubic-bezier(.2,.75,.2,1)'})
   }
  }
  const t=Math.max(0,Math.min(1,(ms-5200)/980))
  pose=reduced.matches?1:t*t*(3-2*t)
  // The space has a keystroke but no outline. Reveal the period at the end.
  const target=count-(count>8?1:0)+(ms>=8000&&count===15?1:0)
  while(shown<target&&shown<glyphs.length)glyphs[shown++].classList.add('typed')
  if(ms>=8300&&count===15&&!document.body.classList.contains('finished')){
   document.body.classList.add('finished')
  }
  return visible?(reduced.matches?0:pose):0
 }
 return {reset,update,get pose(){return pose}}
}
