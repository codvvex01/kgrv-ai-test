import {legacy} from './legacy.js?v=kgrv-34-test-fd620341e62ba0a6'
const signature=e=>JSON.stringify([e.name,e.equipment,e.muscle,e.mode])
const old=new Map(legacy.map(([name,equipment,muscle,mode,id])=>[signature({name,equipment,muscle,mode}),id]))
export const identity=e=>e.libraryId||old.get(signature(e))
export function comparable(e){
 return JSON.stringify([identity(e)||[e.name,e.equipment,e.muscle],e.mode,e.factor])
}
// Filled only from bundled data, never from a model response.
const known=new Map()
export function register(rows){
 for(const x of rows)if(!x.local)known.set(x.name,x)
}
export const exactName=name=>known.get(name)
