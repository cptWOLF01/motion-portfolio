import './styles/theme.css'
const root=document.documentElement
const toggle=document.getElementById('theme')
const light=()=>root.dataset.theme==='light'
function label(){
 toggle.title='Switch to '+(light()?'dark':'light')+' mode'
 toggle.setAttribute('aria-label',toggle.title)
}
label()
function change(){
 const theme=light()?'dark':'light'
 root.dataset.theme=theme
 label()
 try{localStorage.setItem('hm-theme',theme)}catch{}
 if(location.protocol==='file:'&&location.search.includes('theme=')){
  const url=new URL(location.href)
  url.searchParams.set('theme',theme)
  try{history.replaceState(history.state,'',url)}catch{}
 }
}
// Local files may have isolated storage per HTML document.
if(location.protocol==='file:'){
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]')
  if(!link)return
  const url=new URL(link.href)
  if(url.protocol==='file:'&&url.pathname.endsWith('.html')&&url.pathname!==location.pathname){
   url.searchParams.set('theme',light()?'light':'dark')
   link.href=url.href
  }
 },true)
}
let running=false
toggle.onclick=()=>{
 if(running)return
 if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){
  change()
  return
 }
 const box=toggle.getBoundingClientRect()
 const x=box.left+box.width/2,y=box.top+box.height/2
 const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
 root.style.setProperty('--origin',x+'px '+y+'px')
 root.style.setProperty('--radius',Math.ceil(radius)+'px')
 running=true
 root.classList.add('waving')
 const transition=document.startViewTransition(change)
 transition.finished.finally(()=>{running=false;root.classList.remove('waving')})
}

