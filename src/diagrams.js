import {maps} from './architecture.js'
const paths={
 user:'M24 24a9 9 0 1 0-.01 0M7 43q0-14 17-14t17 14Z',
 team:'M19 23a8 8 0 1 0-.01 0M4 41q0-13 15-13t15 13ZM32 8a8 8 0 0 1 0 15m1 5q11 1 11 13h-5',
 db:'M5 11a19 7 0 1 0 38 0a19 7 0 1 0-38 0v26a19 7 0 0 0 38 0V11M5 24a19 7 0 0 0 38 0',
 queue:'M5 9h6v6H5zM17 12h25M5 22h6v6H5zM17 25h20M5 35h6v6H5zM17 38h15',
 chart:'M5 5v38h39M12 35V24h6v11zM24 35V16h6v19zM36 35V7h6v28z',
 chip:'M9 9h30v30H9zM17 17h14v14H17zM16 3v6m8-6v6m8-6v6M16 39v6m8-6v6m8-6v6M3 16h6m-6 8h6m-6 8h6M39 16h6m-6 8h6m-6 8h6',
 camera:'M4 14h10l4-6h12l4 6h10v26H4zM24 35a9 9 0 1 0-.01 0',
 drone:'M12 12l24 24M12 36l24-24M12 20a8 8 0 1 0-.01 0M36 20a8 8 0 1 0-.01 0M12 44a8 8 0 1 0-.01 0M36 44a8 8 0 1 0-.01 0',
 server:'M4 6h40v15H4zM4 27h40v15H4zM10 14h2m5 0h2m10 0h8M10 35h2m5 0h2m10 0h8',
 screen:'M3 6h42v29H3zM24 35v8M14 43h20M10 25l8-9 8 6 10-11',
 battery:'M3 13h37v22H3zM40 21h5v6h-5M10 20v8m8-8v8',
 pin:'M24 45Q8 28 8 19a16 16 0 1 1 32 0Q40 28 24 45ZM24 25a6 6 0 1 0-.01 0',
 clock:'M24 44a20 20 0 1 0-.01 0M24 12v13l10 5',
 target:'M24 40a16 16 0 1 0-.01 0M24 2v12m0 20v12M2 24h12m20 0h12M24 27a3 3 0 1 0-.01 0',
 game:'M4 33Q3 10 16 12h16q13-2 12 21-1 12-12-1H16Q5 45 4 33ZM11 22h10m-5-5v10m14-5h1m5-4h1',
 grid:'M5 5h15v15H5zM28 5h15v15H28zM5 28h15v15H5zM28 28h15v15H28z',
 flag:'M9 44V6q8-5 16 0t16 0v20q-8 5-16 0t-16 0',
 bolt:'M28 3L8 27h13l-2 18 21-26H26z',
 key:'M17 30a13 13 0 1 1 12-12l16 16v9H34v-6h-6zM13 13h3',
 book:'M24 12Q15 5 3 9v29q12-4 21 3 9-7 21-3V9q-12-4-21 3v29',
 radio:'M12 12l24 24-12 9V3l12 9-24 24M6 15q-5 9 0 18m36-18q5 9 0 18',
 car:'M5 34V20l6-12h26l6 12v14zM5 20h38M9 34v6h6v-6m18 0v6h6v-6M11 27h5m16 0h5',
 phone:'M12 3h24v42H12zM20 38h8M19 9h10',
 chat:'M4 6h40v29H20L9 44v-9H4zM12 17h24m-24 9h15',
 film:'M4 6h40v36H4zM12 6v36M36 6v36M4 18h8m-8 12h8m24-12h8m-8 12h8M20 17l10 7-10 7z'
}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
function label(x,y,str,limit=22,size=16){
 const lines=['']
 for(const word of str.split(' ')){
  if(lines.at(-1)&&lines.at(-1).length+word.length>=limit)lines.push('')
  lines[lines.length-1]+=(lines.at(-1)?' ':'')+word
 }
 return '<text text-anchor="middle" font-size="'+size+'">'+lines.map((l,i)=>'<tspan x="'+x+'" y="'+(y+5+(i-(lines.length-1)/2)*(size+3))+'">'+escape(l)+'</tspan>').join('')+'</text>'
}
function arrow(path,back=false){
 return '<path d="'+path+'" class="route" marker-end="url(#tip)" '+(back?'stroke-dasharray="6 6"':'')+'/><path class="packet" d="'+path+'" pathLength="100"/>'
}
function position(id){
 const n=id.charCodeAt(0)-65
 return [150+n%5*300,152+Math.floor(n/5)*216]
}
function wire(pair,reverse){
 let [x,y]=position(pair[0]),[u,v]=position(pair[1])
 const dx=Math.sign(u-x),dy=Math.sign(v-y)
 if(!dy){
  const offset=reverse?-dx*22:0
  return ['M'+(x+dx*102)+' '+(y+offset)+'H'+(u-dx*104),(x+u)/2,y+offset+(offset>0?19:-15)]
 }
 if(!dx&&Math.abs(y-v)===216){
  const offset=reverse?dy*48:0
  return ['M'+(x+offset)+' '+(y+dy*59)+'V'+(v-dy*62),x+offset,(y+v)/2]
 }
 if(!dx){
  const lane=x+(pair==='OE'?132:-130)
  return ['M'+x+' '+(y+dy*59)+'V'+(y+dy*86)+'H'+lane+'V'+(v-dy*86)+'H'+u+'V'+(v-dy*62),lane,(y+v)/2+60]
 }
 const bus=y+dy*108+(pair==='HD'?24:pair==='CI'?-24:0)
 if(Math.abs(v-y)>216){
  const lane=u+(u===1350?-132:dx*128)
  return ['M'+(x+dx*67)+' '+(y+dy*59)+'V'+bus+'H'+lane+'V'+v+'H'+(u+(u===1350?-104:dx*104)),(x+u)/2,bus]
 }
 return ['M'+(x+dx*63)+' '+(y+dy*59)+'V'+bus+'H'+(u-dx*63)+'V'+(v-dy*62),(x+u)/2,bus]
}
function architecture(i){
 const map=maps[i]
 const zones=map.zones.map((name,n)=>{
  const x=150+n*300
  return '<g class="zone"><rect x="'+(x-126)+'" y="10" width="252" height="668" rx="17"/>'+label(x,45,name,25,19)+'</g>'
 }).join('')
 const pairs=map.edges.split(',')
 const routes=pairs.map((edge,n)=>{
  const pair=edge.slice(0,2),title=edge.slice(3)
  const [path,x,y]=wire(pair,pairs.some(e=>e.startsWith(pair[1]+pair[0])))
  return '<g class="connection" data-edge="'+pair+'" style="--delay:-'+(n%7)*.37+'s">'+arrow(path,pair[0]>pair[1])+label(x,y,title,17,16)+'</g>'
 }).join('')
 const boxes=Object.entries(map.nodes).map(([id,value])=>{
  const [x,y]=position(id),[glyph,name,info]=value.split('|')
  const kind=glyph==='db'?'storage':['user','drone','camera'].includes(glyph)||['A','F'].includes(id)&&['game','radio','car'].includes(glyph)?'external':'module'
  return '<g class="component '+kind+'" tabindex="0" role="button" aria-pressed="false" aria-label="'+name+', '+info+'" data-node="'+id+'" transform="translate('+x+' '+y+')"><rect x="-99" y="-56" width="198" height="112" rx="12"/><path class="glyph" transform="translate(-16 -47) scale(.68)" d="'+paths[glyph]+'"/>'+label(0,6,name,25,18)+'<g class="sub">'+label(0,33,info,28,15)+'</g></g>'
 }).join('')
 return [1500,690,zones+routes+boxes]
}
export function inspectMap(panel,output,i){
 const map=maps[i],svg=panel.querySelector('svg')
 const nodes=[...svg.querySelectorAll('[data-node]')]
 const routes=[...svg.querySelectorAll('[data-edge]')]
 const name=id=>map.nodes[id].split('|')[1]
 function focus(id){
  const near=new Set([id]),messages=[]
  routes.forEach((line,n)=>{
   const edge=line.dataset.edge,active=id&&edge.includes(id)
   line.classList.toggle('muted',!!id&&!active)
   if(!active)return
   const [a,b]=edge
   near.add(a);near.add(b)
   messages.push('<span>'+name(a)+' → '+name(b)+' · '+map.edges.split(',')[n].slice(3)+'</span>')
  })
  nodes.forEach(node=>{
   node.classList.toggle('muted',!!id&&!near.has(node.dataset.node))
   node.setAttribute('aria-pressed',node.dataset.node===id)
  })
  output.innerHTML=id?'<div><strong>'+name(id)+'</strong><button>Show all</button></div><p>'+(map.details?.[id]||map.nodes[id].split('|')[2])+'</p><div class="contracts">'+messages.join('')+'</div>':'<p>'+map.description+'</p>'
  if(id)output.querySelector('button').onclick=()=>focus(null)
 }
 nodes.forEach(node=>{
  node.onclick=()=>focus(node.getAttribute('aria-pressed')==='true'?null:node.dataset.node)
  node.onkeydown=e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();node.onclick()}
  }
 })
 svg.onclick=e=>{if(!e.target.closest('[data-node]'))focus(null)}
 focus(null)
}
function sequence(d){
 const height=130+d.steps.length*94
 const lanes=d.actors.map((a,i)=>{
  const x=120+i*240
  return '<path class="life" d="M'+x+' 74V'+(height-25)+'"/><rect x="'+(x-99)+'" y="18" width="198" height="56" rx="10"/>'+label(x,46,a,20,18)
 })
 const messages=d.steps.map((step,i)=>{
  const [pair,text]=step.split('|'),x=120+240*pair[0],u=120+240*pair[1],y=158+94*i
  return '<g class="message" style="--step:'+i+';--total:'+d.steps.length+'"><g class="phase">'+label(35,y-8,String(i+1).padStart(2,'0'),4,16)+'</g><rect x="'+(u-5)+'" y="'+(y-10)+'" width="10" height="28"/>'+arrow('M'+x+' '+y+'H'+(u+Math.sign(x-u)*8),x>u)+label((x+u)/2,y-37,text,Math.max(28,Math.abs(x-u)/9),15)+'</g>'
 })
 return [1200,height,lanes.join('')+messages.join('')]
}
// Y or N continues to the next decision. B rejoins both outcomes. Other paths exit or retry.
const branches=['YBY','YBYYBB','BYBY','BBY','YYYYY','YYYY','YYBY','YBYY','BNYB','YYYYY','NNBNB']
function flow(d,index){
 let body='<rect x="530" y="8" width="140" height="44" rx="22"/>'+label(600,30,'Start')+arrow('M600 52V90')
 d.flow.forEach(([stage,question,yes,no],i)=>{
  const y=162+i*258,mode=branches[index][i]
  body+='<path class="decision" d="M600 '+(y-70)+'l174 70-174 70-174-70Z"/>'+label(600,y,question,23,16)+label(600,y-91,stage,40,15)
  ;[yes,no].forEach((text,j)=>{
   const x=j?990:210,sign=j?1:-1
   body+='<g class="'+(j?'negative':'positive')+'">'+arrow('M'+(600+sign*174)+' '+y+'H'+(x-sign*142))+label(600+sign*210,y-16,j?'No':'Yes',6,16)+'</g>'
   body+='<rect x="'+(x-140)+'" y="'+(y-60)+'" width="280" height="120" rx="14"/>'+label(x,y,text,31,15)
   const next=mode==='B'||mode===(j?'N':'Y')
   if(index===1&&j&&(i===2||i===3)){
    const lane=i===2?1180:1150
    body+=arrow('M1130 '+y+'H'+lane+'V1321H600V1380')
   }else if(!j&&((index===8&&i===1)||(index===10&&i===1))){
    // A direct title match skips partial lookup. A return URL skips the room.
    body+=arrow('M70 '+y+'H30V'+(y+385)+'H600V'+(y+444))
   }else if(next&&i<d.flow.length-1){
    body+=arrow('M'+x+' '+(y+60)+'v50Q'+x+' '+(y+127)+' '+(x-sign*17)+' '+(y+127)+'H600V'+(y+186))
   }else{
    const end=/keep tracking|collecting players|retry|reassess|refresh|continue capture|scanning|another selection|more detail|waiting|replay|monitoring|next frame/i.test(text)?'Repeat':'End'
    body+=arrow('M'+x+' '+(y+60)+'v42')+'<rect x="'+(x-62)+'" y="'+(y+105)+'" width="124" height="38" rx="19"/>'+label(x,y+124,end)
   }
  })
 })
 return [1200,70+d.flow.length*258,body]
}
export function diagram(d,i,view){
 const [w,h,body]=view===0?architecture(i):view===1?sequence(d):flow(d,i)
 return '<svg role="'+(view?'img':'group')+'" aria-label="'+['System architecture','Message sequence','Decision flow'][view]+'" viewBox="0 0 '+w+' '+h+'"><defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5 0 10Z"/></marker></defs>'+body+'</svg>'
}
