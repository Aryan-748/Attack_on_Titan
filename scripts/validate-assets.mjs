import {readFileSync,existsSync} from 'node:fs'
import {resolve,sep} from 'node:path'
const assets=JSON.parse(readFileSync('cleared-assets.json','utf8'))
const root=resolve('public','assets-cleared')+sep
const chapterIds=new Set(JSON.parse(readFileSync('media.json','utf8')).manga.map(c=>c.id))
for(const [chapter,pages] of Object.entries(assets.manga??{}))if(!chapterIds.has(chapter)||!Array.isArray(pages)||!pages.length)throw Error('Invalid manga chapter or page list: '+chapter)
const rows=[...Object.entries(assets.characters).flatMap(([person,stages])=>Object.entries(stages).map(([stage,a])=>[person+'/'+stage,a,'image'])),...Object.entries(assets.titans).map(([k,a])=>[k,a,'model']),...Object.entries(assets.founders).map(([k,a])=>[k,a,'model']),...Object.entries(assets.titanIllustrations??{}).map(([k,a])=>[k,a,'image']),...Object.entries(assets.manga??{}).flatMap(([chapter,pages])=>pages.map((a,i)=>['manga/'+chapter+'/'+(i+1),a,'image']))]
for(const [key,a,type] of rows){
  if(!a?.src?.startsWith('/assets-cleared/')||!a.credit||!a.source||!a.license||!a.permission)throw Error(key+': a local approved file, credit, source, license and permission record are required')
  const file=resolve('public',a.src.slice(1));if(!file.startsWith(root)||!existsSync(file))throw Error(key+': missing or nonlocal asset')
  if(type==='model'&&!/\.(glb|gltf)$/i.test(file))throw Error(key+': GLB/glTF required')
  if(type==='image'&&!/\.(webp|png|jpg|jpeg|avif)$/i.test(file))throw Error(key+': raster image required')
}
console.log('Asset manifest valid · '+rows.length+' explicitly registered assets. Rights must still be reviewed manually.')
