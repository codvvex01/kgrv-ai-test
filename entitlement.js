import {rules,test} from './remote.js?v=kgrv-34-test-e2072953e71119f2'
import {flagOK} from './policy.js?v=kgrv-34-test-e2072953e71119f2'
// Local projections only. The Worker independently authorizes every generation.
export const policies=Object.freeze({
 habits:['Привычки','Планирование привычек'],saved:['Сохранённые блюда','Библиотека блюд'],custom:['Свои звуки','Импорт звуков'],
 program:['Несколько программ','Создавайте дополнительные программы. В Free можно выбрать одну из сохранённых.',1],
 edit:['Редактирование программы','Сделайте эту программу активной или откройте все программы с Premium.'],
 analytics:['Расширенная аналитика','Сравнивайте периоды, упражнения и показатели на графиках.'],
 photo:['Фотодневник','В Free можно добавить до 10 снимков. Просмотр и экспорт остаются доступны.',10],
 vision:['Анализ еды по фотографии','Получите оценку калорий и БЖУ по фотографии блюда.'],
 recipes:['Продукты и рецепты','Сохраняйте состав блюд и добавляйте их повторно.'],
 tasks:['Задачи и привычки','Планируйте день, настраивайте повторения и отмечайте выполнение.'],
 themes:['Все темы и цвета','10 палитр, собственные темы и 46 параметров оформления.'],
 sounds:['Коллекция звуков','12 сигналов, собственные файлы и настройка отдельных событий.'],
 ai:['kgrv intelligence','17 моделей, общая память, рекомендации и агентный режим.']
})
export const freeThemes=[...rules.themes]
export const taskKey=t=>t==='Привычка'?'habits':'tasks'
if(typeof document!=='undefined')document.addEventListener('configchange',()=>{
 freeThemes.splice(0,freeThemes.length,...rules.themes)
 document.dispatchEvent(new CustomEvent('planchange',{detail:{config:true}}))
})
export const taskType=type=>type==='Задача'||type==='Привычка'
let receipt=null,phase='checking',expiry,channel,pending,last=0,previous='',sequence=0
const online=()=>typeof navigator==='undefined'||navigator.onLine!==false
export function describe(r,mode,now=Date.now(),network=online()){
 const end=r?.end,paid=r?.active===true&&(end===null||Number.isFinite(end)&&end>now)
 const expired=!!r&&!paid
 return {paid,end,start:r?.start,remaining:paid&&end!=null?end-now:0,expired,
  phase:!network?'offline':mode|| (paid?'active':expired?'expired':'free')}
}
export function plan(){
 return describe(receipt,phase)
}
export function allows(key,value=0){
 if(!Object.hasOwn(policies,key))return false
 if(rules.flags[key]&&!(key==='themes'&&freeThemes.includes(value)))return flagOK(rules,key,plan().paid,test)
 if(plan().paid)return true
 switch(key){
  case 'program': case 'photo':return Number.isInteger(value)&&value>=0&&value<rules[key]
  case 'edit':return value===true
  case 'themes':return freeThemes.includes(value)
  default:return false
 }
}
export function need(key,value){
 if(allows(key,value))return true
 import('./premium.js?v=kgrv-34-test-e2072953e71119f2').then(m=>m.offer(key))
 return false
}
export function requirePlan(key,value){
 if(!need(key,value))throw Error('Для этого действия нужен Premium')
}
export const lock=key=>allows(key,key==='photo'?rules.photo:key==='program'?rules.program:undefined)?'':'<span class="planLock" aria-label="Premium"><svg width="12" height="14" viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="7" width="12" height="9" rx="3"/><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2"/></svg></span>'
const styleKey='kgrv:style:'+new URL('./',import.meta.url).pathname
let hold=false,choice=''
try{hold=localStorage.getItem(styleKey)==='paused';choice=localStorage.getItem(styleKey+':free')||''}catch{}
export const paused=()=>hold
export const styled=(k='themes')=>allows(k)&&(!hold||!plan().paid)
export const freeChoice=()=>freeThemes.includes(choice)?choice:''
export function chooseFree(name){
 if(!freeThemes.includes(name))return
 choice=name
 try{localStorage.setItem(styleKey+':free',name)}catch{}
}
function suspend(value){
 hold=value
 try{localStorage.setItem(styleKey,value?'paused':'active')}catch{}
}
export function restoreStyle(){
 if(!plan().paid)return
 suspend(false)
 document.dispatchEvent(new Event('stylechange'))
}
function publish(){
 clearTimeout(expiry)
 const state=plan()
 if(state.remaining>0)expiry=setTimeout(publish,Math.min(state.remaining+10,2e9))
 const next=[state.paid,state.phase,state.end,state.start].join('/')
 if(next===previous)return
 if(!state.paid&&(previous.startsWith('true/')||state.expired))suspend(true)
 previous=next
 document.documentElement.dataset.plan=state.paid?'premium':'free'
 document.dispatchEvent(new CustomEvent('planchange',{detail:state}))
}
const store=()=>import('./ai/store.js?v=kgrv-34-test-e2072953e71119f2')
async function load(){
 const seq=++sequence,db=await store()
 const [bearer,r]=await db.planSnapshot()
 if(seq!==sequence)return
 receipt=r
 phase=''
 publish()
 return bearer
}
export async function confirmed(bearer,status){
 if(typeof status?.active!=='boolean'||(status.active&&status.expires_at!==null&&!Number.isSafeInteger(status.expires_at)))throw Error('Некорректный ответ о подписке')
 const r={active:status.active,end:status.expires_at??null,start:Number.isSafeInteger(status.activated_at)?status.activated_at:null}
 const db=await store()
 if(!await db.writePlan(bearer,r))throw Error('Сессия изменилась')
 const changed=JSON.stringify(receipt)!==JSON.stringify(r)
 sequence++;receipt=r;last=Date.now();phase='';publish()
 if(changed)channel?.postMessage('status')
}
export async function sessionChanged(){
 await load()
 channel?.postMessage('status')
}
export async function verifyPlan(force=false){
 if(pending)return pending
 if(!online())return publish()
 if(!force&&Date.now()-last<60000)return publish()
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),12000)
 pending=(async()=>{
  const db=await store(),bearer=await db.token()
  if(!bearer)return load()
  phase='checking';publish()
  const api=await import('./ai/api.js?v=kgrv-34-test-e2072953e71119f2')
  await api.readStatus(controller.signal,bearer)
 })().catch(e=>{phase=[401,403].includes(e.status)?'':'error';publish()})
 .finally(()=>{pending=null;clearTimeout(timer)})
 return pending
}
export async function startPlan(){
 if('BroadcastChannel' in window){
  channel=new BroadcastChannel('kgrv:plan:'+new URL('./',import.meta.url).pathname)
  channel.onmessage=()=>load().catch(()=>{phase='error';publish()})
 }
 window.addEventListener('online',()=>verifyPlan(true))
 window.addEventListener('offline',publish)
 const resume=()=>{if(!document.hidden)load().then(()=>verifyPlan()).catch(()=>{phase='error';publish()})}
 window.addEventListener('storage',e=>{
  if(e.key===styleKey||e.key===styleKey+':free'){
   if(e.key===styleKey)hold=e.newValue==='paused'
   else choice=e.newValue
   document.dispatchEvent(new Event('stylechange'))
  }
 })
 document.addEventListener('visibilitychange',resume)
 window.addEventListener('pageshow',e=>{if(e.persisted)resume()})
 try{if(await load())verifyPlan(true)}catch{phase='error';publish()}
}
