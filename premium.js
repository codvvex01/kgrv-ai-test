import {groups,flagOK} from './policy.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {rules,test} from './remote.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {plan,policies,verifyPlan,lock,paused,restoreStyle} from './entitlement.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {icon,esc,confirmBox} from './core.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {copy} from './ai/clipboard.js?v=kgrv-34-test-f08f0d10a0f47d43'

const mark='<svg class="prK" viewBox="0 0 42 36" aria-hidden="true"><path fill="currentColor" d="M1 33 12 3h9L10 33zM19 17 31 3h11L27 19l6 14H22l-5-12z"/></svg>'
const telegram='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.3 3.2c-.3-.3-.8-.3-1.6 0L2.1 10.4c-1.3.5-1.4 1.2-.3 1.6l4.8 1.5c.8.2 1.3.1 2-.3L18 7c.5-.3.8-.1.4.3l-7.5 6.9c-.7.7-.6 1.4.2 1.9l6.3 4.3c1.3.8 2.1.4 2.4-1.1L22.5 5c.1-.7.1-1.4-.2-1.8Z"/></svg>'
const date=t=>new Date(t).toLocaleString('ru-RU',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})
const left=ms=>ms>=86400000?Math.floor(ms/86400000)+' дн. '+Math.floor(ms/3600000%24)+' ч.':ms>=3600000?Math.floor(ms/3600000)+' ч.':Math.ceil(ms/60000)+' мин.'
function line(p){
 if(p.phase==='checking')return 'Проверяем подписку…'
 if(p.phase==='error')return 'Ошибка проверки · повторить'
 if(p.phase==='offline')return 'Без сети'
 return p.paid?'Активна':p.expired?'Срок истёк или доступ отозван':'Бесплатный тариф'
}
function term(p){
 if(!p.paid)return 'Программы · '+rules.program+' / Фото · '+rules.photo+' / Темы · '+rules.themes.length
 return p.end===null?'Без ограничения срока':'До '+date(p.end)+' · осталось '+left(p.remaining)
}
function details(p){
 return (p.paid&&p.start&&p.start<Date.now()&&p.end>p.start?'<small>С '+date(p.start)+'</small><progress max="'+(p.end-p.start)+'" value="'+(Date.now()-p.start)+'"></progress>':'')
}
const states=p=>'<b>kgrv '+(p.paid?'Premium':'Free')+'</b><small>'+line(p)+'</small>'
export function refreshCard(){
 const root=document.querySelector('[data-plan-card]')
 if(!root)return
 const p=plan()
 root.innerHTML=`<button class="prCard pr full" data-upgrade><span class="prCoin">${mark}</span><span class="grow">${states(p)}<small>${term(p)}</small>${details(p)}<span class="prMore">${p.paid?'Продлить':'Перейти на Premium'} ${icon('right',13)}</span></span></button>
 ${p.paid&&paused()?'<button class="prCheck pr" data-restore>Вернуть оформление и звуки</button>':''}
 ${p.phase==='error'?'<button class="prCheck" data-recheck>Повторить проверку</button>':''}
`
 root.querySelector('[data-upgrade]').onclick=()=>openPremium()
 const restore=root.querySelector('[data-restore]')
 if(restore)restore.onclick=()=>{restoreStyle();refreshCard()}
 const check=root.querySelector('[data-recheck]')
 if(check)check.onclick=()=>verifyPlan(true)
}
const rows=()=>[

 ['Цена за '+rules.days+' дн.','$0','$'+rules.price/100],['Программы',rules.program,'Без лимита'],['Фотодневник',rules.photo+' фото','Без лимита'],['Темы',rules.themes.length,'10 + свои'],
 ['Календарь','Базовый','Полный'],['Запись и история','Да','Да'],['Питание вручную','Да','Да'],
 ...Object.entries(groups).map(([k,t])=>[t,flagOK(rules,k,false,test)?'Да':'—',flagOK(rules,k,true,test)?'Да':'—']),
 ['Резервные копии','Да','Да'],['Офлайн и Liquid Glass','Да','Да']
]
export function premiumContent(){
 const p=plan()
 return `<div class="pr prPage">
 <div class="prHero"><div class="prOrb"><i></i>${mark}</div></div>
 <h1>kgrv <span>premium</span></h1>
 <p class="prLead">Полный доступ. Больше возможностей.</p>
 <div class="prCurrent" data-current-plan>${states(p)}</div>
 <div class="prBenefits">
 ${[['bolt','kgrv intelligence','17 моделей, память и агент'],['bar','Спорт и питание','Программы, аналитика и фото еды'],['calendar','Ваш ритм','Привычки, задачи, темы и звуки']].map(([i,title,n])=>'<div><i>'+icon(i,20)+'</i><span><b>'+title+'</b><small>'+n+'</small></span></div>').join('')}
 </div>
 <section class="prBuy aiPrice">
 <div class="prPrice"><b>$${rules.price/100}</b><span><strong>За ${rules.days} дней</strong><small>Без автопродления</small></span></div>
 <p class="small">Тест · Control Center 3.3</p>
 <details class="prCode"><summary>Активировать промокод</summary>
 <form autocomplete="off"><label>Промокод<input name="promo" type="password" maxlength="256" placeholder="Код из Control Center 3.3" autocapitalize="off" spellcheck="false" autocomplete="off" required></label><button class="prGet">Активировать</button></form></details>
 <p role="status" class="aiStatus small"></p></section>
 <div class="prHow"><button type="button" class="aiOwner" aria-label="Скопировать имя владельца в Telegram @kgrv091">@kgrv091 ${icon('copy',14)}</button>
 <p>Тестовый стенд · Только коды Control Center 3.3. Оплата не нужна. Генерация ИИ отключена.</p></div>
 <details class="prCompare"><summary>Сравнить Free и Premium</summary><table><thead><tr><th>Возможности</th><th>Free</th><th>Premium</th></tr></thead><tbody>${rows().map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table><small>Free действует бессрочно. Доступ к ИИ требует сети. Действуют технические ограничения устройства и поставщика.</small></details>
 <div class="prManage" data-manage></div>
 </div>`
}
export function bindPremium(root,success){
 const $=q=>root.querySelector(q),form=$('form'),status=$('.aiStatus')
 let busy=false,notice=''
 const update=()=>{
  const p=plan()
  $('[data-current-plan]').innerHTML=states(p)+(p.paid?'<small>'+term(p)+'</small>'+details(p):'')
  form.elements.promo.disabled=form.querySelector('button').disabled=!navigator.onLine||busy
  const hint=!navigator.onLine?'Для активации нужен интернет.':''
  if(!busy&&(hint||status.textContent===notice))status.textContent=hint
  notice=hint
  $('[data-manage]').innerHTML=(p.paid||p.expired||p.phase==='error'?'<button class="prCheck">Проверить подписку</button>':'')
  if($('.prCheck'))$('.prCheck').onclick=()=>verifyPlan(true)
 }
 update()
 $('.aiOwner').onclick=()=>copy('@kgrv091')
 form.onsubmit=async e=>{
  e.preventDefault()
  const code=form.elements.promo.value.trim()
  if(!code||busy||!navigator.onLine)return
  busy=true;update()
  if(plan().paid&&!await confirmBox('Новый код заменит текущий доступ. Срок определяет сервер. Уточните у владельца перенос оставшихся дней.','Продолжить')){busy=false;update();return}
  status.textContent='Активируем доступ…'
  const timer=new AbortController(),timeout=setTimeout(()=>timer.abort(),20000)
  try{
   const api=await import('./ai/api.js?v=kgrv-34-test-f08f0d10a0f47d43')
   await api.activate(code,timer.signal)
   form.reset()
   if(!plan().paid)await api.readStatus(timer.signal)
   if(!plan().paid)throw new Error()
   $('.prCode').open=false
   root.querySelector('.prPage').classList.add('prSuccess')
   status.textContent='Premium активирован'
   setTimeout(()=>{if(form.isConnected)success()},760)
  }catch(e){
   busy=false;update()
   status.textContent=e.name==='AbortError'?'Проверьте доступ перед повторной активацией.':(await import('./ai/api.js?v=kgrv-34-test-f08f0d10a0f47d43')).errorText(e)
  }finally{clearTimeout(timeout)}
 }
 return update
}
function popup(body,name){
 const d=document.createElement('dialog')
 d.className='prModal '+name
 d.setAttribute('aria-label','kgrv premium')
 d.innerHTML='<button class="circle prClose" aria-label="Закрыть">'+icon('x',20)+'</button>'+body
 d.querySelector('.prClose').onclick=()=>d.close()
 document.body.append(d)
 d.addEventListener('close',()=>d.remove(),{once:true})
 d.showModal()
 return d
}
export function openPremium(){
 if(document.querySelector('.prFull'))return
 const d=popup(premiumContent(),'prFull')
 const update=bindPremium(d,()=>d.close())
 document.addEventListener('planchange',update)
 d.addEventListener('close',()=>document.removeEventListener('planchange',update),{once:true})
}
export function offer(key){
 if(document.querySelector('.prShort'))return
 const [title,defaultText]=policies[key]
 const desc=rules.flags[key]?.mode==='off'?rules.flags[key].reason:key==='photo'?'Мест в Free · '+rules.photo:defaultText
 const d=popup(`<div class="pr prPrompt"><div class="prLabel">${lock(key)} kgrv premium</div><h2>${esc(title)}</h2><p>${esc(desc)}</p><button class="prGet">Подробнее о Premium</button></div>`,'prShort')
 d.querySelector('.prGet').onclick=()=>{d.close();openPremium()}
}
