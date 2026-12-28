import {forModel} from './access.js?v=kgrv-31-test-9106c6b226c799d9'
import {receiveDay,mountDaily} from './daily.js?v=kgrv-31-test-9106c6b226c799d9'
import {assistantTheme} from '../themes.js?v=kgrv-31-test-9106c6b226c799d9'
import {signal} from '../signals.js?v=kgrv-31-test-9106c6b226c799d9'
import {icon,esc,toast,confirmBox} from '../core.js?v=kgrv-31-test-9106c6b226c799d9'
import {assistants,mark,modelFor,models,levels} from './models.js?v=kgrv-31-test-9106c6b226c799d9'
import * as db from './store.js?v=kgrv-31-test-9106c6b226c799d9'
import * as api from './api.js?v=kgrv-31-test-9106c6b226c799d9'
import {receiveProposal,changed} from './workout.js?v=kgrv-31-test-9106c6b226c799d9'
import {action,layout} from './shell.js?v=kgrv-31-test-9106c6b226c799d9'
import {pick,prepareMessage,attachHistory,showFiles,refreshFiles} from './attachments.js?v=kgrv-31-test-9106c6b226c799d9'
import {copy} from './clipboard.js?v=kgrv-31-test-9106c6b226c799d9'
import {settings,historyPanel,chooseModel,chooseEffort,subscription,modelList,disclaimer,localError} from './panels.js?v=kgrv-31-test-9106c6b226c799d9'

const emptyAccess=()=>({status:null,models:new Map()})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const pageSize=20
export async function start(key,dialog){
 const view=new Workspace(key,dialog)
 try{await view.start()}catch(e){
  if(dialog.open){
   view.close()
   toast('Не удалось открыть хранилище чатов. Проверьте доступ к данным сайта.')
  }
 }
}

class Workspace{
 constructor(key,dialog){
  this.key=key
  this.name='kgrv intelligence'
  this.dialog=dialog
  this.$=s=>this.dialog.querySelector(s)
  this.body=this.$('.aiBody')
  this.access=emptyAccess()
  this.events=new AbortController()
  this.page=0
  this.follow=true
  this.dirty=false
  this.copies=new WeakMap()
  this.pendingRender=[]
 }
 async start(){
  const d=this.dialog
  d.oncancel=e=>{e.preventDefault();this.close()}
  d.onclick=event=>{
   const b=event.target.closest('button[data-action]')
   if(b&&!b.disabled)this.handle(b.dataset.action,b).catch(localError)
  }
  const opts={signal:this.events.signal}
  const viewport=window.visualViewport
  const fit=()=>{
   if(!viewport||viewport.scale!==1)return
   d.style.height=viewport.height+'px'
   d.style.top=viewport.offsetTop+'px'
   if(this.chat&&this.$('.aiComposer textarea'))this.resize()
   else if(this.follow)this.bottom()
  }
  const queueFit=()=>{
   if(!this.fitFrame)this.fitFrame=requestAnimationFrame(()=>{this.fitFrame=0;fit()})
  }
  fit()
  viewport?.addEventListener('resize',queueFit,opts)
  viewport?.addEventListener('scroll',queueFit,opts)
  window.addEventListener('offline',()=>{this.task?.abort();this.sync()},opts)
  window.addEventListener('online',()=>{
   this.sync()
   if(this.chat&&this.hasSession&&!this.task&&!this.checking)this.refresh()
  },opts)
  window.addEventListener('pagehide',()=>this.flush().catch(localError),opts)
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)this.flush().catch(localError)
   else this.sync()
  },opts)
  if(d.unified){
   this.recent=(await Promise.all(['claude','chatgpt'].map(db.latest))).filter(Boolean).sort((a,b)=>b.updated-a.updated)[0]
   if(this.recent)this.key=this.recent.key
  }
  const {prefs,bearer}=await db.startup(this.key)
  if(!d.open)return
  this.prefs=prefs
  db.auditThreads().catch(()=>toast('Проверьте историю чатов и вложения. Исходные данные сохранены.'))
  this.hasSession=!!bearer
  if(d.privacy){
   if(bearer&&navigator.onLine)this.refresh(bearer)
   await this.resume()
   return this.handle('settings')
  }
  if(!bearer)return this.gate()
  // The local chat is usable while the server is checking access.
  const check=navigator.onLine?this.refresh(bearer):null
  await this.resume()
  const reason=await check
  if(reason&&d.open&&!this.interacted&&!this.dirty)this.gate(reason)
 }
 close(){
  cancelAnimationFrame(this.fitFrame)
  cancelAnimationFrame(this.resizeFrame)
  cancelAnimationFrame(this.renderFrame)
  this.flush().catch(localError)
  this.processing?.abort()
  this.events.abort()
  this.refreshTask?.abort()
  this.task?.abort()
  clearTimeout(this.expiry)
  const notice=this.$('#notice')
  if(notice)document.body.append(notice)
  this.dialog.close()
  this.dialog.remove()
 }
 async handle(act,button){
  if(act==='back')return this.close()
  this.interacted=true
  if(act==='stop')return this.task?.abort()
  if(act==='bottom')return this.bottom(true)
  if(act==='older')return this.older()
  if(act==='copy')return copy(this.copies.get(button.closest('article')))
  if(this.task||this.processing||this.switching)return
  switch(act){
   case 'tools':return (await import('./hub.js?v=kgrv-31-test-9106c6b226c799d9')).tools(this)
   case 'attach':return pick(this)
   case 'local':return this.resume()
   case 'connect':return this.connect()
   case 'settings':
    await this.flush()
    this.prefs=await db.preferences(this.key)
    this.sync()
    if(this.dialog.open){
     this.panel=settings(this)
     if(this.usageChanged&&navigator.onLine&&!this.checking){
      await this.refresh(null,true)
     }
    }
    return
   case 'model':return chooseModel(this)
   case 'effort':return chooseEffort(this)
   case 'history':return historyPanel(this)
   case 'new':return this.showChat(db.newChat(this.key,this.prefs))
   case 'send':return this.send()
   case 'suggest':{
    const input=this.$('textarea')
    if(input.value.trim()&&!await confirmBox('Заменить текущий черновик подсказкой?', 'Заменить'))return
    input.value=button.dataset.prompt
    input.dispatchEvent(new Event('input'));input.focus()
    break
   }
   case 'edit':case 'retry':case 'again':return this.branch(act,+button.closest('article').dataset.index)
  }
 }
 async refresh(bearer,statusOnly=false){
  if(this.refreshTask)return
  const controller=this.refreshTask=new AbortController()
  const timer=setTimeout(()=>controller.abort(),15000)
  this.accessError=''
  this.checking=!statusOnly
  this.sync()
  try{
   const next=statusOnly
    ?{...this.access,status:await api.readStatus(controller.signal)}
    :await api.checkAccess(controller.signal,bearer)
   if(controller.signal.aborted)return
   this.setAccess(next)
   this.usageChanged=false
   this.hasSession=!!next.status
   if(!api.active(next.status))return 'Подписка истекла или отозвана.'
  }catch(e){
   if(!controller.signal.aborted&&e.status===429)this.accessError=api.errorText(e)
   if(!controller.signal.aborted&&(e.status===401||e.status===403)){
    this.setAccess(emptyAccess())
    if(e.status===401)this.hasSession=false
    return api.errorText(e)
   }
  }finally{
   clearTimeout(timer)
   if(this.refreshTask===controller){
    this.refreshTask=null
    this.checking=false
    if(this.dialog.open)this.sync()
    if(this.panel?.isConnected){
     this.panel.querySelector('[data-subscription]').textContent=this.accessError||subscription(this.access.status)
     const access=this.panel.querySelector('[data-do=access]')
     access.disabled=false
     access.lastChild.textContent=api.active(this.access.status)?'Обновить подписку':'Подключить доступ'
    }
   }
  }
 }
 begin(timeout){
  this.refreshTask?.abort()
  this.refreshTask=null
  this.checking=false
  const task=this.task=new AbortController()
  this.timeout=setTimeout(()=>{task.timedOut=true;task.abort()},timeout)
  this.dialog.setAttribute('aria-busy','true')
  this.sync()
  return task
 }
 finish(){
  clearTimeout(this.timeout)
  this.task=null
  this.dialog.removeAttribute('aria-busy')
  this.sync()
 }
 setAccess(access){
  this.access=access
  clearTimeout(this.expiry)
  const expires=access.status?.expires_at
  if(api.active(access.status)&&expires){
   const check=()=>{
    if(!this.dialog.open)return
    if(Date.now()>=expires){this.task?.abort();this.sync()}
    else this.expiry=setTimeout(check,Math.min(expires-Date.now(),2_000_000_000))
   }
   check()
  }
 }
 gate(message=''){
  this.page++
  this.chat=null
  this.body.innerHTML=`<section class="aiGate"><div class="aiOffer">
   <span class="eyebrow">kgrv intelligence</span>
   <h1>Ваш персональный <span>интеллект.</span></h1>
   <p>17 моделей ИИ, долговременная память, агентный режим и глубокая интеграция со всей экосистемой kgrv</p>
   <p class="small">Тестовый сайт использует действующий сервер. Активация расходует промокод.</p><div class="aiPrice glass">
    <div class="between"><strong>30 дней</strong><b>$12</b></div>
    <a class="btn primary" href="https://t.me/kgrv091" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">
     <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
     Купить подписку
    </a>
    <button type="button" class="aiOwner" aria-label="Скопировать имя владельца в Telegram @kgrv091">Telegram · @kgrv091 ${icon('copy',16)}</button>
    <p class="muted small">Свяжитесь с владельцем в Telegram, оплатите подписку вручную и активируйте полученный промокод ниже.</p>
   </div>
   <form autocomplete="off" class="stack">
    <label>Промокод<input name="promo" type="password" maxlength="256" placeholder="Введите код доступа" autocapitalize="off" spellcheck="false" autocomplete="off" required></label>
    <button class="btn primary">Активировать ${icon('arrow',18)}</button>
   </form>
   <p class="aiStatus small" role="status">${esc(message)}</p>
   ${this.hasSession?'<button class="aiLink" data-action="connect">Проверить подписку</button>':''}
   <button class="aiLink" data-action="local">История и черновики ${icon('right',16)}</button>
   <details><summary>Каталог моделей · 17</summary>
   <p class="muted small">Доступность уточняется после подключения. ${disclaimer}</p>
   ${modelList(this.access,'claude')}${modelList(this.access,'chatgpt')}</details>
   <p class="muted small">Промокод выдаётся после ручной оплаты. Подписка предоставляет доступ к kgrv intelligence на 30 дней.</p>
  </div></section>`
  this.$('.aiOwner').onclick=()=>copy('@kgrv091')
  const form=this.$('form')
  form.onsubmit=e=>{
   e.preventDefault()
   if(this.task||!form.elements.promo.value.trim())return
   const code=form.elements.promo.value
   form.reset()
   this.connect(code).catch(localError)
  }
  this.sync()
 }
 async connect(code){
  if(this.task||this.checking)return
  await this.flush()
  if(!this.dialog.open||this.task)return
  if(!navigator.onLine){this.gate(api.offline);return}
  const task=this.begin(20000)
  this.accessError=''
  this.gate(code?'Активируем доступ…':'Проверяем подписку…')
  let message=''
  try{
   if(code)await api.activate(code,task.signal)
   this.setAccess(await api.checkAccess(task.signal))
   if(this.access.status&&!api.active(this.access.status))message='Подписка истекла или отозвана.'
  }catch(e){
   this.setAccess(emptyAccess())
   message=task.timedOut?'Сервер не ответил. Повторите проверку.':api.errorText(e)
  }finally{this.finish()}
  if(!this.dialog.open)return
  this.hasSession=!!this.access.status||!!await db.token()
  if(!api.active(this.access.status))return this.gate(message)
  await this.resume()
  if(code)toast(subscription(this.access.status),'success')
 }
 async signOut(){
  const task=this.begin(15000)
  try{
   await api.logout(task.signal)
   this.hasSession=false
   this.setAccess(emptyAccess())
   this.gate('Сессия завершена.')
  }catch(e){toast(api.errorText(e))}
  finally{this.finish()}
 }
 async resume(){
  const latest=this.recent||await db.latest(this.key);this.recent=null
  await this.showChat(latest||db.newChat(this.key,this.prefs))
 }
 async family(key){
  if(this.key!==key)this.prefs=await db.preferences(key)
  this.key=key
  this.dialog.dataset.assistant=key
  assistantTheme(key)
 }
 async select(model,effort,key=this.key,auto=null){
  await this.flush()
  const chat={...this.chat,key,model,effort,auto}
  await db.saveChat(chat,null,{switchFrom:this.chat.key})
  Object.assign(this.chat,chat)
  await this.family(key)
  Object.assign(this.prefs,{model,effort})
  if(!chat.temporary)await db.savePrefs(key,{model,effort})
  this.sync()
 }
 async flush(){
  clearTimeout(this.debounce)
  if(this.dirty&&this.chat){
   const chat=this.chat
   this.dirty=false
   this.saving=db.saveChat(chat).catch(e=>{
    if(chat===this.chat)this.dirty=true
    throw e
   })
  }
  const pending=this.saving
  try{await pending}
  finally{if(pending===this.saving)this.saving=null}
 }
 async showChat(chat){
  // While a draft is committing, the previous editor must not accept input
  // intended for the next chat. Restore it if the transaction fails.
  const previous=this.$('.aiComposer textarea')
  if(previous&&(this.dirty||this.saving)){
   this.switching=true
   previous.disabled=true
   try{await this.flush()}
   catch(e){previous.disabled=false;throw e}
   finally{this.switching=false}
  }
  if(!this.dialog.open)return
  this.$('.aiFileMenu')?.hideMenu?.()
  const page=++this.page
  await this.family(chat.key)
  if(page!==this.page||!this.dialog.open)return
  this.chat=chat
  this.$('.aiName').title=db.titleOf(chat)
  this.follow=true
  if(page!==1)this.body.innerHTML=layout('kgrv intelligence')
  const input=this.$('textarea'),scroll=this.$('.aiScroll')
  input.maxLength=db.draftLimit
  input.disabled=false
  input.onfocus=()=>{this.interacted=true}
  input.value=chat.draft
  input.oninput=()=>{
   chat.draft=input.value
   this.dirty=true
   clearTimeout(this.debounce)
   this.debounce=setTimeout(()=>this.flush().catch(localError),220)
   this.interacted=true
   this.syncSend()
   if(!this.resizeFrame)this.resizeFrame=requestAnimationFrame(()=>{
    this.resizeFrame=0
    if(input.isConnected)this.resize()
   })
  }
  input.onblur=()=>this.flush().catch(localError)
  input.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey&&(e.ctrlKey||e.metaKey||matchMedia('(pointer:fine)').matches)){
    e.preventDefault()
    if(!this.task&&!this.$('[data-action=send]').disabled)this.send().catch(localError)
   }
  }
  scroll.onscroll=()=>{
   this.follow=scroll.scrollHeight-scroll.scrollTop-scroll.clientHeight<70
   if(scroll.isConnected)this.$('.aiJump').hidden=this.follow
  }
  showFiles(this)
  if(chat.draft)this.resize()
  this.sync()
  const box=this.$('.aiMessages')
  this.first=Math.max(0,chat.count-pageSize)
  if(chat.count){
   const rows=await db.messages(chat,this.first,chat.count-1)
   if(this.page!==page||!box.isConnected)return
   const fragment=document.createDocumentFragment()
   if(this.first)fragment.append(this.moreButton())
   rows.forEach((row,i)=>fragment.append(this.article(row,this.first+i)))
   box.prepend(fragment)
  }else{
   const suggestions=[
    ['bar','Составить программу','Составь программу тренировок. Сначала уточни мои цели, опыт и доступное оборудование.'],
    ['chart','Разобрать прогресс','Помоги оценить прогресс в тренировках. Какие данные тебе нужны?'],
    ['moon','Спланировать отдых','Как спланировать восстановление между силовыми тренировками?']
   ]
   box.innerHTML=`<section class="aiStart"><span class="eyebrow">kgrv intelligence</span>
    <h2>С чего начнём?</h2>
    ${suggestions.map(([glyph,title,text])=>`<button data-action="suggest" data-prompt="${text}">${icon(glyph,19)} ${title} ${icon('arrowUpRight',15)}</button>`).join('')}
   </section>`
  }
  if(chat.count)this.bottom()
  if(!chat.temporary&&(this.prefs.sleepRead||this.prefs.historyAccess||this.prefs.progress||this.prefs.taskRead)){
   const check=async()=>{
    if(!this.dialog.open||this.page!==page)return
    const [{insights},filters,prefs]=await Promise.all([import('./insights.js?v=kgrv-31-test-9106c6b226c799d9'),db.loadRecord('dismissals'),db.preferences(this.key)])
    if(!this.dialog.open||this.page!==page)return
    this.$('[data-action=tools]').classList.toggle('hasInsight',!!insights(prefs,filters).length)
   }
   ;(window.requestIdleCallback||setTimeout)(()=>check().catch(()=>{}))
  }
 }
 resize(){
  const input=this.$('textarea')
  if(!input.value){
   input.style.removeProperty('height')
   input.scrollTop=0
  }else if(!CSS.supports('field-sizing','content')){
   input.style.height='auto'
   input.style.height=input.scrollHeight+'px'
  }
  if(this.follow)this.bottom()
 }
 sync(){
  const busy=!!this.task||!!this.processing
  if(!this.chat&&!this.$('form'))return
  for(const b of this.dialog.querySelectorAll('.aiHeader button:not([data-action=back]),.aiChoices button,[data-action=connect],[data-action=local]'))b.disabled=busy
  const form=this.$('form')
  if(form){
   form.querySelector('button').disabled=busy||!navigator.onLine
   form.elements.promo.disabled=busy
   const line=this.$('.aiStatus')
   if(!navigator.onLine)line.textContent=api.offline
   else if(line.textContent===api.offline)line.textContent=''
   return
  }
  const {model,effort}=this.chat,{status,models:allowed}=this.access
  const valid=api.active(status)
  const options=valid&&allowed.get(model)
  const pick=this.$('[data-action=model]'),level=this.$('[data-action=effort]')
  pick.disabled=level.disabled=busy||!!this.checking
  pick.innerHTML=(modelFor(this.key,model)?.[1]||'Выберите модель')+' '+icon('down',14)
  level.hidden=!options?.length
  level.innerHTML=(levels[effort]||'Мышление')+' '+icon('down',14)
  const line=this.$('.aiConnection')
  const tools=this.$('[data-action=tools]')
  tools.textContent=this.chat.temporary?'Временный':this.chat.agent?'Агент':'Ещё'
  if(this.chat.auto){level.hidden=true;pick.textContent='Авто · по задаче'}
  if(!navigator.onLine)line.textContent=api.offline
  else if(this.checking)line.textContent='Проверяем доступ…'
  else if(!valid&&this.accessError)line.innerHTML=`${esc(this.accessError)} <button data-action="connect">Проверить доступ</button>`
  else if(!valid)line.innerHTML=`<button data-action="connect" ${busy?'disabled':''}>${status?'Подписка неактивна':'Проверить доступ'} · kgrv intelligence ${icon('right',14)}</button>`
  else if(this.chat.auto)line.textContent=''
  else if(!models[this.key].some(([id])=>allowed.has(id)))line.textContent='В этом семействе нет доступных моделей.'
  else if(model&&!options)line.textContent='Эта модель недоступна. Выберите другую.'
  else if(effort&&!options?.includes(effort))line.textContent='Уровень недоступен. Выберите модель или уровень заново.'
  else line.textContent=''
  this.$('[data-action=stop]').hidden=!this.task
  this.$('[data-action=send]').hidden=!!this.task
  refreshFiles(this)
  this.syncSend()
  this.$('.aiJump').hidden=this.follow
 }
 syncSend(){
  const {model,effort,draft,files=[]}=this.chat
  const allowed=this.access.models.get(model)
  this.$('[data-action=send]').disabled=!!this.task||!!this.checking||!navigator.onLine||
   !api.active(this.access.status)||!!this.processing||(!draft.trim()&&!files.length)||
   !this.chat.auto&&(!!(model&&files.some(f=>f.image)&&!this.access.vision?.has(model))||!!(model&&!allowed)||!!(effort&&!allowed?.includes(effort)))
 }
 bottom(smooth=false){
  const scroll=this.$('.aiScroll')
  if(!scroll)return
  this.follow=true
  this.$('.aiJump').hidden=true
  scroll.scrollTo({top:scroll.scrollHeight,behavior:smooth&&!reduced.matches?'smooth':'instant'})
 }
 moreButton(){
  const b=document.createElement('button')
  b.className='full aiLink';b.textContent='Показать предыдущие сообщения';b.dataset.action='older'
  return b
 }
 async older(){
  const scroll=this.$('.aiScroll'),button=this.$('[data-action=older]')
  button.disabled=true
  const start=Math.max(0,this.first-pageSize)
  const rows=await db.messages(this.chat,start,this.first-1)
  if(!scroll.isConnected)return
  const height=scroll.scrollHeight
  this.first=start
  button.after(...rows.map((row,i)=>this.article(row,start+i)))
  if(!start)button.remove()
  else button.disabled=false
  scroll.scrollTop+=scroll.scrollHeight-height
 }
 article(row,index){
  const el=document.createElement('article')
  el.dataset.index=index
  this.copies.set(el,row.content)
  const user=row.role==='user'
  el.className=user?'aiUser':'aiReply'
  el.innerHTML=`${user?'':`<div class="aiByline">${row.local?this.name:Object.values(models).flat().find(r=>r[0]===row.model)?.[1]||this.name}</div>`}
   <div class="aiText"></div>
   ${row.interrupted?'<p class="small muted">Ответ прерван</p>':''}
   <div class="aiActions">${action('copy','copy','Копировать сообщение')}
   ${user?action('edit','edit','Редактировать сообщение'):action('again','refresh','Сгенерировать заново')}
   ${user&&index===this.chat.count-1?'<button data-action="retry">Повторить отправку</button>':''}</div>`
  const text=el.querySelector('.aiText')
  text.textContent=row.content
  if(user)attachHistory(this,el,row.files)
  if(!user&&!row.interrupted){
   if(row.evidence?.length||row.sources?.length){
    const info=document.createElement('details')
    info.className='small evo'
    info.innerHTML='<summary>Основания ответа</summary>'+(row.evidence||[]).map(esc).join('<br>')
    text.after(info)
    if(row.sources)import('./hub.js?v=kgrv-31-test-9106c6b226c799d9').then(m=>info.insertAdjacentHTML('beforeend',m.links(row.sources)))
   }
   if(row.memoryCard){
    const card=document.createElement('section')
    card.className='aiPlan stack memoryCard'
    card.setAttribute('aria-live','polite')
    text.after(card)
    import('./memory-tool.js?v=kgrv-31-test-9106c6b226c799d9').then(m=>m.mount(card,row.memoryCard,this.chat,index)).then(()=>{
     if(card.isConnected&&this.follow)this.bottom()
    }).catch(()=>card.textContent='Не удалось открыть карточку памяти.')
   }
   if(row.proposal?.agent){
    const chat=this.chat
    import('./agent.js?v=kgrv-31-test-9106c6b226c799d9').then(m=>m.mountAgent(text,row.proposal,chat,index)).then(()=>{if(this.follow&&text.isConnected)this.bottom()}).catch(e=>text.textContent=e.name==='PlanError'?e.message:'Не удалось прочитать план. Проверьте локальное хранилище.')
   }else if(row.proposal?.daily){mountDaily(text,row.proposal,this.chat,index).catch(()=>text.textContent='Предложение недоступно.')}else if(row.proposal){
    const chat=this.chat
    import('./proposal.js?v=kgrv-31-test-9106c6b226c799d9').then(m=>m.mountProposal(text,row.proposal,chat,index)).then(()=>{
     if(text.isConnected&&this.follow)this.bottom()
    }).catch(()=>{text.textContent='Предложение недоступно. Запросите новое.'})
   }else if(!row.sources)this.formatLater(text,row.content)
  }
  return el
 }
 // Show plain text immediately. Format recent replies first and yield
 // between batches instead of forcing a layout for every message.
 formatLater(node,content){
  this.pendingRender.push({node,content})
  if(this.renderFrame||this.loadingRenderer)return
  this.loadingRenderer=true
  import('./render.js?v=kgrv-31-test-9106c6b226c799d9').then(({render})=>{
   this.loadingRenderer=false
   const batch=()=>{
    this.renderFrame=0
    const scroll=this.$('.aiScroll')
    if(!this.dialog.open||!scroll){this.pendingRender.length=0;return}
    const edge=!this.follow&&scroll.getBoundingClientRect().top
    const anchor=!this.follow&&[...scroll.querySelectorAll('article')].find(el=>
     el.getBoundingClientRect().bottom>=edge)
    const top=anchor&&anchor.getBoundingClientRect().top
    const deadline=performance.now()+5
    do{
     const item=this.pendingRender.pop()
     if(item.node.isConnected)render(item.node,item.content)
    }while(this.pendingRender.length&&performance.now()<deadline)
    if(this.follow)this.bottom()
    else if(anchor)scroll.scrollTop+=anchor.getBoundingClientRect().top-top
    if(this.pendingRender.length)this.renderFrame=requestAnimationFrame(batch)
   }
   if(this.dialog.open)this.renderFrame=requestAnimationFrame(batch)
  }).catch(()=>{
   this.loadingRenderer=false
   this.pendingRender.length=0
  })
 }
 async branch(act,index){
  const chat=this.chat
  if(act==='retry'&&index===chat.count-1)return this.send(true)
  const end=act==='again'?index-1:index
  if(end<0)return
  const rows=await db.messages(chat,Math.max(0,end-16),end)
  const source=rows.pop()
  // Copies retain conversational text, never an actionable capability.
  for(const row of rows){delete row.proposal;delete row.memoryCard;delete row.task;delete row.job}
  if(source?.role!=='user')return toast('Исходное сообщение не найдено')
  const edit=act==='edit'
  if(!await confirmBox('Создать новый чат с этим вопросом и последними сообщениями перед ним? Исходный чат сохранится.',edit?'Редактировать':'Создать и повторить'))return
  const next=db.newChat(this.key,chat)
  if(chat.temporary)Object.assign(next,{temporary:true,transcript:[],blobs:new Map(chat.blobs)})
  next.count=rows.length
  next.last=rows.at(-1)?.time||0
  next.draft=source.content
  next.files=source.files||[]
  await db.saveChat(next,rows.map((row,i)=>[i,row]),{source:chat})
  await this.showChat(next)
  if(edit)this.$('textarea').focus()
  else await this.send()
 }
 async send(retry=false){
  if(this.task||this.checking)return
  const chat=this.chat
  let {model,effort}=chat
  if(!navigator.onLine)return toast(api.offline)
  if(!api.active(this.access.status))return this.connect()
  if(!model&&!chat.auto)return chooseModel(this)
  try{if(!chat.auto)api.validateSelection(this.access,this.key,model,effort)}
  catch(e){return toast(api.errorText(e))}
  const files=chat.files||[]
  const content=chat.draft.trim()||(files.length?'Проанализируй вложения.':'')
  if(!retry&&!content)return
  const task=this.begin(150000)
  const input=this.$('textarea'),box=this.$('.aiMessages')
  let answer='',pending,streamText,frame,queued='',error='',sent=false,scope,received
  let request,usage,routing,started,first,kind
  const paint=()=>{
   frame=0
   if(!queued||!pending?.isConnected)return
   pending.classList.remove('waiting')
   streamText.appendData(queued)
   queued=''
   if(this.follow)this.bottom()
  }
  const append=text=>{
   first??=performance.now()
   answer+=text
   if(scope?.memory||scope?.suggestion||scope?.requested||scope?.reads&&answer.trimStart().startsWith('{'))return
   queued+=text
   if(!frame)frame=requestAnimationFrame(paint)
  }
  try{
   input.readOnly=true
   await this.flush()
   const previous=await db.messages(chat,Math.max(0,chat.count-18))
   const question=retry?previous.pop():{role:'user',content,time:Date.now(),model,files}
   if(question?.role!=='user')return
   routing=await import('./routing.js?v=kgrv-31-test-9106c6b226c799d9')
   kind=question.files?.some(f=>f.image)?'image':chat.agent?'agent':question.files?.length||question.content.length>600||/анализ|сравн|программ|план|причин/i.test(question.content)?'complex':'text'
   if(chat.auto){
    const result=routing.rank(this.access,question,chat.auto,chat.agent,await routing.stats(),chat.model)
    if(result.key!==this.key&&!await confirmBox('Авто выбрал '+result.label+'. Переключить модель?','Переключить'))return
    if(task.signal.aborted)return
    model=result.model;effort=result.effort
    await this.select(model,effort,result.key,chat.auto)
    question.model=model
   }
   const payload=await prepareMessage(this,question,task.signal)
   if(!payload||task.signal.aborted)return
   question.model=model
   const saved=await db.preferences(this.key)
   if(changed(saved,this.prefs)){
    this.prefs=saved
    return toast('Настройки передачи данных изменились. Проверьте их перед отправкой.')
   }
   const status=this.$('.aiConnection')
   if(chat.agent)status.textContent='Подбираем разрешённые записи…'
   const {build}=await import('./context.js?v=kgrv-31-test-9106c6b226c799d9')
   request=await build({chat,key:this.key,prefs:saved,question,previous,payload,agent:chat.agent&&!chat.temporary,retry})
   if(!request||task.signal.aborted)return
   const {messages,verify}=request
   await verify()
   if(task.signal.aborted)return
   scope=request.scope
   if(scope.job)question.job=scope.job.id
   const now=question.time
   if(!retry){
    const changes={...chat,count:chat.count+1,draft:'',files:[],last:now,title:chat.title||(chat.draft.trim()||files[0]?.name||content).replace(/\s+/g,' ').slice(0,65)}
    await db.saveChat(changes,[[chat.count,question]])
    Object.assign(chat,changes)
    input.value=''
    showFiles(this)
    this.resize()
    box.querySelector('.aiStart')?.remove()
    box.append(this.article(question,chat.count-1))
   }
   sent=true
   input.readOnly=false
   box.querySelectorAll('.aiFailure,[data-action=retry]').forEach(n=>n.remove())
   pending=document.createElement('article')
   pending.className='aiReply waiting'
   pending.innerHTML=`<div class="aiByline">${mark(this.key)}${modelFor(this.key,model)[1]}</div><div class="aiText"></div><span role="status">Готовлю ответ…</span>`
   if(question.files?.length)pending.querySelector('[role=status]').textContent='Отправляю вложения…'
   streamText=document.createTextNode('')
   pending.querySelector('.aiText').append(streamText)
   box.append(pending);this.bottom()
   if(scope.canEdit)pending.querySelector('[role=status]').textContent='Готовим предложение…'
   status.textContent=''
   if(scope.agent)pending.querySelector('[role=status]').textContent='Готовим план…'
   const generate=messages=>api.generate({key:this.key,model,effort,messages,images:payload.images,signal:task.signal,append,onAccess:a=>this.setAccess(a),verify,onSend:()=>{started=performance.now()}})
   if(scope.job){
    const engine=await import('./agent.js?v=kgrv-31-test-9106c6b226c799d9')
    scope.job.status='planning'
    await engine.logJob(scope.job,'planning').catch(()=>{})
    if(scope.blocked){
     if(scope.cancelPlan){
      const index=chat.count-2
      try{
       await engine.decline(scope.cancelPlan,chat,index)
       const boxForPlan=box.querySelector('[data-index="'+index+'"] .aiPlan')
       if(boxForPlan)boxForPlan.textContent='План отменён'
      }catch{scope.blocked={code:'stale',message:'Состояние плана изменилось. Проверьте его карточку.'}}
     }
     received=scope.blocked
     answer=received.message
     return
    }
   }
   if(scope.memory){
    const tool=await import('./memory-tool.js?v=kgrv-31-test-9106c6b226c799d9')
    if(!scope.memory.local)usage=await generate(messages)
    task.signal.throwIfAborted()
    received=tool.receive(scope.memory,answer)
    answer=received.message
    return
   }
   usage=await generate(messages)
   task.signal.throwIfAborted()
   if(scope.agent||scope.reads||scope.job){
    const agent=await import('./agent.js?v=kgrv-31-test-9106c6b226c799d9')
    const more=await agent.additional(scope,answer,forModel(saved,model),request)
    task.signal.throwIfAborted()
    if(more?.messages){
     if(!chat.temporary)routing.record({model,at:Date.now(),first:Math.round(first-started),kind,usage,ok:true}).catch(()=>{})
     answer=queued='';first=started=usage=undefined
     streamText.data=''
     pending.classList.add('waiting')
     pending.querySelector('[role=status]').textContent='Анализируем дополнительную выборку…'
     usage=await generate(more.messages)
     task.signal.throwIfAborted()
    }
    await verify()
    if(more?.message)received={...more,code:'cancelled'}
    else if(scope.agent)received=agent.receiveAgent(scope,answer,this.key,forModel(saved,model))
    else if(/"read"\s*:/.test(answer))received={message:'Нужны уточнения. Укажите раздел и период.'}
    else if(scope.job&&answer.trim().endsWith('?'))received={message:answer,clarify:true}
   }else received=receiveDay(scope.daily,answer,this.key)??await receiveProposal(scope,answer,this.key)
  }catch(e){
   if(scope?.memory||scope?.job)answer=''
   if(scope?.job)received={code:task.signal.aborted?'cancelled':e.status===409?'conflict':e.code==='truncated'?'truncated':'api',http:e.status}
   if(e.status===401||e.status===403){this.setAccess(emptyAccess());this.hasSession=!!await db.token()}
   if(e.name==='QuotaExceededError'||e.message==='conflict')localError(e)
   else error=!navigator.onLine?api.offline:task.timedOut?'Истекло время ожидания.':task.signal.aborted?'Генерация остановлена.':api.errorText(e)
  }finally{
   cancelAnimationFrame(frame)
   input.readOnly=false
   pending?.remove()
   if(started&&!chat.temporary)routing.record({model,at:Date.now(),first:Math.round((first||performance.now())-started),kind,usage,ok:!!answer&&!error&&(!scope?.agent||!!received?.proposal),cancelled:task.signal.aborted}).catch(()=>{})
   if(scope?.job&&sent){
    const job=scope.job
    job.status=received?.code==='cancelled'?'cancelled':error||received?.code?'error':received?.clarify?'clarify':received?.proposal?'pending':'applied'
    const {logJob}=await import('./agent.js?v=kgrv-31-test-9106c6b226c799d9')
    await logJob(received?.proposal||scope.cancelPlan||job,job.status).catch(()=>{})
    const {diagnose}=await import('./diagnostics.js?v=kgrv-31-test-9106c6b226c799d9')
    diagnose(received?.code||job.status,model,received?.http,received?.proposal?.steps.length)
   }
   if(answer){
    if(scope?.suggestion&&!error&&!received?.proposal){
     received=(await import('./memory-tool.js?v=kgrv-31-test-9106c6b226c799d9')).receive(scope.suggestion)
     if(/(?:запомнил|сохранил|записал|добавил).{0,32}(?:памят|предпочт)|(?:я |уже )запомнил|сохранено в памят/i.test(answer))answer='Сведения можно сохранить после подтверждения.'
    }
    const row={role:'assistant',content:received?.message||answer,time:Date.now(),model,interrupted:!!error}
    if(scope?.job)row.task=scope.job
    if(scope?.blocked||received?.code)row.local=true
    if(received?.memoryCard&&!error&&!task.signal.aborted)row.memoryCard=received.memoryCard
    if(scope?.memory?.local)row.local=true
    if(request?.privateContext||row.memoryCard)row.privateContext=true
    if(request?.evidence.length)row.evidence=request.evidence
    if(received?.proposal&&!error&&!task.signal.aborted)row.proposal={...received.proposal,model}
    if(scope?.shared?.length)row.shared=scope.shared
    const index=chat.count++
    chat.last=row.time
    try{await db.saveChat(chat,[[index,row]])}
    catch(e){
     chat.count--
     if(row.task){
      row.task.status='error'
      const {diagnose}=await import('./diagnostics.js?v=kgrv-31-test-9106c6b226c799d9')
      diagnose('storage',model)
      const {logJob}=await import('./agent.js?v=kgrv-31-test-9106c6b226c799d9')
      await logJob(row.task,'error').catch(()=>{})
      row.content='Ответ не сохранён. Проверьте свободное место.'
     }
     delete row.proposal;delete row.memoryCard;localError(e)
    }
    box.append(this.article(row,index))
   }
   if(error&&sent){
    const failure=document.createElement('div')
    failure.className='aiFailure small'
    failure.setAttribute('role','status')
    failure.textContent=error
    if(!answer){
     const retryButton=document.createElement('button')
     retryButton.textContent='Повторить отправку'
     retryButton.dataset.action='retry'
     box.querySelector('article:last-of-type .aiActions')?.append(retryButton)
    }
    box.append(failure)
   }else if(error&&this.dialog.open)toast(error)
   // Bound the live DOM in long-running conversations as well as on reopen.
   if(this.follow&&chat.count-this.first>pageSize*2){
    const remove=chat.count-this.first-pageSize
    for(const node of [...box.querySelectorAll('article')].slice(0,remove))node.remove()
    this.first+=remove
    if(!box.querySelector('[data-action=older]'))box.prepend(this.moreButton())
   }
   if(this.follow)this.bottom()
   this.finish()
   if(answer&&!error&&!task.signal.aborted)signal(this.key)
   if(error&&sent&&!task.signal.aborted)signal('error')
   if(answer)this.usageChanged=true
  }
 }
}
