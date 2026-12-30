import {allows} from './entitlement.js?v=kgrv-34-test-e2072953e71119f2'
import {plan,need,chooseFree,freeThemes,lock as badge,paused,restoreStyle} from './entitlement.js?v=kgrv-34-test-e2072953e71119f2'
import {apply,freePalette} from './appearance.js?v=kgrv-34-test-e2072953e71119f2'
import {state,media,save,saveMedia,id,download,esc,icon,confirmBox} from './core.js?v=kgrv-34-test-e2072953e71119f2'
import {fillRange} from './controls.js?v=kgrv-34-test-e2072953e71119f2'
import {applyTheme,resolve,paint,baseColors,sections,subsections,overrides,fields,groups,basic,defaultLook,validLook,presets,readTheme,labelOK,contrast} from './themes.js?v=kgrv-34-test-e2072953e71119f2'
import {picker} from './picker.js?v=kgrv-34-test-e2072953e71119f2'
import {toneNames,categories,events,standard,eventRule,validPattern,patterns,supportsVibration,updateVolume,stopSounds,stopPreview,vibrate,play,inspectSound,forgetSound} from './signals.js?v=kgrv-34-test-e2072953e71119f2'

const options=(items,selected)=>Object.entries(items).map(([v,label])=>`<option value="${esc(v)}" ${selected===v?'selected':''}>${esc(label)}</option>`).join('')
const slider=(key,label,value)=>`<label class="volume"><span>${label}</span><output>${value}%</output><input type="range" min="0" max="100" step="1" value="${value}" data-volume="${key}"></label>`
const fold=(title,body,open=false)=>`<details ${open?'open':''}><summary>${title}${icon('down',16)}</summary>${body}</details>`
const playButton=key=>`<button class="audition" aria-label="Прослушать" data-play="${key}">${icon('play',16)}</button>`
const toggle=(key,label)=>`<label class="pref setting">${label}<input type="checkbox" data-enable="${key}" role="switch" ${state.settings[key]?'checked':''}></label>`
const clone=structuredClone

let ready
function stylesheet(){
 return ready??=new Promise((ok,no)=>{
  const link=document.createElement('link')
  link.rel='stylesheet';link.href=new URL('./studio.css?v=kgrv-34-test-e2072953e71119f2',import.meta.url)
  link.onload=ok;link.onerror=()=>{link.remove();ready=null;no(Error())}
  document.head.append(link)
 })
}
export async function openStudio(mode,finished){
 await stylesheet()
 if(document.querySelector('#studio')||!document.querySelector('.preferences'))return
 const colors=mode==='colors',d=document.createElement('dialog'),settings=state.settings
 d.id='studio';d.setAttribute('aria-label',colors?'Внешний вид':'Звуки и уведомления')
 d.innerHTML=`<header><button aria-label="Назад">${icon('back',20)}</button><h2></h2><button data-reset>${colors?'К Original':'Сбросить'}</button></header>
 <div class="studioScroll"><div class="studioPreview" ${colors?'':'hidden'}></div><div class="studioBody"></div></div>
 <div class="advice" role="status" hidden></div>`
 const $=q=>d.querySelector(q),scroll=$('.studioScroll'),body=$('.studioBody'),preview=$('.studioPreview')
 let delay,notice,back,dirty=false,locked=false
 function tell(text){
  const n=$('.advice')
  n.textContent=text;n.hidden=false
  clearTimeout(notice);notice=setTimeout(()=>n.hidden=true,3200)
 }
 function flush(){
  clearTimeout(delay)
  if(dirty){dirty=false;save().catch(()=>{dirty=true;tell('Не удалось сохранить. Проверьте место на устройстве.')})}
 }
 function persist(){
  dirty=true;clearTimeout(delay);delay=setTimeout(flush,260)
 }
 function title(name){$('h2').textContent=name}
 const editor={d,$,body,scroll,preview,persist,tell,title,flush,settings,
  lock:value=>{locked=value;body.inert=value;if(!value)changed()},
  sub:fn=>{back=fn;scroll.scrollTop=0}}
 function exit(){
  if(locked)return
  if(back)return back()
  d.close()
 }
 $('header button').onclick=exit
 d.oncancel=e=>{e.preventDefault();exit()}
 d.onclose=()=>{
  document.removeEventListener('planchange',changed)
  back?.()
  if(!plan().paid)apply()
  if(!colors)stopPreview()
  flush();clearTimeout(notice);d.remove()
  window.removeEventListener('pagehide',flush)
  document.removeEventListener('visibilitychange',flush)
  finished()
 }
 window.addEventListener('pagehide',flush)
 document.addEventListener('visibilitychange',flush)
 document.body.append(d)
 const permitted=()=>colors?allows('themes'):allows('sounds')||allows('custom')
 const premium=permitted()
 const changed=()=>{
  if(!d.open||premium===permitted()||locked)return
  flush();stopPreview();apply()
  d.addEventListener('close',()=>openStudio(mode,finished),{once:true})
  d.close()
 }
 document.addEventListener('planchange',changed)
 const guard=e=>{
  if(premium&&!permitted()&&!e.target.closest('header button:first-child')){
   e.preventDefault();e.stopImmediatePropagation();need(colors?'themes':'sounds')
  }
 }
 for(const type of ['click','input','change','submit'])d.addEventListener(type,guard,true)
 if(premium&&paused())restoreStyle()
 if(!premium)$('[data-reset]').hidden=true
 if(colors&&!premium)basicThemes(editor)
 else if(colors)appearance(editor)
 else sounds(editor)
 d.showModal()
}

function basicThemes({body,$,preview,settings,title,persist}){
 preview.hidden=true
 title('Внешний вид')
 const look=validLook(settings.look)?settings.look:defaultLook()
 const render=()=>{
  body.innerHTML='<div class="collection">'+freeThemes.map(name=>{
   const c=presets[name].colors
   return `<button data-free="${name}" aria-pressed="${name===freePalette()}"><i style="background:linear-gradient(115deg,${c.bg||'#000'} 35%,${c.card||'#1b1b20'} 36% 61%,${c.accent||'#ff692e'} 62%)"></i>${name}</button>`
  }).join('')+'</div><button class="prHint" data-premium>'+badge('themes')+'Все темы и редактор</button>'+
   (look.themes.length?fold('Ваши темы',look.themes.map((item,i)=>'<div class="stack"><b>'+esc(item.name)+'</b><button data-download="'+i+'">Экспорт</button><button class="danger" data-remove="'+i+'">Удалить</button></div>').join('')):'')
  $('[data-premium]').onclick=()=>need('themes')
  for(const b of body.querySelectorAll('[data-free]'))b.onclick=()=>{
   const name=b.dataset.free
   chooseFree(name)
   if(!settings.look||freeThemes.includes(look.selected)&&JSON.stringify(look.current)===JSON.stringify(presets[look.selected])){
    look.selected=name;look.current=clone(presets[name]);settings.look=look;persist()
   }
   apply();render()
  }
  for(const b of body.querySelectorAll('[data-download]'))b.onclick=()=>{
   const item=look.themes[b.dataset.download]
   download('kgrv-theme.json',new Blob([JSON.stringify({format:'kgrv-theme',version:1,...item})],{type:'application/json'}))
  }
  for(const b of body.querySelectorAll('[data-remove]'))b.onclick=async()=>{
   if(!await confirmBox('Удалить тему с устройства?','Удалить'))return
   const item=look.themes.splice(+b.dataset.remove,1)[0]
   if(item.name===look.selected){look.selected=freePalette();look.current=clone(presets[look.selected])}
   settings.look=look;persist();render()
  }
 }
 render()
}

function appearance({d,$,body,preview,persist,tell,title,sub,scroll,settings}){
 const look=validLook(settings.look)?settings.look:defaultLook()
 let zone='global',query='',opened=[],pendingColor,restoreScroll=0,previewAlt=false
 const current=()=>look.current
 const layer=()=>zone==='global'?current().colors:(current().sections[zone]??=overrides(current(),zone))
 const custom=()=>look.themes.find(t=>t.name===look.selected)
 let resolved
 const values=()=>resolved??=resolve(current(),zone)
 const value=k=>values()[k]??fields[k][1]
 function saveLook(){
  settings.look=look
  persist()
 }
 function remember(){
  if(!pendingColor)return
  look.recent=[pendingColor,...look.recent.filter(x=>x!==pendingColor)].slice(0,12)
  pendingColor=null;saveLook()
 }
 function change(key,v){
  current().colors=baseColors(current().colors)
  if(v===undefined)delete layer()[key]
  else layer()[key]=v
  const user=custom()
  if(user)user.theme=current()
  else look.selected=''
  saveLook();display()
 }
 function display(){
  resolved=null
  applyTheme(current())
  const v=resolved=paint(preview,current(),zone)
  const bg=(zone==='sport'?v.gym:(zone==='intelligence')?v.chat:null)||value('bg')
  const card=v.card||'#0d0d0f',fg=value('text'),button=v.button||value('accent'),ink=value('onButton')
  preview.style.setProperty('--demo-bg',bg)
  preview.style.setProperty('--demo-card',card)
  preview.style.setProperty('--demo-fg',fg)
  preview.style.setProperty('--demo-button',button)
  preview.style.setProperty('--demo-ink',ink)
  const worst=Math.min(contrast(fg,bg),contrast(fg,card,bg),contrast(ink,button,card),contrast(value('heading'),bg))
  const warn=$('.contrast')
  warn.hidden=worst>=4.5
  warn.textContent='Низкий контраст · '+worst.toFixed(1)+' к 1. Рекомендуется от 4,5.'
  const selected=$('[data-current]')
  if(selected)selected.textContent=look.selected==='Original'&&Object.keys(v).length?'Изменённая тема':look.selected||'Изменённая тема'
 }
 function sample(){
  preview.innerHTML=`<button class="mock" aria-label="Переключить пример">
   <span><small></small><strong></strong><span class="meter"><i></i></span></span>
   <b></b></button><div class="contrast" hidden></div>`
  function example(){
   const chat=(zone==='intelligence')!==previewAlt
   $('.mock small').textContent=chat?'kgrv intelligence':'Тренировка'
   $('.mock strong').textContent=chat?'План на неделю':'3 × 12 повторов'
   $('.mock b').textContent=chat?'Открыть':'Начать'
  }
  $('.mock').onclick=()=>{previewAlt=!previewAlt;example()}
  example();display()
 }
 function choose(name,t){
  look.current=clone(t);look.selected=name;saveLook();render()
 }
 function add(name,t){
  name=name.trim()
  if(!labelOK(name))return tell('Введите название от 1 до 48 знаков без скобок < и >.')
  if(Object.hasOwn(presets,name)||look.themes.some(x=>x.name===name))return tell('Выберите другое название.')
  if(look.themes.length>=80)return tell('Сохранено 80 тем. Удалите одну перед добавлением.')
  look.themes.push({name,theme:clone(t)})
  choose(name,t)
 }
 function nameForm(rename=false){
  const form=$('.naming')
  form.hidden=false
  const input=form.querySelector('input')
  input.value=rename?look.selected:''
  input.focus()
  form.onsubmit=e=>{
   e.preventDefault()
   if(!rename)return add(input.value,current())
   const name=input.value.trim()
   if(!labelOK(name)||Object.hasOwn(presets,name)||look.themes.some(x=>x!==custom()&&x.name===name))return tell('Проверьте название. Оно должно быть уникальным.')
   custom().name=name;look.selected=name;saveLook();render()
  }
 }
 function edit(k){
  restoreScroll=scroll.scrollTop
  opened=[...body.querySelectorAll('details[open]')].map(e=>e.dataset.group)
  const leave=()=>{remember();render();scroll.scrollTop=restoreScroll}
  title(fields[k][0]);sub(leave)
  body.innerHTML=`<div class="readout"><i></i><strong></strong><span>${sections[zone]??subsections[zone]}</span></div><div class="colorEdit"></div><button class="solid full" data-done>Готово</button>`
  const show=c=>{
   $('.readout i').style.backgroundColor=c
   $('.readout strong').textContent=c.toUpperCase()
  }
  show(value(k))
  picker($('.colorEdit'),value(k),look,c=>{pendingColor=c;change(k,c);show(c)},saveLook,tell)
  $('[data-clear]').onclick=()=>{pendingColor=null;change(k);leave()}
  $('[data-done]').onclick=leave
 }
 function list(){
  const target=$('.tokens')
  const rows=[]
  for(const [name,items] of Object.entries(groups)){
   if(name==='Liquid Glass'&&look.mode<2)continue
   const keys=Object.keys(items).filter(k=>(look.mode||basic.includes(k))&&
    (fields[k][0]+' '+name+' '+k).toLowerCase().includes(query.toLowerCase()))
   if(!keys.length)continue
   const controls=keys.map(k=>{
    const v=value(k)
    if(typeof v==='number')return `<div class="depth">${slider(k,fields[k][0],v)}<button aria-label="Сбросить" data-revert="${k}">↺</button></div>`
    return `<button class="token" data-token="${k}"><i style="--chip:${v}"></i><span>${fields[k][0]}</span><small>${v.toUpperCase()}</small>${icon('right',13)}</button>`
   }).join('')
   rows.push(look.mode?fold(name,controls,query||opened.includes(name)||(!opened.length&&!rows.length)):controls)
  }
  target.innerHTML=rows.join('')||'<p>Ничего не найдено</p>'
  target.querySelectorAll('details').forEach(x=>x.dataset.group=x.querySelector('summary').textContent)
  target.querySelectorAll('[data-volume]').forEach(fillRange)
  target.onclick=e=>{
   const b=e.target.closest('button')
   if(b?.dataset.token)edit(b.dataset.token)
   if(b?.dataset.revert){change(b.dataset.revert);list()}
  }
  target.oninput=e=>{
   const n=e.target
   n.previousElementSibling.textContent=n.value+'%';fillRange(n);change(n.dataset.volume,n.valueAsNumber)
  }
 }
 function render(){
  sub(null);title('Внешний вид')
  const all=[...Object.entries(presets),...look.themes.map(t=>[t.name,t.theme])]
  body.innerHTML=`<div class="subhead"><h3 data-current></h3><button data-create>${icon('plus',15)} Сохранить как</button></div>
   <div class="collection">${all.map(([name,t],i)=>{
    const c=t.colors
    return `<button data-index="${i}" aria-pressed="${look.selected===name}"><i style="background:linear-gradient(115deg,${c.bg||'#000000'} 35%,${c.card||'#1b1b20'} 36% 61%,${c.accent||'#ff692e'} 62%)"></i>${esc(name)}</button>`
   }).join('')}</div>
   <form class="naming" hidden><input aria-label="Название темы" required placeholder="Название темы" maxlength="48"><button class="solid">Сохранить</button></form>
   <div class="commands"><button data-copy-theme>Копия</button><button data-import>Импорт</button><button data-export>Экспорт</button>
    ${custom()?'<button data-rename>Переименовать</button><button data-trash>Удалить</button>':''}</div>
   <input type="file" accept=".json,application/json" hidden>
   <div class="modes">${['Базовый','Расширенный','Профи'].map((name,i)=>`<button aria-pressed="${look.mode===i}" data-mode="${i}">${name}</button>`).join('')}</div>
   ${look.mode===2?`<label>Раздел<select data-zone-select>${options(sections,zone)}<optgroup label="Подразделы">${options(subsections,zone)}</optgroup></select></label>`:''}
   ${look.mode?`<input type="search" aria-label="Поиск по параметрам" placeholder="Поиск по параметрам" value="${esc(query)}">`:''}
   <div class="tokens"></div><p>Цвета сохраняются автоматически. Изменения своей темы обновляют её. Для нового варианта создайте копию.</p>`
  sample();list()
  const strip=$('.collection')
  const chosen=strip.querySelector('[aria-pressed=true]')
  if(chosen)strip.scrollLeft=chosen.offsetLeft-strip.offsetLeft
  strip.onclick=e=>{
   const b=e.target.closest('button')
   if(b)choose(...all[b.dataset.index])
  }
  $('[data-create]').onclick=()=>nameForm()
  $('[data-copy-theme]').onclick=()=>{
   let n=1
   while(look.themes.some(t=>t.name==='Копия '+n))n++
   add('Копия '+n,current())
  }
  if(custom()){
   $('[data-rename]').onclick=()=>nameForm(true)
   $('[data-trash]').onclick=async()=>{
    if(!await confirmBox('Удалить тему «'+look.selected+'»?','Удалить'))return
    look.themes.splice(look.themes.indexOf(custom()),1);choose('Original',presets.Original)
   }
  }
  $('[data-export]').onclick=()=>{
   const data={format:'kgrv-theme',version:1,name:look.selected||'Моя тема',theme:current()}
   download('kgrv-theme.json',new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  }
  const file=$('input[type=file]')
  $('[data-import]').onclick=()=>file.click()
  file.onchange=async()=>{
   try{
    const f=file.files[0];if(!f)return
    if(f.size>32768)throw Error()
    const {name,theme}=readTheme(await f.text())
    if(!d.open||!need('themes'))return
    if(!file.isConnected)return
    let label=name,n=1
    while(Object.hasOwn(presets,label)||look.themes.some(t=>t.name===label))label=name.slice(0,40)+' '+n++
    add(label,theme)
   }catch{tell('Тема отклонена. Проверьте формат и значения цветов.')}
   file.value=''
  }
  $('.modes').onclick=e=>{
   if(!e.target.dataset.mode)return
   look.mode=+e.target.dataset.mode;zone='global';query='';opened=[];saveLook();render()
  }
  if(look.mode===2)$('[data-zone-select]').onchange=e=>{zone=e.target.value;sample();list()}
  if(look.mode)$('input[type=search]').oninput=e=>{query=e.target.value.trim();list()}
 }
 $('[data-reset]').onclick=()=>{pendingColor=null;zone='global';query='';choose('Original',presets.Original)}
 render()
}

function sounds({$,body,persist,tell,title,lock,settings,scroll,flush}){
 let audio=settings.audio||standard()
 const supports=supportsVibration()
 const vibrationNames=Object.fromEntries(Object.entries(patterns).map(([k,v])=>[k,v[0]]))
 const rule=key=>eventRule(key,audio)
 const saveAudio=()=>{settings.audio=audio;persist()}
 const voices=()=>({off:'Без звука',alert:'Стандартный',...Object.fromEntries(toneNames.map(n=>[n,n])),...Object.fromEntries(audio.files.map(f=>[f.id,f.name]))})
 function eventControls(k){
  const r=rule(k)
  return `<details data-event="${k}"><summary><span>${events[k][0]}</span><small>${esc(voices()[r.sound])}</small>${icon('down',15)}</summary>
   <div class="voice"><select aria-label="Сигнал">${options(voices(),r.sound)}</select>${playButton(k)}</div>
   ${slider(k,'Громкость события',r.volume)}
   ${supports?`<label>Вибрация<select data-vib>${options(vibrationNames,r.vibration)}</select></label>
    <label class="pattern" ${r.vibration==='custom'?'':'hidden'}>Вибрации и паузы в мс · до 9 чисел, 10–1000 каждое, всего до 3 с
    <input maxlength="55" value="${r.pattern.join(', ')}"></label>`:''}</details>`
 }
 function render(){
  if(!allows('sounds')&&!allows('custom')){
   title('Звуки')
   body.innerHTML='<div class="master">'+toggle('sound','Звуки приложения')+slider('master','Общая громкость',audio.master)+(supports?toggle('vibrate','Вибрация'):'')+'<button class="btn full" data-tone="alert">Стандартный сигнал</button></div>'+
    '<button class="prHint" data-premium>'+badge('sounds')+'Коллекция и свои звуки</button>'+
    (audio.files.length?fold('Ваши файлы',audio.files.map(f=>'<section class="localTone" data-file="'+f.id+'"><b>'+esc(f.name)+'</b><button data-download>Экспорт</button><button class="delete">Удалить звук</button></section>').join('')):'')
   $('[data-premium]').onclick=()=>need('sounds')
   fillRange($('[data-volume]'))
   for(const b of body.querySelectorAll('[data-download]'))b.onclick=async()=>{
    const blob=await media(b.closest('.localTone').dataset.file)
    if(blob)download('kgrv-sound.'+({'audio/mpeg':'mp3','audio/wav':'wav','audio/mp4':'m4a','audio/ogg':'ogg'}[blob.type]||'audio'),blob)
   }
   return
  }
  const open=[...body.querySelectorAll('details[open]')].map(e=>e.dataset.event||e.firstElementChild.textContent)
  const top=scroll.scrollTop
  title('Звуки и уведомления')
  body.innerHTML=`<div class="master">${toggle('sound','Звуки приложения')+slider('master','Общая громкость',audio.master)}
   ${supports?toggle('vibrate','Вибрация'):'<p>В этом браузере вибрация недоступна.</p>'}</div>
   <p>Сигналы работают в приложении. При блокировке экрана или в фоне браузер может приостановить звук и вибрацию.</p>
   ${fold('Громкость по разделам',Object.entries(categories).map(([k,v])=>slider(k,v,audio[k])).join(''))}
   ${fold('Коллекция звуков',`<div class="toneList">${['alert',...toneNames].map(k=>`<button data-tone="${k}">${icon('play',14)}${voices()[k]}</button>`).join('')}</div>`)}
   ${fold('Мои звуки',`<p>MP3, WAV, OGG, M4A · до 2 МБ и 10 секунд, до 16 файлов. Поддержка зависит от браузера. Файлы остаются на устройстве.</p>
    <button class="solid full" data-add>${icon('plus',16)} Добавить звук</button>
    <input type="file" accept=".wav,.mp3,.ogg,.m4a" hidden>
    ${audio.files.map(f=>`<section class="localTone" data-file="${f.id}">
     <div class="voice"><input maxlength="48" aria-label="Название звука" value="${esc(f.name)}">${playButton(f.id)}</div>
     ${slider(f.id,'Громкость файла',f.volume)}<button class="delete">Удалить звук</button></section>`).join('')}`)}
   <h3 class="eventsTitle">События</h3>
   ${Object.entries(categories).map(([key,label])=>`<h4>${label}</h4>${Object.keys(events).filter(k=>events[k][1]===key).map(eventControls).join('')}`).join('')}`
  for(const node of body.querySelectorAll('details')){
   if(open.includes(node.dataset.event||node.firstElementChild.textContent))node.open=true
  }
  body.querySelectorAll('input[type=range]').forEach(fillRange)
  scroll.scrollTop=top
  const upload=$('input[type=file]')
  $('[data-add]').onclick=()=>upload.click()
  upload.onchange=async()=>{
   const file=upload.files[0];upload.value=''
   if(!file)return
   if(audio.files.length>=16)return tell('Сначала удалите один из 16 звуков.')
   const ext=file.name.split('.').pop().toLowerCase()
   if(!['mp3','wav','ogg','m4a'].includes(ext))return tell('Выберите MP3, WAV, OGG или M4A.')
   lock(true)
   try{
    const {blob}=await inspectSound(file,ext)
    if(!d.open||!need('custom'))return
    const name=file.name.replace(/\.[^.]+$/,'').slice(0,48).trim()
    const f={id:'audio_'+id(),volume:100,name:labelOK(name)?name:'Мой звук'}
    flush()
    const before=settings.audio
    settings.audio={...audio,files:[...audio.files,f]}
    try{await saveMedia({put:[[f.id,blob]]})}catch{settings.audio=before;throw Error('Не удалось сохранить звук. Проверьте свободное место.')}
    audio=settings.audio
    render();tell('Звук добавлен. Выберите его в нужном событии.')
   }catch(e){tell(e.message)}
   finally{lock(false)}
  }
 }
 body.oninput=e=>{
  const n=e.target,k=n.dataset.volume
  if(!k)return
  n.previousElementSibling.textContent=n.value+'%';fillRange(n)
  const v=n.valueAsNumber
  if(Object.hasOwn(events,k))audio.events[k]={...rule(k),volume:v}
  else if(k.startsWith('audio_'))audio.files.find(f=>f.id===k).volume=v
  else audio[k]=v
  saveAudio();updateVolume()
 }
 body.onchange=e=>{
  const n=e.target,key=n.dataset.enable,row=n.closest('[data-event]')
  if(key){
   settings[key]=n.checked;updateVolume();persist()
   if(key==='vibrate'&&!n.checked)navigator.vibrate?.(0)
  }else if(row&&n.tagName==='SELECT'){
   const k=row.dataset.event
   if(!n.hasAttribute('data-vib')&&n.value!=='off'&&n.value!=='alert'&&!need(n.value.startsWith('audio_')?'custom':'sounds')){render();return}
   const r=audio.events[k]={...rule(k),[n.hasAttribute('data-vib')?'vibration':'sound']:n.value}
   row.querySelector('summary small').textContent=voices()[r.sound]
   if(supports)row.querySelector('.pattern').hidden=r.vibration!=='custom'
   saveAudio()
  }else if(n.closest('.pattern')){
   const k=row.dataset.event,pattern=n.value.trim().split(/[ ,;]+/).map(Number)
   if(!validPattern(pattern)){n.value=rule(k).pattern.join(', ');return tell('Проверьте длительность вибраций и пауз.')}
   audio.events[k]={...rule(k),pattern}
   saveAudio()
  }else if(n.matches('.localTone input:not([type=range])')){
   const f=audio.files.find(f=>f.id===n.closest('.localTone').dataset.file)
   if(!labelOK(n.value)){n.value=f.name;return tell('Проверьте название файла.')}
   f.name=n.value.trim();saveAudio()
   for(const option of body.querySelectorAll('option[value="'+f.id+'"]'))option.textContent=f.name
   for(const item of body.querySelectorAll('[data-event]'))if(rule(item.dataset.event).sound===f.id)item.querySelector('summary small').textContent=f.name
  }
 }
 body.onclick=async e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.classList.contains('delete')){
   const key=b.closest('.localTone').dataset.file
   if(!await confirmBox('Удалить звук с устройства? Для связанных событий звук будет выключен.','Удалить'))return
   lock(true);flush();forgetSound(key)
   const next=clone(audio)
   next.files=next.files.filter(f=>f.id!==key)
   for(const item of Object.values(next.events))if(item.sound===key)item.sound='off'
   settings.audio=next
   try{await saveMedia({del:[key]});audio=next;render()}
   catch{settings.audio=audio;tell('Не удалось удалить звук.')}
   finally{lock(false)}
   return
  }
  const k=b.dataset.play||b.dataset.tone
  if(!k)return
  const event=Object.hasOwn(events,k)?k:null
  const buzz=event&&vibrate(rule(event))
  try{
   const played=await play(event?rule(event).sound:k,event,true)
   if(!played&&!buzz)tell('Сигнал выключен. Проверьте назначение и громкость.')
  }catch{tell('Звук не воспроизведён. Проверьте поддержку формата и разрешения браузера.')}
 }
 $('[data-reset]').onclick=()=>{
  if(body.inert)return
  stopSounds()
  settings.sound=settings.vibrate=true
  audio={...standard(),files:audio.files.map(f=>({...f,volume:100}))}
  saveAudio();updateVolume();render();tell('Настройки восстановлены. Мои звуки сохранены.')
 }
 render()
}
