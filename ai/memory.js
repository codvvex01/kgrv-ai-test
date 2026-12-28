import {bytes} from './api.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {loadRecord,modifyRecord,memoryFields} from './store.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {id} from '../core.js?v=kgrv-31-test-df9b2b75bf35ae95'

export const categories={
 goals:'Цели',preferences:'Предпочтения',habits:'Привычки',training:'Тренировки',
 equipment:'Оборудование',likes:'Любимые упражнения',avoid:'Нежелательные упражнения',
 food:'Вкусы и продукты',diet:'Ограничения питания',routine:'Распорядок дня',
 style:'Стиль общения',plans:'Долгосрочные планы',decisions:'Решения и события',
 instructions:'Инструкции',pending:'Незавершённые дела',facts:'Факты',age:'Возраст'
}
export const blankBook=()=>({rev:0,enabled:false,disabled:[],entries:[]})
export async function book(){return await loadRecord('memory')||blankBook()}
export function changeBook(old,patch){
 return modifyRecord('memory',value=>{
  if((value?.rev||0)!==old.rev)return null
  return {...old,...patch,rev:old.rev+1}
 })
}
export function entry(fields,old){
 const {category,domain,priority,episode}=fields
 const text=fields.text.trim()
 if(!text||text.length>700||!Object.hasOwn(categories,category)||![1,2,3].includes(priority))throw Error('Проверьте запись')
 return {category,domain,priority,text,episode:!!episode,id:old?.id||id(),created:old?.created||Date.now(),updated:Date.now(),source:old?.source||'Вручную'}
}
const hints={
 training:/тренир|нагруз|программ|жим|силов|спорт|упражнен|подход|бег|восстанов|прогресс/,
 food:/питан|(?:^|\s)ед[ауые](?:\s|$)|меню|блюд|завтрак|обед|ужин|рацион|диет|продукт|белк|ккал/,
 life:/задач|расписан|привыч|распоряд|недел|день|план|цел[ьи]|календар/,
 health:/сон|спал|сна|устал|здоров|самочувств|восстанов|отдых/,
 care:/уход|процедур|кож|волос/
}
export function topics(s){
 s=s.toLowerCase()
 return Object.keys(hints).filter(k=>hints[k].test(s))
}
const themes={training:['training','equipment','likes','avoid','goals','age'],food:['food','diet','goals','age'],life:['routine','plans','habits','pending','decisions','goals'],health:['routine','age','goals'],care:['routine','age']}
const words=s=>new Set(s.toLowerCase().match(/[\p{L}\d]{3,}/gu)?.map(w=>w.slice(0,5))||[])
export function retrieve(b,prefs,query,allow,limit=2400,now=Date.now()){
 const ts=topics(query),relevant=new Set(ts.flatMap(k=>themes[k])),terms=words(query)
 const items=b.enabled?b.entries.filter(e=>!b.disabled.includes(e.category)&&(!e.domain||allow(e.domain))):[]
 // Existing family notes never become shared records.
 if(prefs.enabled)for(const category of Object.keys(memoryFields)){
  const text=prefs.memory?.[category]
  if(text&&!b.disabled.includes(category))items.push({category,text,priority:2})
 }
 const scored=[],latest=new Map()
 // For explicit key=value notes, only use the newest statement per key.
 // A stale replacement also supersedes the older value.
 for(const e of items){
  const key=e.category==='age'?'age':e.text.match(/^([^:=]{2,45})[:=]/)?.[1]?.trim().toLowerCase()
  if(!key)continue
  const prior=latest.get(key)
  if(!prior||(prior.updated||0)<=(e.updated||0))latest.set(key,e)
 }
 for(const e of items){
  const key=e.category==='age'?'age':e.text.match(/^([^:=]{2,45})[:=]/)?.[1]?.trim().toLowerCase()
  if(key&&latest.get(key)!==e)continue
  const age=e.updated?(now-e.updated)/86400000:0
  if(age>180||e.category==='age'&&age>90)continue
  const hits=[...words(e.text+' '+categories[e.category])].filter(w=>terms.has(w)).length
  const context=relevant.has(e.category)||['instructions','style'].includes(e.category)
  if(!hits&&!context)continue
  scored.push({e,score:hits*4+Number(context)*3+e.priority-age/60})
 }
 const result=[],seen=new Set()
 for(const {e} of scored.sort((a,b)=>b.score-a.score||b.e.updated-a.e.updated)){
  const tag=e.text.toLowerCase()
  if(seen.has(tag))continue
  const row=[categories[e.category],e.episode?'Событие':'Подтверждено',e.updated?new Date(e.updated).toISOString().slice(0,10):'без даты',e.text]
  const size=bytes(JSON.stringify(row))+2
  if(size>limit)continue
  result.push(row);seen.add(tag);limit-=size
  if(result.length===6)break
 }
 return result
}
