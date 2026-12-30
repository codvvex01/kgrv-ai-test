import {safeTree,validateDaily} from './validation.js?v=kgrv-34-test-85b3a63909773fac'
import {validLook} from './themes.js?v=kgrv-34-test-85b3a63909773fac'
import {validAudio,inspectSound,fileLimit} from './signals.js?v=kgrv-34-test-85b3a63909773fac'
import {state,fresh,media,replaceAll,snapshot,today,download,toast,sheet,closeSheet,confirmBox} from './core.js?v=kgrv-34-test-85b3a63909773fac'
import {validProgram,validExercise} from './editor.js?v=kgrv-34-test-85b3a63909773fac'
const lists=['programs','history','custom','moves','measurements','photos','metrics']
const str=x=>typeof x==='string',num=x=>Number.isFinite(x)&&x>=0
const date=x=>str(x)&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x
const uid=x=>str(x)&&/^[a-zA-Z0-9_-]+$/.test(x)
function check(v){if(!v)throw Error('Повреждены данные или формат файла не поддерживается')}
const session=x=>str(x.name)&&uid(x.id)&&date(x.date)&&num(x.started)&&num(x.duration)&&Array.isArray(x.exercises)&&x.exercises.every(validExercise)
function validate(v){
 validateDaily(v.daily)
 check(v.schema===1&&date(v.created)&&str(v.profile.name)&&(!v.profile.avatar||uid(v.profile.avatar)))
 for(const k of lists){
  const a=v[k]
  check(Array.isArray(a)&&a.every(x=>uid(x.id))&&new Set(a.map(x=>x.id)).size===a.length)
 }
 check(v.programs.every(validProgram)&&v.history.every(session)&&(!v.session||(session(v.session)&&num(v.session.pauseMs)&&num(v.session.pausedAt))))
 check(v.custom.every(e=>str(e.name)&&str(e.muscle)&&str(e.equipment)&&['weight','body','extra','time','distance','assist','timeWeight','distanceWeight'].includes(e.mode)&&
  ['pics','tools','primary','secondary'].every(k=>e[k]===undefined||Array.isArray(e[k])&&e[k].every(uid))&&
  ['steps','setup','description','notes','category','motion'].every(k=>e[k]===undefined||str(e[k]))))
 const lib=v.exerciseLibrary
 if(lib?.links!==undefined)check(Array.isArray(lib.links)&&lib.links.every(x=>str(x.ref)&&str(x.signature)&&uid(x.to)))
 check(!lib||lib.version===1&&typeof lib.grid==='boolean'&&[lib.stars,lib.views].every(a=>Array.isArray(a)&&a.every(uid)))
 check(v.metrics.every(m=>str(m.name)&&str(m.unit)))
 check(v.moves.every(m=>date(m.from)&&date(m.to)&&uid(m.day)))
 check(v.measurements.every(m=>date(m.date)&&str(m.note)&&m.values&&Object.values(m.values).every(Number.isFinite)))
 check(v.photos.every(p=>date(p.date)&&str(p.note)&&str(p.angle)&&p.thumb===p.id+'-small'))
 const s=v.settings
 if(Object.hasOwn(s,'look'))check(validLook(s.look))
 if(Object.hasOwn(s,'audio'))check(validAudio(s.audio))
 check(['кг','фунт'].includes(s.unit)&&['auto','high','balanced','low'].includes(s.quality)&&num(s.step)&&s.step>0&&num(s.font)&&s.font>=14&&s.font<=21)
 check(['sound','vibrate','autoRest','autofill','warmup'].every(k=>typeof s[k]==='boolean'))
 check([s.glass,s.opacity,s.motion].every(x=>num(x)&&x<=1))
 check(!v.rest||[v.rest.end,v.rest.total,v.rest.left].every(num))
 check(num(v.watch.start)&&num(v.watch.elapsed)&&v.watch.laps.every(num))
 check(num(v.plates.target)&&num(v.plates.bar)&&v.plates.stock.every(([a,b])=>num(a)&&num(b)&&Number.isInteger(b)))
 check(!v.activeId||v.programs.some(p=>p.id===v.activeId))
}
const audioKeys=v=>(v.settings.audio?.files||[]).map(f=>f.id)
const keys=v=>[...v.custom.flatMap(x=>x.pics||[]),...audioKeys(v),...(v.daily?.rows||[]).flatMap(r=>r.images||[]),v.profile.avatar,...v.photos.flatMap(p=>[p.id,p.thumb])].filter(Boolean)
async function codec(data){
 if(typeof Worker==='undefined')return (await import('./backup-codec.js?v=kgrv-34-test-85b3a63909773fac')).archive(data)
 const worker=new Worker(new URL('./backup-codec.js?v=kgrv-34-test-85b3a63909773fac',import.meta.url),{type:'module'})
 let timer
 try{
  return await new Promise((ok,no)=>{
   timer=setTimeout(()=>no(Error('Обработка копии заняла слишком много времени')),90000)
   worker.onmessage=({data})=>data.invalid?no(Error('Повреждённая резервная копия')):ok(data.result)
   worker.onerror=worker.onmessageerror=()=>no(Error('Не удалось обработать копию'))
   worker.postMessage(data)
  })
 }finally{clearTimeout(timer);worker.terminate()}
}
function encode(blob){
 return new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(blob)})
}
async function decode(url){
 check(str(url)&&url.startsWith('data:image/jpeg;base64,'))
 const b=new Blob([Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'})
 const img=new Image(),src=URL.createObjectURL(b)
 try{img.src=src;await img.decode()}finally{URL.revokeObjectURL(src)}
 return b
}
export async function exportBackup(full){
 try{
  const data=structuredClone(state),files=[]
  if(!full){data.profile.avatar=null;data.photos=[];for(const x of data.custom)delete x.pics}
  if(data.daily){
   data.daily.operations=[]
   if(!full)for(const r of data.daily.rows)delete r.images
  }
  validate(data)
  for(const k of keys(data)){const b=await media(k);check(b);files.push([k,await encode(b)])}
  const payload={version:2,format:'KGRV_AI_TEST',schemaVersion:3,manifest:{records:data.daily?.rows.length||0,media:files.length,created:today()},full,data,files}
  download('kgrv-'+today()+(full?'-full':'')+'.json',await codec({payload}))
 }catch(e){toast('Не удалось создать копию. Проверьте данные и доступную память.')}
}
export async function inspect(text){
 check(text.length<=150*1024*1024)
 const payload=await codec({text})
 safeTree(payload)
 check((payload?.version===1||payload?.version===2&&payload.schemaVersion===3&&payload.manifest?.records===(payload.data.daily?.rows.length||0)&&payload.manifest?.media===payload.files.length)&&payload.format==='KGRV_AI_TEST')
 const {data,files}=payload;validate(data);data.daily??=null;data.exerciseLibrary??=null
 const needed=keys(data),put=[]
 check(new Set(needed).size===needed.length&&files.length===needed.length)
 const images=new Map(files)
 for(const key of needed){
  const url=images.get(key)
  if(audioKeys(data).includes(key)){
   check(str(url)&&url.length<fileLimit*1.34+64&&/^data:audio\/(mpeg|mp4|ogg|wav);base64,/.test(url))
   const file=new Blob([Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0))])
   const {blob}=await inspectSound(file)
   put.push([key,blob])
  }else put.push([key,await decode(url)])
 }
 return {data,put}
}
function merge(data,put){
 const next=structuredClone(state)
 for(const k of lists){
  const ids=new Set(next[k].map(x=>x.id))
  for(const row of data[k]){
   if(ids.has(row.id)||k==='history'&&row.id===next.session?.id)continue
   if(k==='moves'&&next.moves.some(m=>m.day===row.day&&m.from===row.from))continue
   next[k].push(row)
  }
 }
 if(!next.session&&data.session&&!next.history.some(h=>h.id===data.session.id))next.session=data.session
 if(data.daily){
  if(!next.daily)next.daily=data.daily
  else{
   const ids=new Set(next.daily.rows.map(r=>r.id))
   const days=new Set(next.daily.rows.filter(r=>r.kind==='health').map(r=>r.date))
   const known=new Set(keys(next))
   for(const r of data.daily.rows)if(!ids.has(r.id)&&!(r.kind==='health'&&days.has(r.date))&&!r.images?.some(k=>known.has(k)))next.daily.rows.push(r)
   next.daily.groups=[...new Set([...next.daily.groups,...data.daily.groups])].slice(0,20)
  }
 }
 if(data.exerciseLibrary){
  next.exerciseLibrary??=structuredClone(data.exerciseLibrary)
  for(const k of ['stars','views'])next.exerciseLibrary[k]=[...new Set([...next.exerciseLibrary[k],...data.exerciseLibrary[k]])]
 }
 const existing=new Set(keys(state))
 return {next,put:put.filter(([k])=>!existing.has(k)&&keys(next).includes(k))}
}
async function restore({data,put},mergeOnly=false){
 const result=mergeOnly?merge(data,put):{next:data,put}
 // Media keys identify immutable files. Metadata edits leave the bytes untouched.
 await replaceAll(result.next,result.put)
 location.reload()
}
export async function importBackup(file){
 if(!file)return
 let pack
 try{check(file.size<=150*1024*1024);pack=await inspect(await file.text())}catch{toast('Файл повреждён или имеет неподдерживаемый формат. Данные не изменены.');return}
 const d=pack.data
 const box=sheet(`<h2>Проверка копии</h2><section class="stack"><p class="success">Контрольная сумма совпала</p><p>Программ — ${d.programs.length}, тренировок — ${d.history.length}, замеров — ${d.measurements.length}, фото — ${d.photos.length}, записей новых разделов — ${d.daily?.rows.length||0}.</p>
 <p class="muted small">При объединении сохраняются текущие настройки, активная программа и местная версия совпадающих записей.</p>
 <button class="btn primary" id="merge">Объединить</button><button class="btn danger" id="replace">Заменить все данные</button></section>`)
 box.querySelector('#merge').onclick=()=>restore(pack,true)
 box.querySelector('#replace').onclick=async()=>{if(await confirmBox('Заменить все данные, включая фото и текущую тренировку, содержимым файла?','Заменить'))await restore(pack)}
}
export async function rollback(){
 const data=await snapshot()
 if(!data)return toast('Пока нет локального снимка')
 if(!await confirmBox('Вернуть состояние до последнего важного изменения? Удалённые изображения не восстанавливаются.', 'Восстановить'))return
 const photos=[]
 for(const p of data.photos)if(await media(p.id)&&await media(p.thumb))photos.push(p)
 data.photos=photos
 if(data.settings.audio){
  const list=data.settings.audio.files
  for(const f of [...list])if(!await media(f.id)){
   list.splice(list.indexOf(f),1)
   for(const event of Object.values(data.settings.audio.events))if(event.sound===f.id)event.sound='off'
  }
 }
 for(const x of data.custom)if(x.pics){
  const keep=[]
  for(const k of x.pics)if(await media(k))keep.push(k)
  x.pics=keep
 }
 if(data.profile.avatar&&!await media(data.profile.avatar))data.profile.avatar=null
 for(const r of data.daily?.rows||[])if(r.images){
  const keep=[]
  for(const k of r.images)if(await media(k))keep.push(k)
  r.images=keep
 }
 await restore({data,put:[]})
}
export function wipe(){
 const d=sheet('<h2>Удалить все данные?</h2><form class="stack"><p>Будут удалены программы, история, фото, питание, записи жизни, настройки и локальный снимок. Чаты сохранятся. Сохраните копию перед удалением.</p><label>Введите УДАЛИТЬ<input autocomplete="off" required pattern="УДАЛИТЬ"></label><button class="btn danger">Удалить навсегда</button></form>')
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();if(!await confirmBox('Восстановить данные без файла будет невозможно. Продолжить?','Удалить'))return;await replaceAll(fresh(),[],true);closeSheet();location.reload()}
}
