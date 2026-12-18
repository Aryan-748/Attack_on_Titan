import Lenis from 'lenis'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'
const preference=matchMedia('(prefers-reduced-motion: reduce)')
let lenis:Lenis|undefined
const tick=(time:number)=>lenis?.raf(time*1000)
function setup(){
  if(lenis){gsap.ticker.remove(tick);lenis.destroy();lenis=undefined}
  if(!preference.matches){
    lenis=new Lenis({autoRaf:false,lerp:.12,smoothWheel:true,anchors:false,prevent:node=>!!node.closest('dialog,.viewport,.stage-tabs,.chamber-canvas,.graph,.map,.book-body')})
    lenis.on('scroll',ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
  }
}
setup();preference.addEventListener('change',setup)
export function scrollTo(target:number|HTMLElement,immediate=false){
  if(lenis)lenis.scrollTo(target,{immediate,offset:typeof target==='number'?0:-88})
  else if(typeof target==='number')window.scrollTo({top:target,behavior:'instant'})
  else target.scrollIntoView({block:'start',behavior:'instant'})
}
export function refreshScroll(){lenis?.resize();ScrollTrigger.refresh()}
