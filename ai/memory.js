import {bytes} from './api.js?v=kgrv-34-test-9765b59e5250356d'
import {loadRecord,modifyRecord,memoryFields,preferences} from './store.js?v=kgrv-34-test-9765b59e5250356d'
import {id} from '../core.js?v=kgrv-34-test-9765b59e5250356d'

export const categories={
 goals:'Цели',preferences:'Предпочтения',habits:'Привычки',training:'Тренировки',
 equipment:'Оборудование',likes:'Любимые упражнения',avoid:'Нежелательные упражнения',
 food:'Вкусы и продукты',diet:'Ограничения питания',routine:'Распорядок дня',
 style:'Стиль общения',plans:'Долгосрочные планы',decisions:'Решения и события',
 instructions:'Инструкции',pending:'Незавершённые дела',facts:'Факты',age:'Возраст'
}
export const blankBook=()=>({rev:0,enabled:false,disabled:[],entries:[]})
// Legacy consent was limited to a family. Keep the original prefs intact and
// require a separate review before a migrated note can leave this device.
export function migrate(value,legacy){
 const b=value||blankBook()
 if(b.unified)return b
 const entries=b.entries.slice()
 for(const [family,p] of Object.entries(legacy))for(const category of Object.keys(memoryFields)){
  const text=p.memory?.[category]?.trim()
  if(!text||entries.some(e=>e.category===category&&e.text===text))continue
  entries.push({...entry({text,category,priority:2,domain:''}),source:'Архив Genesis · '+family,review:true})
 }
 return {...b,entries,rev:b.rev+1,unified:true}
}
export async function book(){
 const b=await loadRecord('memory')
 if(b?.unified)return b
 const [claude,gpt]=await Promise.all([preferences('claude'),preferences('chatgpt')])
 return modifyRecord('memory',value=>migrate(value,{Claude:claude,GPT:gpt}))
}
const days={age:90,pending:14,routine:45,habits:90,equipment:365}
export function reviewReason(e,now=Date.now()){
 if(e.review)return 'Подтвердите перенос в общую память'
 const period=days[e.category]||(/(?:сейчас|сегодня|на этой неделе|временно|мой вес|я вешу)/i.test(e.text)&&!['instructions','goals','style','preferences'].includes(e.category)?14:0)
 return period&&now-e.updated>=period*86400000?'Проверьте актуальность':''
}
export const sensitive=s=>/(?:аллерг|диагноз|инвалид|заболев|травм|лекарств|болезн|диабет|астм|давлени|сердц|заболел|инсулин|психиатр|беремен|здоров|депрес|ориентаци|религи|вич|политич|адрес|телефон|зарплат|паспорт|(?:мне|возраст)\s*\d+|@|\d[\d() +–-]{8,})/i.test(s)
export const secret=s=>/(?:парол|секретн.{0,8}ключ|промокод|токен|api[_ -]?key|bearer\s|sk-[a-zA-Z0-9_-]{10}|код доступа)/i.test(s)
export const normalize=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^\p{L}\d]+/gu,' ').trim()
export function subject(e){
 const s=normalize(e.text)
 if(e.category==='age'||/^мне \d+ (?:лет|год)/.test(s))return 'age'
 const key=e.text.match(/^([^:=]{2,45})[:=]/)?.[1]
 if(key)return normalize(key)
 if(/^(?:меня зовут|мое имя|зови меня) /.test(s))return 'name'
 if(/^(?:теперь )?(?:моя |моя новая |моя главная )?цель /.test(s))return 'goal'
 if(/(?:отвечай|пиши) (?:мне )?(?:кратко|коротко|подробно|развернуто)/.test(s))return 'style'
 const target=s.match(/^(?:(?:теперь|я|больше|не|уже) )*(?:люблю|ем|избегаю|предпочитаю|нравится) (.+)/)?.[1]
 if(target)return 'pref '+target.split(' ').map(w=>w.slice(0,5)).join(' ')
}
export function sameSubject(a,b){
 const key=subject(a)
 return !!key&&key===subject(b)
}
export function changeBook(old,patch){
 return modifyRecord('memory',value=>{
  if((value?.rev||0)!==old.rev)return null
  return {...old,...patch,rev:old.rev+1}
 })
}
export function entry(fields,old){
 const {category,domain,priority,episode}=fields
 if(typeof fields.text!=='string')throw Error('Проверьте текст записи')
 const text=fields.text.trim()
 if(!text||text.length>700||!Object.hasOwn(categories,category)||![1,2,3].includes(priority))throw Error('Проверьте запись')
 return {category,domain,priority,text,episode:!!episode,id:old?.id||id(),created:old?.created||Date.now(),updated:Date.now(),source:old?.source||'Вручную'}
}
const hints={
 training:/тренир|нагруз|программ|жим|силов|спорт|упражнен|подход|бег|восстанов|прогресс/,
 food:/овсян|готовить|перекус|завтрак|питан|(?:^|\s)ед[ауые](?:\s|$)|меню|блюд|завтрак|обед|ужин|рацион|диет|продукт|белк|ккал/,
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
// Same ranking for the synchronous tests and the cooperative chat path.
export function* selection(b,prefs,query,allow,limit=2400,now=Date.now()){
 const ts=topics(query),relevant=new Set(ts.flatMap(k=>themes[k])),terms=words(query)
 if(!b.enabled)return []
 const items=[]
 let n=0
 const recall=/что (?:ты )?(?:обо мне )?(?:помнишь|знаешь обо мне|я люблю|я предпочитаю)|что ты обо мне знаешь|(?:мои|у меня) предпочтения|что я просил.{0,8}запомнить|что мне нравится/i.test(query)
 const scored=[],latest=new Map()
 // For explicit key=value notes, only use the newest statement per key.
 // A stale replacement also supersedes the older value.
 for(const e of b.entries){
  if(++n%96===0)yield
  if(e.review||secret(e.text)||b.disabled.includes(e.category)||e.domain&&!allow(e.domain))continue
  const key=subject(e)
  items.push({key,e})
  if(!key)continue
  const prior=latest.get(key)
  if(!prior||(prior.updated||0)<=(e.updated||0))latest.set(key,e)
 }
 for(const {e,key} of items){
  if(++n%96===0)yield
  if(key&&latest.get(key)!==e)continue
  const age=e.updated?(now-e.updated)/86400000:0
  if(reviewReason(e,now))continue
  const hits=[...words(e.text+' '+categories[e.category])].filter(w=>terms.has(w)).length
  const tags=topics(e.text)
  const context=recall||relevant.has(e.category)||tags.some(k=>ts.includes(k))||
   e.category==='preferences'&&!tags.length&&ts.some(k=>k==='food'||k==='training')||['instructions','style'].includes(e.category)
  if(!hits&&!context)continue
  scored.push({e,score:hits*4+Number(context)*3+e.priority-Math.min(1,age/90)})
 }
 const result=[],seen=new Set()
 for(const {e} of scored.sort((a,b)=>b.score-a.score||b.e.updated-a.e.updated)){
  if(++n%96===0)yield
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

export function retrieve(...args){
 const cursor=selection(...args)
 let batch
 do{batch=cursor.next()}while(!batch.done)
 return batch.value
}
export async function pickMemory(...args){
 const cursor=selection(...args)
 let start=performance.now()
 while(true){
  const next=cursor.next()
  if(next.done)return next.value
  if(performance.now()-start<5)continue
  if(globalThis.scheduler?.yield)await globalThis.scheduler.yield()
  else await new Promise(resolve=>setTimeout(resolve,0))
  start=performance.now()
 }
}
