import {sheet,closeSheet,esc,download,confirmBox,go,toast} from '../core.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {toggle,guard,field} from '../daily.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {assistants} from './models.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import * as db from './store.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {book,changeBook,entry,categories} from './memory.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {domains,rights,writing,allows,registry,legacy} from './tools.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {permissions as sources} from './workout.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {modes,stats} from './routing.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {engines,search} from './search.js?v=kgrv-31-test-498cd21f9e9c0e5d'
import {insights} from './insights.js?v=kgrv-31-test-498cd21f9e9c0e5d'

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
 const tips=chat.temporary?[]:insights(p,filters)
 view.$('[data-action=tools]').classList.remove('hasInsight')
 const root=panel('Инструменты',
  (chat.temporary?'<b>Временный чат</b><p class="small muted">Без истории на диске, памяти и данных приложения. Закроется при смене чата.</p>':
  '<div class="tabs">'+button('chat','Чат',chat.agent?'':'active')+button('agent','Агент',chat.agent?'active':'')+'</div><small>Агент готовит план действий. Применение только после проверки и подтверждения.</small>')+
  button('temporary',chat.temporary?'Вернуться к истории':'Временный чат')+
  button('web','Поиск в интернете')+button('memory','Общая память')+button('rights','Разрешения · '+assistants[view.key])+
  (chat.temporary?'':button('tips','Наблюдения'+(tips.length?' · '+tips.length:'')))+button('activity','Запросы и действия')+
  button('settings','Настройки · '+assistants[view.key],'aiLink'),{
   chat:()=>mode(false),agent:()=>mode(true),
   temporary:async()=>{
    closeSheet()
    if(chat.temporary)return view.resume()
    await view.showChat({...db.newChat(view.key,p),temporary:true,transcript:[],blobs:new Map()})
   },
   memory:()=>memory(view),rights:()=>permissions(view),activity:()=>activity(view),
   web:()=>web(view),tips:()=>recommendations(view,tips,filters||{}),
   settings:()=>{closeSheet();return view.handle('settings')}
  })
 async function mode(value){
  await db.saveChat(Object.assign(chat,{agent:value}))
  view.sync();closeSheet()
 }
 return root
}
async function memory(view){
 const b=await book(),list=[...b.entries].sort((a,b)=>b.updated-a.updated)
 const refresh=patch=>changeBook(b,patch).then(()=>memory(view))
 const root=panel('Общая память',toggle('enabled','Использовать в обычных чатах и планах',b.enabled)+
  '<small>Общая для всех моделей. Сохраняются только подтверждённые записи. Записи старше 180 дней, возраст старше 90 дней не передаются. Отдельные заметки Genesis доступны в настройках Claude и GPT.</small>'+
  button('new','Добавить запись','btn primary')+'<details><summary>Категории</summary>'+Object.entries(categories).map(([k,l])=>toggle(k,l,!b.disabled.includes(k))).join('')+'</details>'+
  '<input type="search" placeholder="Поиск по памяти"><div class="stack" data-list></div>'+
  button('export','Экспорт общей памяти')+button('clear','Очистить общую память','btn danger')+back,{
   back:()=>tools(view),new:()=>edit(view,b),edit:n=>edit(view,b,list[n]),
   remove:async n=>{if(await confirmBox('Удалить запись?','Удалить'))return refresh({entries:b.entries.filter(e=>e.id!==list[n].id)})},
   clear:async()=>{if(await confirmBox('Очистить все общие записи?','Очистить'))return refresh({enabled:false,entries:[]})},
   export:()=>download('kgrv-memory.json',new Blob([JSON.stringify({version:1,entries:list},null,2)],{type:'application/json'}))
  })
 const search=root.querySelector('[type=search]')
 function draw(){
  root.querySelector('[data-list]').innerHTML=list.map((e,i)=>(categories[e.category]+' '+e.text).toLowerCase().includes(search.value.toLowerCase())?
   '<section class="line"><strong>'+categories[e.category]+'</strong> · '+(e.episode?'Событие':'Факт')+'<p>'+esc(e.text)+'</p><small>'+esc(e.source)+' · Создано '+date(e.created)+' · Обновлено '+date(e.updated)+(Date.now()-e.updated>(e.category==='age'?90:180)*86400000?' · Устарело':'')+'</small><div class="between">'+button('edit:'+i,'Изменить','aiLink')+button('remove:'+i,'Удалить','aiLink')+'</div></section>':'').join('')||'<small>Нет записей</small>'
 }
 draw();search.oninput=draw
 root.onchange=guard(async e=>{
  if(e.target.type!=='checkbox')return
  const enabled=root.querySelector('[name=enabled]').checked
  const disabled=[...root.querySelectorAll('details input:not(:checked)')].map(x=>x.name)
  if(enabled&&!b.enabled&&!await confirmBox('Передавать подходящие общие записи поставщику triklz27.ru в чатах обеих групп?','Разрешить')){e.target.checked=false;return}
  Object.assign(b,await changeBook(b,{enabled,disabled}))
 })
}
function edit(view,b,old){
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
    const domain=read('domain').value||({age:'health',food:'food',diet:'food',equipment:'training',likes:'training',avoid:'training',training:'training',routine:'task',habits:'task'}[category]||'')
    const item=entry({text:root.querySelector('textarea').value,priority:+read('priority').value,category,domain,episode:read('episode').checked},old)
    if(!await confirmBox('Подтверждаете эти сведения и согласны сохранить их на устройстве? '+(domain?'Передача зависит от разрешений раздела «'+domains[domain]+'».':'При включении памяти они могут передаваться triklz27.ru.'),'Сохранить'))return
    await changeBook(b,{entries:[...b.entries.filter(e=>e.id!==item.id),item]})
    await memory(view)
   }
  })
}
function permissions(view){
 const p=view.prefs
 const root=panel('Разрешения · '+assistants[view.key],'<small>Выберите раздел и цель доступа. Для анализа отметьте источники внутри раздела. Календарь читает расписание при доступе к тренировочной программе. Все изменения требуют подтверждения. Отзыв не удаляет уже отправленные сведения.</small>'+
  Object.entries(domains).map(([d,title])=>'<details><summary>'+title+'</summary>'+legacy[d].map(k=>toggle('source-'+k,sources[k],!!p[k])).join('')+Object.entries(rights).filter(([k])=>writing[d]||!['execute','propose'].includes(k)).map(([k,label])=>toggle(d+'-'+k,label,allows(p,d,k))).join('')+'</details>').join('')+
  button('save','Сохранить разрешения','btn primary')+back,{
   back:()=>tools(view),save:async()=>{
    const policy={},patch={policy}
    for(const input of root.querySelectorAll('input')){
     const [d,k]=input.name.split('-')
     if(d==='source')patch[k]=input.checked
     else (policy[d]??={})[k]=input.checked
    }
    if(p.training!==patch.training)patch.library=patch.training
    for(const [d,key] of Object.entries(writing))patch[key]=policy[d].propose
    if(!await confirmBox('Применить выбранные права? При разрешённой передаче triklz27.ru получит выборку по теме запроса.','Применить'))return
    await db.savePrefs(view.key,patch,p)
    view.prefs=await db.preferences(view.key);closeSheet()
   }
  })
}
async function activity(view){
 const [usage,jobs,last]=await Promise.all([stats(),db.loadRecord('jobs'),import('../core.js?v=kgrv-31-test-498cd21f9e9c0e5d').then(m=>m.lastAgentChange())])
 if(!view.dialog.open)return
 const log=(jobs||[]).filter(j=>last?.id!==j.id||last.undone)
 if(last?.ops)log.unshift({...last,status:'applied'})
 const status={pending:'Ожидает подтверждения',applied:'Выполнено',undone:'Отменено',cancelled:'Отклонено'}
 panel('Запросы и действия','<details open><summary>Планы агента</summary>'+log.map(j=>'<p class="line">'+date(j.at)+' · '+status[j.status]+'<br>'+j.ops.map(k=>registry[k].label).join(' · ')+'</p>').join('')+'</details>'+
  '<p>Последние запросы чата на устройстве · '+usage.length+'</p><small>Вход и выход в токенах указываются только по данным API. Тарифы недоступны.</small>'+
  usage.map(x=>'<div class="line"><b>'+esc(x.model)+'</b><br><small>'+date(x.at)+' · '+(x.ok?'Ответ':x.cancelled?'Остановлено':'Ошибка')+(x.usage?' · вход '+x.usage.input+' · выход '+x.usage.output:'')+'</small></div>').join('')+back,{back:()=>tools(view)})
}
export async function auto(view){
 const pref=await db.loadRecord('routing')
 const root=panel('Автовыбор',select('mode','Приоритет',modes,view.chat.auto||pref?.mode||'balanced')+
  '<p class="small">Учитываются доступность, фото, режимы рассуждения, успешные ответы и скорость на устройстве. Права и заметки зависят от выбранного семейства. Перед сменой семейства потребуется согласие.</p>'+
  button('enable','Включить в этом чате','btn primary')+back,{
   enable:async()=>{
    const mode=root.querySelector('select').value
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
 return list.map((r,i)=>'<div class="line"><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer nofollow">['+(i+1)+'] '+esc(r.title)+'</a><br><small>'+esc(new URL(r.url).hostname)+(r.date?' · публикация '+esc(r.date):'')+' · получено '+date(r.at)+'</small><p>'+esc(r.snippet)+'</p></div>').join('')
}
function web(view){
 let controller,results,query
 const root=panel('Поиск в интернете',select('engine','Источник',engines)+field('query','Публичный запрос','','search','maxlength="180"')+
  '<small>Выбранный сервис получит только введённый здесь запрос и сетевые данные браузера. Не вводите личные сведения. Для научных источников попробуйте английский язык.</small>'+
  button('find','Искать','btn primary')+'<button data-stop hidden class="btn">Остановить</button><div role="status"></div><div data-results></div><button hidden class="btn" data-evo="ask">Сравнить с помощью ИИ</button>'+back,{
   back:()=>tools(view),
   find:async()=>{
    if(!navigator.onLine)return toast('Для поиска нужен интернет.')
    query=root.querySelector('input').value.trim()
    const source=root.querySelector('select').value
    controller=new AbortController()
    stop.hidden=false;ask.hidden=true;out.replaceChildren();line.textContent='Ищем…'
    try{
     results=await search(source,query,controller.signal)
     out.innerHTML=links(results);line.textContent='Фрагменты и метаданные · '+results.length;ask.hidden=false
    }catch(e){line.textContent=controller.signal.aborted?'Поиск остановлен':e.message}
    finally{stop.hidden=true}
   },
   ask:async()=>{
    if(!view.hasSession||!navigator.onLine)return toast('Для ответа нужны подключённый доступ и интернет.')
    if(!await confirmBox('Передать публичный запрос и фрагменты triklz27.ru в отдельном чате? Память и действия отключены для этого запроса.','Подготовить'))return
    const chat=db.newChat(view.key,view.prefs)
    if(view.chat.temporary)Object.assign(chat,{temporary:true,transcript:[],blobs:new Map()})
    chat.draft='Сравни найденные источники по запросу «'+query+'». Укажи различия и даты.'
    chat.search=results
    await db.saveChat(chat)
    closeSheet();await view.showChat(chat)
   }
  },()=>controller?.abort())
 const stop=root.querySelector('[data-stop]'),ask=root.querySelector('[data-evo=ask]'),line=root.querySelector('[role=status]'),out=root.querySelector('[data-results]')
 stop.onclick=()=>controller?.abort()
}
