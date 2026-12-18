import {Box3,Group,Object3D,Vector3} from 'three'
/** Fit a loaded scene to a known representative height while keeping its source transforms intact. */
export function normalizeModel(source:Object3D,height:number):Group|null{
  if(!Number.isFinite(height)||height<=0)return null
  const wrapper=new Group();wrapper.add(source)
  const box=new Box3().setFromObject(wrapper),size=box.getSize(new Vector3())
  if(!Number.isFinite(size.y)||size.y<=0){wrapper.remove(source);return null}
  wrapper.scale.setScalar(height/size.y)
  box.setFromObject(wrapper);const center=box.getCenter(new Vector3())
  wrapper.position.set(-center.x,-box.min.y,-center.z)
  wrapper.updateMatrixWorld(true)
  return wrapper
}
