import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=f=>JSON.parse(readFileSync(f,'utf8'))
const unique=(items,key,label)=>{assert.equal(new Set(items.map(x=>x[key])).size,items.length,label+' unique identifiers')}
const people=read('people.json'),titans=read('titans.json'),media=read('media.json'),world=read('world.json')
const groups={people,titans,...media,...world}
for(const [label,items] of Object.entries(groups)){
 assert(items.length,label+' populated')
 unique(items,label==='anime'||label==='manga'?'id':'name',label)
 for(const item of items){assert(Number.isInteger(item.s)&&item.s>=1&&item.s<=4,label+' spoiler season');if('intro' in item)assert(item.intro&&item.source,label+' content and source')}
}
assert.equal(titans.length,9)
assert.deepEqual(titans.map(t=>t.height),[4,5,13,14,15,15,15,17,60])
assert.equal(media.manga.length,139)
for(const x of media.anime)assert(x.summary&&x.date&&x.title)
for(const x of world.locations)assert(x.x>=0&&x.x<=100&&x.y>=0&&x.y<=100)
console.log(Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.length])))
