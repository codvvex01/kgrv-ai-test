import {state,today} from '../core.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {add,weekday,plan} from '../calendar.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {rows,isDate} from '../daily.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {eventsFor,states} from '../schedule.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {totals} from '../nutrition.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {volume} from '../stats.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {sharedData} from './workout.js?v=kgrv-31-test-df9b2b75bf35ae95'
import {topics} from './memory.js?v=kgrv-31-test-df9b2b75bf35ae95'

export const domains={training:'Спорт',food:'Питание',health:'Замеры',sleep:'Сон и восстановление',task:'Дела и привычки',care:'Уход',calendar:'Календарь'}
export const rights={read:'Чтение',analyze:'Анализ',propose:'Предложения',execute:'Применять после подтверждения',remember:'Записи в общей памяти',send:'Передача модели'}
export const legacy={training:['training','historyAccess','progress'],food:['foodRead'],sleep:['sleepRead'],health:['measurements'],task:['taskRead'],care:['careRead','photoRead'],calendar:[]}
export const writing={training:'changes',food:'foodWrite',task:'taskWrite',care:'careWrite',calendar:'calendarWrite'}
export function allows(p,d,right){
 if(!Object.hasOwn(domains,d)||!Object.hasOwn(rights,right))return false
 const explicit=p.policy?.[d]?.[right]
 if(typeof explicit==='boolean')return explicit&&(!(right==='execute'||right==='propose')||!!p[writing[d]])
 // Retain grants from Genesis. New cross-model memory and calendar access are opt-in.
 if(right==='remember')return false
 if(right==='execute'||right==='propose')return !!p[writing[d]]
 return legacy[d].some(k=>p[k]===true)
}
export const readable=(p,d,external=true)=>allows(p,d,'read')&&allows(p,d,'analyze')&&(!external||allows(p,d,'send'))
export const writable=(p,d)=>allows(p,d,'propose')&&allows(p,d,'execute')
export function filterPrefs(p){
 const result={...p,enabled:false,memory:{}}
 for(const [d,keys] of Object.entries(legacy)){
  if(!readable(p,d))for(const k of keys)result[k]=false
  if(writing[d])result[writing[d]]=allows(p,d,'propose')
 }
 return result
}
const round=n=>Math.round(n*10)/10
function dailyFood(dates){
 const days=new Map()
 for(const x of state.daily?.rows||[]){
  if(!['meal','water'].includes(x.kind)||!dates.includes(x.date))continue
  if(!days.has(x.date))days.set(x.date,{meals:[],water:0})
  const day=days.get(x.date)
  if(x.kind==='meal')day.meals.push(x)
  else day.water+=x.ml
 }
 return Array.from(days,([date,{meals,water}])=>({date,waterMl:water||null,
  ...(meals.length?{...totals(meals),...(dates.length<=2?{portions:meals.slice(-12).map(m=>[m.time,m.name,m.amount*m.count,m.unit,m.source])}:{})}:{})}))
}
const tasks=(dates,type,refs)=>{
 const out=[]
 const source=rows('task').filter(r=>type.includes(r.type))
 for(const d of dates){
  for(const e of eventsFor(d,source)){
   const ref='e'+Object.keys(refs).length
   refs[ref]={id:e.row.id,rev:e.row.rev,origin:e.origin,old:e.title,time:e.time,date:d,type:e.row.type}
   out.push([d,e.time,e.row.type,e.title,states[e.status],e.row.repeat,ref])
   if(out.length>=48)return out
  }
 }
 return out
}
function reader(domain,permission,label,run){
 return {domain,permission,label,run,risk:'read',confirm:'grant',args:{dates:'date[]'},result:'rows[]',max:62}
}
function writer(domain,label,args){
 return {domain,label,args,permission:writing[domain],result:'proposal',risk:'write',confirm:'preview',max:domain==='training'?1:10}
}
const common={name:'string',date:'date',time:'time'}
const event={...common,repeat:'once|daily|week',days:'weekday[]?',ref:'reference?'}
export const registry={
 get_training_programs:reader('training','training','Активная программа',()=>{
  const t=sharedData({training:true},'Моя активная программа')['Тренировки']
  return t?.program?[t.program]:[]
 }),
 get_workout_history:reader('training','historyAccess','Тренировки · дата и длительность',dates=>state.history.filter(r=>dates.includes(r.date)).map(x=>[x.date,x.duration])),
 get_load:reader('training','progress','Нагрузка · дата и объём в кг',dates=>state.history.filter(r=>dates.includes(r.date)).map(x=>[x.date,round(volume(x.exercises))])),
 get_calendar:reader('calendar','training','Календарь тренировок',dates=>dates.map(d=>[d,plan(d).map(x=>x.day.name)])),
 get_nutrition_summary:reader('food','foodRead','Рацион и вода',dailyFood),
 get_products:reader('food','foodRead','Сохранённые продукты',()=>rows('template').slice(-16).map(x=>[x.name,x.amount,x.unit,x.kcal,x.proteinG,x.fatG,x.carbsG])),
 get_sleep_history:reader('sleep','sleepRead','Сон, качество, самочувствие, усталость и боль',dates=>rows('health').filter(x=>dates.includes(x.date)).map(x=>[x.date,x.hours,x.quality,x.mood,x.tired,x.sore])),
 get_measurements:reader('health','measurements','Замеры · дата, масса, талия и рост',dates=>state.measurements.filter(r=>dates.includes(r.date)).map(r=>[r.date,...['mass','waist','height'].map(k=>r.values[k]??null)])),
 get_daily_schedule:reader('task','taskRead','Задачи, привычки и цели',(dates,refs)=>tasks(dates,['Задача','Цель','Привычка'],refs)),
 get_care:reader('care','careRead','Процедуры ухода',(dates,refs)=>tasks(dates,['Уход'],refs)),
 program:writer('training','Программа',{command:'kgrv'}),
 meal:writer('food','Приём пищи',{...common,grams:'number',kcal:'number',proteinG:'number',fatG:'number',carbsG:'number'}),
 task:writer('task','Задача',event),habit:writer('task','Привычка',event),goal:writer('task','Цель',event),
 care:writer('care','Уход',event),calendar:writer('calendar','Событие календаря',event)
}
export function readTool(name,p,dates,refs={}){
 const tool=Object.hasOwn(registry,name)&&registry[name]
 if(!tool||tool.risk!=='read'||!readable(p,tool.domain)||!p[tool.permission]||
  !Array.isArray(dates)||!dates.length||dates.length>tool.max||!dates.every(isDate))throw Error('Доступ к выборке закрыт')
 return tool.run(dates,refs).slice(0,tool.max)
}
export function period(q,base=today()){
 const explicit=q.match(/\d{4}-\d\d-\d\d/)?.[0]
 let end=isDate(explicit)?explicit:add(base,/вчера/.test(q)?-1:/завтра/.test(q)?1:0)
 const compare=/сравн|предыдущ|изменил/.test(q)
 let n=/месяц/.test(q)?30:/две недел|2 недел/.test(q)?14:/недел/.test(q)?7:Math.max(1,Math.min(31,Number(q.match(/(\d+)\s*дн/)?.[1]||1)))
 if(/эту недел/.test(q))end=add(base,7-weekday(base))
 else if(/прошлую недел/.test(q))end=add(base,-weekday(base))
 else if(/следующую недел/.test(q))end=add(base,14-weekday(base))
 if(compare)n*=2
 return Array.from({length:n},(_,i)=>add(end,-i))
}
export function selectData(p,query,agent=false){
 const q=query.toLowerCase(),dates=period(q),refs={},data={}
 const all=/сравн.*недел|итоги.*недел|анализ.*недел/.test(q)&&!topics(q).some(t=>t!=='life')
 const decline=/снизи|упал|паден|засто|хуже/.test(q)&&/результ|сил|тренир/.test(q)
 const planDay=/распоряд|расписан|календар|организуй|план.*день/.test(q)
 const ask=topics(q)
 const wanted={
  training:all||decline||planDay||ask.includes('training')||/результат|силов/.test(q),
  food:all||decline||ask.includes('food')||/вод[ауые]|пищ|калори|бжу|продукт/.test(q),
  sleep:all||decline||ask.includes('health'),task:all||planDay||/задач|дел[ао]|привыч|цели|цель/.test(q),
  calendar:planDay||/расписан|календар/.test(q),care:ask.includes('care'),health:/замер|вес тела/.test(q)
 }
 for(const [name,t] of Object.entries(registry)){
  if(!wanted[t.domain]||t.risk!=='read'||!readable(p,t.domain)||!p[t.permission])continue
  if(name==='get_training_programs')continue // handled by workoutRequest with authorized target aliases
  if(name==='get_products'&&!/продукт|рецепт|блюд|меню/.test(q))continue
  if(t.domain==='training'&&!all&&!decline&&!/нагруз|период|сравн|недел|истори|результат|прошл/.test(q))continue
  if(name==='get_measurements'&&!agent)continue
  const list=readTool(name,p,dates,refs)
  if(list.length||name==='get_nutrition_summary')data[t.label]=list
 }
 return {data,refs,dates,wanted}
}
