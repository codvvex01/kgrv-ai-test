import {need} from '../entitlement.js?v=kgrv-34-test-fd620341e62ba0a6'
import {forModel} from './access.js?v=kgrv-34-test-fd620341e62ba0a6'
import {action,requested} from './intent.js?v=kgrv-34-test-fd620341e62ba0a6'
import {diagnose} from './diagnostics.js?v=kgrv-34-test-fd620341e62ba0a6'
import {add} from '../calendar.js?v=kgrv-34-test-fd620341e62ba0a6'
import {state,id,programRevision,commitProgram,lastAgentChange,confirmBox,esc,go} from '../core.js?v=kgrv-34-test-fd620341e62ba0a6'
import {text,data,stamped,upsert,isDate,isTime,guard,field} from '../daily.js?v=kgrv-34-test-fd620341e62ba0a6'
import {defaultTask,validLife,hours} from '../schedule.js?v=kgrv-34-test-fd620341e62ba0a6'
import {safeTree} from '../validation.js?v=kgrv-34-test-fd620341e62ba0a6'
import {keys,validFood} from '../nutrition.js?v=kgrv-34-test-fd620341e62ba0a6'
import {convert} from './daily.js?v=kgrv-34-test-fd620341e62ba0a6'
import {registry,allows,readable,writable,readTool} from './tools.js?v=kgrv-34-test-fd620341e62ba0a6'
import {planChange,check,PlanError} from './commands.js?v=kgrv-34-test-fd620341e62ba0a6'
import {details,differences} from './proposal.js?v=kgrv-34-test-fd620341e62ba0a6'
import {modifyRecord,preferences,proposalStatus} from './store.js?v=kgrv-34-test-fd620341e62ba0a6'

const types={task:'Задача',habit:'Привычка',care:'Уход',goal:'Цель',calendar:'Задача'}
const conflict='Данные изменились. Запросите новый план.'
const available=(p,t)=>allows(p,t.domain,'propose')&&!!p[t.permission]
const fail=(code,message)=>{throw Object.assign(new PlanError(message),{code})}
const format=()=>fail('format','Некорректный формат ответа модели. Нужен один законченный JSON-план.')
const missing=k=>fail('missing','В плане отсутствует обязательное поле «'+k+'». Уточните параметры.')
const object=x=>!!x&&typeof x==='object'&&!Array.isArray(x)
const stale='Устаревший план. Нужен новый запрос.'
const title=k=>registry[k]?.label||k
export function instructions(scope,p,q,job){
 const query=q.content
 const requestedOps=requested(query)
 const planDay=/распоряд|расписани|план.{0,12}день|спланируй.{0,10}день/i.test(query)
 const wants=action(query)||scope.canEdit&&requestedOps.includes('program')
 const result=msg=>{scope.requested=scope.canEdit=false;return msg}
 if(!wants)return result('Анализ без изменений. Ответь текстом.')
 if(q.files?.length)return result('Вложения можно анализировать. Попроси прислать действие отдельным текстом.')
 const onlyCreate=/не (?:меняй|изменяй|трогай)|без изменени|оставь.{0,30}без изменени/i.test(query)
 const activate=/(?:активируй|сделай.{0,24}активн|назначь.{0,20}активн)/i.test(query)&&!/не (?:активир|делай)|не (?:меняй|изменяй).{0,14}активн|активн.{0,25}не (?:меняй|изменяй)/i.test(query)
 const allowed=requestedOps.filter(k=>available(p,registry[k])&&(k!=='program'||scope.canEdit))
 const required=requestedOps.filter(k=>{
  if(planDay&&['task','habit','calendar'].includes(k)&&!/задач|дело |привыч|событи/i.test(query))return false
  if(k==='health'&&/с уч[её]том|учитыва|учти|восстановлени/i.test(query)&&!/(?:запиш|добав|внес|отмет).{0,25}(?:сон|самочувств|восстановлен)/i.test(query))return false
  if(k==='program'&&/с уч[её]том|учитыва|учти/i.test(query)&&!/(?:созда|измени|состав|переработ).{0,35}программ/i.test(query))return false
  if(k==='calendar'&&requestedOps.includes('task')&&!/событи/i.test(query))return false
  return true
 })
 const denied=required.filter(k=>!allowed.includes(k))
 if(/(?:удали|сотри|очисти).{0,35}(?:задач|привыч|запис|истори|фото|программ|воду|событи)|(?:добав|внес|запиш).{0,15}(?:замер|мой вес|фотограф)/i.test(query)){
  scope.blocked={code:'unsupported',message:'Это действие не поддерживается агентом. Изменения не подготовлены.'}
 }else if(denied.length){
  scope.blocked={code:'permission',message:'Нет разрешения или доступа к цели · '+denied.map(title).join(', ')+'. Проверьте раздел «Разрешения».'}
 }else if(!allowed.length&&!planDay&&/созда|запиш|добав|внес|измени|постав|заведи/i.test(query)){
  scope.blocked={code:'unsupported',message:'Не удалось определить поддерживаемое действие. Укажите раздел и что нужно сделать.'}
 }
 if(scope.blocked||!allowed.length)return result('Уточни запрос.')
 const example=allowed.map(op=>{
  const fields={...job.params[op]};delete fields.name
  if(op==='program')return {op,command:'объект по схеме command'}
  if(op==='health')return {op,date:job.task.base,mood:'оценка, если указана'}
  return {op,...(op!=='water'?{name:'название'}:{}),date:job.task.base,time:'HH:mm',...fields}
 })
 scope.agent={allowed,required,events:{},refs:scope.refs,create:scope.create,onlyCreate,activate,params:job.params,base:job.task.base}
 scope.requested=true
 const schemas=Object.fromEntries(allowed.map(k=>[k,registry[k].args]))
 return 'Режим агента. Единственный формат плана — один JSON без Markdown. Шаблон с параметрами запроса (заполни по схеме, уточни недостающие данные) ' + JSON.stringify({version:1,reason:'краткая цель',steps:example}) + '. Для КАЖДОГО шага используй плоские поля, даты YYYY-MM-DD, время HH:mm. Нужны все действия вместе, до 10 шагов. Если недостаёт данных, задай один вопрос текстом. Не сообщай о выполнении. Сегодня '+job.task.base+'. Обязательные действия '+JSON.stringify(required)+'. Разрешённые op и их поля (? означает необязательное поле) '+JSON.stringify(schemas)+'. Только указанные пользователем действия. week требует days 1–7. ref только для изменения времени или названия одного существующего события в ту же дату. Программа одна, command — объект, без активации кроме прямой просьбы. БЖУ за порцию. '+(onlyCreate?'Не изменяй существующие записи.':'')
}
// Accept only a complete document. No extraction from prose or concatenated blocks.
export function documentJSON(answer){
 let raw=answer.trim()
 if(raw.startsWith('`'.repeat(3))){
  const fence=raw.match(/^\x60{3}(?:json|kgrv|application\/json)?[ \t]*\r?\n?([\s\S]*?)\s*\x60{3}$/i)
  if(!fence)fail('truncated','Блок команды не завершён или имеет неизвестный формат.')
  raw=fence[1].trim()
 }
 let c
 try{c=JSON.parse(raw)}catch{
  if(/^[{[]/.test(raw)&&!/[}\]]$/.test(raw))fail('truncated','Ответ модели обрезан. Ни один шаг не применён.')
  format()
 }
 try{safeTree(c)}catch{format()}
 if(!object(c))format()
 return c
}
function alias(o,from,to){
 if(!Object.hasOwn(o,from))return
 if(Object.hasOwn(o,to))format()
 o[to]=o[from];delete o[from]
}
function normalize(c,scope){
 if(Object.hasOwn(c,'op')&&Object.hasOwn(registry,c.op)&&registry[c.op].risk==='write'){
  const {version,reason,...step}=c
  c={steps:[step],...(version===undefined?{}:{version}),...(reason===undefined?{}:{reason})}
 }
 if(Object.hasOwn(c,'target')&&Array.isArray(c.ops)&&scope.allowed.length===1&&scope.allowed[0]==='program')c={steps:[{op:'program',command:c}]}
 alias(c,'actions','steps')
 if(!Object.hasOwn(c,'steps'))missing('steps')
 if(Object.keys(c).some(k=>!['version','reason','steps'].includes(k))||!Array.isArray(c.steps)||!c.steps.length)format()
 if(Object.hasOwn(c,'version')&&![1,'1'].includes(c.version))format()
 if(!Object.hasOwn(c,'reason'))c.reason='Предложение по вашему запросу'
 if(!text(c.reason,400))format()
 for(const step of c.steps){
  if(!object(step))format()
  alias(step,'type','op');alias(step,'action','op');alias(step,'args','params')
  if(Object.hasOwn(step,'params')){
   if(!object(step.params)||Object.keys(step).length!==2||Object.hasOwn(step.params,'op'))format()
   Object.assign(step,step.params);delete step.params
  }
  if(!step.op)missing('op')
  const aliases={create_habit:'habit',create_task:'task',add_water:'water',add_meal:'meal',create_event:'calendar'}
  if(typeof step.op!=='string')format()
  if(Object.hasOwn(aliases,step.op))step.op=aliases[step.op]
  if(step.op==='water')alias(step,'amountMl','ml')
  if(Object.hasOwn(types,step.op))alias(step,'title','name')
  if(step.op==='program')continue
  if(typeof step.time==='string'&&/^\d:\d\d$/.test(step.time))step.time='0'+step.time
  if(scope.base&&typeof step.date==='string'&&['today','tomorrow','сегодня','завтра'].includes(step.date))step.date=add(scope.base,['today','сегодня'].includes(step.date)?0:1)
  if(scope.params&&Object.hasOwn(scope.params,step.op)&&c.steps.filter(s=>s.op===step.op).length===1){
   for(const [k,v] of Object.entries(scope.params[step.op])){
    if(!Object.hasOwn(step,k))step[k]=v
    else if(step[k]!==v)fail('conflict','Параметры плана расходятся с запросом · '+title(step.op)+' · '+(labels[k]||k)+'. Ничего не применено.')
   }
  }
  if(Object.hasOwn(types,step.op)&&step.repeat===undefined&&['task','calendar','goal'].includes(step.op))step.repeat='once'
 }
 return c
}
function validate(step,p,scope,commit){
 if(!object(step)||typeof step.op!=='string')missing('op')
 if(!Object.hasOwn(registry,step.op)||registry[step.op].risk!=='write')fail('unsupported','Модель предложила неподдерживаемое действие. План не применён.')
 if(!scope.allowed.includes(step.op))fail('unsupported','Действие вне текущей задачи · '+title(step.op))
 const t=registry[step.op]
 if(!available(p,t)||commit&&!writable(p,t.domain))fail('permission','Нет разрешения на '+(commit?'применение':'предложение')+' · '+t.label)
 const {op,name,date,time,repeat,ref,days}=step
 if(!Object.keys(step).every(k=>k==='op'||Object.hasOwn(t.args,k)))format()
 for(const [k,type] of Object.entries(t.args))if(!type.endsWith('?')&&(!Object.hasOwn(step,k)||step[k]===null||step[k]===''))missing(labels[k]||k)
 if(scope.onlyCreate&&ref!==undefined)fail('conflict','План изменяет существующую запись вопреки запросу.')
 if(op==='program'){
  const c=step.command,target=c?.target
  const fresh=target==='new'
  if(!c?.ops||!target)missing('command.target / ops')
  if(!Array.isArray(c.ops))format()
  if(scope.activate!==true&&c.ops.some(x=>x?.op==='activate'))fail('conflict','Активация программы требует отдельной просьбы.')
  if(scope.onlyCreate&&!fresh)fail('conflict','План затрагивает существующую программу.')
  check(fresh?scope.create:typeof target==='string'&&Object.hasOwn(scope.refs,target)&&p.training&&readable(p,'training'))
  const targetId=fresh?null:scope.refs[target]
  check(!targetId||targetId===state.activeId||p.library)
  if(scope.registry?.length)check(p.training&&p.library&&readable(p,'training'))
  return {plan:planChange(c,targetId,state,scope.registry)}
 }
 check(isDate(date),'Проверьте дату действия · '+t.label)
 if(op==='water'){
  const row=stamped('water',{date,time,ml:step.ml})
  check(validFood(row)&&step.ml>=1,'Проверьте время и объём воды (1–10 000 мл).')
  return {row}
 }
 if(op==='health'){
  if(data().rows.some(r=>r.kind==='health'&&r.date===date))fail('conflict','На эту дату уже внесены показатели восстановления. Для их изменения откройте «Жизнь».')
  const {start='',end='',quality=null,mood=null,tired=null,sore=null}=step
  const local=v=>typeof v==='string'&&v[10]==='T'&&isDate(v.slice(0,10))&&isTime(v.slice(11))
  if(start||end)check(local(start)&&local(end)&&end.startsWith(date)&&Date.parse(end)>Date.parse(start),'Укажите обе даты и время сна, включая день пробуждения.')
  else check([quality,mood,tired,sore].some(v=>v!==null),'Нужны время сна или показатели восстановления.')
  const row=stamped('health',{name:'Восстановление',date,start,end,quality,mood,tired,sore,note:'',pulse:null,activity:null,
   startOffset:start?new Date(start).getTimezoneOffset():null,endOffset:end?new Date(end).getTimezoneOffset():null,hours:hours(start,end)})
  check(validLife(row),'Проверьте время сна и показатели от 1 до 5.')
  return {row}
 }
 check(isTime(time)&&text(name)&&!/[<>\u0000-\u001f\u202a-\u202e\u2066-\u2069]/.test(name))
 if(op==='meal'){
  const {date:_,...args}=step
  return {row:convert({can:true,kind:'food',date},{version:1,...args})}
 }
 const type=types[op]
 check(['daily','once','week'].includes(repeat))
 if(repeat==='week')check(Array.isArray(days)&&days.length>0&&days.length<=7&&new Set(days).size===days.length)
 else check(days===undefined)
 let row,old
 if(ref!==undefined){
  check(op!=='calendar'&&typeof ref==='string'&&Object.hasOwn(scope.events,ref)&&readable(p,t.domain)&&p[t.domain+'Read'])
  const r=scope.events[ref]
  old=data().rows.find(x=>x.id===r.id)
  check(old&&r.rev===old.rev&&r.date===date&&r.type===type&&old.type===type&&repeat==='once',conflict)
  row=stamped('task',{...old,exceptions:{...old.exceptions,[r.origin]:{...old.exceptions[r.origin],title:name.trim(),time}}},old)
 }else row=stamped('task',{...defaultTask(date,type),name:name.trim(),time,repeat,days:days||[]})
 check(validLife(row))
 return {row,old}
}
export function prepare(p,scope,steps,commit=false){
 check(Array.isArray(steps)&&steps.length&&steps.length<=10,'Проверьте размер плана · от 1 до 10 действий.')
 const absent=(scope.required||[]).filter(op=>!steps.some(s=>s?.op===op))
 if(absent.length)fail('incomplete','Неполный план. Пропущено · '+absent.map(title).join(', ')+'. Ничего не применено.')
 const seen=new Set(),parts=[]
 for(const s of steps){
  const item=validate(s,p,scope,commit)
  const key=item.plan?'program':item.old?.id||JSON.stringify([item.row.kind,item.row.type,s.date,s.time,item.row.name?.toLowerCase()||''])
  check(!seen.has(key),'В плане есть повторяющиеся изменения.')
  seen.add(key);parts.push(item)
 }
 return parts
}
export function receiveAgent(scope,answer,key,p){
 try{
  if(scope.rev!==programRevision())fail('conflict',conflict)
  const c=normalize(documentJSON(answer),scope.agent)
  prepare(p,scope.agent,c.steps)
  const events=Object.fromEntries(Object.entries(scope.agent.events).filter(([ref])=>c.steps.some(x=>x.ref===ref)))
  return {message:'План · '+c.reason,proposal:{id:scope.job?.id||id(),agent:true,key,model:scope.model,rev:scope.rev,reason:c.reason,steps:c.steps,scope:{...scope.agent,events}}}
 }catch(e){
  if(!/[{}\x60]/.test(answer)&&answer.trim().endsWith('?')&&!/команд.{0,12}(?:отключ|недоступ)/i.test(answer))return {message:answer,clarify:true}
  return {code:e.code||'validation',message:e.name==='PlanError'?e.message:'Поля плана не прошли проверку. Проверьте числа, даты и обязательные параметры.'}
 }
}
export function logJob(p,status){
 return modifyRecord('jobs',log=>[{at:Date.now(),id:p.id,status,ops:(p.steps||[]).map(s=>s.op)},...(log||[]).filter(x=>x.id!==p.id)].slice(0,100))
}
const current=()=>({programs:state.programs,activeId:state.activeId,moves:state.moves})
async function authorized(p,chat){
 const shared=await preferences(chat.key)
 return forModel(forModel(shared,p.model),chat.model)
}
function serial(p,fn){
 return navigator.locks?navigator.locks.request('kgrv:agent:'+p.id,fn):fn()
}
export async function decline(p,chat,index){
 await serial(p,async()=>{
  if((await lastAgentChange())?.id===p.id)fail('stale',stale)
  await proposalStatus(chat,index,p.id,'cancelled')
 })
 diagnose('cancelled',p.model)
 await logJob(p,'cancelled').catch(()=>{})
}
async function finish(p,chat,index,status){
 diagnose(status,p.model,undefined,p.steps.length)
 await proposalStatus(chat,index,p.id,status).catch(()=>{})
 await logJob(p,status).catch(()=>{})
 document.dispatchEvent(new Event('dailychange'))
 if(document.querySelector('#content .home'))go(0)
}
export async function execute(p,steps,chat,index){
 if(p.rev!==programRevision()||await proposalStatus(chat,index,p.id)!=='pending')fail('stale',stale)
 await logJob(p,'running')
 const prefs=await authorized(p,chat)
 const parts=prepare(prefs,p.scope,steps,true)
 const daily=structuredClone(data()),patch=current()
 const receipt={agent:true,id:p.id,rev:p.rev+1,key:p.key,old:[],added:[],empty:!state.daily,ops:steps.map(s=>s.op),at:Date.now()}
 for(const {row,old,plan} of parts){
  if(plan){
   receipt.program={id:plan.next.id,before:plan.adding?null:plan.original,activeId:state.activeId,moves:state.moves}
   patch.programs=plan.adding?[...state.programs,plan.next]:state.programs.map(x=>x.id===plan.next.id?plan.next:x)
   patch.activeId=plan.activeId;patch.moves=plan.moves
  }else{
   if(old)receipt.old.push(old)
   else receipt.added.push(row.id)
   upsert(daily,row)
  }
 }
 // The receipt and all projections are committed in the same revision, including rollback data.
 await commitProgram(p.rev,{...patch,daily:receipt.empty&&!receipt.added.length?null:daily},receipt)
 const result=await lastAgentChange()
 if(result?.id!==p.id||result.rev!==receipt.rev||result.undone)fail('conflict','Не удалось подтвердить результат. Проверьте записи до повтора.')
 await finish(p,chat,index,'applied')
}
async function undo(p,chat,index){
 const r=await lastAgentChange()
 check(r?.id===p.id&&!r.undone&&r.rev===programRevision(),conflict)
 const patch=current(),daily=structuredClone(data())
 daily.rows=daily.rows.filter(x=>!r.added.includes(x.id)).map(x=>r.old.find(v=>x.id===v.id)||x)
 if(r.program){
  const {id,before,activeId,moves}=r.program
  patch.programs=before?state.programs.map(x=>x.id===id?before:x):state.programs.filter(x=>x.id!==id)
  patch.activeId=activeId;patch.moves=moves
 }
 await commitProgram(r.rev,{...patch,daily:r.empty?null:daily},{agent:true,id:p.id,undone:true})
 await finish(p,chat,index,'undone')
}
const labels={ml:'Объём, мл',start:'Начало сна',end:'Пробуждение',quality:'Качество сна',mood:'Самочувствие',tired:'Усталость',sore:'Боль в мышцах',repeat:'Повторение',name:'Название',time:'Время',date:'Дата',grams:'Масса, г',kcal:'Ккал',proteinG:'Белки, г',fatG:'Жиры, г',carbsG:'Углеводы, г'}
function preview(step,scope,plan){
 const {op,name,date,time,ref,repeat}=step
 const before=scope.events[ref]
 let body
 if(plan){
  body='<b>'+esc(plan.original&&!plan.adding&&plan.original.name!==plan.next.name?plan.original.name+' → '+plan.next.name:plan.next.name)+(plan.activate?' · станет активной':'')+'</b>'+details(differences(plan.adding?null:plan.original,plan.next))
  if(plan.kind==='rebuild'||plan.moves.length<state.moves.length)body+='<p class="aiPlanWarning">Проверьте замену дней и связанные переносы в календаре.</p>'
  body+='<details><summary>Изменить команду программы</summary><textarea rows="6" name="command">'+esc(JSON.stringify(step.command,null,2))+'</textarea></details>'
 }else if(op==='water'||op==='health'){
  const keys=op==='water'?['date','time','ml']:['date','start','end','quality','mood','tired','sore']
  body='<div class="grid2">'+keys.filter(k=>step[k]!=null).map(k=>field(k,labels[k],step[k],['date','time'].includes(k)?k:['start','end'].includes(k)?'datetime-local':'number','required step="any"')).join('')+'</div>'
 }else{
  const repeatText=repeat==='week'?'Дни недели · '+step.days.join(', '):repeat==='daily'?'Ежедневно':'Один раз'
  const note=op==='meal'?'Приблизительно за порцию · проверьте значения':before?'Было · '+before.old+' '+before.time:repeatText
  body='<p>'+esc(note)+'</p>'+field('name',labels.name,name)+ '<div class="grid2">'+
   ['date','time',...(op==='meal'?['grams',...keys]:[])].map(k=>field(k,labels[k],step[k],['date','time'].includes(k)?k:'number','required step="any"')).join('')+'</div>'
 }
 return '<section class="line stack" data-step><h3>'+registry[op].label+'</h3>'+body+'</section>'
}
export async function mountAgent(node,p,chat,index){
 const box=document.createElement('section')
 box.className='aiPlan stack'
 node.replaceChildren(box)
 async function paint(steps=p.steps){
  const r=await lastAgentChange()
  const status=r?.id===p.id?(r.undone?'undone':'applied'):await proposalStatus(chat,index,p.id)
  const applied=status==='applied'
  const summary=steps.map(s=>registry[s.op].label).join(' · ')
  box.onclick=null
  if(status!=='pending'||p.rev!==programRevision()){
   box.textContent=applied?'Выполнено · '+summary:status==='cancelled'?'План отменён':status==='undone'?'Изменения отменены':stale
   if(applied&&r?.id===p.id&&r.rev===programRevision()){
    const b=document.createElement('button')
    b.className='btn';b.textContent='Отменить изменения';b.dataset.rollback=''
    b.onclick=guard(async()=>{if(await confirmBox('Восстановить состояние до этого плана?','Восстановить')){await undo(p,chat,index);await paint()}})
    box.append(b)
   }
   return
  }
  if(p.scope.registry)await (await import('../library/search.js?v=kgrv-34-test-fd620341e62ba0a6')).library()
  const parts=prepare(await authorized(p,chat),p.scope,steps)
  box.innerHTML='<span class="eyebrow">План · '+steps.length+'</span><b>'+esc(p.reason)+'</b>'+
   steps.map((s,i)=>preview(s,p.scope,parts[i].plan)).join('')+
   '<button class="btn primary" data-run>Применить план</button><button class="btn" data-decline>Отмена</button><small role="status">Ожидает подтверждения</small>'
  box.onclick=guard(async e=>{
   try{
   if(e.target.closest('[data-decline]')){
    await decline(p,chat,index)
    return paint()
   }
   if(!e.target.closest('[data-run]'))return
   if(p.rev!==programRevision())fail('stale',stale)
   const next=structuredClone(steps)
   for(const [i,section] of [...box.querySelectorAll('[data-step]')].entries()){
    for(const input of section.querySelectorAll('[name]')){
     check(input.value.trim())
     if(input.name==='command'){next[i].command=JSON.parse(input.value);safeTree(next[i].command)}
     else next[i][input.name]=input.type==='number'?input.valueAsNumber:input.value
    }
   }
   if(!need('ai'))return
   prepare(await authorized(p,chat),p.scope,next,true)
   if(JSON.stringify(next)!==JSON.stringify(steps)){
    await paint(next)
    box.querySelector('[role=status]').textContent='Предпросмотр обновлён. Проверьте изменения перед применением.'
    return
   }
   if(!await confirmBox('Применить все изменения ('+steps.length+')? Отмена доступна до следующего изменения данных.','Применить')||!box.isConnected)return
   box.querySelector('[role=status]').textContent='Применяем…'
   await serial(p,()=>execute(p,next,chat,index))
   await paint()
   }catch(e){
    const code=e.name==='PlanError'?e.code||'validation':e.name==='QuotaExceededError'?'storage':e.message==='conflict'||e.message.startsWith('Данные изменились')?'conflict':e.name==='SyntaxError'?'format':'transaction'
    diagnose(code,p.model,undefined,p.steps.length)
    await logJob(p,'error').catch(()=>{})
    const status=box.querySelector('[role=status]')||box
    status.textContent=e.name==='PlanError'?e.message:code==='storage'?'Не хватает места для сохранения.':code==='conflict'?conflict:code==='format'?'Проверьте формат команды программы.':'Ошибка транзакции. Проверьте сохранённые записи перед повтором.'
   }
  })
 }
 await paint()
}

// A model may request missing context once. It cannot pick an arbitrary date
// range, alter the question, invoke write tools or authorize a continuation.
export function offerReads(scope,p,selection){
 const list=Object.keys(registry).filter(name=>{
  const t=registry[name]
  return t.risk==='read'&&(name!=='get_calendar'||readable(p,'training'))&&p[t.permission]&&readable(p,t.domain)&&!Object.hasOwn(selection.data,t.label)
 })
 if(!list.length)return ''
 scope.reads={list,dates:selection.dates}
 return 'Только если для задачи не хватает фактов, вместо ответа можно запросить выборку: {"read":["имя"],"reason":"зачем"}. До трёх имён из '+list.join(', ')+'. Данные передаются с согласия пользователя.'
}
export async function additional(scope,answer,p,request){
 if(!scope.reads||!answer.includes('"read"'))return
 let cmd
 try{cmd=documentJSON(answer)}catch{return}
 if(!Object.hasOwn(cmd,'read'))return
 const {list,dates}=scope.reads
 const read=cmd.read
 const decline={message:'Дополнительные данные не отправлены. План не применялся.'}
 if(!text(cmd.reason,240)||Object.keys(cmd).length!==2||!Array.isArray(read)||!read.length||read.length>3||
   read.some(name=>!list.includes(name))||new Set(read).size!==read.length)return decline
 await request.verify()
 const result={}
 for(const name of read)result[registry[name].label]=readTool(name,p,dates).slice(0,12)
 const json=JSON.stringify(result)
 if(!await confirmBox('Ассистент запрашивает данные. Причина по его словам · '+cmd.reason+'\nПередать triklz27.ru выборку и продолжить отдельным запросом? '+json,'Передать и продолжить'))return decline
 await request.verify()
 request.evidence.push(...Object.keys(result))
 request.privateContext=true
 const extra='Дополнительная выборка до 12 записей на раздел. '+json+' Больше данные не запрашивай. Дай итоговый ответ.'
 const [system,...rest]=request.messages
 // The API client validates the serialized envelope again before POST.
 return {messages:[{role:'system',content:system.content+'\n'+extra},...rest]}
}
