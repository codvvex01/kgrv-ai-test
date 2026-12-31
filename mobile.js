const send=data=>fetch('/result',{method:'POST',body:JSON.stringify(data)})
const net=window.fetch
window.fetch=(url,...args)=>new URL(url.url||url,location.href).origin===location.origin?net(url,...args):Promise.resolve(new Response('{}',{status:503}))
window.addEventListener('load',async()=>{
 const wait=t=>new Promise(r=>setTimeout(r,t))
 try{
  for(let i=0;i<60&&!document.querySelector('#cal');i++)await wait(250)
  if(!document.querySelector('#cal'))throw Error('No calendar')
  for(let id of [0,1,2,3,4,0]){
   document.querySelector('[data-tab="'+id+'"]').click()
   await wait(850)
   const nav=document.querySelector('#nav'),box=nav.getBoundingClientRect(),app=document.querySelector('#app').getBoundingClientRect()
   const safe=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ios-bottom'))||0
   const gap=visualViewport.height-box.bottom
   const ios=document.documentElement.hasAttribute('data-ios-shell')
   const record={id,ios,safe,gap,window:innerHeight,height:visualViewport.height,app:app.bottom,bottom:box.bottom,screen:screen.height,hash:location.hash}
   await send(record)
   if(Math.abs(gap-safe-(matchMedia('(max-height:450px)').matches?6:12))>1.5||Math.abs(app.bottom-visualViewport.height)>1.5)throw Error('bad layout')
   if(!nav.querySelector('[aria-current][data-tab="'+id+'"]'))throw Error('tab')
  }
  await send({pass:true})
 }catch(e){await send({pass:false,error:String(e)})}
})
