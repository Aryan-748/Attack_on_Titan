import * as THREE from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {gsap} from 'gsap'
import {reduced} from './cinema'
import assets from './cleared-assets.json'
import {normalizeModel} from './model-scale'
type Titan={name:string,height:number,form:string}
type Asset={src:string,credit:string}
const slug=(v:string)=>v.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
export function chamber(host:HTMLElement,titans:Titan[],onPick:(i:number)=>void,onStatus:(s:string)=>void){
 let renderer:THREE.WebGLRenderer
 try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'})}catch{onStatus('WebGL is unavailable. The accessible measurement diagram remains available below.');return null}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor('#222222');host.append(renderer.domElement);renderer.domElement.setAttribute('aria-label','Interactive 3D measurement space. Use the Titan selection buttons or drag to rotate.');renderer.domElement.tabIndex=0
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x222222,.0027)
 const camera=new THREE.PerspectiveCamera(41,1,.1,1300)
 const width=Math.max(120,titans.length*18+40),home=new THREE.Vector3(width*.14,Math.max(65,width*.39),width*1.12),homeTarget=new THREE.Vector3(0,22,0);camera.position.copy(home)
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.copy(homeTarget);controls.minDistance=3;controls.maxDistance=440;controls.maxPolarAngle=Math.PI*.495;controls.enableDamping=!reduced.matches;controls.dampingFactor=.09;controls.update()
 const light=new THREE.HemisphereLight(0xffffff,0x4a4a4a,2.2);scene.add(light)
 const sun=new THREE.DirectionalLight(0xffffff,3);sun.position.set(-55,95,70);scene.add(sun);const fill=new THREE.DirectionalLight(0xffffff,.9);fill.position.set(60,50,-55);scene.add(fill)
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshStandardMaterial({color:0x333333,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.06;scene.add(floor)
 const grid=new THREE.GridHelper(500,50,0xcccccc,0x555555);grid.position.y=.01;scene.add(grid)
 const lineMat=new THREE.LineBasicMaterial({color:0x948067,transparent:true,opacity:.4})
 for(let y=10;y<=60;y+=10){let line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-width*.6,y,-5),new THREE.Vector3(width*.6,y,-5)]),lineMat);scene.add(line)}
 const refs=new THREE.Group();scene.add(refs)
 function box(w:number,h:number,d:number,x:number,col:number){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:col,roughness:1}));m.position.set(x,h/2,-11);refs.add(m);return m}
 box(8,10,8,-width*.47,0x675943);box(12,50,2,-width*.47-13,0x837765);box(.5,1.7,.5,-width*.47+7,0xe1cda4)
 const groups:THREE.Group[]=[],anchors:THREE.Mesh[]=[],rulers:THREE.Group[]=[],models:(THREE.Object3D|null)[]=[],mixers:THREE.AnimationMixer[]=[],pickables:THREE.Object3D[]=[],loader=new GLTFLoader()
 let alive=true,selected=-1,hover=-1,frame=0,loadCount=0,failed=0,dirty=true,motion:gsap.core.Tween|undefined
 const candidate=assets.titans as Record<string,Asset>
 const bands=new THREE.DataTexture(new Uint8Array([72,156,255]),3,1,THREE.RedFormat);bands.minFilter=THREE.NearestFilter;bands.magFilter=THREE.NearestFilter;bands.generateMipmaps=false;bands.needsUpdate=true
 function inkMaterials(obj:THREE.Object3D){
  const old=new Set<THREE.Material>(),kept=new Set<THREE.Texture>()
  obj.traverse(o=>{if(!(o instanceof THREE.Mesh))return;const toon=(m:THREE.Material)=>{old.add(m);const original=m as THREE.MeshStandardMaterial;if(original.map)kept.add(original.map);return new THREE.MeshToonMaterial({color:0xe6e6e6,map:original.map??null,gradientMap:bands,side:m.side,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest})};o.material=Array.isArray(o.material)?o.material.map(toon):toon(o.material)})
  old.forEach(m=>{for(const item of Object.values(m))if(item instanceof THREE.Texture&&!kept.has(item))item.dispose();m.dispose()})
 }

 function label(text:string){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#161e1ce8';ctx.fillRect(0,0,512,128);ctx.strokeStyle='#bca06d';ctx.lineWidth=3;ctx.strokeRect(2,2,508,124);ctx.font='bold 37px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#efe2c4';ctx.fillText(text,256,64,485);const texture=new THREE.CanvasTexture(canvas);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthTest:false}));sprite.scale.set(17,4.25,1);return sprite}
 function disposeObject(obj:THREE.Object3D){obj.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Line){o.geometry?.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m){for(const v of Object.values(m))if(v instanceof THREE.Texture)v.dispose();m.dispose()}}}if(o instanceof THREE.Sprite){o.material.map?.dispose();o.material.dispose()}})}
 titans.forEach((t,i)=>{
  const g=new THREE.Group(),x=(i-(titans.length-1)/2)*18+8;g.position.x=x;g.userData.index=i;groups.push(g);scene.add(g);models.push(null)
  const ruler=new THREE.Group(),gold=new THREE.LineBasicMaterial({color:0xd6bc83,transparent:true,opacity:.85});let pts=[new THREE.Vector3(0,0,0),new THREE.Vector3(0,t.height,0)];for(let y=0;y<=t.height;y+=5){pts.push(new THREE.Vector3(-.75,y,0),new THREE.Vector3(.75,y,0))}pts.push(new THREE.Vector3(-1.4,t.height,0),new THREE.Vector3(1.4,t.height,0));ruler.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),gold));g.add(ruler);rulers.push(ruler)
  const base=new THREE.Mesh(new THREE.CylinderGeometry(3.8,3.8,.12,24),new THREE.MeshStandardMaterial({color:0x817253,emissive:0x44341d,emissiveIntensity:.2}));base.position.y=.06;g.add(base);anchors.push(base);pickables.push(base)
  const tag=label(t.name.replace(' Titan','')+' · '+t.height+'m');tag.position.set(0,t.height+3,0);g.add(tag)
  const a=candidate[slug(t.name)];if(a){loader.load(a.src,glb=>{if(!alive){disposeObject(glb.scene);return}const obj=normalizeModel(glb.scene,t.height);if(!obj){failed++;onStatus('A model has invalid dimensions; using its measurement ruler.');disposeObject(glb.scene);return}inkMaterials(obj);g.add(obj);models[i]=obj;ruler.visible=false;pickables.push(obj);const idle=glb.animations.find(clip=>/idle|breath|stand/i.test(clip.name));if(idle){const mixer=new THREE.AnimationMixer(glb.scene);mixers.push(mixer);if(!reduced.matches)mixer.clipAction(idle).play()}loadCount++;onStatus(loadCount+' cleared model(s) loaded; '+(titans.length-loadCount)+' measurement-only exhibit(s).');dirty=true},undefined,()=>{if(alive){failed++;onStatus('A cleared model could not load. Its measurement ruler remains available.');dirty=true}})}
 })
 const referenceLabels=[['Building · 10m',-width*.47,12],['Wall · 50m',-width*.47-13,53],['Human · 1.7m',-width*.47+7,4]] as const;referenceLabels.forEach(([name,x,y])=>{let tag=label(name);tag.scale.multiplyScalar(.75);tag.position.set(x,y,-11);refs.add(tag)});
 onStatus('No cleared GLB/glTF models are installed. The three-dimensional rulers are measurements only, not Titan models.')
 if(Object.keys(candidate).length)onStatus('Loading cleared GLB/glTF assets. Unavailable models retain height rulers.')
 const resize=()=>{const w=Math.max(host.clientWidth,1),h=Math.max(host.clientHeight,1);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true};const observer=new ResizeObserver(resize);observer.observe(host);resize()
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2(),clock=new THREE.Clock()
 function getIndex(e:PointerEvent){let r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);let hit=ray.intersectObjects(pickables,true)[0]?.object;while(hit&&hit.userData.index===undefined)hit=hit.parent!;return hit?.userData.index??-1}
 let start={x:0,y:0};renderer.domElement.onpointerdown=e=>{start={x:e.clientX,y:e.clientY}};renderer.domElement.onpointerup=e=>{if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<6){const i=getIndex(e);if(i>=0)onPick(i)}};renderer.domElement.onpointermove=e=>{hover=getIndex(e);renderer.domElement.style.cursor=hover>=0?'pointer':'grab';dirty=true};renderer.domElement.onpointerleave=()=>{hover=-1;dirty=true}
 const state={t:0};function focus(i:number){selected=i;motion?.kill();const from=camera.position.clone(),targetFrom=controls.target.clone(),g=groups[i],h=titans[i]?.height||20;const target=i<0?homeTarget.clone():new THREE.Vector3(g.position.x,h*.48,0);const destination=i<0?home.clone():new THREE.Vector3(g.position.x+h*.32,Math.max(h*.68,4),Math.max(h*1.75,12));state.t=0;const update=()=>{camera.position.lerpVectors(from,destination,state.t);controls.target.lerpVectors(targetFrom,target,state.t);controls.update();dirty=true};if(reduced.matches){state.t=1;update()}else motion=gsap.to(state,{t:1,duration:1.15,ease:'power3.inOut',onUpdate:update});groups.forEach((group,j)=>{const dim=i>=0&&i!==j;group.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Line){for(const m of Array.isArray(o.material)?o.material:[o.material]){m.transparent=dim;m.opacity=dim?.17:1;m.depthWrite=!dim}}if(o instanceof THREE.Sprite)o.material.opacity=dim?.2:1})});dirty=true}
 function zoom(f:number){camera.position.sub(controls.target).multiplyScalar(f).add(controls.target);controls.update();dirty=true}
 controls.addEventListener('change',()=>{dirty=true})
 function render(){if(!alive)return;frame=requestAnimationFrame(render);if(document.hidden)return;const dt=Math.min(clock.getDelta(),.05);controls.update();if(!reduced.matches){mixers.forEach(m=>m.update(dt));models.forEach((model,i)=>{if(model&&mixers.length===0){model.rotation.y=THREE.MathUtils.lerp(model.rotation.y,hover===i?pointer.x*.22:0,.08)}})}anchors.forEach((b,i)=>(b.material as THREE.MeshStandardMaterial).emissiveIntensity=i===selected||i===hover?.95:.2);if(dirty||!reduced.matches&&loadCount>0){renderer.render(scene,camera);dirty=false}}
 frame=requestAnimationFrame(render)
 return {focus,zoom,dispose(){alive=false;motion?.kill();cancelAnimationFrame(frame);observer.disconnect();controls.dispose();mixers.forEach(m=>m.stopAllAction());disposeObject(scene);bands.dispose();renderer.dispose();renderer.domElement.remove()}}
}
