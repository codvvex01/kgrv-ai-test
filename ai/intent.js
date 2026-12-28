import {today,id} from '../core.js?v=kgrv-32-test-654eb4bbc68cd3f7'
import {add} from '../calendar.js?v=kgrv-32-test-654eb4bbc68cd3f7'
import {messages} from './store.js?v=kgrv-32-test-654eb4bbc68cd3f7'
import {ApiError,bytes} from './api.js?v=kgrv-32-test-654eb4bbc68cd3f7'

// Only an unresolved clarification can carry parameters into another turn.
// The transcript owns the original text. Links point exclusively to user rows.
const verbs=/созда|создай|добав|постав|запиш|внес|спланир|состав|измени|поменя|запланир|корректир|переработ|перенес|распиши|организ|обнов|подготов|сдела|замен|удал|разработ|настрой|подбери|заведи|занеси|отметь|сохрани|собери|активир|назнач|скопир|установ|оформи|переимен|убер|редактир|увелич|уменьш|дополни|снизь|разгруз|хочу|добавь|create|add |log |change|update|set /i
const names={
 program:/программ|упражнен|подход|сплит|тренировочн.{0,12}план|план трениров|workout|program/i,
 habit:/привыч|habit/i,task:/задач|дело |task/i,
 water:/вод[аыуеой]|выпил|water/i,
 meal:/завтрак|обед|ужин|перекус|блюд|при[её]м пищ|калори|ккал|бжу|питани|meal/i,
 care:/уход|процедур|гигиен/i,goal:/цель|цели /i,
 calendar:/календар|событи/i,health:/сон(?![а-яё])|сна(?![а-яё])|спал|самочувств|усталост|качеств[оа] сна|восстановлени|пробуждени/i
}
const analyze=/^(?:расскажи|объясни|как |почему |стоит ли|что будет|можно ли|посоветуй|подскажи|сравни|проанализируй)/i
const starts=/^(?:пожалуйста[, ]+)?(?:создай|добавь|запиши|заведи|составь|поставь|внеси|запланируй|новая задача|измени|вместо этого|начни заново|создать|сделай|спланируй|create |add )/i
const cancel=/^(?:отмена|отмени(?: (?:план|задачу|это))?|не надо|забудь план|стоп|отменить)[.! ]*$/i
export function requested(q){
 const plain=q.replace(/[«"“][^"»”]{1,120}[»"”]/g,' ')
 const ops=Object.keys(names).filter(k=>names[k].test(plain))
 if(/распоряд|расписани|план.{0,12}день|спланируй.{0,10}день/i.test(plain)&&!ops.length)ops.push('task','habit','calendar')
 return ops
}
export function action(q){return verbs.test(q)&&!analyze.test(q)}
export function constraints(q,base){
 const fields={}
 const set=(op,k,v)=>{(fields[op]??={})[k]=v}
 let last
 for(const part of q.split(/\n|[;]|,?\s+(?:и\s+)?(?=(?:запиш|добав|созда|постав|внес|заведи|запланир))/i)){
  const ops=requested(part)
  const op=ops.length===1?ops[0]:!ops.length?last:null
  if(!op)continue
  last=op
  const time=part.match(/(?:^|\D)(\d{1,2}:\d\d)(?!\d)/)?.[1]
  const date=part.match(/\d{4}-\d\d-\d\d/)?.[0]||(/послезавтра/i.test(part)?add(base,2):/завтра(?!к)/i.test(part)?add(base,1):/вчера/i.test(part)?add(base,-1):/сегодня/i.test(part)?base:null)
  if(date)set(op,'date',date)
  if(time&&op!=='health')set(op,'time',time.padStart(5,'0'))
  if(op==='water'){
   const volume=part.match(/(\d+(?:[.,]\d+)?)\s*(мл|литр[аов]*|л(?![а-яё])|ml)/i)
   if(volume)set(op,'ml',+volume[1].replace(',','.')*(/^л/i.test(volume[2])?1000:1))
  }
  if(['habit','task','goal','calendar','care'].includes(op)){
   if(/каждый день|ежедневно/i.test(part))set(op,'repeat','daily')
   const title=part.match(/[«"“]([^"»”]+)[»"”]/)?.[1]
   if(title)set(op,'name',title)
  }
 }
 return fields
}
export async function turn(chat,prior,question,rev,retry){
 const text=question.content.trim()
 const last=prior.at(-1),old=last?.task
 const cancelPlan=cancel.test(text)&&last?.proposal?.agent&&(last.proposal.status||'pending')==='pending'?last.proposal:null
 const restates=/^(?:запиши|поставь) (?:на |в )?(?:завтра|сегодня|вчера|\d)/i.test(text)
 const resume=last?.role==='assistant'&&old?.status==='clarify'&&!last.interrupted&&!question.files?.length&&(!starts.test(text)||restates)&&!analyze.test(text)
 const base=resume?old.base:today(),parts=[],indexes=resume?old.indexes.slice():[]
 if(resume){
  for(const i of indexes){
   if(!Number.isInteger(i)||i<0||i>=chat.count)throw new ApiError(409,'Нужен новый запрос. Исходная задача изменилась.')
   const [r]=await messages(chat,i,i)
   if(r?.role!=='user'||r.job!==old.id||r.files?.length)throw new ApiError(409,'Не удалось восстановить параметры задачи.')
   parts.push(r.content)
  }
 }
 parts.push(text)
 const q=parts.join('\n')
 if(bytes(q)>21500)throw new ApiError(413,'Уточнения не помещаются в запрос. Сократите задачу.')
 const task={id:resume?old.id:cancelPlan?.id||retry&&question.job||id(),base,status:'new',indexes:[...indexes,chat.count-(retry?1:0)],accessRev:rev}
 const cancelled=cancel.test(text)
 const params=constraints(q,base)
 return {task,q,params,cancelPlan,cancelled,resume,ask:resume&&!last.privateContext&&old.accessRev===rev?last.content.slice(0,480):''}
}
