import {connect,rules} from './remote.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {allows,taskKey} from './entitlement.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {startPlan,taskType,plan} from './entitlement.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {watchUpdates} from './update.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {eventsFor} from './schedule.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {initSound} from './signals.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {applyTheme} from './themes.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {journal,today,state,media,initDB,closeSheet,toast,esc,confirmBox} from './core.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {seed} from './catalog.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {initNav} from './nav.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {apply} from './appearance.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {home} from './home.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {renderProgress} from './stats.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {tick} from './tools.js?v=kgrv-34-test-f08f0d10a0f47d43'
const testRoot=new URL('/kgrv-ai-test/',location.origin)
if(new URL('./',import.meta.url).href!==testRoot.href||![testRoot.pathname,testRoot.pathname+'index.html'].includes(location.pathname))throw Error('Неверный путь тестовой версии')
const pane=document.querySelector('#app'),host=document.querySelector('#content')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const viewport=window.visualViewport
// With interactive-widget=resizes-content the layout viewport already shrinks.
// In overlay browsers compensate for the keyboard only, never scroll motion.
if(viewport){
 const ios=typeof navigator.standalone==='boolean'||CSS.supports('-webkit-touch-callout','none')
 const standalone=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches
 let frame=0,inset=0,edge=0,settle
 // iOS can keep a shorter fixed-position viewport after returning from
 // the keyboard or Home. Anchor the whole shell at the top instead.
 function fitIOS(root,editing){
  if(viewport.scale!==1||!viewport.height||document.hidden)return
  const visible=viewport.height+Math.max(0,viewport.offsetTop)
  let height=viewport.height
  const full=standalone()
  if(full){
   height=Math.max(height,innerHeight,root.clientHeight)
   // Only a full-width, edge-to-edge iPhone web app can use the screen
   // as a fallback. Never extend Safari, a split window or a rotated frame.
   if(/iPhone/.test(navigator.userAgent)&&screen.width===root.clientWidth&&screen.height>height){
    const css=getComputedStyle(root)
    const safe=parseFloat(css.getPropertyValue('--ios-top'))+parseFloat(css.getPropertyValue('--ios-bottom'))
    if(screen.height-height<=safe+1)height=screen.height
   }
  }else if(!editing&&innerHeight-height>100){
   // During dismissal WebKit may deliver the final visual resize late.
   height=innerHeight
  }
  const keyboard=editing&&Math.max(height,root.clientHeight)-visible>100
  if(keyboard)height=visible
  if(height!==edge){
   edge=height
   root.style.setProperty('--ios-height',height+'px')
  }
  root.toggleAttribute('data-ios-keyboard',keyboard)
  if(!root.hasAttribute('data-ios-shell'))root.setAttribute('data-ios-shell','')
 }
 function measure(){
  frame=0
  const top=viewport.scale===1?viewport.offsetTop:0
  const root=document.documentElement
  const h=viewport.scale===1?viewport.height:window.innerHeight
  const open=document.querySelector('#sheet[open],#confirm[open]')
  if(open){
   root.style.setProperty('--sheet-height',h+'px')
   for(const el of document.querySelectorAll('#sheet[open],#confirm[open]')){
    el.style.top=top+'px'
    el.style.bottom=Math.max(0,document.documentElement.clientHeight-top-h)+'px'
   }
  }
  const editing=document.activeElement?.matches('input,textarea,[contenteditable=true]')
  if(ios)fitIOS(root,editing)
  const gap=editing && viewport.scale===1?document.documentElement.clientHeight-viewport.height-viewport.offsetTop:0
  const next=gap>100?Math.round(gap):0
  if(next!==inset){
   inset=next
   document.documentElement.style.setProperty('--keyboard',next+'px')
  }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(measure)}
 viewport.addEventListener('resize',queue)
 viewport.addEventListener('scroll',()=>{if(inset||ios)queue()})
 if(ios){
  // A second reading after the system transition covers missed final
  // resize events. No polling or permanent animation loop.
  function sync(){
   clearTimeout(settle)
   queue()
   settle=setTimeout(queue,400)
  }
  for(const name of ['pageshow','resize','orientationchange','focus'])window.addEventListener(name,sync)
  for(const name of ['visibilitychange','focusout'])document.addEventListener(name,sync)
  viewport.addEventListener('resize',sync)
  measure()
 }
 document.addEventListener('focusin',queue)
 for(const el of document.querySelectorAll('#sheet,#confirm'))new MutationObserver(queue).observe(el,{attributes:true,attributeFilter:['open']})
 document.addEventListener('focusout',queue)
}
// Refresh only a visible home screen after local midnight or timezone changes.
let rollover
function checkDate(){
 clearTimeout(rollover)
 if(document.hidden)return
 const page=host.querySelector('.home')
 if(page && page.dataset.dateLocal!==today())navigate(0,undefined,true)
 const midnight=new Date()
 midnight.setHours(24,0,0,50)
 rollover=setTimeout(checkDate,Math.max(50,midnight-Date.now()))
}
const sections=[null,()=>import('./training.js?v=kgrv-34-test-f08f0d10a0f47d43'),null,()=>import('./diary.js?v=kgrv-34-test-f08f0d10a0f47d43'),()=>import('./profile.js?v=kgrv-34-test-f08f0d10a0f47d43')]
const warm=new Map()
function load(index){
 if(!warm.has(index))warm.set(index,sections[index]().catch(error=>{warm.delete(index);throw error}))
 return warm.get(index)
}

// Decode the small static illustrations once during idle time. No user
// photos or exercise records are retained by the shell.
const art=[]
function prepareArt(){
 const names=['trend.svg','diary-tape.svg','forge.webp']
 for(const name of names){
  const img=new Image()
  img.decoding='async'
  img.src='./'+name
  art.push(img)
  img.decode?.().catch(()=>{})
 }
}
const names=['home','training','progress','diary','profile','food','life','overview']
const tab=[0,1,1,3,4,2,3,0]
const positions=new Map()
function readRoute(){
 const [name,query]=location.hash.slice(1).split('?')
 const i=names.indexOf(name)
 const target=i>=0?i:/^[0-4]$/.test(name)?Number(name):name==='sport'?1:name==='nutrition'?5:name==='photos'?3:0
 const params=new URLSearchParams(query)
 const mode=params.get('view')
 return [target,name==='photos'?'photos':['programs','history','photos'].includes(mode)?mode:params.has('date')?{date:params.get('date')}:undefined]
}
let select,cleanup,seq=0,active=-1
function navigate(i,view,replace=false){
 const screen=names[i]
 if(!screen)return
 const suffix=view?.date?'?date='+encodeURIComponent(view.date):['history','programs','photos'].includes(view)?'?view='+view:''
 if(!replace&&active>=0)history.replaceState({...history.state,top:pane.scrollTop},'')
 const dest='#'+screen+suffix
 history[replace||location.hash===dest?'replaceState':'pushState']({screen,view},'',dest)
 try{sessionStorage.setItem('kgrv:'+location.pathname,dest)}catch{}
 return route(i,view)
}
async function route(i,view,restore){
 const token=++seq
 if(active>=0)positions.set(active,pane.scrollTop)
 closeSheet();cleanup?.();cleanup=null;select(tab[i]);active=i
 const root=document.createElement('div')
 let draw
 try{
  if(i===0)draw=home
  if(i===1)draw=(await load(i)).renderTraining
  if(i===2)draw=renderProgress
  if(i===3){const diary=await load(i);draw=diary.renderDiary;if(token===seq)cleanup=diary.cleanupDiary}
  if(i===4)draw=(await load(i)).profile
  if(i===5)draw=(await import('./food.js?v=kgrv-34-test-f08f0d10a0f47d43')).food
  if(i===6)draw=(await import('./life.js?v=kgrv-34-test-f08f0d10a0f47d43')).life
  if(i===7)draw=(await import('./overview.js?v=kgrv-34-test-f08f0d10a0f47d43')).overview
  if(token!==seq)return
  applyTheme(undefined,['home','sport','progress','diary','profile','nutrition','life','progress'][i])
  pane.scrollTop=0;host.replaceChildren(root)
  const off=draw(root,view)
  if(typeof off==='function')cleanup=off
  pane.scrollTop=restore??(view?0:positions.get(i)||0)
  if(i===3&&view==='photos')pane.scrollTop=0
  if(i!==1&&!motion.matches&&state.settings.motion)root.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:220*state.settings.motion,easing:'ease-out'})
 }catch(e){toast('Не удалось открыть раздел. Проверьте подключение и повторите.')}
}
try{
 await initDB(seed)
 await startPlan()
 connect()
 initSound(state,media)
 document.addEventListener('stylechange',apply)
 let lastPaid=plan().paid
 document.addEventListener('planchange',event=>{
  if(active===4)import('./premium.js?v=kgrv-34-test-f08f0d10a0f47d43').then(m=>m.refreshCard())
  if(lastPaid===plan().paid&&!event.detail?.config)return
  lastPaid=plan().paid
  apply()
  document.dispatchEvent(new Event('dailychange'))
  const current=active
  if([2,7].includes(current)){
   const refresh=()=>{
    if(active!==current)return
    const modal=document.querySelector('dialog[open]')
    if(modal)modal.addEventListener('close',refresh,{once:true})
    else route(current,undefined,pane.scrollTop)
   }
   refresh()
  }
  if(active===3){
   const slots=document.querySelector('[data-slots]')
   if(slots)slots.textContent=state.photos.length+(lastPaid?' фото':' из '+rules.photo+' фото')
  }
 })
 apply();select=initNav(document.querySelector('#nav'),async i=>{
  if(host.querySelector('[data-editor]')){
   select(1)
   if(!await confirmBox('Выйти из редактора? Неподтверждённые изменения будут потеряны.','Выйти'))return
  }
  navigate([0,1,5,6,4][i])
 })
 window.addEventListener('forgego',e=>navigate(e.detail.index,e.detail.view))
 tick()
 let minute=''
 const remind=()=>{
  if(document.hidden)return
  const time=new Date().toTimeString().slice(0,5),date=today()
  if(minute===date+time)return
  minute=date+time
  if(eventsFor(date).some(e=>(!taskType(e.row.type)||allows(taskKey(e.row.type)))&&e.row.remind&&!e.status&&e.time===time))toast('Время запланированного действия','success')
 }
 setInterval(remind,15000)
 document.addEventListener('visibilitychange',remind)
 remind()
 journal().catch(e=>toast(e.message))
 let last
 try{last=sessionStorage.getItem('kgrv:'+location.pathname)}catch{}
 if(!location.hash&&last&&!state.session)history.replaceState(null,'',last)
 const [initial,view]=readRoute()
 await navigate(state.session?1:initial,state.session?undefined:view,true)
 window.addEventListener('popstate',()=>{
  const modal=document.querySelector('dialog[open]:last-of-type')||[...document.querySelectorAll('dialog[open]')].at(-1)
  if(modal||host.querySelector('[data-editor]')){
   history.pushState({screen:names[active]},'','#'+names[active])
   if(modal){if(modal.id==='sheet')closeSheet();else modal.requestClose?.()||(!modal.requestClose&&modal.close())}
   else select(1)
   return
  }
  const [i,v]=readRoute()
  route(i,v,history.state?.top)
  try{sessionStorage.setItem('kgrv:'+location.pathname,location.hash)}catch{}
 })
 const net=document.createElement('span')
 net.className='netState';net.textContent='Без сети';net.setAttribute('role','status')
 document.body.append(net)
 const connectivity=()=>net.hidden=navigator.onLine
 addEventListener('online',connectivity);addEventListener('offline',connectivity);connectivity()
 checkDate()
 document.addEventListener('visibilitychange',checkDate)
 window.addEventListener('pageshow',checkDate)
 window.addEventListener('focus',checkDate)
 const idle=window.requestIdleCallback||((fn)=>setTimeout(fn,120))
 idle(()=>{for(const i of [1,3,4])load(i).catch(()=>{});prepareArt()})
 watchUpdates(state)
}catch(e){host.innerHTML='<h1>kgrv</h1><p class="empty">Не удалось открыть локальное хранилище. Проверьте доступ к данным сайта и свободное место.<br>'+esc(e.message)+'</p><button class="btn full">Повторить</button>';host.querySelector('button').onclick=()=>location.reload()}
