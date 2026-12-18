import assert from 'node:assert/strict'
import {Box3,Vector3,Group,Mesh,BoxGeometry,MeshBasicMaterial} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {normalizeModel} from '../model-scale.ts'
const height=(o)=>new Box3().setFromObject(o).getSize(new Vector3()).y
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,`${a} != ${b}`)
const g=new Group(),m=new Mesh(new BoxGeometry(2,3,1),new MeshBasicMaterial());m.position.set(9,14,2);g.add(m);g.position.set(6,2,1)
const normalized=normalizeModel(g,60);assert(normalized);near(height(normalized),60);const box=new Box3().setFromObject(normalized);near(box.min.y,0);near(box.getCenter(new Vector3()).x,0);assert.equal(normalizeModel(new Group(),15),null)
// Synthetic prism geometry in a tiny valid GLB fixture, for loader/scale test only.
// This procedural object is never deployed as a Titan asset.
const positions=new Float32Array([0,0,0,1,0,0,0,2,0]);const buf=Buffer.from(positions.buffer)
const gltf={asset:{version:'2.0'},buffers:[{byteLength:buf.length}],bufferViews:[{buffer:0,byteOffset:0,byteLength:buf.length,target:34962}],accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3',min:[0,0,0],max:[1,2,0]}],meshes:[{primitives:[{attributes:{POSITION:0}}]}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0}
const json=Buffer.from(JSON.stringify(gltf));const pad=(4-json.length%4)%4,j=Buffer.concat([json,Buffer.alloc(pad,32)]),head=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);head.writeUInt32LE(0x46546c67,0);head.writeUInt32LE(2,4);head.writeUInt32LE(12+8+j.length+8+buf.length,8);jh.writeUInt32LE(j.length,0);jh.writeUInt32LE(0x4e4f534a,4);bh.writeUInt32LE(buf.length,0);bh.writeUInt32LE(0x004e4942,4);const glb=Buffer.concat([head,jh,j,bh,buf]);const array=glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength);const loaded=await new GLTFLoader().parseAsync(array,'');const asset=normalizeModel(loaded.scene,15);assert(asset);near(height(asset),15);near(new Box3().setFromObject(asset).min.y,0);console.log('GLB parser, model bounds, proportional normalization and empty-model rejection passed.')
