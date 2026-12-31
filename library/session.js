import {state,media} from '../core.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {identity} from './identity.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {catalogData,norm} from './search.js?v=kgrv-34-test-f08f0d10a0f47d43'
import {artwork,staticFrame} from './images.js?v=kgrv-34-test-f08f0d10a0f47d43'

let index,collapsed=false
function reference(e,data){
 if(!e)return
 const key=identity(e,state.exerciseLibrary)
 if(key?.startsWith('local-'))return state.custom.find(x=>x.id===key.slice(6))
 if(key)return index.get(key)
 const name=norm(e.name)
 const matches=data.rows.filter(x=>x.mode===e.mode&&x.group===e.muscle&&data.gear[x.tools[0]]===e.equipment&&
   (x.name===e.name||[x.en,...x.aliases].some(y=>norm(y)===name)||norm(x.name)===name))
 if(matches.length===1)return matches[0]
}
function zoom(img,frame,credit){
 const dialog=document.createElement('dialog')
 dialog.className='tr-photo-zoom'
 dialog.innerHTML='<button type="button" aria-label="Закрыть фото">×</button><div><img></div><small></small>'
 const photo=dialog.querySelector('img')
 photo.alt=img.alt;urlFor(img.frameBlob,photo)
 photo.onclick=()=>dialog.classList.toggle('magnify')
 const note=dialog.querySelector('small')
 note.textContent=credit
 let full
 dialog.onclose=()=>{if(full)URL.revokeObjectURL(full);dialog.remove()}
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.onclick=ev=>{if(ev.target===dialog)dialog.close()}
 document.body.append(dialog);dialog.showModal()
 if(frame)staticFrame(frame,'full').then(blob=>{
  if(dialog.open)photo.src=full=URL.createObjectURL(blob)
 }).catch(()=>{})
}
function urlFor(blob,img){
 const url=URL.createObjectURL(blob)
 img.src=url
 img.decode().catch(()=>{}).finally(()=>URL.revokeObjectURL(url))
}
export async function showTechnique(el,current,next){
 if(!el.isConnected)return
 const data=await catalogData()
 index??=new Map(data.rows.map(x=>[x.id,x]))
 const x=reference(current,data),y=reference(next,data)
 if(!el.isConnected)return
 const art=x?.photo||y?.photo?await artwork():null
 const select=row=>{
  const all=row?.pics?.length?row.pics:row?.photo?art.frames[row.media]:[]
  return all.length>3?[all[0],all.at(-1)]:all
 }
 const fetchOne=f=>typeof f==='string'?media(f):staticFrame(f,'standard')
 const frames=select(x)
 if(!el.isConnected)return
 if(!frames.length){
  el.innerHTML='<small>Нет фото техники</small>'
 }else{
  const source=x.photo?art.sources[frames[0].ref]:null
  const label=!source?'Личные фото':source.kind==='photo'?'Фото техники':'Кадры техники'
  const credit=source?source.title+' · '+source.author+' · '+source.license+' · Статичный кадр, WebP. Источники в карточке упражнения.':'Личное фото'
  el.innerHTML='<details><summary></summary><div class="tr-pair"></div><small hidden>Фото недоступно офлайн или не загрузилось</small></details>'
  const details=el.firstChild,strip=details.querySelector('div')
  details.open=!collapsed
  details.ontoggle=()=>{if(el.isConnected)collapsed=!details.open}
  details.querySelector('summary').textContent=label
  await Promise.all(frames.map(async(f,i)=>{
   const a=document.createElement('button'),img=document.createElement('img')
   img.alt=current.name+(frames.length===1?'':' · Фаза '+(i+1)+' из '+frames.length)
   a.type='button';a.disabled=true;a.setAttribute('aria-label','Увеличить · '+img.alt)
   a.append(img);strip.append(a)
   try{
    const blob=await fetchOne(f)
    if(!el.isConnected)return
    img.frameBlob=blob;urlFor(blob,img)
    await img.decode()
    a.onclick=()=>zoom(img,typeof f==='string'?null:f,credit)
    a.disabled=false
   }catch{
    a.remove();details.querySelector('small').hidden=false
   }
  }))
 }
 if(y&&x!==y&&el.isConnected)await Promise.allSettled(select(y).map(fetchOne))
}
