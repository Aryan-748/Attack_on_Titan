type Effect='paper'|'step'|'door'
let context:AudioContext|undefined,wind:AudioBufferSourceNode|undefined
let enabled=false,busy=false
const update=()=>document.querySelectorAll<HTMLButtonElement>('[data-sound]').forEach(b=>{b.textContent=enabled?'Sound on':'Sound off';b.setAttribute('aria-pressed',String(enabled))})
function noise(ac:AudioContext,seconds:number){
 const b=ac.createBuffer(1,Math.ceil(ac.sampleRate*seconds),ac.sampleRate),d=b.getChannelData(0)
 let last=0;for(let i=0;i<d.length;i++){last=.96*last+.04*(Math.random()*2-1);d[i]=last}
 return b
}
export async function toggleSound(){
 if(busy)return;busy=true
 try{
  if(enabled){enabled=false;wind?.stop();wind=undefined;await context?.suspend()}
  else {
   const ac=context??=new AudioContext();await ac.resume();if(document.hidden)return
   const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
   source.buffer=noise(ac,2.5);source.loop=true;filter.type='lowpass';filter.frequency.value=360;gain.gain.value=.1
   source.connect(filter).connect(gain).connect(ac.destination);source.start();wind=source;enabled=true
  }
 }catch{enabled=false;wind=undefined}
 finally{busy=false;update()}
}
export function bindSound(button:HTMLButtonElement){button.dataset.sound='';button.onclick=()=>void toggleSound();update()}
export function playEffect(effect:Effect){
 const ac=context;if(!enabled||!ac||ac.state!=='running'||document.hidden)return
 const duration=effect==='paper'?.22:effect==='step'?.18:.45,source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
 source.buffer=noise(ac,duration);filter.type=effect==='paper'?'highpass':'lowpass';filter.frequency.value=effect==='paper'?1000:effect==='step'?160:400
 const t=ac.currentTime;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.6,t+.025);gain.gain.exponentialRampToValueAtTime(.001,t+duration)
 source.connect(filter).connect(gain).connect(ac.destination);source.start();source.stop(t+duration)
}
document.addEventListener('visibilitychange',()=>{if(context&&enabled){if(document.hidden)void context.suspend();else void context.resume()}})
