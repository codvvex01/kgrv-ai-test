import {ApiError} from './api.js?v=kgrv-31-test-df9b2b75bf35ae95'
export const engines={papers:'Публикации · Europe PMC',guide:'Рекомендации · Europe PMC',wiki:'Справка · Википедия',tech:'Разработка · Stack Overflow',rfc:'Стандарты · IETF RFC'}
function endpoint(key,q){
 if(key==='papers'||key==='guide')return 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?'+new URLSearchParams({query:key==='guide'?'('+q+') AND PUB_TYPE:"Guideline"':q,format:'json',pageSize:4,resultType:'core'})
 if(key==='wiki')return 'https://ru.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',list:'search',srsearch:q,format:'json',origin:'*',srlimit:4})
 if(key==='tech')return 'https://api.stackexchange.com/2.3/search/advanced?'+new URLSearchParams({site:'stackoverflow',q,pagesize:4,filter:'withbody'})
 if(key==='rfc')return 'https://api.crossref.org/works?'+new URLSearchParams({'query.title':q,filter:'prefix:10.17487',rows:4})
 throw new ApiError(400)
}
const clean=s=>String(s||'').slice(0,6000).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
export function parse(key,d){
 const out=[]
 function add(url,title,body,date){
  title=clean(title).slice(0,180)
  if(!title||out.some(r=>r.url===url))return
  out.push({url,title,snippet:clean(body).slice(0,600),date:/^\d{4}(-\d{1,2}){0,2}$/.test(date)?String(date):'',at:Date.now()})
 }
 if(key==='papers'||key==='guide'){
  for(const x of d.resultList.result.slice(0,4))
   if(/^[A-Z]{2,6}$/.test(x.source)&&/^[a-z0-9_-]+$/i.test(x.id))
    add('https://europepmc.org/article/'+x.source+'/'+x.id,x.title,x.abstractText,x.firstPublicationDate||x.pubYear)
 }else if(key==='wiki'){
  for(const x of d.query.search.slice(0,4))if(Number.isSafeInteger(x.pageid)&&x.pageid>0)
   add('https://ru.wikipedia.org/?curid='+x.pageid,x.title,x.snippet)
 }else if(key==='tech'){
  for(const x of d.items.slice(0,4))if(Number.isSafeInteger(x.question_id)&&x.question_id>0)
   add('https://stackoverflow.com/questions/'+x.question_id,x.title,x.body,new Date(x.creation_date*1000).toISOString().slice(0,10))
 }else if(key==='rfc'){
  for(const x of d.message.items.slice(0,4)){
   const n=x.DOI?.match(/^10\.17487\/rfc(\d{1,6})$/i)?.[1]
   if(n)add('https://www.rfc-editor.org/rfc/rfc'+Number(n)+'.html',x.title?.[0],x.abstract,x.published?.['date-parts']?.[0]?.join('-'))
  }
 }
 return out
}
export async function search(key,q,signal){
 if(!q.trim()||q.length>180)throw new ApiError(400,'Уточните поисковый запрос.')
 const controller=new AbortController()
 const cancel=()=>controller.abort()
 signal.throwIfAborted()
 signal.addEventListener('abort',cancel,{once:true})
 const timeout=setTimeout(cancel,12000)
 try{
  const res=await fetch(endpoint(key,q),{redirect:'error',referrerPolicy:'no-referrer',credentials:'omit',cache:'no-store',signal:controller.signal})
  if(!res.ok||!res.headers.get('content-type')?.includes('json'))throw Error()
  const reader=res.body.getReader(),decoder=new TextDecoder()
  let text='',size=0
  for(;;){
   const {done,value}=await reader.read()
   if(done)break
   size+=value.length
   if(size>350000)throw Error()
   text+=decoder.decode(value,{stream:true})
  }
  const sources=parse(key,JSON.parse(text+decoder.decode()))
  if(!sources.length)throw new ApiError(404,'Ничего не найдено. Измените запрос или источник.')
  return sources
 }catch(e){if(e instanceof ApiError)throw e;throw new ApiError(503,'Источник недоступен. Попробуйте позже или выберите другой.')}
 finally{clearTimeout(timeout);cancel();signal.removeEventListener('abort',cancel)}
}
