import {state,id,programRevision,commitProgram,lastAgentChange,confirmBox,esc,go} from '../core.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {text,data,stamped,upsert,isDate,isTime,guard,field} from '../daily.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {defaultTask,validLife} from '../schedule.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {safeTree} from '../validation.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {keys} from '../nutrition.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {convert} from './daily.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {registry,allows,readable,writable,readTool} from './tools.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {planChange,check} from './commands.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {details,differences} from './proposal.js?v=kgrv-31-test-180de6fdcaf2c8eb'
import {modifyRecord,preferences,proposalStatus} from './store.js?v=kgrv-31-test-180de6fdcaf2c8eb'

const types={task:'Задача',habit:'Привычка',care:'Уход',goal:'Цель',calendar:'Задача'}
const invalid='План отклонён. Уточните действия и проверьте разрешения.'
const conflict='Данные изменились. Запросите новый план.'
const available=(p,t)=>allows(p,t.domain,'propose')&&!!p[t.permission]
export function instructions(scope,selection,p,q){
 const {wanted,dates}=selection
 if(!/состав|созда|добав|внес|спланир|измени|поменя|запиши|запланир|корректир|скорректир|переработ|перенес|план |распиши|организ|обнов|подготов|сдела|постав|задач|замен|удал|разработ|настрой|хочу|подбери/i.test(q.content)){
  scope.canEdit=scope.requested=false
  return 'Только анализ. Не предлагай команд записи.'
 }
 const allowed=Object.keys(registry).filter(name=>{
  const t=registry[name]
  if(t.risk!=='write'||!available(p,t))return false
  if(name==='program')return scope.canEdit
  return wanted[t.domain]
 })
 if(q.files?.length||!allowed.length){
  scope.canEdit=scope.requested=false
  return 'Режим анализа без записи. Для плана изменений нужны разрешения и сообщение без вложений.'
 }
 scope.agent={allowed,events:{},refs:scope.refs,create:scope.create}
 scope.requested=true
 return 'Единственный итоговый формат действий (вместо блока kgrv): один JSON без Markdown {"version":1,"reason":"цель плана","steps":[{"op":"task","name":"...","date":"YYYY-MM-DD","time":"09:00","repeat":"once"}]}. При неясности уточни текстом. Только явно запрошенные действия, до 10 шагов. Сегодня '+new Date().toLocaleDateString('ru')+'. Ориентир '+dates[0]+'. week требует days 1–7. ref только для изменения времени или названия одного события на ту же дату. Календарь хранит задачи. БЖУ и ккал за порцию приблизительно. Программа одна, command по правилам kgrv, activate для календаря только по запросу. Схемы полей по op: '+JSON.stringify(Object.fromEntries(allowed.map(k=>[k,registry[k].args])))
}
function validate(step,p,scope,commit){
 check(step&&typeof step.op==='string'&&scope.allowed.includes(step.op),invalid)
 const t=registry[step.op]
 check(t?.risk==='write'&&available(p,t)&&(!commit||writable(p,t.domain)),'Проверьте разрешение на действие и применение.')
 const {op,name,date,time,repeat,ref,days}=step
 check(Object.keys(step).every(k=>k==='op'||Object.hasOwn(t.args,k)))
 if(op==='program'){
  const c=step.command,target=c?.target
  const fresh=target==='new'
  check(fresh?scope.create:typeof target==='string'&&Object.hasOwn(scope.refs,target)&&p.training&&readable(p,'training'))
  const targetId=fresh?null:scope.refs[target]
  check(!targetId||targetId===state.activeId||p.library)
  return {plan:planChange(c,targetId)}
 }
 check(isDate(date)&&isTime(time)&&text(name)&&!/[<>\u0000-\u001f\u202a-\u202e\u2066-\u2069]/.test(name))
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
 check(Array.isArray(steps)&&steps.length&&steps.length<=10)
 const seen=new Set(),parts=[]
 for(const s of steps){
  const item=validate(s,p,scope,commit)
  const key=item.plan?'program':item.old?.id||JSON.stringify([item.row.kind,item.row.type,s.date,s.time,item.row.name.toLowerCase()])
  check(!seen.has(key),'В плане есть повторяющиеся изменения.')
  seen.add(key);parts.push(item)
 }
 return parts
}
export function receiveAgent(scope,answer,key,p){
 try{
  check(scope.rev===programRevision(),conflict)
  const c=JSON.parse(answer.trim().replace(/^\x60{3}json\s*/i,'').replace(/\s*\x60{3}$/,''))
  safeTree(c)
  check(c?.version===1&&text(c.reason,400)&&Object.keys(c).length===3)
  prepare(p,scope.agent,c.steps)
  const events=Object.fromEntries(Object.entries(scope.agent.events).filter(([ref])=>c.steps.some(x=>x.ref===ref)))
  return {message:'План · '+c.reason,proposal:{id:id(),agent:true,key,rev:scope.rev,reason:c.reason,steps:c.steps,scope:{...scope.agent,events}}}
 }catch(e){
  return {message:!/[{}\x60]/.test(answer)&&answer.trim().endsWith('?')?answer:e.name==='PlanError'?e.message:invalid}
 }
}
export function logJob(p,status){
 return modifyRecord('jobs',log=>[{at:Date.now(),id:p.id,status,ops:p.steps.map(s=>s.op)},...(log||[]).filter(x=>x.id!==p.id)].slice(0,100))
}
const current=()=>({programs:state.programs,activeId:state.activeId,moves:state.moves})
async function finish(p,chat,index,status){
 await proposalStatus(chat,index,p.id,status).catch(()=>{})
 await logJob(p,status).catch(()=>{})
 document.dispatchEvent(new Event('dailychange'))
 if(document.querySelector('#content .home'))go(0)
}
export async function execute(p,steps,chat,index){
 check(p.key===chat.key&&p.rev===programRevision()&&await proposalStatus(chat,index,p.id)==='pending',conflict)
 const prefs=await preferences(p.key)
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
const labels={name:'Название',time:'Время',date:'Дата',grams:'Масса, г',kcal:'Ккал',proteinG:'Белки, г',fatG:'Жиры, г',carbsG:'Углеводы, г'}
function preview(step,scope,plan){
 const {op,name,date,time,ref,repeat}=step
 const before=scope.events[ref]
 let body
 if(plan){
  body='<b>'+esc(plan.original&&!plan.adding&&plan.original.name!==plan.next.name?plan.original.name+' → '+plan.next.name:plan.next.name)+(plan.activate?' · станет активной':'')+'</b>'+details(differences(plan.adding?null:plan.original,plan.next))
  if(plan.kind==='rebuild'||plan.moves.length<state.moves.length)body+='<p class="aiPlanWarning">Проверьте замену дней и связанные переносы в календаре.</p>'
  body+='<details><summary>Изменить команду программы</summary><textarea rows="6" name="command">'+esc(JSON.stringify(step.command,null,2))+'</textarea></details>'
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
  if(status!=='pending'||p.rev!==programRevision()||p.key!==chat.key){
   box.textContent=applied?'Выполнено · '+summary:status==='cancelled'?'План отклонён':status==='undone'?'Изменения отменены':conflict
   if(applied&&r?.id===p.id&&r.rev===programRevision()){
    const b=document.createElement('button')
    b.className='btn';b.textContent='Отменить изменения';b.dataset.rollback=''
    b.onclick=guard(async()=>{if(await confirmBox('Восстановить состояние до этого плана?','Восстановить')){await undo(p,chat,index);await paint()}})
    box.append(b)
   }
   return
  }
  const parts=prepare(await preferences(p.key),p.scope,steps)
  box.innerHTML='<span class="eyebrow">План · '+steps.length+'</span><b>'+esc(p.reason)+'</b>'+
   steps.map((s,i)=>preview(s,p.scope,parts[i].plan)).join('')+
   '<button class="btn primary" data-run>Применить план</button><button class="btn" data-decline>Отмена</button><small role="status">Ожидает подтверждения</small>'
  box.onclick=guard(async e=>{
   if(e.target.closest('[data-decline]')){
    await proposalStatus(chat,index,p.id,'cancelled');await logJob(p,'cancelled');return paint()
   }
   if(!e.target.closest('[data-run]'))return
   const next=structuredClone(steps)
   for(const [i,section] of [...box.querySelectorAll('[data-step]')].entries()){
    for(const input of section.querySelectorAll('[name]')){
     check(input.value.trim())
     if(input.name==='command'){next[i].command=JSON.parse(input.value);safeTree(next[i].command)}
     else next[i][input.name]=input.type==='number'?input.valueAsNumber:input.value
    }
   }
   prepare(await preferences(p.key),p.scope,next,true)
   if(JSON.stringify(next)!==JSON.stringify(steps)){
    await paint(next)
    box.querySelector('[role=status]').textContent='Предпросмотр обновлён. Проверьте изменения перед применением.'
    return
   }
   if(!await confirmBox('Применить все изменения ('+steps.length+')? Отмена доступна до следующего изменения данных.','Применить')||!box.isConnected)return
   box.querySelector('[role=status]').textContent='Применяем…'
   try{await execute(p,next,chat,index);await paint()}
   catch(e){box.querySelector('[role=status]').textContent='Проверьте данные и разрешения.';throw e}
  })
 }
 await paint()
}

// A model may request missing context once. It cannot pick an arbitrary date
// range, alter the question, invoke write tools or authorize a continuation.
export function offerReads(scope,p,selection){
 const list=Object.keys(registry).filter(name=>{
  const t=registry[name]
  return t.risk==='read'&&p[t.permission]&&readable(p,t.domain)&&!Object.hasOwn(selection.data,t.label)
 })
 if(!list.length)return ''
 scope.reads={list,dates:selection.dates}
 return 'Только если для задачи не хватает фактов, вместо ответа можно запросить выборку: {"read":["имя"],"reason":"зачем"}. До трёх имён из '+list.join(', ')+'. Данные передаются с согласия пользователя.'
}
export async function additional(scope,answer,p,request){
 if(!scope.reads||!/^\s*\{/.test(answer))return
 let cmd
 try{cmd=JSON.parse(answer)}catch{return}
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
