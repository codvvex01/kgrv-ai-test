import {allows} from './entitlement.js?v=kgrv-34-test-fd620341e62ba0a6'
import {plan as accessPlan,need,lock,requirePlan} from './entitlement.js?v=kgrv-34-test-fd620341e62ba0a6'
import {today,go,esc,icon,sheet,media,id,toast,download,closeSheet} from './core.js?v=kgrv-34-test-fd620341e62ba0a6'
import {add} from './calendar.js?v=kgrv-34-test-fd620341e62ba0a6'
import {button,actions,form,number,when,now,rows,data,fmt,dec,field,select,toggle,put,notify,guard,stamped,change,upsert,dateBar,dayView,requireValue as check,isDate,isTime,busyDay,text} from './daily.js?v=kgrv-34-test-fd620341e62ba0a6'
import {keys,nutrients,sources,units,bases,macros,portion,recipe,totals,validFood} from './nutrition.js?v=kgrv-34-test-fd620341e62ba0a6'

const inputName=(value='')=>field('name','Название',value,'text','required maxlength="120"')
const group=g=>select('group','Приём пищи',[...new Set([...data().groups,...(g?[g]:[])])],g)
const note=n=>field('note','Заметка',n,'text','maxlength="1200"')
const amounts=(x={})=>`<div class="grid2">${dec('amount','Масса или объём',x.amount??100)}${select('unit','Единица',units,x.unit)}${select('basis','Данные',bases,x.basis)}${dec('count','Порций',x.count??1)}</div>
 <div class="grid2">${dec('kcal','Энергия',x.input?.kcal)}${select('energy','Единица энергии',['ккал','кДж'],x.energy)}</div>
 <div class="gNumbers">${keys.slice(1).map(k=>dec(k,nutrients[k]+' · г',x.input?.[k])).join('')}</div>`
const result=x=>`<strong>${fmt(x.kcal)} ккал</strong><p class="muted small">${macros(x)}</p>`
const valid=r=>{check(validFood(r));return r}
const addTemplate=(d,r)=>upsert(d,stamped('template',{...r,images:[]}))
async function record(r,old,saveAs,files=[]){
 if(saveAs||r.kind==='template')requirePlan(r.items?'recipes':'saved')
 if(!old&&r.items)requirePlan(r.source===sources[2]?'vision':'recipes')
 valid(r)
 await put(r,old,files,saveAs?d=>addTemplate(d,r):null)
}
function watch(f,calc,estimate=false){
 const out=f.querySelector('output')
 const run=()=>{try{
  const v=calc(Object.fromEntries(new FormData(f)))
  const basis=f.elements.portionG?.value?'Съедено':v.items?.length===1&&v.items[0].basis===bases[0]&&v.yieldG===100?'На 100 г':'Всё блюдо'
  out.innerHTML=(estimate?`<p class="small muted">${basis} · ${fmt(v.amount)} г</p>≈ `:'')+result(v)
 }catch{out.textContent='Уточните количество и пищевую ценность'}}
 f.addEventListener('input',run);run()
}
function water(date,old){
 const f=form('Вода',when(date,old?.time||busyDay(date))+dec('ml','Объём, мл',old?.ml)+
 '<div class="gStrip">'+data().quick.map(n=>button('ml',n+' мл')).join('')+'</div>',
 v=>put(valid(stamped('water',{date:v.date,time:v.time,ml:number(v.ml,10000,1)},old)),old),old)
 f.querySelectorAll('[data-g=ml]').forEach((b,i)=>b.onclick=()=>f.elements.ml.value=data().quick[i])
}
function guardSaving(f,template,key='saved'){
 const box=f.elements.saveAs
 if(box)box.onchange=()=>{if(box.checked&&!need(key))box.checked=false}
 if(template&&!allows(key)){
  for(const n of f.elements)if(n.dataset.g!=='delete')n.disabled=true
  const submit=f.querySelector('[type=submit]')
  submit.disabled=false;submit.type='button';submit.textContent='Изменить с Premium';submit.onclick=()=>need(key)
 }
}
function manual(date,x={},old){
 if(!old&&x.id&&!need(x.items?'recipes':'saved'))return
 if(x.items)return composition(date,x,old)
 const template=old?.kind==='template'
 const f=form(template?'Изменить продукт':old?'Изменить запись':'Записать еду',when(date,old?.time||busyDay(date))+group(x.group)+inputName(x.name)+amounts(x)+
 select('source','Источник',sources,x.source)+note(x.note)+(template?'':toggle('saveAs','Сохранить продукт'+lock('recipes')))+'<output class="panel"></output>',
 v=>record(stamped(template?'template':'meal',{...portion(v),date:v.date,time:v.time,group:v.group,source:v.source,note:v.note,images:old?.images||[]},old),old,v.saveAs),old,template?'Сохранить продукт':'Записать')
 guardSaving(f,template)
 watch(f,portion)
 if(old){
  f.insertAdjacentHTML('beforeend',button('copy','Копировать на другую дату'))
  actions(f,{copy:()=>manual(today(),x)})
 }
}
export function zoomDish(container){
 container.onclick=e=>{
  const original=e.target.closest('.dishZoom')?.querySelector('img')
  if(!original)return
  const d=document.createElement('dialog')
  d.className='dishViewer'
  d.ariaLabel='Просмотр фото'
  d.innerHTML=`<form method="dialog"><button class="circle" aria-label="Закрыть фото">${icon('x')}</button></form><div><button type="button" aria-label="Изменить масштаб"></button></div>`
  const zoom=d.querySelector('div button')
  zoom.append(original.cloneNode())
  zoom.onclick=()=>zoom.classList.toggle('magnify')
  d.onclose=()=>d.remove()
  container.append(d)
  d.showModal()
 }
}
function part(x={}){
 const row=document.createElement('fieldset')
 row.className='stack'
 row.innerHTML=inputName(x.name)+amounts(x)+(x.assumptions?'<p class="small muted">'+esc(x.assumptions)+'</p>':'')+
 toggle('scale','Пересчитывать БЖУ и энергию при изменении массы')+button('remove','Убрать ингредиент','danger')
 const get=k=>row.querySelector('[name="'+k+'"]')
 const value=k=>Number(get(k).value.replace(',','.'))
 let base
 function snapshot(){base={mass:value('amount'),inputs:keys.map(k=>get(k).value?value(k):null)}}
 snapshot()
 for(const k of [...keys,'scale','basis'])get(k).oninput=snapshot
 get('amount').oninput=()=>{
  const n=value('amount')
  if(!get('scale').checked||get('basis').value!==bases[1]||!base.mass){if(n>0)snapshot();return}
  if(n>0)keys.forEach((k,i)=>{if(base.inputs[i]!=null)get(k).value=String(+(base.inputs[i]*n/base.mass).toFixed(6))})
 }
 row.querySelector('button').onclick=()=>{const f=row.closest('form');row.remove();f.dispatchEvent(new Event('input'))}
 return row
}
export function composition(date,x={},old,images=[],back,remember){
 if(!old&&!need(x.source===sources[2]?'vision':'recipes'))return
 const estimate=x.source===sources[2],urls=[]
 const title=estimate?'Оценка по фотографии':'Свой рецепт'
 const previews=images.map(blob=>{const url=URL.createObjectURL(blob);urls.push(url);return `<button type="button" class="dishZoom" aria-label="Увеличить фото"><img src="${url}" alt="Блюдо">${icon("expand",18)}</button>`}).join('')
 const serving=`<div class="grid2">${dec('yieldG',estimate?'Масса блюда или упаковки, г':'Выход, г',x.yieldG,true)}${dec('portionG',estimate?'Съедено, г':'В тарелке, г',x.amount,!estimate)}</div>`
 const body=`<div class="mealReview"><div class="dishes">${previews}</div><div class="stack"><div class="dishName">${inputName(x.name)}</div>
 <output class="panel" aria-live="polite"></output>
 ${estimate?serving+'<p class="muted small">Укажите съеденную часть. Если масса блюда не задана, используется сумма масс ингредиентов. Проверьте значения по этикетке.</p>':''}</div></div>
 ${x.info?'<details><summary>Как получена оценка</summary><p class="small muted">'+esc(x.info)+'</p></details>':''}
 ${when(x.chosenDate||date,old?.time||x.chosenTime||busyDay(date))}${group(x.group)}
 <section class="stack parts"></section>${button('more','+ Ингредиент')}
 ${estimate?'':'<p class="small muted">Укажите выход и часть блюда в граммах для пропорционального расчёта. Пустые поля означают всё блюдо. В составе указывайте массу в граммах.</p>'+serving}
 ${note(x.note)}${old?.kind==='template'?'':toggle('saveAs','Сохранить как рецепт'+lock('recipes'))}
 ${images.length?toggle('keep','Сохранить фото на устройстве'):''}${back?button('back','Назад к фотографиям'):''}`
 function calc(){
  const parts=[...f.querySelectorAll('fieldset')].map(r=>portion(Object.fromEntries([...r.querySelectorAll('[name]')].map(n=>[n.name,n.value]))))
  check(parts.length&&parts.length<=30&&parts.every(r=>r.unit==='г'),'Добавьте от 1 до 30 ингредиентов в граммах')
  // A package size correction must not dilute values printed per 100 g.
  if(estimate&&parts.length===1&&parts[0].basis===bases[0]&&f.elements.yieldG.value){
   const item=parts[0]
   parts[0]=portion({...item,...item.input,amount:f.elements.yieldG.value,count:1})
  }
  const weight=f.elements.yieldG.value||parts.reduce((a,r)=>a+r.amount*r.count,0)
  const value=recipe(parts,weight,f.elements.portionG.value||weight)
  if(estimate&&!(parts.length===1&&parts[0].basis===bases[0]&&!f.elements.yieldG.value))check(value.amount<=value.yieldG,'Съеденная часть больше указанной массы. Уточните массу блюда.')
  return value
 }
 const f=form(title,body,async v=>{
  if(estimate)check(v.portionG.trim(),'Укажите съеденную массу в граммах')
  const files=v.keep?images.map(b=>['meal-'+id(),b]):[]
  const row=stamped(old?.kind==='template'?'template':'meal',{...calc(),name:f.querySelector('.dishName input').value.trim(),date:v.date,time:v.time,group:v.group,note:v.note,source:x.source||sources[0],images:old?.images||files.map(([key])=>key)},old)
  await record(row,old,v.saveAs,files)
  back?.(true)
 },old,old?.kind==='template'?'Сохранить рецепт':estimate?'Записать в дневник':'Записать',()=>urls.forEach(u=>URL.revokeObjectURL(u)))
 zoomDish(f.querySelector('.dishes'))
 const parts=f.querySelector('.parts')
 for(const item of x.items||[{}])parts.append(part(item))
 for(const k of old?.images||[])media(k).then(blob=>{
  if(!blob||!f.isConnected)return
  const i=new Image();i.src=URL.createObjectURL(blob);urls.push(i.src);i.alt='Блюдо';const button=document.createElement('button');button.type='button';button.className='dishZoom';button.ariaLabel='Увеличить фото';button.append(i);f.querySelector('.dishes').append(button)
 })
 actions(f,{more:()=>{if(parts.children.length<30)parts.append(part());f.dispatchEvent(new Event('input'))},back:()=>back(false)})
 if(old){
  f.insertAdjacentHTML('beforeend',button('copy','Копировать на другую дату'))
  actions(f,{copy:()=>composition(today(),x)})
 }
 if(remember)f.addEventListener('input',()=>{
  const v=Object.fromEntries(new FormData(f))
  const items=[...parts.children].map(r=>{
   const item=Object.fromEntries([...r.querySelectorAll('[name]')].map(n=>[n.name,n.value]))
   return {...item,input:{...item},assumptions:r.querySelector('p')?.textContent}
  })
  remember({...x,items,chosenTime:v.time,chosenDate:v.date,name:f.querySelector('.dishName input').value,amount:v.portionG,yieldG:v.yieldG,note:v.note,group:v.group})
 })
 watch(f,calc,estimate)
 guardSaving(f,old?.kind==='template','recipes')
}
function library(date){
 if(!allows('saved')&&!allows('recipes')&&!rows('template').length&&!need('recipes'))return
 const el=sheet('<h2>Продукты и рецепты</h2><section class="stack">'+button('recipe','+ Свой рецепт')+'<input type="search" placeholder="Поиск по названию" aria-label="Поиск продуктов"><div class="matches"></div></section>')
 actions(el,{recipe:()=>composition(date)})
 const search=el.querySelector('input'),out=el.querySelector('.matches')
 function draw(limit=30){
  const found=[...rows('template'),...rows('meal').reverse()].filter(x=>x.name.toLowerCase().includes(search.value.trim().toLowerCase()))
  out.innerHTML=found.slice(0,limit).map((x,i)=>`<div class="line between"><button data-use="${i}" class="grow">${esc(x.name)}<br><small class="muted">${x.kind==='meal'?'Недавнее':x.items?'Рецепт':'Продукт'} · ${fmt(x.kcal)} ккал</small></button>${x.kind==='template'?button('edit','Изменить','accentLink'):''}</div>`).join('')||'<p class="empty">Сохраните продукт при записи еды</p>'
  if(found.length>limit){out.insertAdjacentHTML('beforeend',button('more','Ещё'));actions(out,{more:()=>draw(limit+30)})}
  out.querySelectorAll('[data-use]').forEach(b=>{
   const x=found[b.dataset.use]
   b.onclick=()=>need(x.items?'recipes':'saved')&&manual(date,x)
   if(b.nextElementSibling)b.nextElementSibling.onclick=()=>manual(x.date,x,x)
  })
 }
 search.oninput=()=>draw();draw()
}
function copyMeal(records){
 if(!need('saved'))return
 form('Копировать приём пищи',field('date','На дату',today(),'date','required')+group(records[0].group)+
 '<p class="small muted">'+records.map(r=>esc(r.name)).join(' · ')+' · без снимков</p>',
 async v=>{
  check(isDate(v.date))
  const copies=records.map(r=>valid(stamped('meal',{...r,images:[],date:v.date,group:v.group})))
  if(!need('saved'))return
  const rev=await change(d=>copies.forEach(row=>upsert(d,row)))
  closeSheet()
  notify('Скопировано · '+copies.length,()=>change(d=>{d.rows=d.rows.filter(r=>!copies.some(c=>c.id===r.id))},rev))
 },null,'Копировать')
}
function options(){
 const f=form('Параметры питания',toggle('water','Учитывать воду',data().water)+
 field('quick','Быстрые объёмы в мл через пробел',data().quick.join(' '))+
 '<h3>Группы еды</h3><section class="stack groups"></section>'+button('newGroup','Добавить группу')+
 '<p class="small muted">Изменения названий применяются к новым записям. Старая история сохранится.</p>',
 async v=>{
  const groups=[...f.querySelectorAll('[name=group]')].map(n=>n.value.trim()).filter(Boolean)
  const quick=v.quick.trim().split(/\s+/).map(n=>number(n,10000,1))
  check(groups.length&&groups.length<=20&&groups.every(g=>text(g,40))&&new Set(groups).size===groups.length&&quick.length<=6)
  await change(d=>Object.assign(d,{groups,quick,water:!!v.water}));closeSheet()
 },null,'Сохранить')
 const append=g=>f.querySelector('.groups').insertAdjacentHTML('beforeend',field('group','Название',g,'text','maxlength="40"'))
 data().groups.forEach(append);actions(f,{newGroup:()=>append('')})
}
function entry(r,i){
 const water=r.kind==='water'
 return `<button class="line between full" data-entry="${i}"><span class="grow">${esc(water?'Вода':r.name)}<small class="muted">${r.time} · ${water?'мл':fmt(r.amount*r.count)+' '+r.unit+' · '+esc(r.source)}</small></span><strong>${water?fmt(r.ml)+' мл':(r.source===sources[2]?'≈ ':'')+fmt(r.kcal)+' ккал'}</strong></button>`
}
export function food(host,view){
 return dayView(host,view,(d,v)=>{
  const meals=rows('meal',d),drinks=rows('water',d),all=[...meals,...drinks].sort((a,b)=>a.time.localeCompare(b.time))
  const sum=totals(meals)
  const groups=[...new Set([...data().groups,...meals.map(x=>x.group)])]
  host.innerHTML=`<section class="gen"><header class="between"><h1>Питание</h1>${button('settings',icon('settings')+'<span class="sr">Параметры питания</span>','circle')}</header>${dateBar(d)}
  <article class="panel stack intake"><span class="eyebrow">Записано за день</span>
  ${meals.length?`<div class="big">${fmt(sum.kcal)} <small>ккал</small></div><div class="gNumbers">${keys.slice(1).map(k=>`<div><span class="gLabel">${nutrients[k]}</span><b>${fmt(sum[k])} г</b></div>`).join('')}</div>`:'<h2>Нет данных</h2>'}
  ${data().water?button('water','Вода · '+(drinks.length?fmt(drinks.reduce((a,r)=>a+r.ml,0))+' мл':'добавить')+' ＋','btn full'):''}</article>
  <div class="grid2">${button('meal','Добавить вручную','btn primary')+button('photo',icon('camera',18)+' Анализ фото'+lock('vision'))}</div>
  <div class="between">${button('library','Продукты и рецепты'+lock('recipes'),'accentLink')+button('stats','Статистика','accentLink')}</div>
  <div>${groups.map(g=>`<section class="mealGroup"><div class="between"><h3>${esc(g)}</h3>${meals.some(x=>x.group===g)?button('copyGroup','Копировать','accentLink'):''}${button('group','＋','circle')}</div>${all.map((r,i)=>r.group===g?entry(r,i):'').join('')}</section>`).join('')}
  ${data().water?all.map((r,i)=>r.kind==='water'?entry(r,i):'').join(''):''}</div></section>`
  const map={settings:options,water:()=>water(d),meal:()=>manual(d),photo:async()=> (await import('./vision.js?v=kgrv-34-test-fd620341e62ba0a6')).analyze(d),library:()=>library(d),stats:()=>go(7,{date:d})}
  actions(host,map)
  host.querySelectorAll('[data-g=group]').forEach((b,i)=>{b.ariaLabel='Добавить · '+groups[i];b.onclick=()=>manual(d,{group:groups[i]})})
  host.querySelectorAll('[data-g=copyGroup]').forEach(b=>b.onclick=()=>copyMeal(meals.filter(r=>r.group===b.parentNode.querySelector('h3').textContent)))
  host.querySelectorAll('[data-entry]').forEach(b=>b.onclick=()=>{const r=all[b.dataset.entry];r.kind==='water'?water(d,r):manual(d,r,r)})
  if(v?.action&&Object.hasOwn(map,v.action))map[v.action]()
 })
}
