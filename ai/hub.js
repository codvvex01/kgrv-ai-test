import {allows as enabledAI} from '../entitlement.js?v=kgrv-33-test-107372c6840d5c40'
import {need,plan} from '../entitlement.js?v=kgrv-33-test-107372c6840d5c40'
import {sheet,closeSheet,esc,download,confirmBox,go} from '../core.js?v=kgrv-33-test-107372c6840d5c40'
import {toggle,guard} from '../daily.js?v=kgrv-33-test-107372c6840d5c40'
import {models} from './models.js?v=kgrv-33-test-107372c6840d5c40'
import * as db from './store.js?v=kgrv-33-test-107372c6840d5c40'
import {book,changeBook,entry,categories,reviewReason,sensitive,secret,sameSubject,normalize} from './memory.js?v=kgrv-33-test-107372c6840d5c40'
import {domains,rights,writing,allows,registry,legacy} from './tools.js?v=kgrv-33-test-107372c6840d5c40'
import {permissions as sources} from './workout.js?v=kgrv-33-test-107372c6840d5c40'
import {modes,stats} from './routing.js?v=kgrv-33-test-107372c6840d5c40'
import {insights} from './insights.js?v=kgrv-33-test-107372c6840d5c40'

const button=(key,title,cls='btn')=>'<button type="button" class="'+cls+'" data-evo="'+key+'">'+esc(title)+'</button>'
const date=t=>new Date(t).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'})
const select=(key,label,map,value)=>'<label>'+label+'<select name="'+key+'">'+Object.entries(map).map(([k,v])=>'<option value="'+k+'" '+(value===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'
function panel(title,body,handlers,close){
 const root=sheet('<h2>'+esc(title)+'</h2><div class="aiPanel stack evo">'+body+'</div>',close).querySelector('.evo')
 root.onclick=guard(async e=>{
  const b=e.target.closest('[data-evo]')
  if(!b)return
  const [action,n]=b.dataset.evo.split(':')
  try{await handlers[action](n,b)}
  catch(e){if(e.message==='conflict')throw Error('Настройки изменились. Откройте раздел снова.');throw e}
 })
 return root
}
const back=button('back','К инструментам','aiLink')
export async function tools(view){
 await view.flush()
 const chat=view.chat
 const [p,filters]=await Promise.all([db.preferences(view.key),db.loadRecord('dismissals')])
 if(!view.dialog.open||view.chat!==chat)return
 view.prefs=p
 const tips=!enabledAI('ai')||chat.temporary?[]:insights(p,filters)
 view.$('[data-action=tools]').classList.remove('hasInsight')
 const root=panel('Инструменты',
  (chat.temporary?'<b>Временный чат</b><p class="small muted">Без истории на диске, памяти и данных приложения. Закроется при смене чата.</p>':
  '<div class="tabs">'+button('chat','Чат',chat.agent?'':'active')+button('agent','Агент',chat.agent?'active':'')+'</div><small>Агент готовит план действий. Применение только после проверки и подтверждения.</small>')+
  button('temporary',chat.temporary?'Вернуться к истории':'Временный чат')+
  button('memory','Общая память')+button('rights','Разрешения')+
  (chat.temporary?'':button('tips','Наблюдения'+(tips.length?' · '+tips.length:'')))+button('activity','Запросы и действия')+
  button('settings','Настройки','aiLink'),{
   chat:()=>mode(false),agent:()=>mode(true),
   temporary:async()=>{
    if(!need('ai'))return
    closeSheet()
    if(chat.temporary)return view.resume()
    await view.showChat({...db.newChat(view.key,p),temporary:true,transcript:[],blobs:new Map()})
   },
   memory:()=>memory(view),rights:()=>permissions(view),activity:()=>activity(view),
   tips:()=>need('ai')&&recommendations(view,tips,filters||{}),
   settings:()=>{closeSheet();return view.handle('settings')}
  })
 async function mode(value){
  if(!need('ai'))return
  await db.saveChat(Object.assign(chat,{agent:value}))
  view.sync();closeSheet()
 }
 return root
}
export async function memory(view){
 const b=await book(),list=[...b.entries].sort((a,b)=>b.updated-a.updated)
 const refresh=patch=>changeBook(b,patch).then(()=>memory(view))
 if(!view.dialog.open)return
 const root=panel('Общая память',toggle('enabled','Использовать в обычных чатах и планах',b.enabled)+
  '<small>Для всех 17 моделей. Напишите «Запомни…» или «Забудь…» в чате и подтвердите действие. Постоянные записи не истекают. Изменяемые сведения нужно периодически подтверждать.</small>'+
  button('new','Добавить запись','btn primary')+'<details><summary>Категории</summary>'+Object.entries(categories).map(([k,l])=>toggle(k,l,!b.disabled.includes(k))).join('')+'</details>'+
  '<input type="search" placeholder="Поиск по памяти"><div class="stack" data-list></div>'+
  button('export','Экспорт общей памяти')+button('clear','Очистить общую память','btn danger')+back,{
   back:()=>tools(view),new:()=>edit(view,b),edit:n=>edit(view,b,list[n]),
   renew:async n=>{
    if(!need('ai'))return
    const item=list[n]
    if(secret(item.text))throw Error('Сначала удалите ключи и пароли из записи.')
    const conflict=b.entries.find(e=>e.id!==item.id&&!e.review&&sameSubject(e,item))
    if(conflict&&!await confirmBox('Значение может противоречить записи «'+conflict.text+'». Учитывать подтверждаемое значение?','Продолжить'))return
    if(!await confirmBox('Сведения актуальны? '+item.text+' При включённой памяти они могут передаваться triklz27.ru для всех моделей.','Подтвердить'))return
    if(!await consent(item))return
    if(!need('ai'))return
    await refresh({entries:b.entries.map(e=>e.id===item.id?{...e,review:false,updated:Date.now()}:e)})
   },
   remove:async n=>{if(await confirmBox('Удалить запись?','Удалить'))return refresh({entries:b.entries.filter(e=>e.id!==list[n].id)})},
   clear:async()=>{if(await confirmBox('Очистить все общие записи?','Очистить'))return refresh({enabled:false,entries:[]})},
   export:()=>download('kgrv-memory.json',new Blob([JSON.stringify({version:1,entries:list},null,2)],{type:'application/json'}))
  })
 const search=root.querySelector('[type=search]')
 const out=root.querySelector('[data-list]')
 let cursor=0
 function draw(more=false){
  if(!more){cursor=0;out.replaceChildren()}
  const term=search.value.toLowerCase(),batch=[]
  for(;cursor<list.length&&batch.length<32;cursor++){
   const i=cursor,e=list[i]
   if(!(categories[e.category]+' '+e.text).toLowerCase().includes(term))continue
   batch.push('<section class="line"><strong>'+categories[e.category]+'</strong> · '+(e.episode?'Событие':'Факт')+'<p>'+esc(e.text)+'</p><small>'+esc(e.source)+(e.source.startsWith('Архив')?' · Перенесено ':' · Создано ')+date(e.created)+' · Обновлено '+date(e.updated)+(reviewReason(e)?' · '+reviewReason(e):'')+'</small>'+(reviewReason(e)?button('renew:'+i,'Подтвердить актуальность','aiLink'):'')+'<div class="between">'+button('edit:'+i,'Изменить','aiLink')+button('remove:'+i,'Удалить','aiLink')+'</div></section>')
  }
  out.insertAdjacentHTML('beforeend',batch.join(''))
  if(cursor<list.length){
   const next=document.createElement('button')
   next.className='aiLink';next.textContent='Показать ещё'
   next.onclick=()=>{next.remove();draw(true)}
   out.append(next)
  }
  if(!out.childElementCount)out.textContent='Нет записей'
 }
 draw();search.oninput=()=>draw()
 root.onchange=guard(async e=>{
  if(e.target.type!=='checkbox')return
  if(!enabledAI('ai')&&e.target.checked){e.target.checked=!e.target.checked;need('ai');return}
  const enabled=root.querySelector('[name=enabled]').checked
  const disabled=[...root.querySelectorAll('details input:not(:checked)')].map(x=>x.name)
  const switches=root.querySelectorAll('input[type=checkbox]')
  switches.forEach(n=>n.disabled=true)
  try{
   if(enabled&&!b.enabled&&!await confirmBox('Передавать подходящие общие записи поставщику triklz27.ru для всех 17 моделей?','Разрешить'))return
   if(!enabledAI('ai')&&(enabled&&!b.enabled||b.disabled.some(k=>!disabled.includes(k)))&&!need('ai'))return
   Object.assign(b,await changeBook(b,{enabled,disabled}))
  }catch(e){
   if(e.message==='conflict'){if(root.isConnected)await memory(view);throw Error('Память изменилась. Проверьте переключатели.')}
   throw e
  }finally{
   switches.forEach(n=>{n.checked=n.name==='enabled'?b.enabled:!b.disabled.includes(n.name);n.disabled=false})
  }
 })
}
function consent(item){
 return !(sensitive(item.text)||['age','diet'].includes(item.category))||confirmBox('Запись может содержать чувствительные сведения. Разрешить их хранение и использование в общей памяти?','Разрешить')
}
function edit(view,b,old){
 if(!need('ai'))return
 const root=panel('Запись памяти',select('category','Категория',categories,old?.category)+
  select('domain','Учитывать доступ к разделу',{'':'Личная заметка для всех моделей',...domains},old?.domain)+
  '<label>Сведения<textarea rows="4" maxlength="700">'+esc(old?.text)+'</textarea></label>'+
  select('priority','Приоритет',{1:'Низкий',2:'Обычный',3:'Высокий'},String(old?.priority||2))+
  toggle('episode','Решение или событие',old?.episode)+
  '<small>Для раздела нужны разрешения на память, анализ, чтение и передачу. Не указывайте пароли и ключи.</small>'+
  button('save','Сохранить','btn primary')+button('back','Отмена'),{
   back:()=>memory(view),save:async()=>{
    const read=k=>root.querySelector('[name='+k+']')
    const category=read('category').value
    const domain=read('domain').value
    const item=entry({text:root.querySelector('textarea').value,priority:+read('priority').value,category,domain,episode:read('episode').checked},old)
    if(secret(item.text))throw Error('Не сохраняйте пароли и ключи.')
    if(b.entries.some(e=>e.id!==item.id&&normalize(e.text)===normalize(item.text)))throw Error('Такая запись уже существует.')
    const conflict=b.entries.find(e=>e.id!==item.id&&sameSubject(e,item))
    if(conflict&&!await confirmBox('Возможное противоречие с записью «'+conflict.text+'». Учитывать новое значение вместо старого?','Продолжить'))return
    if(!await confirmBox('Подтверждаете эти сведения и согласны сохранить их на устройстве? '+(domain?'Передача зависит от разрешений раздела «'+domains[domain]+'».':'При включении памяти они могут передаваться triklz27.ru.'),'Сохранить'))return
    if(!await consent(item))return
    if(!need('ai'))return
    await changeBook(b,{entries:[...b.entries.filter(e=>e.id!==item.id),item]})
    await memory(view)
   }
  })
}
export function permissions(view){
 const p=view.prefs
 const denied=structuredClone(p.denied||{})
 const modelNames=Object.fromEntries(Object.values(models).flat().map(([id,title])=>[id,title]))
 const root=panel('Разрешения · kgrv intelligence',
  (p.reviewRights?.length?'<b>Права Claude и GPT различались</b><small>До вашего выбора действуют только общие разрешения. Проверьте разделы с отметкой «Уточнить» и сохраните итоговые права.</small>':'')+
  '<small>Общие для всех 17 моделей. Выберите раздел и цель доступа. Для анализа отметьте источники внутри раздела. Календарь читает расписание при доступе к тренировочной программе. Все изменения требуют подтверждения. Отзыв не удаляет уже отправленные сведения.</small>'+
  Object.entries(domains).map(([d,title])=>'<details><summary>'+title+(p.reviewRights?.some(k=>legacy[d].includes(k)||k===writing[d]||k.startsWith(d+'-')||d==='training'&&k==='library')?' · Уточнить':'')+'</summary>'+legacy[d].map(k=>toggle('source-'+k,sources[k],!!p[k])).join('')+(d==='training'?toggle('source-library','Другие сохранённые программы',p.library):'')+Object.entries(rights).filter(([k])=>writing[d]||!['execute','propose'].includes(k)).map(([k,label])=>toggle(d+'-'+k,label,allows(p,d,k))).join('')+'</details>').join('')+
  '<details><summary>Ограничить отдельную модель</summary><small>Можно только запретить использование раздела этой моделью.</small>'+select('limited','Модель',modelNames,view.chat?.model)+'<div data-blocks></div></details>'+
  button('save','Сохранить разрешения','btn primary')+button('memory','Общая память','aiLink')+back,{
   memory:()=>memory(view),back:()=>tools(view),save:async()=>{
    const policy={},patch={policy,denied,reviewRights:[]}
    for(const input of root.querySelectorAll('input')){
     if(input.closest('[data-blocks]'))continue
     const [d,k]=input.name.split('-')
     if(d==='source')patch[k]=input.checked
     else (policy[d]??={})[k]=input.checked
    }
    patch.library=patch.training&&patch.library
    for(const [d,key] of Object.entries(writing))patch[key]=policy[d].propose
    if(!await confirmBox('Применить выбранные права? При разрешённой передаче triklz27.ru получит выборку по теме запроса.','Применить'))return
    await db.savePrefs(view.key,patch,p)
    view.prefs=await db.preferences(view.key);closeSheet()
   }
  })
 const model=root.querySelector('[name=limited]'),box=root.querySelector('[data-blocks]')
 const paint=()=>box.innerHTML=Object.entries({...domains,memory:'Общая память'}).map(([k,v])=>toggle(k,'Запретить · '+v,denied[model.value]?.includes(k))).join('')
 model.onchange=paint
 box.onchange=()=>{denied[model.value]=Array.from(box.querySelectorAll('input:checked'),el=>el.name)}
 paint()
}
async function activity(view){
 const [usage,jobs,last]=await Promise.all([stats(),db.loadRecord('jobs'),import('../core.js?v=kgrv-33-test-107372c6840d5c40').then(m=>m.lastAgentChange())])
 if(!view.dialog.open)return
 const log=(jobs||[]).filter(j=>last?.id!==j.id||last.undone)
 if(last?.ops)log.unshift({...last,status:'applied'})
 const status={new:'Новая задача',clarify:'Уточнение',planning:'Формирование',running:'Выполнение',error:'Ошибка',pending:'Ожидает подтверждения',applied:'Выполнено',undone:'Отменено',cancelled:'Отклонено'}
 panel('Запросы и действия',button('diagnose','Экспорт диагностики','aiLink')+'<small>Без переписки, значений полей и данных профиля.</small><details open><summary>Планы агента</summary>'+log.map(j=>'<p class="line">'+date(j.at)+' · '+status[j.status]+'<br>'+j.ops.map(k=>registry[k].label).join(' · ')+'</p>').join('')+'</details>'+
  '<p>Последние запросы чата на устройстве · '+usage.length+'</p><small>Вход и выход в токенах указываются только по данным API. Тарифы недоступны.</small>'+
  usage.map(x=>'<div class="line"><b>'+esc(x.model)+'</b><br><small>'+date(x.at)+' · '+(x.ok?'Ответ':x.cancelled?'Остановлено':'Ошибка')+(x.usage?' · вход '+x.usage.input+' · выход '+x.usage.output:'')+'</small></div>').join('')+back,{diagnose:async()=>{const {report}=await import('./diagnostics.js?v=kgrv-33-test-107372c6840d5c40');download('kgrv-diagnostics.json',new Blob([JSON.stringify(await report(),null,2)],{type:'application/json'}))},back:()=>tools(view)})
}
export async function auto(view){
 if(!need('ai'))return
 const pref=await db.loadRecord('routing')
 const root=panel('Автовыбор',select('mode','Приоритет',modes,view.chat.auto||pref?.mode||'balanced')+
  '<p class="small">Учитываются доступность, фото, режимы рассуждения, успешные ответы и скорость на устройстве. Права общие с учётом ограничений выбранной модели. Перед сменой семейства потребуется согласие.</p>'+
  button('enable','Включить в этом чате','btn primary')+back,{
   enable:async()=>{
    const mode=root.querySelector('select').value
    if(!need('ai'))return
    await db.modifyRecord('routing',()=>({mode}))
    view.chat.auto=mode
    await db.saveChat(view.chat)
    closeSheet();view.sync()
   },back:()=>tools(view)
  })
}
function recommendations(view,tips,filters){
 const update=async patch=>{
  await db.modifyRecord('dismissals',current=>({...current,...patch}))
  return tools(view)
 }
 panel('Наблюдения','<small>Проверка на устройстве при открытии чата и инструментов. Без запросов к ИИ.</small>'+
  (tips.map((x,i)=>'<section class="stack"><b>'+x.title+'</b><p>'+x.why+'</p>'+button('open:'+i,'Открыть раздел')+button('later:'+i,'На завтра')+button('hide:'+i,'Отклонить')+button('off:'+i,'Отключить категорию','aiLink')+'</section>').join('')||'<p>Новых наблюдений нет</p>')+
  (Object.keys(filters).length?button('reset','Сбросить скрытые наблюдения'):'')+back,{
   open:i=>{closeSheet();view.close();go(tips[i].tab)},back:()=>tools(view),later:i=>update({[tips[i].key]:Date.now()+86400000}),
   hide:i=>update({[tips[i].key]:Number.MAX_SAFE_INTEGER}),off:i=>update({[tips[i].category]:true}),
   reset:async()=>{await db.modifyRecord('dismissals',()=>({}));await tools(view)}
  })
}
export function links(list){
 return list.filter(r=>{try{return ['http:','https:'].includes(new URL(r.url).protocol)}catch{return false}}).map((r,i)=>'<div class="line"><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer nofollow">['+(i+1)+'] '+esc(r.title)+'</a><br><small>'+esc(new URL(r.url).hostname)+(r.date?' · публикация '+esc(r.date):'')+' · получено '+date(r.at)+'</small><p>'+esc(r.snippet)+'</p></div>').join('')
}
