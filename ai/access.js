export const domains={training:'Спорт',food:'Питание и вода',health:'Замеры',sleep:'Сон, самочувствие и восстановление',task:'Задачи, привычки и распорядок',care:'Уход',photo:'Фотодневник',calendar:'Календарь'}
export const rights={read:'Чтение',analyze:'Анализ',propose:'Предложения',execute:'Применять после подтверждения',remember:'Записи в общей памяти',send:'Передача модели'}
export const legacy={training:['training','historyAccess','progress'],food:['foodRead'],sleep:['sleepRead'],health:['measurements'],task:['taskRead'],care:['careRead'],photo:['photoRead'],calendar:[]}
export const writing={training:'changes',food:'foodWrite',sleep:'sleepWrite',task:'taskWrite',care:'careWrite',calendar:'calendarWrite'}
export function allows(p,d,right){
 if(!Object.hasOwn(domains,d)||!Object.hasOwn(rights,right))return false
 const explicit=p.policy?.[d]?.[right]
 if(typeof explicit==='boolean')return explicit&&(!(right==='execute'||right==='propose')||!!p[writing[d]])
 // Retain grants from Genesis. New cross-model memory and calendar access are opt-in.
 if(right==='remember')return false
 if(right==='execute'||right==='propose')return !!p[writing[d]]
 return legacy[d].some(k=>p[k]===true)
}
export const readable=(p,d,external=true)=>allows(p,d,'read')&&allows(p,d,'analyze')&&(!external||allows(p,d,'send'))
export const writable=(p,d)=>allows(p,d,'propose')&&allows(p,d,'execute')
export function filterPrefs(p){
 const result={...p,enabled:false,memory:{}}
 for(const [d,keys] of Object.entries(legacy)){
  if(!readable(p,d))for(const k of keys)result[k]=false
  if(writing[d])result[writing[d]]=allows(p,d,'propose')
 }
 return result
}

// Family records retain the original grants for rollback. Only the common
// record authorizes requests after migration. An absent grant is a denial.
const flags=[...Object.values(legacy).flat(),...Object.values(writing),'library']
export function mergeAccess(a={},b={}){
 const shared={accessRev:1,policy:{},denied:{},reviewRights:[]}
 const intersect=(key,l,r)=>{
  if(!!l!==!!r)shared.reviewRights.push(key)
  return !!l&&!!r
 }
 for(const k of flags)shared[k]=intersect(k,a[k],b[k])
 for(const d of Object.keys(domains)){
  const from=d==='photo'?'care':d
  for(const k of Object.keys(rights)){
   if(!a.policy?.[from]&&!b.policy?.[from])continue
   const grant=p=>d==='photo'&&k==='remember'?false:allows(p,from,k)
   const rules=shared.policy[d]??={}
   rules[k]=intersect(d+'-'+k,grant(a),grant(b))
  }
 }
 return shared
}
export function splitPrefs(patch){
 const local={},common={}
 for(const [k,v] of Object.entries(patch)){
  if(flags.includes(k)||['denied','policy','reviewRights'].includes(k))common[k]=v
  else local[k]=v
 }
 return {local,common}
}
export function forModel(p,model){
 const blocked=p.denied?.[model]
 if(!blocked?.length)return p
 const out={...p,policy:{...p.policy}}
 for(const d of blocked){
  if(d==='memory'){out.noMemory=true;continue}
  if(!Object.hasOwn(domains,d))continue
  out.policy[d]=Object.fromEntries(Object.keys(rights).map(k=>[k,false]))
  for(const key of legacy[d])out[key]=false
  if(writing[d])out[writing[d]]=false
 }
 return out
}
