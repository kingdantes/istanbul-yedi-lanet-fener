import {build} from 'esbuild'
import fs from 'node:fs'
let js=(await build({entryPoints:['game.js'],bundle:true,minify:true,write:false,loader:{'.webp':'dataurl','.jpg':'dataurl'}})).outputFiles[0].text
fs.writeFileSync('Fener.html',fs.readFileSync('ui.html','utf8').replace('/*GAME*/',()=>js.replaceAll('</script','<\\/script')))
