import {uid,requireValue as check,text,blank} from './daily.js?v=kgrv-30-test-4-0d0806a002ef1b4e'
import {validLife} from './schedule.js?v=kgrv-30-test-4-0d0806a002ef1b4e'
import {validFood} from './nutrition.js?v=kgrv-30-test-4-0d0806a002ef1b4e'

export function safeTree(value,depth=0){
 check(depth<32)
 if(value&&typeof value==='object'){
  for(const [k,v] of Object.entries(value)){
   check(!['__proto__','prototype','constructor'].includes(k))
   safeTree(v,depth+1)
  }
 }
}
export function validateDaily(d){
 if(d==null)return
 check(d.version===1&&Object.keys(d).every(k=>Object.hasOwn(blank(),k)))
 check(Array.isArray(d.groups)&&d.groups.length&&d.groups.length<=20&&d.groups.every(s=>text(s,40))&&new Set(d.groups).size===d.groups.length)
 check(typeof d.water==='boolean'&&Array.isArray(d.quick)&&d.quick.length>0&&d.quick.length<=6&&d.quick.every(v=>Number.isFinite(v)&&v>0&&v<=10000))
 check(Array.isArray(d.hidden)&&d.hidden.every(k=>['sport','health','water','task','meal'].includes(k)))
 check(Array.isArray(d.rows)&&d.rows.length<=200000&&Array.isArray(d.operations)&&d.operations.length===0)
 const ids=new Set(),days=new Set()
 for(const r of d.rows){
  check(uid(r.id)&&!ids.has(r.id)&&Number.isSafeInteger(r.rev)&&r.rev>0&&Number.isSafeInteger(r.createdAt)&&Number.isSafeInteger(r.updatedAt))
  ids.add(r.id)
  check(['task','health'].includes(r.kind)?validLife(r):['water','meal','template'].includes(r.kind)&&validFood(r))
  if(r.kind==='health'){check(!days.has(r.date));days.add(r.date)}
  if(r.kind!=='meal')check(!r.images?.length)
 }
}
