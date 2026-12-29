import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

export function makeKeyboard(){
const model=new T.Group(), keys=[]
const materials={}
function mesh(geo,color,x,y,z,name){
 const mat=materials[color]??=new T.MeshStandardMaterial({color,roughness:.53})
 const m=new T.Mesh(geo,mat)
 m.position.set(x,y,z)
 m.name=name
 model.add(m)
 return m
}
function block(w,h,d,r,color,x,y,z,name){
 return mesh(new RoundedBoxGeometry(w,h,d,3,r),color,x,y,z,name)
}
block(18.85,.69,6.95,.16,0x302f31,0,-.35,0,'case')
block(15.16,.085,5.13,.06,0x0c0b0a,-1.66,0,.43,'plate')
block(3.16,.08,4.25,.05,0x171513,7.73,0,-1.24,'numpad')
const cream=0xe1daca,amber=0xff591d,black=0x292829
const shapes=new Map()
function add(label,x,z,w,color,code){
 const height=z< -2?.81:.72
 const id=w+":"+height
 let geo=shapes.get(id)
 if(!geo){
 geo=new RoundedBoxGeometry(w-.06,height,.94,2,.092)
 const pos=geo.attributes.position, shades=[]
 for(let i=0;i<pos.count;i++){
  const t=pos.getY(i)/height+.5
  const a=pos.getX(i)*(1-.235*t/w), b=pos.getZ(i)*(1-.235*t)
  const light=(.075+.925*t**1.6)*(.95+.05*a/w)
  shades.push(light,light,light)
  pos.setXYZ(i,a,pos.getY(i)+t*(.045*(a/(w*.5))**2-.035*b),b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 geo.computeVertexNormals()
 shapes.set(id,geo)
 }
 const key=mesh(geo,color,x-9.16+w/2,height/2+.065,z,code)
 key.material.vertexColors=true
 key.userData={code,label,code,w,base:key.position.y,height,dark:color===black}
 keys.push(key)
}
function row(z,list,start=0){
 let x=start
 for(const item of list){
  if(typeof item==='number'){x+=item;continue}
  const [label,w=1,color=cream,code=label]=Array.isArray(item)?item:[item]
  add(label,x,z,w,color,code);x+=w
 }
}
const dark=(label,w=1,code=label)=>[label,w,black,code]
const gold=(label,w=1,code=label)=>[label,w,amber,code]
const functions=(n,c)=>Array.from({length:4},(_,i)=>['F'+(n+i),1,c])
row(-2.78,[gold('Esc',1,'Escape'),1,...functions(1,black),.5,...functions(5,amber),.5,...functions(9,black)])
row(-1.57,[...'~1234567890-=',dark('←',2,'Backspace')])
row(-.57,[dark('Tab',1.5),...'QWERTYUIOP[]',['\\',1.5]])
row(.43,[dark('Caps',1.75,'CapsLock'),..."ASDFGHJKL;'",gold('Enter',2.25)])
row(1.43,[dark('Shift',2.25,'ShiftLeft'),...'ZXCVBNM,./',dark('Shift',2.75,'ShiftRight')])
row(2.43,[dark('Ctrl',1.25,'ControlLeft'),dark('Win',1.25,'MetaLeft'),dark('Alt',1.25,'AltLeft'),gold(' ',6.25,'Space'),dark('Alt',1.25,'AltRight'),dark('Fn',1.25),dark('☰',1.25,'ContextMenu'),dark('Ctrl',1.25,'ControlRight')])
for(const [i,nums] of ['789','456','123','0.'].entries()){
 row(-2.78+i*1.045,[...nums].map(n=>gold(n,n==='0'?2:1,'Numpad'+(n==='.'?'Decimal':n))),15.39)
}
row(1.43,[dark('↑',1,'ArrowUp')],16.39)
row(2.43,[dark('←',1,'ArrowLeft'),dark('↓',1,'ArrowDown'),dark('→',1,'ArrowRight')],15.39)
return {model,keys}
}
