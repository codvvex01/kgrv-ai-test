import {state,id,save,saveMedia,icon,esc,confirmBox,toast,media} from '../core.js?v=kgrv-34-test-7519c4801b9cd94b'
import {exercise,makeSet,modes,description} from '../catalog.js?v=kgrv-34-test-7519c4801b9cd94b'
import {need} from '../entitlement.js?v=kgrv-34-test-7519c4801b9cd94b'
import {library,norm,asset} from './search.js?v=kgrv-34-test-7519c4801b9cd94b'
import {artwork,downloads,pictures} from './images.js?v=kgrv-34-test-7519c4801b9cd94b'
import {identity,signature} from './identity.js?v=kgrv-34-test-7519c4801b9cd94b'
import {anatomy} from './map.js?v=kgrv-34-test-7519c4801b9cd94b'

const unique=a=>[...new Set(a.filter(Boolean))]
const level=['','Начальный','Средний','Продвинутый']
const kind=x=>({compound:'Базовое',isolation:'Изолирующее'}[x.kind])
const picture=(x,idx=0,quality='thumb')=>`<img loading="lazy" decoding="async" data-picture="${esc(x.id)}" data-idx="${idx}" data-quality="${quality}" alt="${esc(x.name)}">`
const has=x=>x.media||x.pics?.length
const fields=x=>({name:x.name,muscle:x.group,equipment:x.equipment,libraryId:x.id,mode:x.mode})
function planned(x){
 const e=exercise(fields(x),state.settings.unit)
 if(x.one||x.local||/одн|гантелью|гантели двумя/i.test(x.name))e.factor=1
 return e
}
export function replacement(x,old,keep){
 const e=planned(x)
 if(keep){
  const dim=m=>m.startsWith('distance')?'m':m.startsWith('time')?'s':'reps'
  const same=dim(old.mode)===dim(e.mode)
  e.sets=old.sets.map(s=>({...makeSet(same?s.reps:e.sets[0].reps,same?s.max:e.sets[0].max,s.rest),warmup:s.warmup}))
 }
 return e
}
let opening=false
export async function openLibrary(options={}){
 if(opening||document.querySelector('dialog.ex-lib'))return
 opening=true
 try{
  if(!document.querySelector('#ex-style')){
   const link=document.createElement('link')
   link.id='ex-style';link.rel='stylesheet';link.href=asset('view.css')
   document.head.append(link)
  }
  const lib=await library(state.custom,state.exerciseLibrary)
  await show(lib,options)
 }catch(e){console.error(e);toast('Не удалось открыть библиотеку. Проверьте обновление приложения.')}
 finally{opening=false}
}
async function show(lib,{pick,replace,current,cardId}){
 const prefs=state.exerciseLibrary??={version:1,stars:[],views:[],grid:false}
 const dialog=document.createElement('dialog')
 dialog.className='ex-lib';dialog.setAttribute('aria-label','Библиотека упражнений')
 document.body.append(dialog)
 const stack=[],chosen=new Map(),initial=lib.resolve(replace||current||{})||lib.getExerciseById(cardId)
 let ranked=replace&&initial?lib.getExerciseAlternatives(initial):[]
 let query='',tab=ranked.length?'Похожие':'Все',filters={},refresh,working=false
 const usage=new Map()
 for(const h of state.history)for(const e of h.exercises){
  if(!e.sets.some(s=>s.done&&!s.warmup))continue
  const x=lib.resolve(e)
  if(!x)continue
  const u=usage.get(x.id)||{n:0,last:''}
  u.n++;if(h.date>u.last)u.last=h.date;usage.set(x.id,u)
 }
 function dispose(){const p=stack.pop();p.clean?.();p.el.remove()}
 dialog.onclose=()=>{while(stack.length)dispose();dialog.remove()}
 const close=()=>dialog.close()
 async function back(){
  if(working)return
  if(stack.at(-1)?.dirty&&!await confirmBox('Закрыть без сохранения?','Закрыть'))return
  if(stack.length===1||stack.at(-1).direct)return close()
  dispose()
  const p=stack.at(-1)
  p.el.hidden=false;p.refresh?.()
 }
 dialog.oncancel=e=>{e.preventDefault();back()}
 const run=async fn=>{
  if(working)return
  try{const task=fn();working=true;await task}
  catch(e){console.error(e);if(dialog.open)alert('Действие не завершено. Проверьте место на устройстве и подключение.')}
  finally{working=false}
 }
 function page(title,body,tools='',cls=''){
  if(stack.length)stack.at(-1).el.hidden=true
  const el=document.createElement('section'),p={el}
  el.className='ex-page '+cls
  el.innerHTML=`<header><button aria-label="Назад" class="circle" data-back>${icon('back')}</button><strong>${esc(title)}</strong>${tools}</header><div class="ex-content">${body}</div>`
  el.querySelector('[data-back]').onclick=back
  dialog.append(el);stack.push(p)
  if(!dialog.open)dialog.showModal()
  el.querySelector('[data-back]').focus({preventScroll:true})
  return p
 }
 const isStar=x=>prefs.stars.includes(x.id)
 function star(x){
  return `<button type="button" class="ex-star" aria-label="Избранное · ${esc(x.name)}" aria-pressed="${isStar(x)}" data-star="${esc(x.id)}">${isStar(x)?'★':'☆'}</button>`
 }
 async function toggle(x){
  const prev=prefs.stars
  prefs.stars=isStar(x)?prev.filter(id=>id!==x.id):[x.id,...prev]
  try{await save()}catch(e){prefs.stars=prev;throw e}
  dialog.querySelectorAll('[data-star]').forEach(n=>{if(n.dataset.star===x.id)n.outerHTML=star(x)})
  if(stack.length===1&&tab==='Избранное')refresh()
 }
 function tile(x,selectable=false){
  return `<article class="ex-tile">
   <button class="ex-main" data-show="${esc(x.id)}">
   <span class="ex-thumb">${has(x)?picture(x):icon('bar',27)}</span>
   <span><b>${esc(x.name)}</b><small>${esc(x.group)} · ${esc(x.equipment)}${replace&&initial&&x.level!==initial.level&&x.level?(x.level<initial.level?' · легче':' · сложнее'):''}${x.archived?' · Архив':''}</small></span></button>
   ${star(x)}
   ${selectable&&!x.archived?`<button class="ex-pick" data-pick="${esc(x.id)}" aria-label="Выбрать · ${esc(x.name)}" aria-pressed="${chosen.has(x.id)}">${icon(chosen.has(x.id)?'check':'plus',19)}</button>`:''}</article>`
 }
 dialog.onclick=e=>{
  const n=e.target.closest('button')
  if(!n)return
  const {show,star,pick}=n.dataset
  if(show)run(()=>details(lib.getExerciseById(show)))
  if(star)run(()=>toggle(lib.getExerciseById(star)))
  if(pick)run(()=>select(lib.getExerciseById(pick)))
 }
 function browse(){
  const tabs=[...(ranked.length?['Похожие']:[]),'Все','Избранное','Свои','Просмотры','Недавние','Частые','Архив']
  const p=page(replace?'Замена':current&&!initial?'Выберите совпадение':'Упражнения',`<div class="ex-top">
   <div class="row"><input type="search" maxlength="160" aria-label="Поиск упражнений" placeholder="Название, мышцы, инвентарь" value="${esc(query)}">
   <button class="circle" data-filter aria-label="Фильтры"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.7"><path d="M3 7H8M13 7H21M3 17H13M18 17H21"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></svg></button></div>
   <div class="ex-strip">${tabs.map(t=>`<button data-tab="${t}">${t}</button>`).join('')}</div>
   <div class="ex-pills"></div></div>
   <div class="ex-strip ex-muscles">${unique(Object.values(lib.groups)).map(g=>`<button>${esc(g)}</button>`).join('')}</div>
   <div class="between"><strong data-count></strong><button class="ex-link" data-view></button></div>
   <div data-context></div><div class="ex-list"></div><button class="btn full" data-more>Ещё</button>`,
   `<button aria-label="Создать своё упражнение" data-create>${icon('plus')}</button><button aria-label="Меню библиотеки" data-menu>•••</button>`,'ex-browser')
  const root=p.el,$=s=>root.querySelector(s),list=$('.ex-list')
  const foot=document.createElement('footer')
  root.append(foot)
  foot.onclick=e=>{if(e.target.closest('[data-submit]'))run(()=>commit([...chosen.values()]))}
  $('[data-create]').onclick=()=>custom()
  $('[data-menu]').onclick=menu
  $('.ex-muscles').onclick=e=>{
   if(e.target.tagName!=='BUTTON')return
   const name=e.target.textContent
   filters['Группа']=filters['Группа']?.includes(name)?[]:[name]
   refresh(true)
  }
  $('[data-filter]').onclick=()=>filterPage()
  $('[data-view]').onclick=()=>{prefs.grid=!prefs.grid;save().catch(()=>{});refresh()}
  $('input').oninput=e=>{query=e.target.value;refresh(true)}
  $('.ex-strip').onclick=e=>{if(e.target.dataset.tab){tab=e.target.dataset.tab;refresh(true)}}
  let results=[],limit=20,observer
  const more=$('[data-more]')
  more.onclick=()=>{const old=limit;limit+=20;append(old)}
  const batches=new Map()
  const windowing=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const box=entry.target,batch=batches.get(box)
    if(!batch)continue
    if(entry.isIntersecting&&!box.childElementCount)mount(box,batch)
    if(!entry.isIntersecting&&box.childElementCount&&!root.hidden&&!box.contains(document.activeElement)){
     const height=box.offsetHeight
     if(!height)continue
     box.style.height=height+'px'
     batch.free?.();box.replaceChildren()
    }
   }
  },{root,rootMargin:'900px'})
  function mount(box,batch){
   box.style.height=''
   box.innerHTML=batch.rows.map(x=>tile(x,true)).join('')
   batch.free=pictures(box,lib)
  }
  function append(offset){
   const rows=results.slice(offset,offset+20)
   if(rows.length){
    const box=document.createElement('div'),batch={rows}
    if(prefs.grid)box.className='ex-grid'
    list.append(box);batches.set(box,batch)
    mount(box,batch);windowing.observe(box)
   }
   more.hidden=limit>=results.length
  }
  const clean=()=>{
   windowing.disconnect()
   for(const b of batches.values())b.free?.()
   batches.clear()
  }
  observer=new IntersectionObserver(a=>{if(a.some(e=>e.isIntersecting)&&!more.hidden&&root.isConnected&&!root.hidden)more.click()},{root,rootMargin:'180px'})
  observer.observe(more)
  p.clean=()=>{observer.disconnect();clean?.()}
  function render(){
   const top=root.scrollTop
   clean?.()
   list.replaceChildren()
   for(let i=0;i<Math.min(limit,results.length);i+=20)append(i)
   if(!results.length){
    list.innerHTML='<p class="muted">В этой подборке нет упражнений. Измените запрос или фильтры.</p>'
    more.hidden=true
   }
   root.scrollTop=top
  }
  refresh=(reset=false)=>{
   if(reset){root.scrollTop=0;limit=20}
   root.querySelectorAll('[data-tab]').forEach(n=>n.setAttribute('aria-pressed',n.dataset.tab===tab))
   root.querySelectorAll('.ex-muscles button').forEach(n=>n.setAttribute('aria-pressed',!!filters['Группа']?.includes(n.textContent)))
   const chips=Object.entries(filters).flatMap(([k,a])=>a.map(v=>[k,v]))
   $('.ex-pills').innerHTML=chips.map(([,v],j)=>`<button data-remove="${j}">${esc(v)} ×</button>`).join('')+(chips.length?'<button data-reset>Сбросить</button>':'')
   $('.ex-pills').onclick=e=>{
    if(e.target.hasAttribute('data-reset'))filters={}
    else if(e.target.dataset.remove){const [k,v]=chips[+e.target.dataset.remove];filters[k]=filters[k].filter(w=>w!==v)}
    else return
    refresh(true)
   }
   const ctx=$('[data-context]')
   ctx.textContent=''
   if(tab==='Просмотры'&&prefs.views.length){
    ctx.innerHTML='<button class="ex-link">Очистить просмотры</button>'
    ctx.firstChild.onclick=async()=>{prefs.views=[];await save();refresh(true)}
   }
   if(tab==='Похожие')ctx.textContent='По движению и мышцам. Проверьте технику и инвентарь перед заменой.'
   results=lib.searchExercises(query,x=>{
    if(x.archived?tab!=='Архив':tab==='Архив')return false
    if(tab==='Похожие'&&!ranked.includes(x)||tab==='Свои'&&!x.local||tab==='Избранное'&&!isStar(x)||tab==='Просмотры'&&!prefs.views.includes(x.id)||['Недавние','Частые'].includes(tab)&&!usage.has(x.id))return false
    for(const [k,a] of Object.entries(filters))if(a.length&&!a.some(v=>facets[k](x).includes(v)))return false
    return true
   })
   const sortBy={'Похожие':x=>ranked.indexOf(x),'Просмотры':x=>prefs.views.indexOf(x.id),'Частые':x=>-usage.get(x.id).n,'Недавние':x=>-Date.parse(usage.get(x.id).last)}[tab]
   if(sortBy&&!query)results.sort((a,b)=>sortBy(a)-sortBy(b))
   $('[data-count]').textContent=results.length+' из '+lib.rows.length
   $('[data-view]').textContent=prefs.grid?'☰  Список':'⊞  Сетка'
   render()
   footer()
  }
  function footer(){
   foot.hidden=!chosen.size
   foot.innerHTML=`<small>Выбрано · ${chosen.size}</small><button class="btn primary" data-submit>Добавить ${chosen.size} ${chosen.size%100>=11&&chosen.size%100<=14?'упражнений':chosen.size%10===1?'упражнение':[2,3,4].includes(chosen.size%10)?'упражнения':'упражнений'}</button>`
  }
  p.refresh=()=>{if(tab==='Просмотры'||tab==='Избранное')refresh();else footer()}
  p.footer=footer
  refresh()
 }
 const facets={
  'Группа':x=>[x.group,...x.primary.map(k=>lib.groups[k])],
  'Мышцы':x=>[...x.primary,...x.secondary].map(k=>lib.mus[k]),
  'Оборудование':x=>[x.equipment,...x.tools.map(k=>lib.gear[k])],
  'Категория':x=>[x.category,x.home&&'Домашние'],
  'Сложность':x=>[level[x.level]],'Движение':x=>[x.motion],'Нагрузка':x=>[modes[x.mode]],
  'Особенности':x=>[kind(x),x.one?'Одностороннее':x.one===false?'Двустороннее':null,x.mode.startsWith('time')&&!['run','rope','cycle','elliptical','climb','interval','ropewave'].includes(x.family)?'Статика':'Динамика',x.equipment==='Собственный вес'&&x.tools.length<=1&&'Без оборудования',x.home&&'Дома',x.mode==='body'&&'Без отягощения'],
  'Подборка':x=>[has(x)&&'С изображением',(x.pics?.length||x.photo==='photo')&&'С фото',x.photo==='still'&&'Кадры съёмки',x.local&&'Свои',isStar(x)&&'Избранное',usage.has(x.id)&&'Уже использовал']
 }
 function filterPage(){
  const next=structuredClone(filters),options=[]
  const p=page('Фильтры',Object.entries(facets).map(([k,fn],i)=>`<details ${i===0?'open':''}><summary>${k}</summary><div class="ex-pills">${unique(lib.rows.flatMap(fn)).sort((a,b)=>a.localeCompare(b,'ru')).map(v=>`<button data-index="${options.push([k,v])-1}" aria-pressed="${!!next[k]?.includes(v)}">${esc(v)}</button>`).join('')}</div></details>`).join('')+'<footer><button data-clear>Сбросить</button><button class="btn primary" data-apply>Применить</button></footer>')
  p.el.onclick=e=>{
   const n=e.target
   if(n.dataset.index){
    const [k,v]=options[+n.dataset.index],a=next[k]||[]
    next[k]=a.includes(v)?a.filter(t=>t!==v):[...a,v]
    n.setAttribute('aria-pressed',next[k].includes(v))
   }
   if(n.hasAttribute('data-clear')||n.hasAttribute('data-apply')){
    filters=n.hasAttribute('data-clear')?{}:next
    back();refresh(true)
   }
  }
 }
 function select(x){
  if(replace)return replacePage(x)
  if(chosen.has(x.id))chosen.delete(x.id);else chosen.set(x.id,x)
  dialog.querySelectorAll('[data-pick]').forEach(n=>{
   if(n.dataset.pick!==x.id)return
   n.setAttribute('aria-pressed',chosen.has(x.id))
   n.innerHTML=icon(chosen.has(x.id)?'check':'plus',19)
  })
  if(stack.length===1)stack[0].footer()
 }
 function replacePage(x){
  const p=page('Замена упражнения',`<h2>${esc(x.name)}</h2><p>Рабочий вес будет очищен. При смене типа измерения цель будет задана заново.</p><button class="btn primary full">Сохранить подходы и отдых</button><button class="btn full">Начать с нуля</button>`)
  p.el.querySelectorAll('.btn').forEach((n,j)=>n.onclick=()=>{close();pick([replacement(x,replace,!j)])})
 }
 function commit(items){
  if(pick){close();return pick(items.map(planned))}
  const plans=state.programs.filter(p=>!p.archived&&p.days.length)
  const p=page('Добавить в программу',plans.map((pr,i)=>`<h3>${esc(pr.name)}</h3>${pr.days.map((d,j)=>`<button class="btn full" data-plan="${i}" data-day="${j}">${esc(d.name)}</button>`).join('')}`).join('')||'<p>Сначала создайте программу с тренировочным днём в разделе «Спорт».</p>')
  p.el.querySelectorAll('[data-plan]').forEach(n=>n.onclick=()=>run(async()=>{
   const pr=plans[n.dataset.plan],day=pr.days[n.dataset.day]
   if(!await confirmBox('Добавить в «'+day.name+'» — '+items.map(x=>x.name).join(', ')+'?','Добавить'))return
   if(!need('edit',pr.id===state.activeId))return
   const before=day.exercises
   day.exercises=before.concat(items.map(planned))
   try{await save(true)}catch(e){day.exercises=before;throw e}
   close();toast('Добавлено в программу','success')
  }))
 }
 function menu(){
  const p=page('Библиотека',`<button class="btn full">Скачать изображения</button><button class="btn full">Источники и лицензии</button>`)
  const [dl,license]=p.el.querySelectorAll('.btn')
  dl.onclick=()=>run(async()=>{
   const q=page('Офлайн-доступ','')
   const clean=await downloads(q.el.querySelector('.ex-content'),lib,prefs,state.programs.find(p=>p.id===state.activeId))
   if(q.el.isConnected)q.clean=clean;else clean()
  })
  license.onclick=()=>page('Источники и лицензии',sources())
 }
 function sources(x,art){
  const m=x?.photo&&art?.sources?.[art.frames[x.media][0].ref]
  const fed='https://github.com/yuhonas/free-exercise-db/tree/a304abf2afcf2d2e89db658431f2a1ae52b5ebf1'
  const a=(url,title)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`
  if(x?.local)return '<p>Ваши данные · только на устройстве</p>'
  return `<p>Редакция kgrv 3.4 · 30.12.2026. Справочный материал без экспертной проверки. Техника описана для группы движений. Для сложных вариантов нужна очная помощь тренера.</p>
   ${!x||x.source?`<p>${a(fed+(x?'/exercises/'+encodeURIComponent(x.source):''),'Free Exercise DB')} · ${a('https://unlicense.org/','The Unlicense')}. Использованы метаданные JSON, без исходных фотографий.</p>`:''}
   ${!x||x.wu?`<p>${a('https://github.com/laurentwu/open-exercises-dataset/tree/02e4fd1a676455a4a7624d8d2d96cb8e2fd59e70','Open Exercises Dataset · Laurent Wu')} · ${a('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}. Перевод и адаптация метаданных.</p>`:''}
   ${m?`<p>${a(m.source,m.title)} · ${esc(m.author)} · ${a(m.licenseUrl,m.license)} · ${a(m.mirror,'Копия источника')}. ${m.kind==='still'?'Статичные кадры съёмки':'Фотография'}, масштабирование и WebP. Изображения распространяются на исходных условиях.${m.license==='public domain'?' The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.':''}</p>`:''}
   ${!x||art&&!m?`<p>${a('https://github.com/hitmanrepo/open-exercise-illustrations','Open Exercise Illustrations · hitmanrepo')} · ${a('https://creativecommons.org/publicdomain/zero/1.0/','CC0 1.0')}. ИИ-иллюстрации показывают общую траекторию. Детали хвата и оборудования могут различаться. WebP, уменьшение без обрезки.</p>`:''}
   ${art&&!m?art.frames[x.media].map((r,i)=>`<p>${a(art.credit.source.replace('/tree/','/blob/')+'/'+r.file,'Кадр '+(i+1))} · ${art.credit.downloaded}<small>SHA-256 · ${r.sha256}</small></p>`).join(''):''}`
 }
 function stats(x){
  const history=lib.getUserExerciseHistory(x,state.history)
  if(!history.length)return '<p class="muted">Пока нет завершённых рабочих подходов.</p>'
  const best=new Map()
  for(const {e,sets} of history)for(const s of sets){
   const key=[e.mode,e.unit,e.factor,e.equipment].join('/'),old=best.get(key)
   const metric=e.mode==='assist'?-s.weight:['weight','extra'].includes(e.mode)?s.weight:s.reps
   if(!old||metric>old.metric||metric===old.metric&&s.reps>old.s.reps)best.set(key,{metric,e,s})
  }
  const {e:latest}=history[0]
  const points=history.filter(({e})=>e.mode===latest.mode&&e.factor===latest.factor&&e.unit===latest.unit&&e.equipment===latest.equipment).slice(0,12).reverse().map(({sets})=>Math.max(...sets.map(s=>['weight','extra'].includes(latest.mode)?s.weight:s.reps)))
  const min=Math.min(...points),max=Math.max(...points)
  const trend=points.length<2?'':`<small>Лучшие подходы · ${esc(['weight','extra'].includes(latest.mode)?latest.unit:latest.mode.startsWith('time')?'сек':latest.mode.startsWith('distance')?'м':'повт.')} · ${points[0]} → ${points.at(-1)}</small><svg viewBox="0 0 300 60" width="100%" aria-label="Динамика результатов"><polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="${points.map((y,i)=>[5+i*290/(points.length-1),max===min?30:54-(y-min)*48/(max-min)].join(',')).join(' ')}"/></svg>`
  return `${trend}<p>Тренировок · ${new Set(history.map(r=>r.started)).size}</p>${[...best.values()].map(({e,s})=>`<p>Лучший результат · ${esc(description(e,s,false))}</p>`).join('')}${history.slice(0,6).map(r=>`<div class="line"><small>${esc(r.date)}</small>${r.sets.map(s=>esc(description(r.e,s,false))).join(' / ')}</div>`).join('')}`
 }
 async function details(x){
  if(!x)return
  const art=x.media?await artwork().catch(()=>null):null
  if(!dialog.isConnected)return
  const frames=x.local?x.pics||[]:art?.frames[x.media]||[]
  prefs.views=[x.id,...prefs.views.filter(y=>y!==x.id)].slice(0,60)
  save().catch(()=>{})
  const similar=lib.getExerciseAlternatives(x)
  const related=similar.filter(y=>y.family&&y.family===x.family).slice(0,5)
  const others=similar.filter(y=>!related.includes(y)).slice(0,4)
  const section=(title,rows)=>rows.length?`<h3>${title}</h3>${rows.map(y=>tile(y)).join('')}`:''
  const [motion,start,steps,error,stabilizer]=lib.tech[x.family]||[x.motion,x.setup,x.steps]
  const cues=steps?.split(/\n|\. /).filter(Boolean)||[]
  if(x.cue&&!x.local)cues.unshift(x.cue)
  const skill=level[x.level]
  const p=page('Упражнение',`<h1>${esc(x.name)}</h1><small>${esc(x.en)}</small>
   ${frames.length?`<div class="ex-film">${frames.map((_,i)=>`<button aria-label="Увеличить кадр ${i+1}" data-image="${i}">${picture(x,i,'standard')}</button>`).join('')}</div>
    <div class="between"><small data-caption></small><small>${x.local?'Личное фото':x.photo==='still'?'Кадр съёмки':x.photo?'Фото':'ИИ-иллюстрация · фото нет'}</small></div>`:'<small class="ex-none">Нет проверенного изображения · доступно описание</small>'}
   <p>${esc(x.description||[motion,x.group,skill].filter(Boolean).join(' · '))}</p>
   <div class="ex-pills">${unique([x.category,kind(x),x.posture,x.grip&&x.grip+' хват',x.one?'Одностороннее':null,modes[x.mode],x.home?'Дома':null]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>
   <h3>Работающие мышцы</h3>
   ${x.primary.length?anatomy(x,lib):''}
   <p class="ex-key r1">Основные · ${esc(x.primary.map(k=>lib.mus[k]).join(', ')||x.group)}</p>
   ${x.secondary.length?`<p class="ex-key r2">Дополнительные · ${esc(x.secondary.map(k=>lib.mus[k]).join(', '))}</p>`:''}
   ${stabilizer?`<p class="ex-key r3">Стабилизаторы · ${esc(stabilizer)}</p>`:''}
   <h3>Оборудование</h3><p>${esc(unique([x.equipment,...x.tools.map(k=>lib.gear[k])]).join(' · '))}</p>
   ${start?`<h3>Исходное положение</h3><p>${esc(start)}.</p>`:''}
   ${cues.length?`<h3>Техника</h3><ol>${cues.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`:''}
   ${x.local?`<p>${esc(x.notes)}</p>`:`<h3>Дыхание</h3><p>${x.mode.startsWith('time')||x.mode.startsWith('distance')||x.category==='Мобильность'?'Дышите спокойно и ритмично, без задержек.':'На усилии плавно выдыхайте, на возврате вдыхайте.'}</p><h3>Частая ошибка</h3><p>${esc(error)}.</p>`}
   <p class="ex-warn">${x.category==='Армрестлинг'?'Работайте с лёгким сопротивлением под присмотром тренера. Боковое давление особенно травмоопасно. Не разворачивайтесь от зафиксированной руки и не пробуйте максимумы. ':''}Начните с доступной амплитуды. При боли прекратите движение.</p>
   <h3>Ваши результаты</h3>${stats(x)}
   ${section('Вариации',related)}${section('Похожие движения',others)}
   <details><summary>Источники и лицензии</summary>${sources(x,art)}</details>
   <footer>${x.archived?'В архиве':`<button class="btn primary full" data-add>${replace?'Заменить':pick?(chosen.has(x.id)?'Снять выбор':'Выбрать'):'Добавить в программу'}</button>`}</footer>`,star(x)+'<button aria-label="Действия" data-actions>•••</button>')
  const el=p.el
  p.clean=pictures(el,lib)
  const mapClick=e=>{
   const k=e.target.dataset.zoneKey
   if(!k)return
   while(stack.length>1)dispose()
   stack[0].el.hidden=false
   filters={'Группа':[lib.groups[k]]};query='';tab='Все'
   stack[0].el.querySelector('input').value=''
   refresh(true)
  }
  el.querySelector('.ex-map')?.addEventListener('click',mapClick)
  el.querySelector('.ex-map')?.addEventListener('keydown',e=>{if(e.key==='Enter')mapClick(e)})
  const film=el.querySelector('.ex-film')
  if(film){
   const caption=()=>{
    const i=Math.round(film.scrollLeft/(film.clientWidth||1))
    el.querySelector('[data-caption]').textContent=(i+1)+' / '+frames.length+' · '+({start:'Исходное',end:'Конечное',mid:'Переход',hold:'Положение'}[frames[i]?.phase]||'Фото')
   }
   film.onscroll=caption;caption()
   film.onclick=e=>{
    const i=e.target.closest('button')?.dataset.image
    if(i===undefined)return
    const q=page('Кадр '+(+i+1),`<div class="ex-zoom">${picture(x,i,'full')}</div><small>Масштабируйте двумя пальцами или нажмите на кадр</small>`)
    q.clean=pictures(q.el,lib)
    const zoom=q.el.querySelector('.ex-zoom')
    zoom.onclick=()=>zoom.classList.toggle('large')
   }
  }
  if(current&&!identity(current)&&!current.libraryId&&current.id&&x.mode===current.mode){
   const bind=document.createElement('button')
   bind.className='btn full'
   const matches=link=>link.ref===current.id&&link.signature===signature(current)
   const linked=prefs.links?.find(matches)?.to===x.id
   bind.textContent=linked?'Убрать связь с записью': 'Связать с «'+current.name+'»'
   bind.onclick=()=>run(async()=>{
    if(!await confirmBox(linked?'Убрать только связь с библиотекой?':'Сопоставить «'+current.name+'» с «'+x.name+'» для записей с этим ID и теми же параметрами?'))return
    const old=prefs.links
    prefs.links=(old||[]).filter(row=>!matches(row))
    if(!linked)prefs.links.push({ref:current.id,signature:signature(current),to:x.id})
    try{await save()}catch(e){prefs.links=old;throw e}
    close()
   })
   el.querySelector('h1').after(bind)
  }
  const add=el.querySelector('[data-add]')
  if(add)add.onclick=()=>{
   if(replace)return replacePage(x)
   if(!pick)return commit([x])
   select(x)
   while(stack.length>1)dispose()
   stack[0].el.hidden=false
   refresh()
  }
  el.querySelector('[data-actions]').onclick=()=>{
   const q=page('Действия',`<button class="btn full">Создать копию</button>${x.local?`<button class="btn full">Изменить</button><button class="btn full">${x.archived?'Восстановить':'В архив'}</button><button class="btn full danger">Удалить</button>`:''}`)
   const [copy,edit,archive,del]=q.el.querySelectorAll('.btn')
   copy.onclick=()=>custom(x,true)
   if(x.local){
    edit.onclick=()=>custom(x)
    archive.onclick=()=>run(()=>update(x.local,{...state.custom.find(e=>e.id===x.local),archived:!x.archived}))
    del.onclick=()=>run(async()=>{if(await confirmBox('Удалить карточку и её фотографии? Записи в программах и истории останутся.','Удалить'))await update(x.local,null)})
   }
  }
 }
 async function update(key,data,put=[]){
  const old=state.custom,prev=old.find(x=>x.id===key)
  const del=(prev?.pics||[]).filter(k=>!data?.pics?.includes(k))
  state.custom=old.filter(x=>x.id!==key)
  if(data)state.custom.push(data)
  try{await saveMedia({put,del},true)}catch(e){state.custom=old;throw e}
  chosen.delete('local-'+key)
  lib=await library(state.custom,state.exerciseLibrary)
  if(replace&&initial)ranked=lib.getExerciseAlternatives(lib.getExerciseById(initial.id)||initial)
  while(stack.length>1)dispose()
  stack[0].el.hidden=false;tab='Свои';filters={};query=''
  stack[0].el.querySelector('input').value='';refresh(true)
 }
 function custom(x={},copy=false){
  const key=copy||!x.local?id():x.local
  const pics=copy?[]:[...(x.pics||[])],put=new Map(),urls=[]
  const select=(title,name,options,selected,multi=false)=>`<label>${title}<select name="${name}" ${multi?'multiple size="5"':''}>${Object.entries(options).map(([v,title])=>`<option value="${esc(v)}" ${(multi?selected?.includes(v):v===selected)?'selected':''}>${esc(title)}</option>`).join('')}</select></label>`
  const names=a=>Object.fromEntries(unique(a).map(k=>[k,k]))
  const p=page('Своё упражнение',`<form class="stack">
   <label>Название<input name="title" required maxlength="120" value="${esc((x.name||query)+(copy?' · копия':''))}"></label>
   ${select('Категория','category',names(lib.rows.map(t=>t.category)),x.category)}
   ${select('Группа мышц','group',names([...Object.values(lib.groups),x.group]),x.group)}
   ${select('Основные мышцы','primary',lib.mus,x.primary,true)}
   ${select('Дополнительные мышцы','secondary',lib.mus,x.secondary,true)}
   ${select('Оборудование','tools',lib.gear,x.tools?.length?x.tools:Object.keys(lib.gear).filter(k=>lib.gear[k]===x.equipment),true)}
   ${select('Измерение','mode',modes,x.mode)}
   ${[['description','Описание'],['setup','Исходное положение'],['steps','Техника · шаг на строку'],['notes','Заметки']].map(([k,label])=>`<label>${label}<textarea maxlength="5000" name="${k}">${esc(x[k]||(k==='steps'?lib.tech[x.family]?.[2]:k==='setup'?lib.tech[x.family]?.[1]:''))}</textarea></label>`).join('')}
   <label>Личные фотографии<input type="file" accept="image/jpeg,image/png,image/webp" multiple></label><div data-photos></div>
   <button class="btn primary">Сохранить</button></form>`)
  p.clean=()=>urls.forEach(url=>URL.revokeObjectURL(url))
  const form=p.el.querySelector('form'),area=form.querySelector('[data-photos]'),file=form.querySelector('[type=file]')
  form.oninput=()=>p.dirty=true
  function redraw(){
   area.replaceChildren()
   pics.forEach(async(k,i)=>{
    const row=document.createElement('div')
    row.className='row'
    row.innerHTML='<img class="ex-thumb" alt="Фото"><button type="button" aria-label="Поднять">↑</button><button type="button" aria-label="Опустить">↓</button><button type="button">Удалить</button>'
    area.append(row)
    const [up,down,del]=row.querySelectorAll('button')
    up.disabled=!i;down.disabled=i===pics.length-1
    const move=j=>{pics.splice(i,1);if(j!==null)pics.splice(j,0,k);p.dirty=true;redraw()}
    up.onclick=()=>move(i-1);down.onclick=()=>move(i+1);del.onclick=()=>move(null)
    const blob=put.get(k)||await media(k)
    if(blob&&row.isConnected){const url=URL.createObjectURL(blob);urls.push(url);row.firstChild.src=url}
   })
  }
  redraw()
  file.onchange=()=>run(async()=>{
   try{
    for(const f of file.files){
     if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>16*1024*1024)throw Error()
     const bytes=new Uint8Array(await f.slice(0,12).arrayBuffer())
     if(!(bytes[0]===255&&bytes[1]===216||bytes[0]===137&&bytes[1]===80||String.fromCharCode(...bytes.slice(8))==='WEBP'))throw Error()
     const img=await createImageBitmap(f)
     const scale=Math.min(1,1080/Math.max(img.width,img.height)),canvas=document.createElement('canvas')
     canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale)
     canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);img.close()
     const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.88))
     if(!blob)throw Error()
     const key=id();put.set(key,blob);pics.push(key)
    }
   }catch{alert('Выберите корректное фото JPEG, WebP или PNG до 16 МБ.')}
   finally{file.value='';redraw()}
  })
  form.onsubmit=e=>{
   e.preventDefault()
   run(async()=>{
    const f=new FormData(form),name=f.get('title').trim(),tools=f.getAll('tools')
    if(!name||lib.rows.some(y=>y.local!==key&&norm(y.name)===norm(name)))return alert('Введите уникальное название')
    const data={id:key,name,muscle:f.get('group'),primary:f.getAll('primary'),secondary:f.getAll('secondary'),category:f.get('category'),mode:f.get('mode'),tools,equipment:lib.gear[tools[0]]||x.equipment||'Собственный вес',pics}
    for(const k of ['notes','description','setup','steps'])data[k]=f.get(k)
    await update(key,data,[...put].filter(([k])=>pics.includes(k)))
   })
  }
 }
 browse()
 if(!replace&&initial){await details(initial);stack.at(-1).direct=true}
 if(current&&!initial){
  const input=stack[0].el.querySelector('input')
  query=input.value=current.name.split(' или ')[0].split(' ').slice(0,2).join(' ')
  refresh(true)
 }
}
