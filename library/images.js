import {media} from '../core.js?v=kgrv-34-test-9765b59e5250356d'
import {json} from './search.js?v=kgrv-34-test-9765b59e5250356d'

const base=new URL('./media/',import.meta.url),cacheName='exercise-art:'+base.href
let metadata
export function artwork(){
 return metadata??=json('media.json').catch(e=>{metadata=null;throw e})
}
async function load([name,size,hash],signal){
 if(!/^[a-f0-9]{20}-(208|640|1080)\.webp$/.test(name))throw Error()
 const url=new URL(name,base).href
 const store=await window.caches?.open(cacheName).catch(()=>null)
 const hit=await store?.match(url)
 if(hit)return hit.blob()
 const r=await fetch(url,{credentials:'omit',redirect:'error',signal})
 if(!r.ok||!r.headers.get('Content-Type')?.startsWith('image/webp'))throw Error()
 const blob=await r.blob()
 if(blob.size!==size)throw Error()
 const bytes=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
 if([...new Uint8Array(bytes)].map(v=>v.toString(16).padStart(2,'0')).join('')!==hash)throw Error()
 if(signal&&!store)throw Error()
 if(store)await store.put(url,new Response(blob)).catch(e=>{if(signal)throw e})
 return blob
}
const transfers=new Map()
export function staticFrame(frame,quality){
 const file=frame[quality][0]
 if(!transfers.has(file))transfers.set(file,load(frame[quality])
  .catch(()=>load(quality==='full'?frame.standard:frame.full))
  .finally(()=>transfers.delete(file)))
 return transfers.get(file)
}
export function pictures(el,lib){
 let active=0,stopped=false
 const queue=[],urls=[]
 function drain(){
  while(!stopped&&active<4&&queue.length){
   const el=queue.shift()
   if(!el.isConnected)continue
   active++
   display(el).finally(()=>{active--;drain()})
  }
 }
 const obs=new IntersectionObserver(events=>events.forEach(({target, isIntersecting})=>{
  if(!isIntersecting)return
  obs.unobserve(target)
  queue.push(target);drain()
 }),{rootMargin:'100px'})
 async function display(target){
  const {picture,idx,quality}=target.dataset,x=lib.getExerciseById(picture)
  try{
   let blob
   if(x.local)blob=await media(x.pics[idx])
   else{
    const frame=(await artwork()).frames[x.media][idx]
    blob=await staticFrame(frame,quality)
   }
   if(stopped||!target.isConnected)return
   const url=URL.createObjectURL(blob)
   urls.push(url);target.src=url
  }catch{target.alt='Нет кадра'}
 }
 el.querySelectorAll('img[data-picture]').forEach(n=>obs.observe(n))
 return ()=>{stopped=true;queue.length=0;obs.disconnect();urls.forEach(u=>URL.revokeObjectURL(u))}
}
export async function downloads(host,lib,settings,program){
 const {frames}=await artwork()
 const html=document.createElement('div')
 host.append(html)
 const lists=new Map([['Избранное',lib.rows.filter(x=>settings.stars.includes(x.id))],['Активная программа',program?.days.flatMap(d=>d.exercises.map(lib.resolve).filter(Boolean))||[]],...Array.from(new Set(Object.values(lib.groups)),group=>[group,lib.getExercisesByMuscle(group)]),['Весь каталог',lib.rows]])
 html.className='stack'
 html.innerHTML='<label>Подборка<select></select></label><p></p><progress value="0"></progress><output></output><button class="btn primary">Скачать</button><button class="btn">Остановить</button><button class="btn">Очистить кэш изображений</button><small>Пауза сохраняет загруженные кадры. Чтобы продолжить, выберите ту же подборку. Браузер может освободить хранилище. Личные фото не затрагиваются.</small>'
 const [run,stop,clear]=html.querySelectorAll('button'),select=html.querySelector('select'),log=html.querySelector('output'),bar=html.querySelector('progress')
 for(const [k] of lists)select.add(new Option(k,k))
 const files=()=>[...new Set(lists.get(select.value).flatMap(x=>(frames[x.media]||[]).flatMap(f=>[f.thumb,f.standard,f.full].filter(Boolean))))]
 const size=a=>a.reduce((n,f)=>n+f[1],0)
 const mb=n=>(n/1048576).toFixed(2)+' МБ'
 let ctrl
 function change(){
  const a=files()
  html.querySelector('p').textContent=a.length+' файлов · до '+mb(size(a))
  run.disabled=!a.length;stop.disabled=true;log.value='';bar.value=0;bar.max=a.length||1
 }
 select.onchange=change;change()
 stop.onclick=()=>ctrl?.abort()
 clear.onclick=async()=>{
  if(confirm('Удалить только скачанные изображения этой версии сайта?')){
   try{await caches.delete(cacheName);change();log.value='Кэш очищен'}catch{log.value='Хранилище недоступно'}
  }
 }
 run.onclick=async()=>{
  ctrl=new AbortController()
  run.disabled=clear.disabled=select.disabled=true;stop.disabled=false
  try{
   const a=files(),store=await caches.open(cacheName)
   const have=new Set((await store.keys()).map(x=>x.url))
   const todo=a.filter(([n])=>!have.has(new URL(n,base).href))
   bar.value=a.length-todo.length
   const info=await navigator.storage?.estimate?.()
   if(info&&info.quota-info.usage<size(todo)*1.1){log.value='Не хватает места для '+mb(size(todo));return}
   for(const entry of todo){
    ctrl.signal.throwIfAborted()
    log.value=bar.value+' / '+a.length
    await load(entry,ctrl.signal);bar.value++
   }
   log.value='Загружено · '+a.length
  }catch{log.value=ctrl.signal.aborted?'Приостановлено':'Загрузка прервана. Проверьте сеть и свободное место.'}
  finally{run.disabled=clear.disabled=select.disabled=false;stop.disabled=true;run.textContent=bar.value===bar.max?'Проверить':'Продолжить'}
 }
 return ()=>ctrl?.abort()
}
