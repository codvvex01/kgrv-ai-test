import {rules} from '../remote.js?v=kgrv-34-test-7519c4801b9cd94b'
import {models} from './models.js?v=kgrv-34-test-7519c4801b9cd94b'
import {loadRecord,modifyRecord} from './store.js?v=kgrv-34-test-7519c4801b9cd94b'
import {ApiError} from './api.js?v=kgrv-34-test-7519c4801b9cd94b'
export const modes={balanced:'Сбалансированный',quality:'Сложные задачи',speed:'Скорость'}
export const stats=async()=>await loadRecord('usage')||[]
export function record(row){
 return modifyRecord('usage',saved=>[row,...(saved||[])].slice(0,200))
}
export function rank(access,question,mode,agent,history,current){
 const images=question.files?.some(f=>f.image)
 const complex=agent||question.files?.some(f=>!f.image)||question.content.length>600||/анализ|сравн|программ|план|причин/i.test(question.content)
 const kind=images?'image':agent?'agent':complex?'complex':'text'
 const choices=[]
 for(const [key,list] of Object.entries(models))for(const [model,label] of list){
  if(!rules.models.some(m=>m.id===model&&m.auto&&m.enabled)||!access.models.has(model)||images&&!access.vision?.has(model))continue
  const samples=history.filter(r=>r.model===model&&r.kind===kind&&!r.cancelled).slice(0,12)
  const success=samples.filter(r=>r.ok)
  const latency=success.length?success.reduce((a,r)=>a+r.first,0)/success.length:2500
  const reliable=(success.length+2)/(samples.length+3)
  const efforts=access.models.get(model)
  const depth=complex&&efforts.some(x=>['high','xhigh','extra_high'].includes(x))
  const score=reliable*4+(depth?(mode==='speed'?.2:1):0)-Math.log1p(latency/1000)*(mode==='speed'?2:mode==='quality'?.2:1)+(model===current?.1:0)
  choices.push({key,model,label,score,kind,effort:mode==='quality'&&depth?efforts.find(x=>x==='high'||x==='xhigh'||x==='extra_high'):''})
 }
 if(!choices.length)throw new ApiError(400,images?'Нет доступных моделей с подтверждённым анализом фото.':'Нет доступных моделей.')
 return choices.sort((a,b)=>b.score-a.score)[0]
}
