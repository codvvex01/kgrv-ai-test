import {today,state} from '../core.js?v=kgrv-33-test-107372c6840d5c40'
import {add} from '../calendar.js?v=kgrv-33-test-107372c6840d5c40'
import {eventsFor} from '../schedule.js?v=kgrv-33-test-107372c6840d5c40'
import {rows} from '../daily.js?v=kgrv-33-test-107372c6840d5c40'
import {volume} from '../stats.js?v=kgrv-33-test-107372c6840d5c40'
import {readable} from './tools.js?v=kgrv-33-test-107372c6840d5c40'

const avg=a=>a.reduce((s,n)=>s+n,0)/a.length
export function insights(p,filters={},date=today()){
 const out=[]
 const days=Array.from({length:14},(_,i)=>add(date,-1-i))
 const halves=list=>[list.filter(x=>days.slice(7).includes(x.date)),list.filter(x=>days.slice(0,7).includes(x.date))]
 function offer(domain,category,title,why,tab,signature){
  const key=category+'-'+signature
  if(!filters[category]&&!(filters[key]>Date.now()))out.push({domain,key,category,title,why,tab})
 }
 if(readable(p,'training',false)){
  const [a,b]=halves(state.history)
  if(p.historyAccess&&a.length>=3&&b.length<=a.length-2)
   offer('training','frequency','Стало меньше тренировок','За две полные семидневки · '+a.length+' → '+b.length+'. Проверьте расписание.',1,a.length+'-'+b.length)
  if(p.progress&&Math.min(a.length,b.length)>=2){
   const sum=l=>Math.round(l.reduce((s,x)=>s+volume(x.exercises),0))
   const x=sum(a),y=sum(b)
   if(x&&y&&Math.abs(y/x-1)>.25)offer('training','load','Изменился объём','За две семидневки · '+x+' → '+y+' кг. Сравните набор упражнений.',1,x+'-'+y)
  }
 }
 if(p.sleepRead&&readable(p,'sleep',false)){
  const [a,b]=halves(rows('health').filter(x=>x.hours>0)).map(l=>l.map(x=>x.hours))
  if(Math.min(a.length,b.length)>=4&&Math.abs(avg(a)-avg(b))>=.75)
   offer('sleep','sleep','Изменилась длительность сна','За две семидневки · '+[a,b].map(l=>avg(l).toFixed(1)+' ч ('+l.length+' ночей)').join(' → '),6,[a,b].map(l=>avg(l).toFixed(1)).join('-'))
 }
 if(p.taskRead&&readable(p,'task',false)){
  const tasks=rows('task').filter(r=>r.type!=='Уход')
  const times=new Set()
  for(const e of eventsFor(date,tasks)){
   if(e.status||!e.time)continue
   if(times.has(e.time)){offer('task','overlap','Дела на одно время','Сегодня в '+e.time+' несколько дел. Проверьте порядок.',6,date+'-'+e.time);break}
   times.add(e.time)
  }
  const week=days.slice(0,7).flatMap(d=>eventsFor(d,tasks))
  for(const [type,category] of [['Привычка','habits'],['Цель','goals']]){
   const events=week.filter(e=>e.row.type===type),done=events.filter(e=>e.status===1).length
   if(events.length>=3&&done<events.length/2)offer('task',category,type==='Цель'?'Проверьте цели':'Проверьте привычки','За семь дней отмечено '+done+' из '+events.length+'. Отсутствие отметки не означает пропуск.',6,done+'-'+events.length)
  }
 }
 return out
}
