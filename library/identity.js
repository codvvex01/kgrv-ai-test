import {legacy} from './legacy.js?v=kgrv-34-test-c7d2fb8934832682'
export const signature=e=>JSON.stringify([e.name,e.equipment,e.muscle,e.mode])
const old=new Map(legacy.map(([name,equipment,muscle,mode,id])=>[signature({name,equipment,muscle,mode}),id]))
import {redirects} from './redirects.js?v=kgrv-34-test-c7d2fb8934832682'
export function identity(e,prefs){
 const key=e.libraryId||old.get(signature(e))||prefs?.links?.find(x=>x.ref===e.id&&x.signature===signature(e))?.to
 return Object.hasOwn(redirects,key)?redirects[key]:key
}
export function comparable(e,prefs){
 return JSON.stringify([identity(e,prefs)||[e.name,e.equipment,e.muscle],e.mode,e.factor])
}
// Filled only from bundled data, never from a model response.
const known=new Map()
export function register(rows){
 for(const x of rows)if(!x.local)known.set(x.name,x)
}
export const exactName=name=>known.get(name)
