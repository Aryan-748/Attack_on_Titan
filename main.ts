import './styles.css'
import {film,reduced} from './cinema'
import {gsap} from 'gsap'
import Fuse from 'fuse.js'
import people from './people.json'
import titans from './titans.json'
import world from './world.json'
import media from './media.json'
type RecordItem={name:string;s:number;intro:string;source:string;[key:string]:any}
type Entry={name:string;s:number;url:string;intro:string;type:string}
const root=document.querySelector('main')!,head=document.querySelector('header')!,dialog=document.querySelector('dialog')!
const read=(k:string,d:any)=>{try{return JSON.parse(localStorage.getItem('paths:'+k)||'null')??d}catch{return d}}
const save=(k:string,v:any)=>{try{localStorage.setItem('paths:'+k,JSON.stringify(v))}catch{}}
let level=Number(read('level',4)),marks:string[]=read('marks',[]),recent:string[]=read('recent',[]),watched:string[]=read('watched',[]),dispose:()=>void=()=>{},path=location.pathname.replace(/\/$/,'')||'/'
const slug=(v:string)=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const escape=(v:any)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const nameOf=(p:any)=>p.name==='Historia Reiss'&&level<2?'Krista Lenz':p.name
const personURL=(p:any)=>'/characters/'+slug(typeof p==='string'?p:p.name)
const titanURL=(p:any)=>'/titans/'+slug(p.name)
const loreURL=(p:any)=>'/lore/'+slug(p.name)
const accessible=(p:any)=>p.s<=level
const source=(r:any)=>'<div class="source">CANON REFERENCE · '+escape(r.source)+'<br><a href="https://aot-portal.com/" target="_blank" rel="noopener">Official portal</a> · <a href="https://kodansha.us/series/attack-on-titan/" target="_blank" rel="noopener">Manga publisher</a></div>'
const nav=[['Archive','/archive'],['Characters','/characters'],['Titans','/titans'],['World','/world'],['Timeline','/timeline'],['Media','/anime'],['Lore','/lore']]
const allNav=[...nav,['Scale','/titans/scale'],['Manga','/manga'],['Factions','/factions'],['Relationships','/relationships'],['Compare','/compare'],['Quiz','/quiz'],['Bookmarks','/bookmarks'],['About','/about']]
const $=(s:string,el:ParentNode=root)=>el.querySelector<HTMLElement>(s)!
const $$=(s:string,el:ParentNode=root)=>Array.from(el.querySelectorAll<HTMLElement>(s))
const links=(items:string[])=>items.map(x=>{let p=people.find(y=>y.name===x);return p&&accessible(p)?'<a class="chip" href="'+personURL(p)+'">'+escape(nameOf(p))+'</a>':''}).join('')
function header(){
 head.className=path==='/'?'home':''
 head.innerHTML='<a href="/" class="logo" aria-label="The Paths Archive home"><img src="/mark.svg" alt=""><span><b>THE PATHS ARCHIVE</b><small>進撃の巨人 · UNOFFICIAL</small></span></a><nav>'+nav.map(([n,u])=>'<a class="'+(path===u||path.startsWith(u+'/')?'on':'')+'" href="'+u+'">'+n+'</a>').join('')+'</nav><div class="actions"><button class="menu-toggle" aria-expanded="false" aria-label="Toggle navigation">Menu</button><button id="openSearch" aria-label="Search archive">⌕ Search</button><select id="spoilers" aria-label="Spoiler protection">'+['No spoilers','Season 1','Season 2','Season 3','All seasons'].map((x,i)=>'<option value="'+i+'" '+(level===i?'selected':'')+'>'+x+'</option>').join('')+'</select></div>'
 head.querySelector('#openSearch')!.addEventListener('click',search)
 head.querySelector('#spoilers')!.addEventListener('change',e=>{level=Number((e.target as HTMLSelectElement).value);save('level',level);render()})
 head.querySelector('.menu-toggle')!.addEventListener('click',e=>{let open=head.querySelector('nav')!.classList.toggle('open');(e.target as HTMLElement).setAttribute('aria-expanded',String(open))})
}
const footer=()=>'<div class="bottom"><span>THE PATHS ARCHIVE / UNOFFICIAL FAN PROJECT</span><div class="chips">'+allNav.filter(([n,u])=>!nav.some(v=>v[1]===u)).map(([n,u])=>'<a href="'+u+'">'+n+'</a>').join('')+'</div></div>'
const mast=(n:string,t:string,sub:string)=>'<div class="mast"><span class="eyebrow">'+n+'</span><h1>'+t+'</h1><p>'+sub+'</p></div>'
const tile=(n:string,u:string,p:string,label:string)=>'<a class="tile" href="'+u+'"><span class="num">'+label+'</span><h2>'+escape(n)+'</h2><p>'+escape(p)+'</p><span class="arr">Explore ⟶</span></a>'
const shell=(html:string)=>root.innerHTML='<div class="shell">'+html+footer()+'</div>'
const record=(label:string,n:string,text:string,url:string)=>'<a class="record" href="'+url+'"><span class="mono">'+escape(label)+'</span><b>'+escape(n)+'</b><p>'+escape(text)+'</p><span class="arr">⟶</span></a>'
const locked=()=>'<div class="lock">This record contains material beyond your spoiler setting. Change the season selector to access it.</div>'
function bookmark(url:string){return '<button class="bookmark" data-url="'+url+'">'+(marks.includes(url)?'★ Saved':'☆ Bookmark')+'</button>'}
function seen(u:string){recent=[u,...recent.filter(x=>x!==u)].slice(0,12);save('recent',recent)}
function archive(){
 shell('<div class="archive-hero"><span class="eyebrow">A FIELD ARCHIVE OF THE WORLD WITHIN THE WALLS</span><h1>Beyond the walls</h1><p>Uncover a century of secrets. Examine the powers that shaped humanity’s survival.</p><a class="cta" href="/titans/scale">Enter the Titan exhibition ⟶</a></div><div class="tiles">'+[
 ['Character dossiers','/characters','Search the soldiers, civilians and inheritors of the world.',people.length+' RECORDS'],
 ['The Nine Titans','/titans','Measure each form and trace the history of its power.','09 TITANS'],
 ['World atlas','/world','Navigate the walled districts and the world beyond.','MAP'],
 ['Historical record','/timeline','Trace the events that transformed the world.','TIMELINE'],
 ['Anime archive','/anime','Episode guide, viewing order and watch tracker.','ANIME'],
 ['Manga archive','/manga','Volume and chapter index.','MANGA'],
 ['Lore and technology','/lore','Investigate the systems that govern the world.','LORE'],
 ['Relationship explorer','/relationships','Explore personal ties and allegiances.','GRAPH'],
 ['Factions','/factions','Examine military and political groups.','FACTIONS'],
 ['Compare records','/compare','Analyze two characters or Titans side by side.','COMPARE'],
 ['Scout knowledge test','/quiz','Challenge your knowledge of the series.','QUIZ'],
 ['Personal archive','/bookmarks','Return to saved and recently opened records.','BOOKMARKS']
 ].map(x=>tile(x[0],x[1],x[2],x[3])).join('')+'</div>')
}
function characters(){
 shell(mast('PERSONNEL DIVISION','Character dossiers','Explore the people whose choices shaped the fate of the walls.')+'<div class="tools"><input id="filter" placeholder="Search by name or keyword" aria-label="Search characters"><select id="faction" aria-label="Filter faction"><option value="">All factions</option>'+[...new Set(people.filter(accessible).map(x=>x.faction))].sort().map(x=>'<option>'+escape(x)+'</option>').join('')+'</select><select id="arc" aria-label="Filter story arc"><option value="">All story arcs</option>'+ (level===4?[...new Set(people.map(x=>x.arc))].sort().map(x=>'<option>'+escape(x)+'</option>').join(''):'')+'</select><small id="count"></small></div><div class="records" id="records"></div>')
 function update(){const q=($('#filter') as HTMLInputElement).value.toLowerCase(),f=($('#faction') as HTMLSelectElement).value,a=($('#arc') as HTMLSelectElement).value
 let filtered=people.filter(p=>accessible(p)&&(!f||p.faction===f)&&(!a||p.arc===a)&&(nameOf(p)+' '+p.intro+(level===4?' '+p.role+' '+p.skill:'')).toLowerCase().includes(q));$('#count').textContent=filtered.length+' records';$('#records').innerHTML=filtered.map((p,i)=>record(String(i+1).padStart(2,'0'),nameOf(p),p.intro,personURL(p))).join('')||'<div class="empty">No matching records.</div>'}
 if(level<4){$('#faction').hidden=true;$('#arc').hidden=true}
 $$('#filter,#faction,#arc').forEach(x=>x.addEventListener('input',update));update()
}
function character(p:any){
 if(!p)return notFound()
 if(!accessible(p)){shell(mast('RESTRICTED FILE','Classified','Spoiler-protected character record.')+locked());return}
 seen(path)
 let n=nameOf(p),initials=n.split(' ').slice(0,2).map((v:string)=>v[0]).join('')
 shell(mast('PERSONNEL DOSSIER',escape(n),p.intro)+'<div class="profile"><div class="portrait"><span class="tag mono">ARTWORK / PENDING CLEARANCE</span><strong>'+initials+'</strong><small>Official anime artwork unavailable</small></div><div class="details"><div class="label-row"><span class="eyebrow">Field record</span>'+bookmark(path)+'</div><section><h2>Profile</h2><p>'+escape(p.intro)+'</p></section>'+(level===4?'<section><h2>Affiliation & abilities</h2><div class="chips"><span class="chip">'+escape(p.faction)+'</span><span class="chip">'+escape(p.role)+'</span><span class="chip">'+escape(p.side)+'</span></div><p>'+escape(p.skill)+'</p></section><section><h2>Character development</h2><p>'+escape(p.story)+'</p><p class="mono">Arc: '+escape(p.arc)+' · Status: '+escape(p.status)+'</p></section>':'<div class="lock">Later affiliations, abilities and character history hidden.</div>')+'<section><h2>Relationships</h2><div class="chips">'+p.links.filter((l:any)=>l[2]<=level).filter((l:any)=>people.some(x=>x.name===l[0]&&accessible(x))).map((l:any)=>'<a class="chip" href="'+personURL(l[0])+'">'+escape(l[0]==='Historia Reiss'&&level<2?'Krista Lenz':l[0])+' · '+escape(l[1])+'</a>').join('')+'</div><a class="cta" href="/relationships?person='+encodeURIComponent(p.name)+'">Open explorer ⟶</a></section>'+(level===4?source(p):'')+'</div></div>')
}
function titanList(){
 shell(mast('BIOLOGICAL DIVISION','The Nine Titans','Recorded powers and representative measurements. Select a dossier to study an individual form.')+'<div class="archive-hero" style="min-height:240px"><span class="eyebrow">Interactive exhibition</span><h2 style="font-size:65px">Measure the impossible</h2><a class="cta" href="/titans/scale">Open scale exhibition ⟶</a></div><div class="tiles">'+titans.filter(accessible).map(t=>tile(t.name,titanURL(t),level===4?t.ability:'Height · '+t.height+' m',t.height+' METRES')).join('')+'</div><div class="tools"><a class="chip" href="/lore/titan-inheritance">Titan inheritance</a><a class="chip" href="/titans/scale">Height exhibition</a><a class="chip" href="/relationships?mode=inheritance">Inheritance explorer</a></div>')
}
function titanProfile(t:any){
 if(!t)return notFound()
 if(!accessible(t)){shell(mast('RESTRICTED FILE','Classified','Spoiler-protected Titan record.')+locked());return}
 seen(path)
 shell(mast('TITAN DOSSIER',escape(t.name),t.height+' metre representative form. '+t.note)+'<div class="profile"><div class="portrait"><strong>'+t.height+'m</strong><small>Height study · Artwork pending</small></div><div class="details"><div class="label-row"><span class="eyebrow">Measured form</span>'+bookmark(path)+'</div>'+(level===4?'<section><h2>Inheritor</h2>'+links([t.form])+'</section><section><h2>Abilities</h2><p>'+escape(t.ability)+'</p></section><section><h2>Limitations</h2><p>'+escape(t.weak)+'</p></section><section><h2>Known inheritance sequence</h2><div class="chips">'+t.history.map((x:string)=>'<span class="chip">'+escape(x)+'</span>').join('<span class="accent">→</span>')+'</div><p class="muted">Earlier unknown holders are omitted.</p></section>'+source(t):locked())+'<a class="cta" href="/titans/scale">Return to the scale ⟶</a></div></div>')
}
// All silhouettes are neutral measurement illustrations, without resemblance to canonical characters.
function silhouette(wall=false,cart=false){
 if(wall)return '<svg viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true"><path d="M2 100V4H38V100" fill="#6f6653" stroke="#d2b685" stroke-width=".5"/><path d="M0 20H40M0 45H40M0 70H40M20 0V100" stroke="#baaa81" opacity=".45"/></svg>'
 if(cart)return '<svg viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true"><g fill="#a09273" stroke="#e4cd98" stroke-width="1.1"><rect x="13" y="25" width="90" height="38" rx="10"/><rect x="0" y="23" width="24" height="25" rx="6"/><path d="M21 55H32V99H21ZM46 55H57V99H46ZM73 55H84V99H73ZM95 55H106V99H95Z"/></g></svg>'
 return '<svg viewBox="0 0 48 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="tone" x1="0" x2="1"><stop stop-color="#655e4f"/><stop offset=".5" stop-color="#c1ad87"/><stop offset="1" stop-color="#635b4a"/></linearGradient></defs><g fill="url(#tone)" stroke="#d7c19b" stroke-width=".48"><ellipse cx="24" cy="6.5" rx="6.8" ry="6.5"/><path d="M19 13H29L36 18 45 47 40 51 32 32 34 53 31 58 33 99H24L23 69 21 99H12L14 58 11 53 14 32 7 51 2 47 11 18Z"/></g><path d="M24 15V57M14 31H34M14 51H34" stroke="#edddba" stroke-width=".3" opacity=".6"/></svg>'
}
function scale(){
 let visible=titans.filter(accessible)
 shell(mast('COMPARATIVE ANATOMY','Titan scale','Explore representative heights on one ground plane. Hover to tilt the measurement forms, then select a Titan to inspect its record.')+'<div class="tools"><span class="mono">Scale 01 / METRES</span><label>Zoom <input type="range" id="scaleZoom" min="1" max="2.5" step=".1" value="1"></label><button id="scaleReset">Reset</button><a class="chip" href="/compare?mode=titans">Compare records</a><small>Scroll horizontally to pan</small></div><div class="scale-wrap"><div class="scale-top"><b>Field measurement chamber</b><small>Diagram placeholders · cleared artwork pending</small></div><div class="viewport"><div class="scale-plot"><div class="ruler">'+[0,10,20,30,40,50,60].map(h=>'<span class="'+(h===50?'wall':'')+'" style="bottom:'+100*h/60+'%">'+h+'m '+(h===50?' WALL':'')+'</span>').join('')+'</div><div class="titan-slot building"><figure style="height:16.6667%">'+silhouette(true)+'</figure><div class="slot-label">Building<small>10 m *</small></div></div><div class="titan-slot human"><figure style="height:'+100*1.7/60+'%">'+silhouette()+'</figure><div class="slot-label">Human<small>1.7 m</small></div></div>'+visible.map((t,i)=>'<button class="titan-slot" data-i="'+i+'" data-height="'+t.height+'" aria-label="Inspect '+t.name+' '+t.height+' metres"><figure style="height:'+100*t.height/60+'%">'+silhouette(false,t.height===4)+'<span class="meter">'+t.height+'m</span></figure><span class="slot-label">'+t.name.replace(' Titan','')+'<small>'+t.height+' m</small></span></button>').join('')+'</div></div><div class="scale-bottom"><small>Human reference 1.7 m</small><small>Wall reference 50 m · * illustrative building 10 m</small><small>Measured heights are form-specific</small></div><div class="focus-panel" hidden></div></div>'+(level===4?'<div class="mapinfo"><span class="eyebrow">Extended forms</span><h2>Eren’s Founding Titan</h2><p>Its massive skeletal form exceeds the normal scale. No reliable total height is established here, so it is excluded from proportional comparisons.</p><div class="tools"><a class="chip" href="/titans/founding-titan">Read the Founder dossier</a></div></div>':'<div class="lock">Additional Titans or inheritance details are hidden by the season filter.</div>'))
 const slots=$$('.titan-slot[data-i]'),panel=$('.focus-panel');let last:HTMLElement,originalScroll=0
 const close=()=>{if(!panel.hidden){const end=()=>{panel.hidden=true;slots.forEach(x=>x.classList.remove('selected'));last?.focus({preventScroll:true});window.scrollTo({top:originalScroll,behavior:reduced.matches?'instant':'smooth'})};if(reduced.matches)end();else gsap.to(panel,{height:0,opacity:0,duration:.34,onComplete:()=>{end();gsap.set(panel,{clearProps:'all'})}})}}
 for(let x of slots){
 x.onpointermove=e=>{if(reduced.matches)return;let rect=x.getBoundingClientRect();x.style.setProperty('--ry',((e.clientX-rect.left)/rect.width-.5)*25+'deg');x.style.setProperty('--rx',(-((e.clientY-rect.top)/rect.height-.5)*12)+'deg')}
 x.onpointerleave=()=>{x.style.setProperty('--ry','0deg');x.style.setProperty('--rx','0deg')}
 x.onclick=()=>{originalScroll=panel.hidden?window.scrollY:originalScroll;last=x;let t=visible[Number(x.dataset.i)];slots.forEach(el=>el.classList.toggle('selected',el===x));panel.hidden=false;gsap.killTweensOf(panel);gsap.set(panel,{clearProps:'all'});panel.innerHTML='<figure>'+silhouette(false,t.height===4)+'<small>Neutral measurement illustration</small></figure><div class="focus-copy"><button class="close" aria-label="Close Titan details">×</button><span class="eyebrow">Recorded height · '+t.height+' m</span><h2>'+t.name+'</h2><p>'+escape(t.note)+'</p>'+(level===4?'<p>'+escape(t.ability)+'</p><p class="muted">'+escape(t.weak)+'</p><div class="chips">'+links(t.history)+'</div>':locked())+'<a class="cta" href="'+titanURL(t)+'">Complete dossier ⟶</a></div>'
 if(!reduced.matches){gsap.from(panel,{height:0,opacity:0,duration:.6,ease:'power3.out',onComplete:()=>panel.scrollIntoView({behavior:'smooth',block:'end'})});gsap.from(panel.querySelector('figure'),{scale:.5,x:-60,duration:.7,ease:'power3.out'});gsap.from(panel.querySelector('.focus-copy'),{x:50,opacity:0,duration:.6,delay:.1})}
 $('.close',panel).onclick=close;if(reduced.matches)panel.scrollIntoView({behavior:'instant',block:'end'});$('.close',panel).focus({preventScroll:true})}
 }
 function key(e:KeyboardEvent){if(e.key==='Escape')close()}document.addEventListener('keydown',key);dispose=()=>document.removeEventListener('keydown',key)
 const zoom=$('#scaleZoom') as HTMLInputElement,plot=$('.scale-plot');function z(){plot.style.width=Number(zoom.value)*100+'%';plot.style.height=Number(zoom.value)*440+'px'}zoom.oninput=z;$('#scaleReset').onclick=()=>{zoom.value='1';plot.style.width='';plot.style.height='';$('.viewport').scrollLeft=0;close()}
}
function mapPage(){
 let loc=world.locations.filter(accessible)
 shell(mast('CARTOGRAPHY','World atlas','Trace the geography of the walls and the known world. This original schematic is approximate; distances are illustrative.')+'<div class="map"><div class="map-inner"><svg viewBox="0 0 1000 625" preserveAspectRatio="none" aria-label="Schematic map of Paradis Island and the continent"><defs><pattern id="mapgrid" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" fill="none" stroke="#b9a276" opacity=".12"/></pattern></defs><rect width="1000" height="625" fill="#162d33"/><rect width="1000" height="625" fill="url(#mapgrid)"/><path d="M0 0H305L342 60 327 119 377 141 365 191 400 231 368 264 395 320 352 360 367 421 330 460 375 529 352 625H0Z" fill="#454b38" stroke="#b19e75" stroke-width="2"/><path d="M679 42 755 68 799 132 828 204 832 303 813 374 781 451 747 510 704 553 648 508 615 445 587 367 580 263 598 161 629 99Z" fill="#545d42" stroke="#c0ad7e" stroke-width="2"/><g stroke="#d0b479" fill="none" stroke-width="2"><circle cx="700" cy="269" r="100"/><circle cx="700" cy="269" r="69"/><circle cx="700" cy="269" r="37"/></g><g fill="#acaf8d" opacity=".35"><path d="M90 50 130 190 22 176ZM192 120 218 205 166 200ZM663 117 700 165 620 169ZM751 399 807 458 707 476Z"/></g><g stroke="#a8c5cf" opacity=".23" fill="none"><path d="M403 60Q481 100 551 73M412 415Q472 455 547 431M448 196Q499 220 543 200M854 99Q904 120 962 97M840 459Q920 490 983 460"/></g><g transform="translate(930 90)" fill="#e3c99a"><path d="M0 -33 9 6 0 0 -9 6Z"/><text x="0" y="-42" text-anchor="middle" font-size="13">N</text></g></svg>'+loc.map((p,i)=>'<button class="marker" title="'+escape(p.name)+'" aria-label="'+escape(p.name)+'" style="left:'+p.x+'%;top:'+p.y+'%" data-i="'+i+'"><span class="pin-dot"></span><span class="pin-label">'+escape(p.name)+'</span></button>').join('')+'</div><div class="map-controls"><button id="mi" aria-label="Zoom in">+</button><button id="mo" aria-label="Zoom out">−</button><button id="mr">Reset</button></div><div class="map-caption">SCHEMATIC · NOT TO SCALE</div></div><div class="mapinfo" id="mapinfo"><h2>Select a location</h2><p>Use a marker or the index below to explore a place.</p></div><div class="tools">'+loc.map((p,i)=>'<button class="loc-link" data-i="'+i+'">'+escape(p.name)+'</button>').join('')+'</div>')
 let el=$('.map-inner'),zoom=1,x=0,y=0,start:any=null;const render=()=>el.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')'
 function choose(i:number){let p=loc[i];zoom=1.65;x=(50-p.x)*el.clientWidth/100*zoom;y=(50-p.y)*el.clientHeight/100*zoom;render();$$('.marker').forEach(z=>z.classList.toggle('active',z.dataset.i===String(i)));$('#mapinfo').innerHTML='<span class="eyebrow">LOCATION RECORD</span><h2>'+escape(p.name)+'</h2><p>'+escape(p.intro)+'</p>'+source(p)}
 $$('.marker,.loc-link').forEach(b=>b.onclick=()=>choose(Number(b.dataset.i)))
 $('#mi').onclick=()=>{zoom=Math.min(3,zoom+.25);render()};$('#mo').onclick=()=>{zoom=Math.max(1,zoom-.25);render()};$('#mr').onclick=()=>{zoom=1;x=y=0;render()}
 el.onpointerdown=e=>{if((e.target as HTMLElement).closest('button'))return;start={cx:e.clientX,cy:e.clientY,x,y};el.style.transition='none';el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(!start)return;x=start.x+e.clientX-start.cx;y=start.y+e.clientY-start.cy;render()};el.onpointerup=el.onpointercancel=()=>{start=null;el.style.transition=''}
}
function timeline(){
 let events=world.timeline.filter(accessible)
 shell(mast('HISTORICAL DIVISION','Timeline','The major historical shifts and turning points of the story.')+'<div class="tools"><select id="era" aria-label="Filter timeline by era"><option>All eras</option>'+[...new Set(events.map(e=>e.era))].map(e=>'<option>'+e+'</option>').join('')+'</select></div><div class="timeline"></div>')
 function update(){let v=($('#era') as HTMLSelectElement).value;$('.timeline').innerHTML=events.filter(e=>v==='All eras'||e.era===v).map(e=>'<details class="event"><summary><span class="eyebrow">'+escape(e.date)+'</span><h3>'+escape(e.name)+' <span class="accent">+</span></h3><small>'+escape(e.place)+'</small></summary><p>'+escape(e.intro)+'</p>'+source(e)+'</details>').join('')||'<div class="empty">No events in this spoiler setting.</div>'}$('#era').onchange=update;update()
}
function loreList(){
 shell(mast('RESEARCH DIVISION','World lore','A field glossary of technology, history, biology, and interpretation.')+'<div class="tools"><input id="loreFilter" placeholder="Find a concept" aria-label="Find a concept"><select id="kind"><option>All types</option><option>Canon</option><option>Technology</option><option>Interpretation</option></select></div><div class="tiles" id="loreTiles"></div>')
 function update(){let q=($('#loreFilter') as HTMLInputElement).value.toLowerCase(),k=($('#kind') as HTMLSelectElement).value;$('#loreTiles').innerHTML=world.lore.filter(l=>accessible(l)&&(k==='All types'||k===l.kind)&&(l.name+' '+l.intro).toLowerCase().includes(q)).map(l=>tile(l.name,loreURL(l),l.intro,l.kind)).join('')||'<div class="empty">No matching concepts.</div>'}$('#kind').onchange=$('#loreFilter').oninput=update;update()
}
function loreProfile(l:any){if(!l)return notFound();if(!accessible(l)){shell(mast('RESTRICTED FILE','Classified','Spoiler-protected lore record.')+locked());return};seen(path);shell(mast('RESEARCH FILE / '+escape(l.kind),escape(l.name),escape(l.intro))+'<div class="details"><div class="label-row"><span class="eyebrow">Archive notes</span>'+bookmark(path)+'</div><section><h2>Reference</h2>'+source(l)+'</section><section><h2>Related topics</h2><div class="chips">'+world.lore.filter(x=>accessible(x)&&x.name!==l.name&&x.kind===l.kind).slice(0,6).map(x=>'<a class="chip" href="'+loreURL(x)+'">'+escape(x.name)+'</a>').join('')+'</div></section></div>')}
function factions(){shell(mast('MILITARY DIVISION','Factions','The institutions and movements that influence the story.')+'<div class="tiles">'+world.factions.filter(accessible).map(f=>'<article class="tile"><span class="eyebrow">ORGANIZATION</span><h2>'+escape(f.name)+'</h2><p>'+escape(f.intro)+'</p>'+(level===4?'<div class="chips">'+links(f.people)+'</div>':'')+source(f)+'</article>').join('')+'</div>')}
function mediaPage(type:'anime'|'manga'){
 let list=media[type].filter(accessible),q='',group='All',order='Release order'
 shell(mast('MEDIA DIVISION',type==='anime'?'Anime archive':'Manga archive',type==='anime'?'Browse episodes, original video animations and the final chapters. Track your progress locally.':'Explore the 34-volume manga, with Japanese volume dates and chapter numbers.')+'<div class="tools"><a class="chip" href="/'+(type==='anime'?'manga':'anime')+'">'+(type==='anime'?'Manga':'Anime')+' archive ⟶</a><a class="chip" href="'+(type==='anime'?'https://www.crunchyroll.com/series/GR751KNZY/attack-on-titan':'https://kodansha.us/series/attack-on-titan/')+'" target="_blank" rel="noopener">Official '+(type==='anime'?'streaming':'publisher')+'</a></div>'+(type==='anime'?'<p class="muted">Main series: seasons 1–4, then the Final Chapters in special or episodic format. These two formats cover the same ending. OVAs add side stories. Studios: WIT Studio (S1–3), MAPPA (Final Season).</p>':'<p class="muted">Creator: Hajime Isayama · 2009–2021. Dates below refer to Japanese collected volumes.</p>')+'<div class="tools"><input id="mq" placeholder="Search title or number" aria-label="Search media"><select id="mg" aria-label="Filter group"><option>All</option>'+[...new Set(list.map(x=>x.group))].map(g=>'<option>'+escape(g)+'</option>').join('')+'</select><select id="mo" aria-label="Order"><option>Release order</option><option>Archive order</option></select><small id="mc"></small></div><div class="progress"><i></i></div><div id="mediaRows"></div><p class="source" style="margin-top:20px">Index references · <a href="https://en.wikipedia.org/wiki/List_of_Attack_on_Titan_'+(type==='anime'?'episodes':'chapters')+'" target="_blank" rel="noopener">Published '+type+' index</a> · <a href="https://aot-portal.com/" target="_blank" rel="noopener">Official portal</a></p>')
 let rows=$('#mediaRows')
 const progress=()=>{let count=list.filter(x=>watched.includes(type+':'+x.id)).length;$('#mc').textContent=count+' / '+list.length+' completed';$('.progress i').style.width=(list.length?100*count/list.length:0)+'%'}
 function update(){q=($('#mq') as HTMLInputElement).value.toLowerCase();group=($('#mg') as HTMLSelectElement).value;order=($('#mo') as HTMLSelectElement).value;let items=list.filter(x=>(group==='All'||x.group===group)&&(x.title+' '+x.id).toLowerCase().includes(q));if(order==='Release order')items.sort((a,b)=>a.date.localeCompare(b.date));rows.innerHTML=items.map(x=>'<div class="media-row"><input aria-label="Mark '+escape(x.title)+' completed" type="checkbox" data-key="'+type+':'+escape(x.id)+'" '+(watched.includes(type+':'+x.id)?'checked':'')+'><details><summary><span class="mono">'+escape(x.id)+' · '+escape(x.group)+' · '+escape(x.date)+'</span><br>'+escape(x.title)+'</summary><p>'+escape(x.summary||'Volume index entry.')+'</p></details></div>').join('')||'<div class="empty">No matching entries.</div>';$$('input',rows).forEach(el=>el.onchange=()=>{let k=el.dataset.key!;watched=(el as HTMLInputElement).checked?[...new Set([...watched,k])]:watched.filter(x=>x!==k);save('watched',watched);progress()});progress()}
 $$('#mq,#mg,#mo').forEach(x=>x.addEventListener('input',update));update()
}
function relationships(){
 let list=people.filter(accessible),selected=new URLSearchParams(location.search).get('person')||list[0]?.name,mode=new URLSearchParams(location.search).get('mode')==='inheritance'?'inheritance':'personal'
 shell(mast('NETWORK DIVISION','Relationship explorer','Select a character to reveal their connections, or follow known Titan inheritance.')+'<div class="tools"><select id="graphmode" aria-label="Relationship type"><option value="personal">Personal connections</option><option value="inheritance" '+(mode==='inheritance'?'selected':'')+'>Titan inheritance</option></select><select id="node" aria-label="Select character"></select><button id="gz">Zoom +</button><button id="gr">Reset zoom</button></div><div class="graph"></div><div class="mapinfo" id="graphinfo"></div>')
 let box=$('.graph'),node=$('#node') as HTMLSelectElement,zoom=1
 function setOpts(){let items=mode==='personal'?list:titans.filter(accessible);node.innerHTML=items.map(x=>'<option value="'+escape(x.name)+'" '+(selected===x.name?'selected':'')+'>'+escape(nameOf(x))+'</option>').join('');selected=node.value;draw()}
 function draw(){
 if(!selected){box.innerHTML=locked();$('#graphinfo').innerHTML='';return}
 if(mode==='inheritance'&&level!==4){box.innerHTML=locked();$('#graphinfo').innerHTML='';return}
 let t=titans.find(x=>x.name===selected),person=people.find(x=>x.name===selected),conn=mode==='personal'?(person?.links||[]).filter(l=>Number(l[2])<=level&&list.some(p=>p.name===l[0])).map(l=>[String(l[0]),String(l[1])]):(t?.history||[]).map((n,i)=>[n,'Inheritor '+(i+1)])
 let nodes=conn.map(([n,r],i)=>({n,r,x:50+36*Math.cos(i*2*Math.PI/conn.length-Math.PI/2),y:50+35*Math.sin(i*2*Math.PI/conn.length-Math.PI/2)}))
 box.innerHTML='<div class="graph-inner" style="position:absolute;inset:0;transform:scale('+zoom+')"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+nodes.map(n=>'<path d="M50 50L'+n.x+' '+n.y+'" stroke="#a89162" stroke-width=".35" fill="none"/>').join('')+'</svg><button class="center" style="left:50%;top:50%">'+escape(person?nameOf(person):selected)+'</button>'+nodes.map((n,i)=>'<button class="graph-node" data-i="'+i+'" style="left:'+n.x+'%;top:'+n.y+'%" title="'+escape(n.r)+'">'+escape(n.n==='Historia Reiss'&&level<2?'Krista Lenz':n.n)+'</button>').join('')+'</div>'
 $('#graphinfo').innerHTML='<h2>'+escape(person?nameOf(person):selected)+'</h2><div class="chips">'+nodes.map(n=>'<span class="chip">'+escape(n.n==='Historia Reiss'&&level<2?'Krista Lenz':n.n)+' · '+escape(n.r)+'</span>').join('')+'</div><p style="margin-top:14px">'+escape(person?.intro||(t?t.ability:''))+'</p><div class="tools"><a class="chip" href="'+(mode==='personal'?personURL(selected):titanURL(t))+'">Open dossier ⟶</a></div>'
 $$('.graph-node').forEach(b=>b.onclick=()=>{let n=nodes[Number(b.dataset.i)].n,p=people.find(x=>x.name===n);if(p&&accessible(p)){if(mode==='personal'){selected=n;node.value=n;draw()}else navigate(personURL(p))}})
 }
 $('#graphmode').onchange=e=>{mode=(e.target as HTMLSelectElement).value;setOpts()};node.onchange=()=>{selected=node.value;draw()};$('#gz').onclick=()=>{zoom=Math.min(1.8,zoom+.2);draw()};$('#gr').onclick=()=>{zoom=1;draw()};setOpts()
}
function compare(){
 let mode=new URLSearchParams(location.search).get('mode')==='titans'?'titans':'characters'
 shell(mast('ANALYSIS DIVISION','Compare records','Select two records to view their details side by side.')+'<div class="tools"><select id="cm" aria-label="Comparison mode"><option value="characters">Characters</option><option value="titans" '+(mode==='titans'?'selected':'')+'>Titans</option></select><select id="ca" aria-label="First record"></select><select id="cb" aria-label="Second record"></select></div><div class="compare-grid"></div>')
 function setup(){let items=(mode==='titans'?titans:people).filter(accessible),html=items.map(p=>'<option value="'+escape(p.name)+'">'+escape(nameOf(p))+'</option>').join('');$('#ca').innerHTML=html;$('#cb').innerHTML=html;($('#cb') as HTMLSelectElement).selectedIndex=Math.min(1,items.length-1);draw()}
 function draw(){let items=(mode==='titans'?titans:people),selected=['#ca','#cb'].map(k=>items.find(x=>x.name===($(k) as HTMLSelectElement).value));$('.compare-grid').innerHTML=selected.map((p:any)=>p?'<article><span class="eyebrow">FIELD COMPARISON</span><h2>'+escape(nameOf(p))+'</h2>'+(mode==='titans'?'<div style="height:220px;display:flex;align-items:end;gap:20px;background:linear-gradient(0deg,#3b3e33,transparent);padding:10px"><div style="height:'+100*p.height/60+'%;width:65px">'+silhouette(false,p.height===4)+'</div><h2>'+p.height+'m</h2></div><p>'+escape(p.note)+'</p>':'<p>'+escape(p.intro)+'</p>')+(level===4?'<p>'+escape(p.ability||p.skill)+'</p><p>'+escape(p.weak||p.faction)+'</p>':'')+'<a class="chip" href="'+(mode==='titans'?titanURL(p):personURL(p))+'">View dossier</a></article>':'<div class="empty">No record available.</div>').join('')}
 $('#cm').onchange=e=>{mode=(e.target as HTMLSelectElement).value;setup()};$('#ca').onchange=$('#cb').onchange=draw;setup()
}
const questions=[
{q:'Which district is Eren’s original home?',a:['Trost','Shiganshina','Stohess','Liberio'],correct:1,s:1,why:'Shiganshina is the southern outlying district of Wall Maria.'},
{q:'Which wall is outermost?',a:['Sina','Rose','Maria','None'],correct:2,s:1,why:'Maria is the outermost wall.'},
{q:'Which regiment explores outside the walls?',a:['Military Police','Survey Corps','Garrison','Warrior Unit'],correct:1,s:1,why:'The Survey Corps conducts expeditions.'},
{q:'What is the Colossal Titan’s representative height?',a:['17 m','50 m','14 m','60 m'],correct:3,s:1,why:'The Colossal Titan is approximately 60 metres tall.'},
{q:'What is the Beast Titan’s representative height in Zeke’s form?',a:['17 m','4 m','13 m','60 m'],correct:0,s:3,why:'Zeke’s Beast Titan is approximately 17 metres.'},
{q:'How long can a holder of one of the Nine live after inheriting it?',a:['7 years','13 years','20 years','No limit'],correct:1,s:3,why:'The Curse of Ymir limits inheritance to 13 years.'},
{q:'Who inherits the Colossal Titan after Bertholdt?',a:['Jean','Eren','Armin','Falco'],correct:2,s:3,why:'Armin inherits the power in the Return to Shiganshina arc.'},
{q:'Who holds the Cart Titan during the Marley arc?',a:['Pieck','Annie','Lara','Ymir'],correct:0,s:4,why:'Pieck Finger is the Cart Titan inheritor.'},
{q:'Which Titan constructs weapons from hardening?',a:['Attack','Colossal','Cart','War Hammer'],correct:3,s:4,why:'The War Hammer can form hardened structures and weapons.'}]
function quiz(){let pool=questions.filter(accessible),i=0,score=0,answered=false;shell(mast('SCOUT TRAINING','Knowledge test','Questions respect your selected spoiler level. Test your knowledge without an account.')+'<div class="quiz"></div>');let el=$('.quiz')
 function draw(){if(!pool.length){el.innerHTML=locked();return}if(i===pool.length){el.innerHTML='<span class="eyebrow">TRAINING COMPLETE</span><h2>'+score+' / '+pool.length+'</h2><p>Correct answers.</p><button id="restart">Try again</button>';$('#restart').onclick=()=>{i=0;score=0;draw()};return}answered=false;let q=pool[i];el.innerHTML='<span class="eyebrow">QUESTION '+(i+1)+' / '+pool.length+'</span><h2>'+q.q+'</h2>'+q.a.map((x,j)=>'<button class="answer" data-i="'+j+'">'+escape(x)+'</button>').join('')+'<p id="feedback" aria-live="polite"></p><button id="next" disabled>Next question ⟶</button>';$$('.answer').forEach(b=>b.onclick=()=>{if(answered)return;answered=true;let j=Number(b.dataset.i);if(j===q.correct)score++;$$('.answer').forEach((x,k)=>{if(k===q.correct)x.classList.add('correct');else if(k===j)x.classList.add('wrong');(x as HTMLButtonElement).disabled=true});$('#feedback').textContent=(j===q.correct?'Correct. ':'Incorrect. ')+q.why;($('#next') as HTMLButtonElement).disabled=false});$('#next').onclick=()=>{i++;draw()}}
 draw()
}
function entries():Entry[]{return [
 ...people.map(p=>({name:nameOf(p),s:p.s,url:personURL(p),intro:p.intro,type:'Character'})),
 ...titans.map(p=>({name:p.name,s:p.s,url:titanURL(p),intro:level===4?p.ability:p.height+' m',type:'Titan'})),
 ...world.lore.map(p=>({name:p.name,s:p.s,url:loreURL(p),intro:p.intro,type:'Lore'})),
 ...world.locations.map(p=>({name:p.name,s:p.s,url:'/world',intro:p.intro,type:'Location'})),
 ...world.timeline.map(p=>({name:p.name,s:p.s,url:'/timeline',intro:p.intro,type:'Event'})),
 ...allNav.map(([name,url])=>({name,url,s:0,intro:'Archive section',type:'Page'}))
 ].filter(accessible)}
function bookmarks(){let e=entries();let show=(u:string[])=>u.map(x=>e.find(p=>p.url===x)).filter(Boolean).map((x:any)=>record(x.type,x.name,x.intro,x.url)).join('')||'<div class="empty">No visible records yet.</div>';shell(mast('PERSONAL ARCHIVE','Bookmarks','Records and preferences stay in this browser.')+'<h2>Saved records</h2><div class="records" style="margin:20px 0 35px">'+show(marks)+'</div><h2>Recently viewed</h2><div class="records" style="margin-top:20px">'+show(recent)+'</div>')}
function search(){let e=entries(),fuse=new Fuse(e,{keys:['name','intro','type'],threshold:.36,includeScore:true});dialog.innerHTML='<div class="dialog-top"><h2>Search the archive</h2><button id="dclose" aria-label="Close search">×</button></div><input placeholder="Characters, Titans, places, lore…" aria-label="Global search" id="searchQ"><div class="search-results"></div>';dialog.showModal();let field=$('#searchQ',dialog) as HTMLInputElement;let update=()=>{let r=field.value.trim()?fuse.search(field.value.trim()).map(v=>v.item).slice(0,30):e.slice(0,8);$('.search-results',dialog).innerHTML=r.map(x=>'<a class="result" href="'+x.url+'">'+escape(x.name)+' <small>'+x.type+'</small></a>').join('')||'<p>No matching results.</p>'};field.oninput=update;$('#dclose',dialog).onclick=()=>dialog.close();update();field.focus()}
function about(){shell(mast('ARCHIVE INFORMATION','About the archive','An independent, unofficial fan project inspired by Hajime Isayama’s Attack on Titan.')+'<div class="details"><section><h2>Artwork & attribution</h2><p>Attack on Titan and its characters belong to their respective rights holders. The environmental artwork was generated for this archive. Character and Titan artwork is pending redistribution permission; the neutral measurement diagrams and typographic records are original placeholders. No copyrighted episodes, manga scans or clips are hosted.</p></section><section><h2>Sources & uncertainty</h2><p>Canon references appear with each dossier. Heights describe selected forms and may vary by inheritor. The map is an original approximation. Interpretive lore is labelled separately.</p><div class="chips"><a class="chip" href="https://aot-portal.com/" target="_blank" rel="noopener">Official portal</a><a class="chip" href="https://kodansha.us/series/attack-on-titan/" target="_blank" rel="noopener">Kodansha</a><a class="chip" href="https://shingeki.tv/" target="_blank" rel="noopener">Anime site</a></div></section><section><h2>Preferences</h2><p>Use the header’s spoiler selector to limit content through your current season. Bookmarks and watch progress use browser storage. Reduced-motion settings remove the long scroll animation automatically.</p></section></div>')}
function notFound(){shell(mast('ARCHIVE','Record not found','This record does not exist.')+'<a class="cta" href="/archive">Return to archive ⟶</a>')}
function render(){
 dispose();dispose=()=>{};if(dialog.open)dialog.close();header()
 const part=path.split('/');document.title=(path==='/'?'Attack on Titan':(part[2]||part[1]).replace(/-/g,' ').replace(/^./,x=>x.toUpperCase()))+' | The Paths Archive'
 if(path==='/')dispose=film(level)
 else if(path==='/archive')archive()
 else if(path==='/characters')characters()
 else if(part[1]==='characters'&&part[2])character(people.find(p=>slug(p.name)===part[2]))
 else if(path==='/titans')titanList()
 else if(path==='/titans/scale')scale()
 else if(part[1]==='titans'&&part[2])titanProfile(titans.find(t=>slug(t.name)===part[2]))
 else if(path==='/world')mapPage()
 else if(path==='/timeline')timeline()
 else if(path==='/lore')loreList()
 else if(part[1]==='lore'&&part[2])loreProfile(world.lore.find(l=>slug(l.name)===part[2]))
 else if(path==='/factions')factions()
 else if(path==='/relationships')relationships()
 else if(path==='/compare')compare()
 else if(path==='/quiz')quiz()
 else if(path==='/anime'||path==='/manga')mediaPage(path.slice(1) as 'anime'|'manga')
 else if(path==='/bookmarks')bookmarks()
 else if(path==='/about')about()
 else notFound()
 if(path!=='/'&&!reduced.matches)gsap.from(root.querySelector('.shell'),{opacity:0,y:12,duration:.35,ease:'power2.out'})
}
function navigate(url:string,push=true){let u=new URL(url,location.origin);if(push)history.pushState({},'',u.pathname+u.search);path=u.pathname.replace(/\/$/,'')||'/';window.scrollTo(0,0);render()}
document.addEventListener('click',e=>{let target=e.target as HTMLElement,b=target.closest<HTMLElement>('.bookmark');if(b){let u=b.dataset.url!;marks=marks.includes(u)?marks.filter(x=>x!==u):[...marks,u];save('marks',marks);b.textContent=marks.includes(u)?'★ Saved':'☆ Bookmark';return}let a=target.closest<HTMLAnchorElement>('a[href]');if(a&&a.origin===location.origin&&!a.target&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){e.preventDefault();navigate(a.href)}})
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();search()}})
window.addEventListener('popstate',()=>navigate(location.href,false));render()

