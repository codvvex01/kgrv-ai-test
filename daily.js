import {taskKey} from './entitlement.js?v=kgrv-34-test-7519c4801b9cd94b'
import {taskType,requirePlan,plan} from './entitlement.js?v=kgrv-34-test-7519c4801b9cd94b'
import {state,id,commitDaily,programRevision,today,iso,toast,esc,icon,sheet,closeSheet} from './core.js?v=kgrv-34-test-7519c4801b9cd94b'
import {add} from './calendar.js?v=kgrv-34-test-7519c4801b9cd94b'

export const blank=()=>({version:1,rows:[],groups:['Завтрак','Обед','Ужин','Перекус'],water:true,quick:[200,350,500],hidden:[],operations:[]})
export const data=()=>state.daily||blank()
export function requireValue(ok,msg='Проверьте заполнение полей'){if(!ok)throw Error(msg)}
export const isDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
export const isTime=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s)
export const uid=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,120}$/.test(s)
export const text=(s,n=120)=>typeof s==='string'&&s.trim().length>0&&s.length<=n
export const now=()=>new Date().toTimeString().slice(0,5)
export const fmt=n=>n.toLocaleString('ru',{maximumFractionDigits:2})
export const rows=(kind,date)=>data().rows.filter(x=>x.kind===kind&&(!date||x.date===date))
export const onDate=date=>data().rows.filter(r=>r.date===date)
export const number=(s,max=100000,min=0)=>{
 const n=String(s).trim().replace(',','.')
 requireValue(/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(n)&&+n>=min&&+n<=max,'Введите число от '+min+' до '+max)
 return +n
}
export function stamped(kind,fields,old){
 const time=Date.now()
 return {...fields,kind,id:old?.id||id(),createdAt:old?.createdAt||time,updatedAt:time,rev:(old?.rev||0)+1}
}
export function change(edit,expected=programRevision(),media={}){
 return writeChange(edit,expected,media,false)
}
// Only an exact, revision-bound user undo may restore deleted Premium records.
async function writeChange(edit,expected,media,restoring){
 const next=structuredClone(data())
 edit(next)
 if(!restoring){
  const before=new Map(data().rows.map(r=>[r.id,r]))
  for(const row of next.rows){
   const old=before.get(row.id)
   const task=x=>x?.kind==='task'&&taskType(x.type)
   const rule=task(row)?taskKey(row.type):row.kind==='template'?(row.items?'recipes':'saved'):null
   if(old&&JSON.stringify(row)!==JSON.stringify(old)){
    if(task(old))requirePlan(taskKey(old.type))
    if(old.kind==='template')requirePlan(old.items?'recipes':'saved')
   }
   if(rule&&(!old||row.rev!==old.rev||JSON.stringify(row)!==JSON.stringify(old)))requirePlan(rule)
  }
 }
 await commitDaily(expected,next,media)
 document.dispatchEvent(new Event('dailychange'))
 return programRevision()
}
export function upsert(next,row){
 const i=next.rows.findIndex(x=>x.id===row.id)
 requireValue((next.rows[i]?.rev||0)+1===row.rev,'Запись изменилась. Откройте её заново.')
 if(i<0)next.rows.push(row)
 else next.rows[i]=row
}
export function notify(message,undo){
 const n=document.querySelector('#dailyUndo')||document.createElement('div')
 n.id='dailyUndo';n.className='panel between';n.setAttribute('role','status')
 n.innerHTML=esc(message)+'<button class="btn">Отменить</button>'
 document.body.append(n)
 clearTimeout(n.expire);n.expire=setTimeout(()=>n.remove(),8500)
 n.querySelector('button').onclick=guard(async()=>{n.remove();await undo()})
}
export async function put(row,old,files=[],extra){
 const rev=await change(next=>{upsert(next,row);extra?.(next)},undefined,{put:files})
 closeSheet()
 notify('Записано',()=>writeChange(d=>{d.rows=old?d.rows.map(r=>r.id===row.id?old:r):d.rows.filter(r=>r.id!==row.id)},rev,{del:files.map(([k])=>k)},true))
}
export async function remove(row){
 const files=[]
 if(row.images?.length){
  const {media}=await import('./core.js?v=kgrv-34-test-7519c4801b9cd94b')
  for(const k of row.images){const blob=await media(k);if(blob)files.push([k,blob])}
 }
 const rev=await change(next=>{
  requireValue(next.rows.some(r=>r.id===row.id&&r.rev===row.rev))
  next.rows=next.rows.filter(r=>r.id!==row.id)
 },undefined,{del:row.images||[]})
 closeSheet()
 notify('Запись удалена',()=>writeChange(d=>d.rows.push(row),rev,{put:files},true))
}
export function guard(fn){
 let busy=false
 return async(...args)=>{
  if(busy)return
  busy=true
  try{await fn(...args)}catch(e){toast(e.name==='Error'&&/^[А-ЯЁ]/.test(e.message)?e.message:'Не удалось сохранить. Проверьте данные и свободное место.')}
  finally{busy=false}
 }
}
export const field=(name,label,value='',type='text',extra='')=>`<label>${label}<input name="${name}" type="${type}" value="${esc(value)}" ${extra}></label>`
export const dec=(key,label,value='',optional=false)=>field(key,label,value,'text','inputmode="decimal" '+(optional?'':'required'))
export const select=(name,label,values,current)=>`<label>${label}<select name="${name}">${values.map(v=>`<option ${v===current?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`
export const toggle=(key,label,val=false)=>`<label class="between pref"><span>${label}</span><input role="switch" type="checkbox" name="${key}" ${val?'checked':''}></label>`
export const when=(date,time=now())=>'<div class="grid2">'+field('date','Дата',date,'date','required')+field('time','Время',time,'time','required')+'</div>'
export const button=(key,label,cls='btn')=>`<button type="button" class="${cls}" data-g="${key}">${label}</button>`
export function actions(el,map){
 for(const b of el.querySelectorAll('[data-g]'))if(Object.hasOwn(map,b.dataset.g))b.onclick=guard(()=>map[b.dataset.g](b))
}
export function form(title,body,save,old,label='Записать',exit){
 const el=sheet(`<h2>${esc(title)}</h2><form class="stack dailyForm">${body}<button class="btn primary" type="submit">${label}</button>${old?button('delete','Удалить запись','btn danger'):''}</form>`,exit)
 const f=el.querySelector('form'),submit=guard(async()=>save(Object.fromEntries(new FormData(f)),f))
 f.onsubmit=e=>{e.preventDefault();submit()}
 if(old)actions(f,{delete:()=>remove(old)})
 return f
}
export function dateBar(date){
 return `<div class="between dayBar">${button('prev',icon('chevronLeft')+'<span class="sr">Вчера</span>','circle')}<input type="date" aria-label="День" value="${date}">${button('next',icon('right')+'<span class="sr">Завтра</span>','circle')}</div>`
}
export function dayView(host,view,render){
 let date=isDate(view?.date)?view.date:today()
 let initial=true
 function draw(d=date){
  const was=date
  date=d
  render(d,initial?view:null)
  initial=false
  actions(host,{prev:()=>draw(add(d,-1)),next:()=>draw(add(d,1))})
  const picker=host.querySelector('.dayBar input')
  if(picker)picker.onchange=()=>isDate(picker.value)?draw(picker.value):picker.value=d
  if(was!==date&&history.state?.screen)history.replaceState({...history.state,view:{date}},'',location.pathname+'#'+history.state.screen+'?date='+date)
 }
 const update=()=>draw()
 draw()
 document.addEventListener('dailychange',update)
 return ()=>document.removeEventListener('dailychange',update)
}
export function busyDay(date){return date===today()?now():'12:00'}
