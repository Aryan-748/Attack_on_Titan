import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {scrollTo} from './scroll'
gsap.registerPlugin(ScrollTrigger)
export const reduced=matchMedia('(prefers-reduced-motion:reduce)')
export function film(level:number){
 const stops=[
 ['The Walls','Attack <em>on</em> Titan','Explore the world beyond the walls.','進 撃 の 巨 人'],
 ['The Recruit','Eren Yeager','A boy in Shiganshina looks past the gate.','FIELD RECORD  /  001'],
 ['The Eye','Freedom','What lies beyond the horizon?','OPTICAL STUDY'],
 ['The Spark',level?'Transformation':'A fracture','A flash of light splits the sky.','ENERGY STUDY'],
 ['The Scale',level===4?'The Nine Titans':'Titan Scale','Stand at the foot of the wall.','FIELD MEASUREMENTS'],
 ['The World','Beyond the walls','Follow the old roads out of the city.','CARTOGRAPHY'],
 ...(level===4?[['The Rumbling','The Rumbling','The horizon begins to move.','FINAL RECORD']]:[]),
 ['The Paths','The Paths','Every thread leads back to the archive.','道']]
 const m=document.querySelector('main')!
 m.innerHTML='<div class="track"><div class="screen"><div class="land"></div><div class="sea"></div><div class="paths-bg"></div><canvas></canvas><div class="veil"></div><div class="hero"></div><div class="rail"></div><footer><div class="chapter"></div><button class="scroll"><i></i> Scroll to explore</button><button id="audio"><b>▂▅▇▃▆▂</b> Sound off</button></footer></div></div>'
 const $=(s:string)=>m.querySelector<HTMLElement>(s)!
 const c=m.querySelector('canvas')!,ctx=c.getContext('2d')!,n=stops.length-1
 let frame=0,p=0,current=-1,time=0
 const hero=$('.hero'),sea=$('.sea'),land=$('.land'),paths=$('.paths-bg')
 const seek=(i:number)=>scrollTo(i*($('.track').offsetHeight-innerHeight)/n)
 $('.rail').innerHTML=stops.map(([a],i)=>'<button aria-label="'+a+'"></button>').join('')
 m.querySelectorAll('.rail button').forEach((el,i)=>el.addEventListener('click',()=>seek(i)))
 $('.scroll').onclick=()=>seek((current+1)%stops.length)
 function update(){
 let i=Math.round(p),d=p-i
 if(i!==current){
 current=i
 let [name,title,sub,label]=stops[i]
 $('.hero').className='hero scene'+i
 $('.hero').innerHTML='<div class="jp">'+label+'</div><h1>'+title+'</h1><p>'+sub+'</p><a class="cta" href="'+(i===4?'/titans/scale':i===5?'/world':'/archive')+'">'+(i===4?'Inspect scale':i===5?'Explore map':'Enter the archive')+' <span>⟶</span></a>'+([1,2,3].includes(i)?'<small>Original environmental sequence · anime artwork not included</small>':'')
 $('.chapter').innerHTML='<strong>0'+(i+1)+'</strong><div><small>Chapter 0'+(i+1)+' / 0'+(n+1)+'</small>'+name+'</div>'
 $('.scroll').innerHTML=i===n?'↑ Back to start':'<i></i> Scroll to explore'
 m.querySelectorAll('.rail button').forEach((x,j)=>x.classList.toggle('on',i===j))
 }
 gsap.set(hero,{opacity:Math.min(1,(.5-Math.abs(d))*4),xPercent:i===1?d*48:0,yPercent:-50,y:d*-85,scale:1+d*(i===2?1.1:.18)})
 gsap.set(sea,{opacity:Math.max(0,1-Math.abs(p-5)*.9),scale:1.18+.15*(p-5),xPercent:-Math.sin(p)*3});gsap.set(paths,{opacity:Math.max(0,1-Math.abs(p-n)),scale:1.1+.16*(p-n)})
 gsap.set(land,{scale:1+p*.17+Math.exp(-((p-2)**2)*3)*1.3,xPercent:-Math.sin(p)*8,opacity:1-.96*Math.min(1,Math.max(0,p-n+1)),filter:'saturate('+(p>5?1+(p-5)*.7:1)+') hue-rotate('+(-Math.max(0,p-5)*22)+'deg)'})
 }
 const line=(x:number,y:number,X:number,Y:number)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
 function draw(t:number){
 if(!reduced.matches)frame=requestAnimationFrame(draw)
 if(document.hidden||(t-time<33&&time))return
 time=t
 let w=c.clientWidth,h=c.clientHeight
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 ctx.clearRect(0,0,w,h)
 const strength=(i:number)=>Math.max(0,1-Math.abs(p-i))
 ctx.fillStyle='rgba(4,8,13,'+Math.min(.58,p*.22)+')';ctx.fillRect(0,0,w,h)
 for(let j=0;j<8;j++){
 let x=((j*371+t*.016)%(w+500))-250,y=h*(.22+.052*j)
 let g=ctx.createRadialGradient(x,y,1,x,y,230);g.addColorStop(0,'rgba(255,226,180,.085)');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-230,y-230,460,460)
 }
 ctx.strokeStyle='#151515';ctx.lineWidth=1.6
 for(let j=0;j<7;j++){let x=w-((t*.027+j*29)%(w+50)),y=h*.17+Math.sin(j*9)*23+j*4,b=Math.cos(t*.006+j)*4;line(x-6,y-b,x,y);line(x,y,x+6,y-b)}
 ctx.save();ctx.translate(w*.66,h/2)
 ctx.globalAlpha=strength(2);ctx.strokeStyle='#79b9a8';ctx.lineWidth=1
 if(strength(2)>.01)for(let j=0;j<160;j++){ctx.rotate(Math.PI/200);let r=h*.23*Math.pow(3,p-2);line(0,r,0,r*(1.4+.4*Math.sin(j*34)))}
 ctx.restore()
 for(let j=0;j<9;j++){
 ctx.globalAlpha=strength(3);ctx.strokeStyle='#ffd37a';ctx.lineWidth=2;let x=w*j/8
 if(strength(3)>.01)for(let k=0;k<26;k++){let X=x+Math.sin(k*72+j)*31+(p-3)*8;line(x,k*h/40,X,(k+1)*h/40);x=X}
 ctx.globalAlpha=strength(4);ctx.lineWidth=w*.02;line(w*(j+1)/10,h*.88,w*(j+1)/10,h*(.88-[4,5,13,14,15,15,15,17,60][j]/95))
 ctx.globalAlpha=strength(5);ctx.lineWidth=1;ctx.beginPath();ctx.arc(w*.5,h*.5,h*(.2+j*.05),0,7);ctx.stroke()
 }
 ctx.globalAlpha=.4*strength(n);ctx.strokeStyle='#97dcff'
 if(strength(n)>.01)for(let j=0;j<60;j++){ctx.beginPath();ctx.moveTo(w*.5,h);ctx.bezierCurveTo(w*(.5+.06*Math.sin(j)),h*.48,w*(.5+.012*Math.sin(j*43)),h*.22,w*(j/99),Math.sin(j*13)*h*.25);ctx.lineWidth=.3+(j%5)*.17;ctx.stroke()}
 for(let j=0;j<(w<700?28:65);j++){ctx.globalAlpha=.35+.32*Math.sin(t*.002+j);ctx.fillStyle=p>n-.7?'#a4dfff':'#ffbc65';ctx.beginPath();ctx.arc((j*211+t*.013)%w,h-((j*137+t*(.008+j%6*.005))%h),j%4*.65,0,7);ctx.fill()}
 ctx.globalAlpha=1
 }
 update();draw(0)
 let st=reduced.matches?null:ScrollTrigger.create({trigger:'.track',start:'top top',end:'bottom bottom',onUpdate:s=>{p=s.progress*n;update()}})
 let ac:AudioContext|undefined
 $('#audio').onclick=async()=>{if(!ac){ac=new AudioContext();[55,82.41,110.25,164.81].forEach((hz,j)=>{let osc=ac!.createOscillator(),gain=ac!.createGain();osc.frequency.value=hz;gain.gain.setTargetAtTime(.045/(1+j),ac!.currentTime,.8);gain.gain.setValueAtTime(0,0);gain.gain.linearRampToValueAtTime(.035/(j+1),ac!.currentTime+1);osc.connect(gain).connect(ac!.destination);osc.start()})}else if(ac.state==='running')await ac.suspend();else await ac.resume()
 $('#audio').innerHTML='<b>▂▅▇▃▆▂</b> Sound '+(ac.state==='running'?'on':'off')}
 return ()=>{cancelAnimationFrame(frame);st?.kill();ac?.close()}
}
