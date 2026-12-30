import {allows} from './entitlement.js?v=kgrv-34-test-4b741bf620ece2dd'
import {plan as accessPlan,need,lock} from './entitlement.js?v=kgrv-34-test-4b741bf620ece2dd'
import {metrics as diaryMetrics} from './diary.js?v=kgrv-34-test-4b741bf620ece2dd'
import {state,today,go,download,esc,icon,sheet,closeSheet} from './core.js?v=kgrv-34-test-4b741bf620ece2dd'
import {add} from './calendar.js?v=kgrv-34-test-4b741bf620ece2dd'
import {rows,data,fmt,actions,button,field,form,isDate,requireValue as check} from './daily.js?v=kgrv-34-test-4b741bf620ece2dd'
import {eventsFor} from './schedule.js?v=kgrv-34-test-4b741bf620ece2dd'
import {totals,keys,nutrients} from './nutrition.js?v=kgrv-34-test-4b741bf620ece2dd'
import {volume} from './stats.js?v=kgrv-34-test-4b741bf620ece2dd'

export function series(source,key){
 const sums=new Map()
 for(const r of source)if(Number.isFinite(r[key]))sums.set(r.date,(sums.get(r.date)||0)+r[key])
 return [...sums].sort(([a],[b])=>a.localeCompare(b))
}
function plot(label,unit,values){
 if(!values.length)return ''
 const mean=arr=>arr.reduce((s,x)=>s+x[1],0)/arr.length
 const max=Math.max(...values.map(v=>v[1]))
 const half=Math.floor(values.length/2)
 const delta=half?mean(values.slice(-half))-mean(values.slice(0,half)):0
 const step=Math.ceil(values.length/60)
 const pts=values.filter((_,i)=>i%step===0||i===values.length-1)
 return `<details class="trend"><summary>${esc(label)} · ${fmt(mean(values))} ${esc(unit)} <small class="muted">среднее за ${values.length} дн.</small><span class="bars" aria-hidden="true">${pts.map(([,v])=>`<i style="height:${max?Math.max(0,100*v/max):0}%"></i>`).join('')}</span>
 <span class="between small muted">${values[0][0]}<span>Макс. ${fmt(max)}</span>${values.at(-1)[0]}</span></summary>
 ${half?`<p>Среднее за последние ${half} дн. с данными к первым ${half} · ${delta>0?'+':''}${fmt(delta)} ${esc(unit)}</p>`:''}
 ${values.map(([d,v])=>`<p>${d} · ${fmt(v)} ${esc(unit)}</p>`).join('')}</details>`
}
function exportFood(records,csv){
 const columns=['date','time','group','name','amount','unit','count','source','kcal','proteinG','fatG','carbsG','ml','note']
 const quote=x=>'"'+String(x??'').replace(/^(?=\s*[=+@-])/,"'").replaceAll('"','""')+'"'
 const body=csv?'\uFEFF'+[columns,...records.map(r=>columns.map(k=>r[k]))].map(row=>row.map(quote).join(';')).join('\r\n'):JSON.stringify({schemaVersion:1,records:records.map(({images,...r})=>r)})
 download('kgrv-food-'+today()+(csv?'.csv':'.json'),new Blob([body],{type:csv?'text/csv;charset=utf-8':'application/json'}))
}
export function overview(host,view){
 let end=isDate(view?.date)?view.date:today(),start=add(end,-6)
 function draw(){
  if(!allows('analytics')){
   const records=data().rows.filter(r=>['meal','water'].includes(r.kind))
   host.innerHTML='<section class="gen"><h1>Общий прогресс</h1><section class="panel stack"><h2>Расширенная аналитика</h2><p>Динамика тренировок, питания, восстановления и привычек по периодам.</p>'+button('premium',lock('analytics')+' Подробнее о Premium')+'</section>'+button('sport','Базовая статистика тренировок')+button('food','Питание за день')+'<h2>Экспорт питания</h2><div class="grid2">'+button('csv','CSV')+button('json','JSON')+'</div></section>'
   actions(host,{sport:()=>go(2),food:()=>go(5),premium:()=>need('analytics'),csv:()=>exportFood(records,true),json:()=>exportFood(records,false)})
   return
  }
  const span=(Date.parse(end)-Date.parse(start))/86400000
  const filter=r=>r.date>=start&&r.date<=end
  const meals=rows('meal').filter(filter),water=rows('water').filter(filter),health=rows('health').filter(filter)
  const sport=state.history.filter(filter),total=totals(meals)
  const previousStart=add(start,-span-1)
  const prior=rows('meal').filter(r=>r.date>=previousStart&&r.date<start)
  const previous=totals(prior)
  const measures=state.measurements.filter(filter)
  const tasks=data().rows.filter(x=>x.kind==='task')
  const complete=[],planned=[]
  for(let i=0;i<=span;i++){
   const date=add(start,i),schedule=eventsFor(date,tasks)
   if(schedule.length){
    planned.push(...schedule)
    complete.push({date,n:schedule.filter(e=>e.status===1).length})
   }
  }
  const metrics=diaryMetrics()
  const pounds=state.settings.unit==='фунт'
  const scale=pounds?1/0.45359237:1
  const chart=m=>{
   const mass=m.id==='mass'
   const records=measures.filter(x=>Number.isFinite(x.values[m.id]))
   return plot(m.name,mass&&pounds?'фунт':m.unit,series(records.map(x=>({date:x.date,n:x.values[m.id]*(mass?scale:1)})),'n'))
  }
  for(const key of new Set(measures.flatMap(m=>Object.keys(m.values))))if(!metrics.some(m=>m.id===key))metrics.push({id:key,name:key,unit:'см'})
  host.innerHTML=`<section class="gen"><h1>Общий прогресс</h1><div class="gStrip">${['День','7 дней','Месяц','Период'].map((l,i)=>button('span'+i,l)).join('')}</div>
  <div class="small muted">${start} — ${end} · Средние только по дням с записями</div>
  <section class="panel stack"><h2>Спорт</h2>${sport.length?`<strong>Тренировок · ${sport.length}</strong>${plot('Объём',pounds?'фунт':'кг',series(sport.map(s=>({date:s.date,n:volume(s.exercises)*scale})),'n'))}`:'Нет записей'}
  ${button('sport','Спортивный прогресс')}</section>
  <section class="panel stack"><h2>Питание</h2>${meals.length?`<div class="big">${fmt(total.kcal)} ккал</div>${keys.map(k=>plot(nutrients[k],k==='kcal'?'ккал':'г',series(meals,k))).join('')}`:'Нет данных о питании'}
  ${meals.length&&prior.length?`<details><summary>Сравнить с предыдущим периодом</summary><p class="small muted">${previousStart} — ${add(start,-1)} · суммы по записям, раньше → сейчас</p>${keys.map(k=>'<p class="between">'+nutrients[k]+'<b>'+fmt(previous[k])+' → '+fmt(total[k])+(k==='kcal'?'':' г')+'</b></p>').join('')}</details>`:''}
  ${plot('Вода','мл',series(water,'ml'))}
  <details><summary>Приёмы пищи · ${meals.length}</summary>${meals.sort((a,b)=>a.date.localeCompare(b.date)).map(r=>`<p class="line">${r.date} · ${esc(r.group)} · ${esc(r.name)} · ${fmt(r.kcal)} ккал</p>`).join('')}</details>
  <div class="grid2">${button('csv','CSV')+button('json','JSON')}</div></section>
  <section class="panel stack"><h2>Замеры и фото</h2>${metrics.map(chart).join('')||'Замеров нет'}
  ${button('diary','Дневник')+button('photos','Фотодневник · '+state.photos.filter(filter).length)}</section>
  <section class="panel stack"><h2>Восстановление</h2>${[['hours','Сон','ч'],['quality','Качество сна','из 5'],['mood','Самочувствие','из 5'],['tired','Усталость','из 5'],['sore','Боль в мышцах','из 5'],['pulse','Пульс','уд/мин'],['activity','Активность','мин']].map(([k,l,u])=>plot(l,u,series(health,k))).join('')||'Нет данных'}</section>
  <section class="panel stack"><h2>Распорядок</h2>${plot('Выполнено','действий',series(complete,'n'))||'Нет данных'}
  ${tasks.map(r=>{const a=planned.filter(e=>e.row===r);return a.length?`<p>${esc(r.name)} · ${a.filter(x=>x.status===1).length} из ${a.length}</p>`:''}).join('')}</section></section>`
  const set=n=>{start=add(end,1-n);draw()}
  actions(host,{sport:()=>go(2),diary:()=>go(3),photos:()=>go(3,'photos'),csv:()=>exportFood([...meals,...water],true),json:()=>exportFood([...meals,...water],false),
   span0:()=>set(1),span1:()=>set(7),span2:()=>{start=end.slice(0,8)+'01';draw()},span3:()=>form('Период',field('a','С',start,'date','required')+field('b','По',end,'date','required'),v=>{
    check(isDate(v.a)&&isDate(v.b)&&v.a<=v.b&&Date.parse(v.b)-Date.parse(v.a)<=3660*86400000,'Укажите период до десяти лет')
    start=v.a;end=v.b;closeSheet();draw()
   },null,'Показать')})
 }
 draw()
}
