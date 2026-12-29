import {consent} from './remote.js?v=kgrv-33-test-107372c6840d5c40'
import {plan,need,restoreStyle,paused} from './entitlement.js?v=kgrv-33-test-107372c6840d5c40'
import {data,form,change,toggle as cardSwitch} from './daily.js?v=kgrv-33-test-107372c6840d5c40'
import {closeSheet} from './core.js?v=kgrv-33-test-107372c6840d5c40'
import {supportsVibration,updateVolume} from './signals.js?v=kgrv-33-test-107372c6840d5c40'
import {state,save,saveMedia,id,media,esc,icon,sheet,toast,go} from './core.js?v=kgrv-33-test-107372c6840d5c40'
import {apply} from './appearance.js?v=kgrv-33-test-107372c6840d5c40'
import {resizePhoto} from './diary.js?v=kgrv-33-test-107372c6840d5c40'
import {exportBackup,importBackup,rollback,wipe} from './backup.js?v=kgrv-33-test-107372c6840d5c40'
import {pickers,fillRange} from './controls.js?v=kgrv-33-test-107372c6840d5c40'
import {refreshCard} from './premium.js?v=kgrv-33-test-107372c6840d5c40'
export function profile(host){
 const s=state.settings,p=state.profile
 const options=(label,k,items)=>`<div class="setting">${label}<select data-caption="${label}" data-pref="${k}">${Object.entries(items).map(([v,n])=>`<option value="${v}" ${s[k]===v?'selected':''}>${n}</option>`).join('')}</select></div>`
 const range=(label,k,min=0,max=1,step=.05)=>`<label class="tune">${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${s[k]}" data-pref="${k}"></label>`
 const toggle=(k,label,glyph)=>`<label class="setting pref">${icon(glyph,19)}<span class="grow">${label}</span><input type="checkbox" role="switch" data-pref="${k}" ${s[k]?'checked':''}></label>`
 const link=(key,title,glyph)=>`<button id="${key}" class="setting full ${key==='wipe'?'danger':''}">${icon(glyph,19)}<span class="grow">${title}</span>${icon('right',15)}</button>`
 host.innerHTML=`<section class="preferences">
 <h1>Профиль</h1>
 <div class="identity row"><button id="avatar" aria-label="Фото профиля">${icon('user',34)}</button><input id="pic" type="file" accept="image/*" hidden>
 <div class="grow"><h2>${esc(p.name||'Мой профиль')}</h2><p class="small muted">С ${state.created.split('-').reverse().join('.')} · Тренировок — ${state.history.length}</p></div><button id="edit" aria-label="Изменить профиль" class="circle">${icon('edit',18)}</button></div>
 <div data-plan-card></div><div class="prefColumns">
 <section><h2>Тренировки</h2><div class="group">
 ${options('Вес','unit',{'кг':'Килограммы','фунт':'Фунты'})}
 <label class="setting">Шаг веса<input type="number" step="any" min=".001" data-pref="step" required value="${s.step}"></label></div>
 <p>Вес и шаг применяются к новым упражнениям и калькулятору. Сохранённые упражнения не изменятся.</p>
 <div class="group">${toggle('autoRest','Автостарт отдыха','hourglass')}${toggle('autofill','Прошлые результаты','history')}${toggle('warmup','Расчёт разминки','bolt')}${toggle('sound','Звуки','audio')}${supportsVibration()?toggle('vibrate','Вибрация','phone'):''}</div>
 <p>При блокировке экрана браузер может отключить сигнал или вибрацию.</p></section>
 <section><h2>Внешний вид</h2><div class="group">${options('Качество графики','quality',{auto:'Автоматически',high:'Максимальное',balanced:'Сбалансированное',low:'Облегчённое'})}
 ${range('Интенсивность стекла','glass')}${range('Плотность фона','opacity')}${range('Анимации','motion')}${range('Размер текста','font',14,21,1)}
 ${link('colors','Темы и цвета','settings')}</div>
 <h2 class="soundTitle">Звуки и уведомления</h2><div class="group">${link('sounds','Сигналы и громкость','audio')}</div></section>
 <section><h2>Модули и приватность</h2><div class="group">${link('modules','Карточки главной','settings')}${link('privacy','Доступ kgrv intelligence','shield')}</div>
 <p>Общая память доступна в меню «Ещё». Разрешения общие для всех 17 моделей. Фотографии и документы отправляются только по вашему выбору.</p>
 <label class="row"><input type="checkbox" id="ccConsent">Техническая диагностика</label>
 <p class="muted small">По желанию передаются категория сбоя, версия приложения, семейство браузера и тип устройства. Без сообщений, документов и фото. Измерение задержек начнётся при следующем запуске. Отключить можно здесь.</p>
 <h2>Управление данными</h2>
 <div class="group">${link('backup','Полная копия с фото','download')}${link('lite','Копия без фотографий','copy')}${link('import','Импорт копии','upload')}<input type="file" id="file" accept=".json,application/json" hidden>${link('undo','Локальный снимок','history')}</div>
 <p>Данные хранятся на устройстве. Браузер может очистить хранилище. Сохраняйте копии отдельно. Переписки, вложения чатов и сессия не входят в копию профиля. Экспорт текста доступен в истории ИИ.</p>
 <div class="group">${link('wipe','Очистить данные','trash')}</div></section>
 </div><p class="muted small">kgrv · 3.3 · Тест · отдельные локальные данные · Control Center</p></section>`
 refreshCard()
 pickers(host)
 const $=q=>host.querySelector(q)
 $('#ccConsent').checked=consent()
 $('#ccConsent').onchange=e=>consent(e.target.checked)
 if(p.avatar)media(p.avatar).then(b=>{
  if(!b||!host.isConnected)return
  const i=new Image(),url=URL.createObjectURL(b)
  i.onload=i.onerror=()=>URL.revokeObjectURL(url);i.style='width:76px;height:76px;object-fit:cover';i.src=url;i.alt='Фото профиля';$('#avatar').replaceChildren(i)
 })
 $('#avatar').onclick=()=>$('#pic').click()
 $('#pic').onchange=async e=>{
  if(!e.target.files[0])return
  const old=p.avatar
  try{
   const blob=await resizePhoto(e.target.files[0],400)
   p.avatar=id();await saveMedia({put:[[p.avatar,blob]],del:old?[old]:[]},true);profile(host)
  }catch{p.avatar=old;toast('Фото не сохранено. Проверьте формат и свободное место.')}
 }
 $('#edit').onclick=()=>{
  const d=sheet(`<h2>Мой профиль</h2><form class="stack"><label>Имя<input value="${esc(p.name)}"></label><button class="btn primary">Сохранить</button><button type="button" class="btn" id="change">Выбрать фото</button>${p.avatar?'<button type="button" id="remove" class="btn danger">Удалить фото</button>':''}</form>`)
  d.querySelector('form').onsubmit=async e=>{e.preventDefault();p.name=d.querySelector('input').value.trim();await save();go(4)}
  d.querySelector('#change').onclick=()=>{$('#pic').click();closeSheet()}
  if(p.avatar)d.querySelector('#remove').onclick=async()=>{const old=p.avatar;p.avatar=null;await saveMedia({del:[old]},true);go(4)}
 }
 host.querySelectorAll('[data-pref]').forEach(input=>{
  const k=input.dataset.pref
  const set=()=>{
   if(['glass','opacity'].includes(k)){
    if(!need('themes')){input.value=s[k];fillRange(input);return false}
    if(paused()){restoreStyle();refreshCard()}
   }
   s[k]=input.type==='checkbox'?input.checked:input.tagName==='SELECT'?input.value:input.valueAsNumber;apply()}
  if(input.type==='range'){fillRange(input);input.oninput=()=>{fillRange(input);set()}}
  input.onchange=()=>{if(!input.checkValidity()){input.value=s[k];return toast('Укажите положительный шаг веса')}if(set()===false)return;if(k==='sound')updateVolume();save()}
 })
 const openStudio=async mode=>{
  try{
   const {openStudio}=await import('./studio.js?v=kgrv-33-test-107372c6840d5c40')
   if(host.isConnected)await openStudio(mode,()=>{refreshCard();for(const n of host.querySelectorAll('[data-pref][type=checkbox]'))n.checked=s[n.dataset.pref]})
  }catch{toast('Не удалось открыть настройки. Проверьте обновление приложения.')}
 }
 $('#modules').onclick=()=>{
  const keys={sport:'Тренировка',meal:'Питание',water:'Вода',task:'Распорядок',health:'Восстановление'}
  const hidden=new Set(data().hidden)
  const switches=form('Карточки главной',Object.entries(keys).map(([k,l])=>cardSwitch(k,l,!hidden.has(k))).join(''),async v=>{
   await change(d=>d.hidden=Object.keys(keys).filter(k=>v[k]!=='on'));if(switches.isConnected)closeSheet()
  },null,'Сохранить')
  switches.classList.add('modulePrefs')
 }
 $('#privacy').onclick=()=>{
  import('./ai/shell.js?v=kgrv-33-test-107372c6840d5c40').then(m=>m.openAssistant('claude',true,true))
 }
 $('#colors').onclick=()=>openStudio('colors')
 $('#sounds').onclick=()=>openStudio('sounds')
 $('#backup').onclick=()=>exportBackup(true);$('#lite').onclick=()=>exportBackup(false)
 $('#import').onclick=()=>$('#file').click()
 $('#file').onchange=e=>{importBackup(e.target.files[0]);e.target.value=''}
 $('#undo').onclick=rollback;$('#wipe').onclick=wipe
}
