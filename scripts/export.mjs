import {makeKeyboard} from '../src/model.mjs'
const {model}=makeKeyboard()
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {writeFileSync} from 'node:fs'
globalThis.FileReader=class{
 async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
}
const data=await new GLTFExporter().parseAsync(model,{binary:true})
writeFileSync('Himanshu-keyboard.glb',new Uint8Array(data))
