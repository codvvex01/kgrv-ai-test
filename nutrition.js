import {number,requireValue as check,fmt,text,isDate,isTime,uid} from './daily.js?v=kgrv-30-test-4-0d0806a002ef1b4e'
export const nutrients={kcal:'ккал',proteinG:'Белки',fatG:'Жиры',carbsG:'Углеводы'}
export const keys=Object.keys(nutrients)
export const totals=list=>Object.fromEntries(keys.map(k=>[k,list.reduce((a,x)=>a+x[k],0)]))
export const sources=['Пользователь','Этикетка','Оценка ИИ']
export const bases=['На 100','На порцию']
export const units=['г','мл']
export function portion(raw){
 const {unit,basis,energy,name}=raw
 check(units.includes(unit)&&bases.includes(basis)&&['ккал','кДж'].includes(energy)&&text(name),'Укажите название и единицу измерения')
 const amount=number(raw.amount,100000,.001),count=number(raw.count,1000,.001)
 const factor=count*(basis===bases[0]?amount/100:1)
 const input=Object.fromEntries(keys.map(k=>[k,number(raw[k],1000000)]))
 const result={name:name.trim(),amount,count,unit,basis,energy,input}
 for(const k of keys){
  const n=input[k]*factor/(k==='kcal'&&energy==='кДж'?4.184:1)
  check(n<=1e7,'Слишком большое значение')
  result[k]=n
 }
 return result
}
export function recipe(items,yieldG,grams){
 const total=totals(items)
 const weight=number(yieldG,100000,.001),amount=number(grams,100000,.001)
 return {...Object.fromEntries(keys.map(k=>[k,total[k]*amount/weight])),amount,unit:'г',count:1,yieldG:weight,items}
}
export const macros=v=>keys.slice(1).map((k,i)=>'БЖУ'[i]+' '+fmt(v[k])).join(' · ')+' г'
export function estimation(reply){
 const raw=reply.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'')
 let result
 try{result=JSON.parse(raw)}catch{throw Error('Не удалось прочитать оценку. Уточните данные или заполните вручную.')}
 const allowed=(r,list)=>r&&typeof r==='object'&&!Array.isArray(r)&&Object.keys(r).every(k=>list.includes(k))
 const note=s=>s==null||typeof s==='string'&&s.length<=700
 const err='Некорректная оценка. Проверьте фото или заполните вручную.'
 check(allowed(result,['schemaVersion','dishName','items','uncertaintyNote','clarificationQuestions','rangeKcal'])&&result.schemaVersion===1&&note(result.uncertaintyNote),err)
 const {dishName,items,clarificationQuestions=[],rangeKcal}=result
 check(Array.isArray(clarificationQuestions)&&clarificationQuestions.length<=8&&clarificationQuestions.every(q=>text(q,300)),err)
 check(Array.isArray(items)&&items.length<=30,err)
 check(items.length&&text(dishName),'Не удалось определить блюдо. Сделайте другое фото, уточните состав или добавьте вручную.')
 for(const item of items){
  check(allowed(item,['name','estimatedGrams',...keys,'assumptions','basis'])&&(!Object.hasOwn(item,'basis')||['per100','whole'].includes(item.basis))&&text(item.name)&&note(item.assumptions),err)
  for(const k of ['estimatedGrams',...keys])check(item[k]===null||Number.isFinite(item[k])&&item[k]>=0&&item[k]<=100000,err)
 }
 if(rangeKcal!=null)check(Array.isArray(rangeKcal)&&rangeKcal.length===2&&rangeKcal.every(n=>Number.isFinite(n)&&n>=0&&n<=1e6)&&rangeKcal[0]<=rangeKcal[1]&&text(result.uncertaintyNote,700),err)
 return result
}
export function validFood(r){
 if(!isDate(r.date)||!isTime(r.time))return false
 if(r.kind==='water')return Number.isFinite(r.ml)&&r.ml>0&&r.ml<=10000
 if(!text(r.name)||!text(r.group)||!sources.includes(r.source)||typeof r.note!=='string'||r.note.length>1200)return false
 if(r.images&&(!Array.isArray(r.images)||r.images.length>4||!r.images.every(k=>uid(k)&&k.startsWith('meal-'))))return false
 const validPart=x=>{
  if(!x||!Number.isFinite(x.amount)||!Number.isFinite(x.count)||!x.input||Object.keys(x.input).length!==keys.length||!keys.every(k=>Number.isFinite(x.input[k])))return false
  const actual=portion({...x,...x.input})
  return keys.every(k=>actual[k]===x[k])
 }
 if(!r.items)return validPart(r)
 if(!Number.isFinite(r.amount)||!Number.isFinite(r.yieldG)||!Array.isArray(r.items)||!r.items.length||r.items.length>30||!r.items.every(x=>validPart(x)&&x.unit==='г')||r.unit!=='г'||r.count!==1)return false
 const actual=recipe(r.items,r.yieldG,r.amount)
 return keys.every(k=>r[k]===actual[k]&&Number.isFinite(r[k]))
}
