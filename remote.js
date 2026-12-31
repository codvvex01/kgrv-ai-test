import {standard,validate} from './policy.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {models} from './ai/models.js?v=kgrv-34-test-f08f0d10a0f47d43'
const endpoint='https://kgrv-control-stage.kagirovvv768.workers.dev/v1/'
const prefix='kgrv:control:'+new URL('./',import.meta.url).pathname+':'
const read=k=>{try{return localStorage.getItem(prefix+k)}catch{}}
const save=(k,v)=>{try{localStorage.setItem(prefix+k,v)}catch{}}
export let rules=standard,test=false
let revision=-1,news=[],next=0,timer
function install(value,cache=false){
 if(!Number.isSafeInteger(value.version)||value.version<0||value.version<revision||!Array.isArray(value.news)||value.news.length>20)throw Error()
 const settings=validate(value.data)
 const messages=value.news.filter(n=>typeof n.id==='string'&&typeof n.title==='string'&&typeof n.body==='string'&&Number.isSafeInteger(n.start)&&Number.isSafeInteger(n.end))
 test=value.test===true
 news=messages
 if(value.version!==revision){
  revision=value.version;rules=settings
  for(const rows of Object.values(models)){
   const list=rows.slice()
   for(const row of list)row[1]=rules.models.find(m=>m.id===row[0]).label
   rows.sort((a,b)=>rules.models.findIndex(m=>m.id===a[0])-rules.models.findIndex(m=>m.id===b[0]))
  }
  if(!cache)document.dispatchEvent(new Event('configchange'))
 }
 if(!cache){save('v1',JSON.stringify(value));announce()}
}
try{const old=read('v1');if(old)install(JSON.parse(old),true)}catch{}
const reported=new Set()
export function consent(value){
 if(value!==undefined)save('diagnostics',value?'yes':'no')
 return read('diagnostics')==='yes'
}
export function report(area){
 if(!consent()||reported.has(area)||!navigator.onLine)return
 reported.add(area)
 const ua=navigator.userAgent
 const browser=/Firefox/.test(ua)?'Firefox':/Chrom(e|ium)/.test(ua)?'Chromium':/Safari/.test(ua)?'Safari':'Other'
 const device=/Android|Mobile/.test(ua)?'mobile':'desktop'
 fetch(endpoint+'diagnostic',{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify({area,browser,device})}).catch(()=>{})
}
function announce(){
 clearTimeout(timer)
 const t=Date.now(),tier=document.documentElement.dataset.plan
 let edge=Infinity
 for(const n of news)for(const d of [n.start,n.end])if(d>t)edge=Math.min(edge,d)
 if(Number.isFinite(edge))timer=setTimeout(announce,Math.min(edge-t+25,2e9))
 const msg=news.find(n=>n.start<=t&&t<n.end&&(n.audience==='all'||n.audience===tier)&&!read('closed:'+n.id))
 const old=document.querySelector('#ccNotice')
 if(msg&&old?.dataset.id===msg.id)return
 old?.remove()
 if(!msg)return
 const el=document.createElement('section')
 el.id='ccNotice';el.dataset.id=msg.id;el.className='panel stack'
 const title=document.createElement('strong'),text=document.createElement('p'),close=document.createElement('button')
 title.textContent=msg.title;text.textContent=msg.body;close.textContent='Закрыть'
 close.className='accentLink'
 close.onclick=()=>{save('closed:'+msg.id,'1');el.remove();announce()}
 el.append(title,text,close);document.body.append(el)
}
export function connect(){
 async function refresh(){
  if(!navigator.onLine||document.hidden||Date.now()<next)return
  next=Date.now()+300000
  try{
   const r=await fetch(endpoint+'config',{credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000),referrerPolicy:'no-referrer'})
   if(!r.ok)throw Error()
   install(await r.json())
  }catch{report('config')}
 }
 document.addEventListener('visibilitychange',refresh)
 window.addEventListener('online',()=>{next=0;refresh()})
 document.addEventListener('planchange',announce)
 window.addEventListener('error',()=>report('ui'))
 window.addEventListener('unhandledrejection',()=>report('ui'))
 window.addEventListener('pwa-error',()=>report('pwa'))
 if(consent()&&globalThis.PerformanceObserver?.supportedEntryTypes?.includes('longtask')){
  const observer=new PerformanceObserver(entries=>{
   if(entries.getEntries().some(x=>x.duration>500)){report('performance');observer.disconnect()}
  })
  observer.observe({type:'longtask'})
 }
 announce();refresh()
}
