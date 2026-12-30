import {identity,register} from './identity.js?v=kgrv-34-test-9765b59e5250356d'
// The index lives only in this module. No personal records are sent to a search service.
const latin='а:a б:b в:v г:g д:d е:e ж:zh з:z и:i й:i к:k л:l м:m н:n о:o п:p р:r с:s т:t у:u ф:f х:kh ц:ts ч:ch ш:sh щ:shch ь: ъ: ы:y э:e ю:yu я:ya'
const table=Object.fromEntries(latin.split(' ').map(p=>p.split(':')))
const roman=s=>s.replace(/[а-я]/g,c=>table[c])
export const norm=s=>String(s??'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').trim()
const words=s=>norm(s).split(' ').filter(x=>x.length>1&&!['для','безусловно','на','со','от','по','из','упражнения','упражнение'].includes(x))
const stem=w=>w.length>4?w.replace(/(иями|ами|ями|ыми|ой|ая|ые|ом|ов|ей|ью|ях|ах|ую|ие|ам|ям|[ыуяаеиию])$/,''):w
function near(a,b){
 if(a.length<4||Math.abs(a.length-b.length)>1)return false
 if(a.length>b.length)[a,b]=[b,a]
 let i=0
 while(i<a.length&&a[i]===b[i])i++
 return a.slice(i+Number(a.length===b.length))===b.slice(i+1)||
  (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
export function createLibrary(data,tech,custom=[],prefs){
 const {gear,mus,groups}=data
 const rows=data.rows.map(x=>({...x,muscle:x.group,equipment:gear[x.tools[0]],motion:tech[x.family][0]}))
 register(rows)
 for(const x of custom)rows.push({...x,id:'local-'+x.id,local:x.id,group:x.muscle,primary:x.primary||[],secondary:x.secondary||[],tools:x.tools||[],category:x.category||'Свои',aliases:[],motion:x.motion||'Своё',family:null})
 const byId=new Map(),byName=new Map(),index=[],terms=new Map()
 for(const x of rows){
  byId.set(x.id,x)
  const names=[x.name,x.en,...x.aliases].map(norm).filter(Boolean)
  for(const name of new Set(names)){
   if(!byName.has(name))byName.set(name,[])
   byName.get(name).push(x)
  }
  const main=names.join(' '),meta=[x.group,x.motion,x.category,x.equipment,...x.primary.map(k=>mus[k]),...x.tools.map(k=>gear[k]),x.home?'домашние дома':'',x.tools.includes('lever')?'Hammer Strength':''].join(' ')
  const keys=[...new Set(words(main+' '+roman(main)))]
  index.push({x,names,group:norm(x.group),keys,bases:keys.map(stem),
   tags:' '+words(meta).join(' '),secondary:' '+words(x.secondary.map(k=>mus[k]).join(' ')).join(' ')})
 }
 function searchExercises(query='',predicate=()=>true,loose=false){
  const q=norm(query).slice(0,200),results=[]
  if(!q)return rows.filter(x=>predicate(x))
  // Retain only per-term similarity scores. Permissions, filters and ranking are evaluated afresh.
  const parts=words(q).slice(0,12).map(value=>{
   const word=stem(value)
   if(!terms.has(word)){
    if(terms.size>=48)terms.delete(terms.keys().next().value)
    terms.set(word,{word,prefix:' '+word,weights:new Uint8Array(index.length)})
   }
   return terms.get(word)
  })
  for(let i=0;i<index.length;i++){
   const {x,names,group,keys,bases,tags,secondary}=index[i]
   if(!predicate(x))continue
   let score=group===q?5500:names[0]===q?10000:names.includes(q)?9000:names.some(n=>n.startsWith(q))?7000:0
   if(!score){
    for(const {word,prefix,weights} of parts){
     let n=weights[i]-1
     if(n<0){
      n=keys.includes(word)?60:keys.some(s=>s.startsWith(word))?45:tags.includes(prefix)?28:
       (word.length>3&&keys.some(s=>s.includes(word)))?20:secondary.includes(prefix)?12:
       keys.some((s,j)=>near(word,s)||near(word,bases[j]))?6:0
      weights[i]=n+1
     }
     if(!n&&!loose){score=0;break}
     score+=n
    }
   }
   if(score)results.push([score,x])
  }
  return results.sort((a,b)=>b[0]-a[0]).map(r=>r[1])
 }
 const getExerciseById=id=>byId.get(Object.hasOwn(data.redirects,id)?data.redirects[id]:id)
 function resolve(e){
  const key=identity(e,prefs)
  if(key)return getExerciseById(key)
  const list=byName.get(norm(e.name))?.filter(x=>x.mode===e.mode&&x.group===e.muscle&&x.equipment===e.equipment)
  if(list?.length===1)return list[0]
 }
 function getExerciseAlternatives(x){
  const rank=y=>Number(x.family&&x.family===y.family||false)*20+10*x.primary.filter(k=>y.primary.includes(k)).length+
   2*x.secondary.filter(k=>y.secondary.includes(k)).length+3*(y.equipment===x.equipment)+2*(x.one===y.one)+(x.level===y.level)
  return rows.filter(y=>x!==y&&!y.archived&&(x.group===y.group||x.family&&x.family===y.family)&&
   (x.family&&x.family===y.family||x.primary.some(k=>y.primary.includes(k)))).sort((a,b)=>rank(b)-rank(a))
 }
 function getUserExerciseHistory(x,history){
  return history.flatMap(h=>h.exercises.filter(e=>resolve(e)===x).map(e=>({date:h.date,started:h.started,e,sets:e.sets.filter(s=>s.done&&!s.warmup)})))
   .filter(r=>r.sets.length).sort((a,b)=>b.date.localeCompare(a.date)||b.started-a.started)
 }
 return {rows,gear,mus,groups,tech,resolve,getExerciseById,searchExercises,getExerciseAlternatives,getUserExerciseHistory,
  getExercisesByMuscle:k=>rows.filter(x=>x.group===k||x.primary.includes(k)),
  getExercisesByEquipment:k=>rows.filter(x=>x.equipment===k||x.tools.includes(k)),getCustomExercises:()=>rows.filter(x=>x.local)}
}
let pending,cached,catalog
export function catalogData(){return catalog??=json('index.json').catch(e=>{catalog=null;throw e})}
export const asset=path=>new URL(path+new URL(import.meta.url).search,import.meta.url)
export async function json(path){
 const r=await fetch(asset(path),{credentials:'omit',redirect:'error'})
 if(!r.ok)throw Error('Нет локальной копии')
 return r.json()
}
export async function library(custom,prefs){
 pending??=Promise.all([catalogData(),json('technique.json')]).catch(err=>{pending=null;throw err})
 const [data,tech]=await pending
 if(data.schema!==1)throw Error('Формат справочника')
 if(custom?.length||prefs?.links?.length)return createLibrary(data,tech,custom,prefs)
 return cached??=createLibrary(data,tech)
}
