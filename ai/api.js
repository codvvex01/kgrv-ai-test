import {allows} from '../entitlement.js?v=kgrv-34-test-4b741bf620ece2dd'
import {confirmed,sessionChanged,plan} from '../entitlement.js?v=kgrv-34-test-4b741bf620ece2dd'
import {available,modelFor,levels} from './models.js?v=kgrv-34-test-4b741bf620ece2dd'
import {token,setToken,forgetToken,maxAnswer} from './store.js?v=kgrv-34-test-4b741bf620ece2dd'

const origin='https://kgrv-control-stage.kagirovvv768.workers.dev/v1/'
const errors={
 400:'Сервер отклонил сообщение. Проверьте текст и модель.',
 401:'Сессия или подписка недействительна. Подключите доступ снова.',
 403:'Сервер отклонил доступ. Проверьте подписку.',
 404:'Модель или сервис недоступны.',
 413:'Слишком большой запрос. Сократите сообщение или отключите контекст.',
 429:'Лимит запросов (HTTP 429). Сервер не указал источник ограничения.',
 503:'Сервис временно недоступен. Повторите позже.'
}
export class ApiError extends Error{
 constructor(status,message){super(message||errors[status]||errors[503]);this.status=status}
}
export const offline='Нет интернета. История и черновики доступны на устройстве.'
export const errorText=e=>!navigator.onLine?offline:e instanceof ApiError?e.message:'Соединение прервано. Проверьте сеть и повторите.'
export function active(status){
 return status?.active===true&&(status.expires_at===null||Number.isFinite(status.expires_at)&&status.expires_at>Date.now())
}

// Only show recognised codes. HTTP 429 can precede generation, including
// on the catalogue check. Never surface untrusted response text.
export async function serverError(response,path){
 const status=response.status
 if(status!==429&&status!==503&&status!==502)return new ApiError(status)
 let code
 try{
  let text=''
  for await(const part of chunks(response,8192))text+=part
  code=JSON.parse(text)?.error
 }catch{/* Non-JSON proxy error or oversized body. */}
 if(status===429){
  const operation=path==='models'?'Проверка моделей':path==='activate'?'Активация':path==='chat/completions'?'Генерация':'Проверка доступа'
  let note=errors[429]
  if(code==='upstream_rate')note='Поставщик ИИ ограничил запросы (HTTP 429). Попробуйте позже.'
  if(code==='quota_exceeded')note='Сервер kgrv отклонил запрос (HTTP 429). Возможны минутная или суточная квота либо отзыв доступа. Проверьте подписку.'
  if(code==='rate_limited')note=path==='activate'?'Слишком много попыток активации с этого IP (HTTP 429). Попробуйте позже.':'Сработала защита kgrv от частых запросов с этого IP (HTTP 429). Попробуйте позже.'
  return new ApiError(status,operation+' · '+note)
 }
 if(code==='upstream_balance')return new ApiError(status,'Поставщик ИИ отклонил оплату сервиса. Обратитесь к владельцу kgrv.')
 if(code==='upstream_auth')return new ApiError(status,'Ошибка авторизации kgrv у поставщика ИИ.')
 if(code==='upstream_unavailable')return new ApiError(status,'Поставщик ИИ недоступен или не ответил вовремя.')
 return new ApiError(status)
}

async function request(path,bearer,signal,body){
 if(path==='chat/completions')throw new ApiError(503,'Генерация отключена на тестовом стенде.')
 if(path!=='activate'&&!bearer)throw new ApiError(401)
 const headers={}
 if(bearer)headers.Authorization='Bearer '+bearer
 if(body)headers['Content-Type']='application/json'
 const response=await fetch(origin+path,{
  cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',credentials:'omit',
  method:body||path==='logout'?'POST':'GET',body,signal,headers
 })
 if(!response.ok){
  if(response.status===401&&bearer){await forgetToken(bearer,true);await sessionChanged()}
  if(response.status===403&&bearer&&path==='status')await confirmed(bearer,{active:false})
  // Never reflect raw server errors, including possible credentials, into UI/logs.
  if(path==='activate'&&response.status!==429){
   const code=response.status===400?await response.json().then(x=>x?.error,()=>null):null
   if(code==='invalid_promo')throw new ApiError(400,'Проверьте код Control Center. Он может быть недействителен, отключён, просрочен или уже использован.')
   throw new ApiError(response.status,'Тестовый сервер активации недоступен (HTTP '+response.status+'). Проверьте сборку kgrv-control-stage и подключение тестовой D1.')
  }
  throw await serverError(response,path)
 }
 return response
}

export async function activate(code,signal){
 const response=await request('activate',null,signal,JSON.stringify({code:code.trim()}))
 const data=await json(response)
 if(response.status!==201||typeof data.token!=='string'||!/^[!-~]{1,4096}$/.test(data.token))throw new ApiError(502)
 try{
  await setToken(data.token)
  if(data.expires_at===null||Number.isSafeInteger(data.expires_at))await confirmed(data.token,{...data,active:true})
  await sessionChanged()
 }
 catch{throw new ApiError(500,'Доступ активирован, но устройство не сохранило сессию. Свяжитесь с администратором.')}
}
export async function logout(signal){
 const bearer=await token()
 if(!bearer)return
 try{
  const data=await json(await request('logout',bearer,signal))
  if(data.ok!==true)throw new ApiError(502)
 }catch(e){if(e.status!==401)throw e}
 await forgetToken(bearer)
 await sessionChanged()
}

export function catalog(rows){
 const ids=available(rows),result=new Map()
 for(const {id,efforts} of rows){
  if(!ids.has(id))continue
  const allowed=Array.isArray(efforts)?efforts.filter(x=>typeof x==='string'&&Object.hasOwn(levels,x)):[]
  result.set(id,[...new Map(allowed.map(k=>[levels[k],k])).values()])
 }
 return result
}
export async function readStatus(signal,bearer){
 const value=bearer??await token()
 if(!value)return null
 const status=await json(await request('status',value,signal))
 await confirmed(value,status)
 return status
}
// Both reads require the same session. No generation can start until
// both responses are validated. Private responses are never cached.
async function inspect(bearer,signal){
 const [status,data]=await Promise.all([
  readStatus(signal,bearer),
  request('models',bearer,signal).then(json)
 ])
 const models=active(status)?catalog(data.data):new Map()
 const vision=new Set(data.data.filter(m=>m?.vision===true&&models.has(m.id)).map(m=>m.id))
 return {status,models,vision}
}
export async function checkAccess(signal,bearer){
 const value=bearer??await token()
 return value?inspect(value,signal):{status:null,models:new Map()}
}

export function validateSelection({status,models},key,model,effort){
 if(!active(status))throw new ApiError(401)
 if(!modelFor(key,model)||!models.has(model))throw new ApiError(404,'Модель недоступна. Выберите другую.')
 if(effort&&!models.get(model).includes(effort))throw new ApiError(400,'Уровень мышления недоступен. Измените выбор.')
}
export async function generate({purpose,key,model,effort,messages,images=[],signal,append,onAccess,verify,onSend}){
 const bearer=await token()
 if(!bearer)throw new ApiError(401)
 const access=await inspect(bearer,signal)
 onAccess(access)
 validateSelection(access,key,model,effort)
 const payload={...(purpose?{purpose}:{}),model,messages,stream:true,max_tokens:2048,...(effort?{reasoning_effort:effort}:{})}
 if(messages.length>100||bytes(JSON.stringify(payload))>24000)throw new ApiError(413)
 if(images.length){
  if(!access.vision.has(model))throw new ApiError(400,'Сервер не подтвердил поддержку фото. Изображения не отправлены.')
  if(images.length>4||images.some(p=>p.image_url.url.length>1048576+23))throw new ApiError(413)
  const last=messages.at(-1)
  payload.messages=[...messages.slice(0,-1),{role:'user',content:[{type:'text',text:last.content},...images]}]
 }
 const body=JSON.stringify(payload)
 await verify?.()
 if(!allows('ai')||purpose==='food'&&!allows('vision')||bearer!==await token())throw new ApiError(401)
 signal.throwIfAborted()
 onSend?.()
 return readReply(await request('chat/completions',bearer,signal,body),model,append)
}
export const bytes=text=>new TextEncoder().encode(text).length

// Count serialized UTF-8 bytes, including escaping, and reserve room for the
// envelope. Keep only complete recent pairs. Never truncate the new question.
export function context(system,history,content){
 const messages=[{role:'system',content:system},{role:'user',content}]
 let size=bytes(JSON.stringify(messages))
 if(size>23600)throw new ApiError(413)
 for(let i=history.length-1;i>0&&messages.length<18;i--){
  const reply=history[i],question=history[i-1]
  if(reply.role!=='assistant'||reply.interrupted||question.role!=='user')continue
  const pair=[question,reply].map(({role,content})=>({role,content}))
  size+=bytes(JSON.stringify(pair))+1
  if(size>23600)break
  messages.splice(1,0,...pair)
  i--
 }
 return messages
}

async function* chunks(response,limit){
 const reader=response.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true})
 let size=0
 try{
  while(true){
   const {value,done}=await reader.read()
   if(done)break
   size+=value.length
   if(size>limit)throw new ApiError(413,'Ответ слишком большой.')
   yield decoder.decode(value,{stream:true})
  }
  yield decoder.decode()
 }finally{await reader.cancel().catch(()=>{})}
}
async function json(response){
 let text=''
 for await(const part of chunks(response,2_000_000))text+=part
 return JSON.parse(text)
}
// Accept CRLF and LF, including split multibyte characters and event frames.
async function* events(response){
 let buffer='',lines=[]
 for await(const text of chunks(response,4_000_000)){
  buffer+=text
  let end
  while((end=buffer.indexOf('\n'))>=0){
   const line=buffer.slice(0,end).replace(/\r$/,'')
   buffer=buffer.slice(end+1)
   if(line.startsWith('data:'))lines.push(line.slice(5).trimStart())
   if(!line&&lines.length){yield lines.join('\n');lines=[]}
  }
 }
 if(buffer.startsWith('data:'))lines.push(buffer.slice(5).trim())
 if(lines.length)yield lines.join('\n')
}

export async function readReply(response,model,append){
 let complete=false,length=0,usage
 function consume(row){
  if(row.error?.code==='rate_limit_exceeded'||row.error?.status===429)
   throw new ApiError(429,'Поставщик ИИ ограничил генерацию во время ответа.')
  if(row.error)throw new ApiError(502)
  if(row.model&&row.model!==model)throw new ApiError(409,'Сервер вернул другую модель. Ответ отклонён.')
  if(row.usage&&[row.usage.prompt_tokens,row.usage.completion_tokens].every(x=>Number.isSafeInteger(x)&&x>=0))
   usage={input:row.usage.prompt_tokens,output:row.usage.completion_tokens}
  const choice=row.choices?.[0]
  if(!choice)return
  let text=choice.delta?.content??choice.message?.content
  if(Array.isArray(text)){
   if(text.some(part=>part?.type!=='text'||typeof part.text!=='string'))throw new ApiError(422,'Неизвестный формат содержимого модели.')
   text=text.map(part=>part.text).join('')
  }
  if(complete&&text)throw new ApiError(422,'Получено продолжение после завершения ответа.')
  if(typeof text==='string'&&text){
   length+=text.length
   if(length>maxAnswer)throw new ApiError(413,'Ответ превысил размер сообщения.')
   append(text)
  }
  if(['length','max_tokens'].includes(choice.finish_reason))throw Object.assign(new ApiError(413,'Ответ обрезан поставщиком. План не применялся.'),{code:'truncated'})
  if(choice.finish_reason&&choice.finish_reason!=='stop')throw new ApiError(422,'Сервер остановил генерацию.')
  if(choice.finish_reason==='stop')complete=true
 }
 if(response.headers.get('content-type')?.includes('text/event-stream')){
  for await(const event of events(response)){
   if(event.trim()==='[DONE]'){complete=true;break}
   let parsed
   try{parsed=JSON.parse(event)}catch{throw Object.assign(new ApiError(502,'Повреждён или оборван поток ответа API.'),{code:'truncated'})}
   consume(parsed)
  }
 }else{
  let row
  try{row=await json(response)}catch(e){
   if(e instanceof ApiError)throw e
   throw new ApiError(502,'API вернул повреждённый или неполный JSON.')
  }
  consume(row);complete=true
 }
 if(!complete)throw Object.assign(new ApiError(502,'Ответ обрезан. Поток прерван до завершения.'),{code:'truncated'})
 if(!length)throw new ApiError(502,'Поставщик вернул пустой ответ.')
 return usage
}
