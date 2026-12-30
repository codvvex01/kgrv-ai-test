import {taskKey,allows} from './entitlement.js?v=kgrv-34-test-4b741bf620ece2dd'
import {plan as tariff,need,lock,taskType} from './entitlement.js?v=kgrv-34-test-4b741bf620ece2dd'
import {today,go,esc,icon,sheet,closeSheet,confirmBox,toast,programRevision} from './core.js?v=kgrv-34-test-4b741bf620ece2dd'
import {plan,add,calendar} from './calendar.js?v=kgrv-34-test-4b741bf620ece2dd'
import {button,actions,form,number,rows,data,fmt,dec,field,select,toggle,put,remove,guard,stamped,change,upsert,dateBar,dayView,requireValue as check,text,isDate} from './daily.js?v=kgrv-34-test-4b741bf620ece2dd'
import {kinds,repeats,states,defaultTask,validLife,eventsFor,exception,hours} from './schedule.js?v=kgrv-34-test-4b741bf620ece2dd'

const dateField=d=>field('date','Дата',d,'date','required')
const title=x=>field('name','Название',x,'text','required maxlength="120"')
const note=n=>field('note','Заметка',n,'text','maxlength="1200"')
const rating={quality:'Качество сна',mood:'Самочувствие',tired:'Усталость',sore:'Боль в мышцах'}
function health(date,old=rows('health',date)[0]){
 const r=old||{}
 const f=form('Сон и восстановление',dateField(date)+
 '<p class="muted small">Укажите местное время и обе даты. Запись относится к выбранному дню пробуждения.</p>'+
 field('start','Начало сна',r.start,'datetime-local')+field('end','Пробуждение',r.end,'datetime-local')+
 '<output></output><p class="small muted">От 1 (низкое значение) до 5 (высокое). Можно оставить незаполненным.</p><div class="grid2">'+
 Object.entries(rating).map(([k,l])=>select(k,l,['—','1','2','3','4','5'],String(r[k]))).join('')+
 dec('pulse','Пульс, уд/мин',r.pulse??'',true)+dec('activity','Активность, мин',r.activity??'',true)+'</div>'+note(r.note),
 async v=>{
  const same=v.start===r.start&&v.end===r.end
  const h=same?r.hours:hours(v.start,v.end)
  const fields=Object.fromEntries(Object.keys(rating).map(k=>[k,v[k]==='—'?null:+v[k]]))
  const row=stamped('health',{...v,...fields,name:'Восстановление',hours:h,startOffset:same?r.startOffset:v.start?new Date(v.start).getTimezoneOffset():null,endOffset:same?r.endOffset:v.end?new Date(v.end).getTimezoneOffset():null,pulse:v.pulse?number(v.pulse,260,20):null,activity:v.activity?number(v.activity,1440):null},old)
  check(validLife(row)&&(h||Object.values(fields).some(Boolean)||v.pulse||v.activity||v.note.trim()),'Добавьте показатель или заметку')
  check(!rows('health',v.date).some(x=>x.id!==old?.id),'На этот день уже есть запись')
  await put(row,old)
 },old)
 f.oninput=()=>{
  const out=f.querySelector('output')
  try{const h=hours(f.elements.start.value,f.elements.end.value);out.textContent=h?fmt(h)+' ч сна':''}catch(e){out.textContent=e.message}
 }
 f.oninput()
}
export function editTask(date,type,old,preset={}){
 if(!old&&taskType(type)&&!need(taskKey(type)))return
 const x=old||{...defaultTask(date,type),...preset}
 const f=form(old?'Изменить серию':x.type, title(x.name)+select('type','Раздел',kinds,x.type)+
 field('category','Категория',x.category,'text','list="categories" maxlength="80"')+'<datalist id="categories"><option>Кожа</option><option>Волосы</option><option>Гигиена</option><option>Уход за телом</option></datalist>'+
 '<div class="grid2">'+dateField(x.date)+field('time','Время · необязательно',x.time,'time')+'</div>'+
 select('repeat','Повторение',Object.values(repeats),repeats[x.repeat])+
 '<div class="days">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map((l,i)=>toggle('day'+(i+1),l,x.days.includes(i+1))).join('')+'</div>'+
 '<div class="grid2">'+dec('duration','Минут',x.duration)+dec('order','Порядок',x.order)+'</div>'+
 '<label>Описание или этапы цели (по одному на строку)<textarea maxlength="600" name="description">'+esc(x.description)+'</textarea></label>'+note(x.note)+
 toggle('remind','Напомнить в открытом приложении',x.remind)+'<p class="small muted">Укажите время. Напоминание использует звук успешного действия, если он включён. При закрытии или блокировке доставка не гарантируется.</p>',
 async v=>{
  const row=stamped('task',{name:v.name.trim(),type:v.type,date:v.date,time:v.time,category:v.category,description:v.description,note:v.note,remind:!!v.remind,order:number(v.order),duration:number(v.duration,1440),repeat:Object.keys(repeats).find(k=>repeats[k]===v.repeat),days:[1,2,3,4,5,6,7].filter(n=>v['day'+n]),exceptions:x.exceptions},old)
  check(validLife(row)&&(!row.remind||row.time),'Проверьте время, повторение и название')
  await put(row,old)
 },null,'Сохранить')
 if(old&&taskType(old.type)&&!allows(taskKey(old.type))){
  for(const n of f.elements)n.disabled=true
  const submit=f.querySelector('[type=submit]')
  submit.disabled=false;submit.type='button';submit.textContent='Изменить с Premium';submit.onclick=()=>need(taskKey(old.type))
 }
 const toggleDays=()=>f.querySelector('.days').hidden=f.elements.repeat.value!==repeats.week
 f.elements.repeat.onchange=toggleDays;toggleDays()
 if(old){
  f.insertAdjacentHTML('beforeend',button('delete','Удалить всю серию','btn danger'))
  actions(f,{delete:async()=>{if(await confirmBox('Удалить всю серию и отметки?','Удалить'))await remove(old)}})
 }
}
export function instance(e){
 const r=e.row
 if(taskType(r.type)&&!allows(taskKey(r.type)))return editTask(r.date,r.type,r)
 const f=form('Только этот день',title(e.title)+dateField(e.date)+field('time','Время',e.time,'time')+
 select('status','Состояние',states,states[e.status])+button('series','Изменить серию')+button('skip','Убрать этот экземпляр','danger'),
 v=>{check(text(v.name)&&isDate(v.date));return put(exception(e,{title:v.name,moved:v.date,time:v.time,status:states.indexOf(v.status)}),r)},null,'Сохранить')
 actions(f,{series:()=>editTask(r.date,r.type,r),skip:()=>put(exception(e,{deleted:true}),r)})
}
function templates(d){
 const el=sheet('<h2>Шаблоны</h2><section class="stack">'+['Утро','День','Вечер'].map((l,i)=>button('example',l+' · '+['08:00','13:00','21:00'][i])).join('')+
 rows('task').map((x,i)=>button('copy',esc(x.name))).join('')+'</section>')
 el.querySelectorAll('[data-g=example]').forEach((b,i)=>b.onclick=()=>editTask(d,'Уход',null,{time:['08:00','13:00','21:00'][i],name:['Утренний уход','Дневной уход','Вечерний уход'][i]}))
 el.querySelectorAll('[data-g=copy]').forEach((b,i)=>b.onclick=()=>{const {name,type,time,duration,category,description,repeat,days}=rows('task')[i];editTask(d,type,null,{name,time,duration,category,description,repeat,days})})
}
export function life(host,view){
 let filter='',limit=40,scope
 return dayView(host,view,(d,v)=>{
  if(scope!==d+filter){scope=d+filter;limit=40}
  const schedule=eventsFor(d),items=schedule.filter(x=>!filter||x.row.type===filter)
  const sleep=rows('health',d)[0]
  host.innerHTML=`<section class="gen"><header class="between"><h1>Жизнь</h1>${button('calendar',icon('calendar')+'<span class="sr">Календарь</span>','circle')}</header>${dateBar(d)}
  <button class="panel stack full" data-g="health"><span class="between"><b>Здоровье и восстановление</b>${icon('right',17)}</span>
  <span class="between muted small">${sleep?[sleep.hours?fmt(sleep.hours)+' ч сна':'Время сна не указано',sleep.mood?'Самочувствие '+sleep.mood+'/5':''].join(' '):'Добавить сон и самочувствие'}</span></button>
  <div class="grid2">${button('diary','Дневник')+button('photos',icon('camera',18)+' Фото')}</div>
  <div class="between"><h2>Распорядок</h2>${button('progress','Прогресс','accentLink')}</div>
  <div class="gStrip">${['',...kinds].map(k=>`<button class="btn" aria-pressed="${filter===k}" data-filter="${k}">${k==='Уход'?'Внешность':k||'Все'}</button>`).join('')}</div>
  ${filter==='Уход'?'<p class="small muted">Утро, день и вечер · уход за собой</p>':''}
  ${!allows(taskKey(filter))&&(!filter||taskType(filter))?'<button class="prHint" data-g="plan">'+lock('tasks')+' Задачи и привычки · Premium</button>':''}
  <section class="agenda">${plan(d).map(x=>button('sport',esc(x.day.name)+(x.done?' · Выполнено':' · Спорт'),'line full')).join('')}
  ${items.slice(0,limit).map(({row:r,title,time,status},i)=>`<article class="line" data-idx="${i}" draggable="true">
   <div class="row"><button data-toggle aria-label="Готово" class="circle" aria-pressed="${status===1}">${status===1?icon('check'):status===2?'–':'○'}</button>
   <button data-edit class="grow"><small class="muted">${time||'Без времени'} · ${esc(r.category||r.type)} ${r.duration?' · '+r.duration+' мин':''}</small><b>${esc(title)}</b>
   <small>${states[status]}</small></button>${button('skip','Пропустить','small muted')}</div>
   ${r.type==='Цель'?r.description.split('\n').map((line,j)=>line.trim()?toggle('step'+j,esc(line.replace(/^✓ /,'')),line.startsWith('✓ ')):'').join(''):r.description?'<p>'+esc(r.description)+'</p>':''}
   <div class="row">${button('up','↑ Выше','small muted')+button('down','↓ Ниже','small muted')+button('series','Серия','small muted')}</div></article>`).join('')||'<p class="empty">На этот день действий нет</p>'}</section>
  ${items.length>limit?button('more','Показать ещё') : ''}
  ${button('create',filter==='Уход'?'+ Процедура':'+ Добавить','btn primary')+button('templates','Шаблоны распорядка')}
  <details class="seriesList"><summary>Все серии и история</summary></details></section>`
  const map={plan:()=>need(taskKey(filter)),more:()=>{limit+=40;document.dispatchEvent(new Event('dailychange'))},health:()=>health(d),photos:()=>go(3,'photos'),diary:()=>go(3),calendar:()=>calendar(d),sport:()=>go(1),create:()=>editTask(d,filter||'Привычка'),templates:()=>templates(d),progress:()=>go(7,{date:d})}
  actions(host,map)
  const series=host.querySelector('.seriesList')
  series.ontoggle=()=>{
   if(!series.open||series.childElementCount>1)return
   const tasks=rows('task')
   series.insertAdjacentHTML('beforeend',tasks.map((x,i)=>`<button class="line full" data-series="${i}">${esc(x.name)} · ${Object.values(x.exceptions).filter(e=>e.status===1).length} выполнено</button>`).join(''))
   series.querySelectorAll('[data-series]').forEach((b,i)=>b.onclick=()=>editTask(d,null,tasks[i]))
  }
  host.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.dispatchEvent(new Event('dailychange'))})
  function reorder(from,to){
   if(from===to||to<0||to>=items.length||from<0)return
   if(taskType(items[from].row.type)&&!need(taskKey(items[from].row.type)))return
   const sorted=items.slice()
   sorted.splice(to,0,sorted.splice(from,1)[0])
   return change(n=>{
    sorted.forEach((e,i)=>{
     if(taskType(e.row.type)&&!allows(taskKey(e.row.type)))return
     const r=n.rows.find(x=>x.id===e.row.id)
     upsert(n,exception({...e,row:r},{order:i+1}))
    })
   })
  }
  let drag=-1
  host.querySelectorAll('[data-idx]').forEach((a,i)=>{
   const e=items[i],update=status=>(!taskType(e.row.type)||need(taskKey(e.row.type)))&&change(n=>upsert(n,exception(e,{status})))
   a.querySelectorAll('[name^=step]').forEach(input=>input.onchange=guard(async()=>{
    const r=e.row,lines=r.description.split('\n'),j=+input.name.slice(4)
    lines[j]=(input.checked?'✓ ':'')+lines[j].replace(/^✓ /,'')
    const row=stamped('task',{...r,description:lines.join('\n')},r)
    try{check(validLife(row),'Сократите описание цели');await put(row,r)}
    catch(err){input.checked=!input.checked;throw err}
   }))
   a.querySelector('[data-edit]').onclick=()=>instance(e)
   a.querySelector('[data-toggle]').onclick=guard(()=>update(e.status===1?0:1))
   actions(a,{skip:()=>update(e.status===2?0:2),up:()=>reorder(i,i-1),down:()=>reorder(i,i+1),series:()=>editTask(d,null,e.row)})
   a.ondragstart=ev=>{drag=i;ev.dataTransfer.setData('text/plain',String(i))}
   a.ondragover=ev=>ev.preventDefault()
   a.ondrop=guard(ev=>{ev.preventDefault();return reorder(drag,i)})
   a.ondragend=()=>drag=-1
  })
  if(v?.action==='health')health(d)
 })
}
