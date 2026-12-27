import {data,isDate,isTime,requireValue as check,text,uid,stamped} from './daily.js?v=kgrv-30-test-4-0d0806a002ef1b4e'
import {weekday,add} from './calendar.js?v=kgrv-30-test-4-0d0806a002ef1b4e'
export const kinds=['Привычка','Задача','Цель','Уход']
export const repeats={once:'Один раз',daily:'Ежедневно',week:'Дни недели'}
export const states=['В плане','Готово','Пропуск']
export function due(r,d){
 return r.date<=d&&(r.repeat==='once'?r.date===d:r.repeat==='daily'||r.days.includes(weekday(d)))
}
export function eventsFor(date,source=data().rows){
 const out=[]
 for(const r of source){
  if(r.kind!=='task')continue
  const addOne=(origin,e={})=>{
   if(e.deleted)return
   out.push({row:r,origin,date,title:e.title||r.name,time:e.time??r.time,status:e.status||0,order:e.order??r.order})
  }
  if(due(r,date)&&!r.exceptions[date]?.moved)addOne(date,r.exceptions[date])
  for(const [d,e] of Object.entries(r.exceptions))if(e.moved===date)addOne(d,e)
 }
 return out.sort((a,b)=>a.order-b.order||a.time.localeCompare(b.time))
}
export function exception(entry,patch){
 const {row,origin}=entry
 const e={...row.exceptions[origin],...patch}
 if(e.moved===origin)delete e.moved
 return stamped('task',{...row,exceptions:{...row.exceptions,[origin]:e}},row)
}
export function hours(start,end){
 if(!start&&!end)return null
 const ms=Date.parse(end)-Date.parse(start)
 check(start&&end&&ms>0&&ms<=36*3600000,'Уточните даты начала и окончания сна')
 return ms/3600000
}
export function validLife(r){
 if(!isDate(r.date)||!text(r.name)||typeof r.note!=='string'||r.note.length>1200)return false
 if(r.kind==='health'){
  return [r.start,r.end].every(v=>typeof v==='string'&&(!v||v.length===16&&isDate(v.slice(0,10))&&isTime(v.slice(11))))&&
   (r.hours===null||Number.isFinite(r.hours)&&r.hours>0&&r.hours<=36)&&
   [r.quality,r.mood,r.tired,r.sore].every(v=>v===null||Number.isInteger(v)&&v>=1&&v<=5)&&
   (r.pulse===null||Number.isInteger(r.pulse)&&r.pulse>=20&&r.pulse<=260)&&
   (r.activity===null||Number.isFinite(r.activity)&&r.activity>=0&&r.activity<=1440)
 }
 if(r.kind!=='task'||!kinds.includes(r.type)||!Object.hasOwn(repeats,r.repeat)||!Array.isArray(r.days)||!r.days.every(d=>Number.isInteger(d)&&d>=1&&d<=7)||r.repeat==='week'&&!r.days.length)return false
 const time=s=>s===''||isTime(s)
 return time(r.time)&&typeof r.category==='string'&&r.category.length<=80&&typeof r.description==='string'&&r.description.length<=600&&
  typeof r.remind==='boolean'&&Number.isFinite(r.duration)&&r.duration>=0&&r.duration<=1440&&Number.isFinite(r.order)&&
  typeof r.exceptions==='object'&&Object.entries(r.exceptions).every(([d,e])=>isDate(d)&&(!e.moved||isDate(e.moved))&&
   (e.time==null||time(e.time))&&(e.title==null||text(e.title))&&(e.status==null||states[e.status]&&Number.isInteger(e.status))&&(e.order==null||Number.isFinite(e.order)))
}
export function defaultTask(date,type='Привычка'){
 return {date,type,time:'',duration:0,name:'',category:'',description:'',note:'',remind:false,repeat:type==='Задача'||type==='Цель'?'once':'daily',days:[],exceptions:{},order:100}
}
export function shifted(date,time){
 return time&&time.slice(0,10)===date?time:add(date,-1)+'T23:00'
}
