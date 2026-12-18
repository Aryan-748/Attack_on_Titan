import assets from './cleared-assets.json'
import {playEffect} from './sound'
type Chapter={id:string,title:string,group:string,date:string,s:number,summary:string}
type Page={src:string,credit:string,source:string,license:string,permission:string}
const escape=(v:unknown)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const approved=assets.manga as Record<string,Page[]>
const publisher='https://kodansha.us/series/attack-on-titan/'
export function mangaDesk(host:HTMLElement,chapters:Chapter[],initial?:string){
 let index=Math.max(0,chapters.findIndex(c=>c.id===initial)),page=0
 const draw=()=>{
  const chapter=chapters[index]
  if(!chapter){host.innerHTML='<p class="lock">No manga chapters are visible at this spoiler level.</p>';return}
  const pages=approved[chapter.id]??[],art=pages[page]
  host.innerHTML=`<div class="manga-desk-head"><div><p class="eyebrow">Manga reading room</p><h2>${escape(chapter.title)}</h2><p class="mono">Chapter ${escape(chapter.id)} · ${escape(chapter.group)}</p></div><label>Jump to chapter<select aria-label="Select manga chapter">${chapters.map(c=>`<option value="${escape(c.id)}" ${c.id===chapter.id?'selected':''}>${escape(c.id)} · ${escape(c.title)}</option>`).join('')}</select></label></div><div class="manga-reading">${art?`<figure><img src="${escape(art.src)}" alt="Chapter ${escape(chapter.id)}, page ${page+1}" decoding="async"><figcaption>${escape(art.credit)}</figcaption></figure><div class="manga-controls"><button data-page="-1" ${page===0?'disabled':''}>Previous page</button><span>Page ${page+1} / ${pages.length}</span><button data-page="1" ${page===pages.length-1?'disabled':''}>Next page</button></div>`:`<p>The chapter record is available. No manga scans are hosted without redistribution permission.</p><a class="manga-publisher" href="${publisher}" target="_blank" rel="noopener noreferrer">Open the official manga collection ↗</a>${chapter.id==='1'?'<p class="manga-preview-note">The publisher offers a free Chapter 1 preview.</p>':''}`}</div><div class="manga-controls"><button data-chapter="-1" ${index===0?'disabled':''}>Previous chapter</button><span aria-live="polite">Chapter ${escape(chapter.id)}</span><button data-chapter="1" ${index>=chapters.length-1?'disabled':''}>Next chapter</button></div>`
  host.querySelector('select')!.onchange=e=>{index=chapters.findIndex(c=>c.id===(e.target as HTMLSelectElement).value);page=0;playEffect('paper');draw();host.querySelector('select')!.focus()}
  host.querySelectorAll<HTMLButtonElement>('[data-chapter],[data-page]').forEach(b=>b.onclick=()=>{const selector=b.dataset.chapter!==undefined?'[data-chapter="'+b.dataset.chapter+'"]':'[data-page="'+b.dataset.page+'"]';if(b.dataset.chapter!==undefined){index=Math.max(0,Math.min(chapters.length-1,index+Number(b.dataset.chapter)));page=0}else page=Math.max(0,Math.min(pages.length-1,page+Number(b.dataset.page)));playEffect('paper');draw();const next=host.querySelector<HTMLButtonElement>(selector);if(next&&!next.disabled)next.focus();else host.querySelector('select')?.focus()})
 }
 draw()
}
