import fs from 'node:fs'
import {defineConfig} from 'vite'
import {viteSingleFile} from 'vite-plugin-singlefile'
const credits=['credits.txt','src/fonts/Bricolage-LICENSE.txt',...['matter-js','devicon','@fontsource-variable/space-grotesk'].map(pkg=>'node_modules/'+pkg+'/LICENSE')].map(path=>fs.readFileSync(path,'utf8')).join('\n')
export default defineConfig({plugins:[viteSingleFile(),{
 name:'credits',
 configureServer(server){
  server.middlewares.use((req,res,next)=>{
   if(/^\/(about|project|work|resume|contact)\.html$/.test(req.url.split('?')[0]))req.url='/index.html'
   next()
  })
 },
 closeBundle(){
  for(const page of ['about','project','work','resume','contact'])fs.copyFileSync('dist/index.html','dist/'+page+'.html')
 },
 transformIndexHtml(html){return html.replace('</body>',()=>'<template id="credits">'+credits.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>')}
}]})
