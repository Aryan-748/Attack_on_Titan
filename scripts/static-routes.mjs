import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const json=f=>JSON.parse(readFileSync(f))
const slug=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const routes=['archive','intro','basement','paths','titans/founders','characters','titans','titans/scale','world','timeline','anime','manga','lore','relationships','factions','compare','quiz','bookmarks','about',...json('people.json').map(x=>'characters/'+slug(x.name)),...json('titans.json').map(x=>'titans/'+slug(x.name)),...json('world.json').lore.map(x=>'lore/'+slug(x.name))]
const html=readFileSync('dist/index.html','utf8')
for(const route of routes){mkdirSync('dist/'+route,{recursive:true});writeFileSync('dist/'+route+'/index.html',html)}
writeFileSync('dist/404.html',html)
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n')
console.log('Generated '+(routes.length+1)+' static entry points.')
