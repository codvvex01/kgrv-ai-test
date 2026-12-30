import {models} from './ai/models.js?v=kgrv-34-test-85b3a63909773fac'
export const groups={analytics:'Аналитика',tasks:'Задачи',habits:'Привычки',recipes:'Рецепты',saved:'Сохранённые блюда',themes:'Редактор тем',sounds:'Звуковые наборы',custom:'Свои звуки',vision:'Анализ фото',ai:'kgrv intelligence'}
export const palette=['Original','AMOLED','Arctic','Crimson','Ocean','Emerald','Violet','Silver','Gold','Light']
const catalog=Object.values(models).flat().map(([id,label])=>({id,label,enabled:true,auto:true,input:null,output:null}))
export const standard={price:1200,days:30,program:1,photo:10,themes:['Original','AMOLED','Light'],flags:Object.fromEntries(Object.keys(groups).map(k=>[k,{mode:'premium',reason:''}])),models:catalog,primary:catalog[0].id}
export const flagOK=(cfg,key,paid,test=false)=>({all:true,premium:paid,test:test&&(!['ai','vision'].includes(key)||paid),off:false})[cfg.flags[key]?.mode]===true
export function validate(x){
 const ok=b=>{if(!b)throw Error('Проверьте параметры конфигурации')}
 const count=(n,max)=>Number.isInteger(n)&&n>=1&&n<=max
 const str=(s,n)=>typeof s==='string'&&s.length<=n&&!/[<>&"'`\u0000-\u001f]/.test(s)
 ok(count(x.price,1e8)&&count(x.days,3650)&&count(x.program,10000)&&count(x.photo,100000))
 ok(Array.isArray(x.themes)&&x.themes.length&&new Set(x.themes).size===x.themes.length&&x.themes.every(i=>palette.includes(i)))
 const flags={}
 for(const k of Object.keys(groups)){
  const {mode,reason}=x.flags[k]
  ok(['premium','test','off','all'].includes(mode)&&str(reason,180)&&(mode!=='off'||reason.trim()))
  ok(!(['ai','vision'].includes(k)&&mode==='all'))
  flags[k]={mode,reason}
 }
 ok(Array.isArray(x.models)&&x.models.length===catalog.length&&new Set(x.models.map(m=>m.id)).size===catalog.length)
 const list=x.models.map(({id,label,enabled,auto,input,output})=>{
  ok(catalog.some(m=>m.id===id)&&str(label,50)&&label.trim()&&typeof enabled==='boolean'&&typeof auto==='boolean')
  ok([input,output].every(v=>v===null||Number.isFinite(v)&&v>=0&&v<=1e5))
  return {id,label,enabled,auto,input,output}
 })
 ok(list.some(m=>m.enabled&&m.id===x.primary)&&list.some(m=>m.enabled&&m.auto)&&new Set(list.map(m=>m.label)).size===list.length)
 return {price:x.price,days:x.days,program:x.program,photo:x.photo,themes:x.themes,flags,models:list,primary:x.primary}
}
