import {state} from '../core.js?v=kgrv-34-test-7519c4801b9cd94b'
import {library} from './search.js?v=kgrv-34-test-7519c4801b9cd94b'
export async function suggestions(question,permissions){
 if(!permissions.training||!/упражнен|техник|замен|альтернатив|трениров|программ|жим|присед|тяга|подтягив|мышц|бицеп|дельт|гирей|хват|армрест/i.test(question))return []
 const custom=permissions.library&&/мо[иёе]|сво[иёе]|пользовательск/i.test(question)
 const lib=await library(custom?state.custom:[])
 const q=question.replace(/упражнени[яейю]|подбери|техник[ауие]|покажи|какие|помоги|программ[ауые]|заменить|можно|вместо|подходят/gi,' ')
 const items=lib.searchExercises(q,x=>!x.archived,true)
 if(!items.length&&/программ|трениров/i.test(question)){
  for(const name of ['Приседания без веса','Отжимания','Подтягивания','Ягодичный мост без веса','Планка'])items.push(lib.searchExercises(name)[0])
 }
 if(/замен|альтернатив/i.test(question)&&items.length)items.splice(1,0,...lib.getExerciseAlternatives(items[0]).slice(0,4))
 return [...new Set(items)].slice(0,6).map((x,i)=>({
  name:x.name,muscle:x.group,equipment:x.equipment,mode:x.mode,
  ...(!x.local?{reference:x.id,action:lib.tech[x.family][0],...(/техник|выполня/i.test(question)&&i<2?{steps:[x.cue,...lib.tech[x.family].slice(1,4)].filter(Boolean)}:{})}:{custom:x.id})
 }))
}
