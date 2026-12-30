// Per-document coordination only. Never force other windows to navigate.
export function watchUpdates(state){
 if(!('serviceWorker' in navigator))return
 const sw=navigator.serviceWorker
 const root=new URL('./',import.meta.url)
 const script=new URL('sw.js',root).href
 const build=new URL(import.meta.url).searchParams.get('v')||'kgrv-34-test-9765b59e5250356d'
 const key='kgrv:update:'+root.pathname
 let busy=false,reloading=false,used=false,lastCheck=0
 const protect=()=>{used=true}
 for(const name of ['input','change','submit','drop','paste','compositionstart'])
  document.addEventListener(name,protect,{capture:true,once:true})
 function onVersion(event){
  const msg=event.data
  if(msg?.scope!==root.href||event.source!==sw.controller||event.source?.scriptURL!==script)return
  if(msg.type==='kgrv:identify')return identify()
  if(msg.type!=='kgrv:active'||!msg.version||msg.version===build)return
  // A new document gets the new shell regardless of this tab's decision.
  // An in-memory photo, dirty editor or chat may outlive a closed dialog.
  if(reloading||used||document.visibilityState!=='visible'||state.session||state.rest||state.watch.start||
     document.querySelector('dialog[open],[data-editor],input:focus,textarea:focus,[contenteditable=true]:focus'))return
  try{
   if(sessionStorage.getItem(key)===msg.version)return
   sessionStorage.setItem(key,msg.version)
  }catch{return} // Without a durable loop guard, wait for a normal navigation.
  reloading=true
  location.reload()
 }
 function identify(){
  if(sw.controller?.scriptURL===script)sw.controller.postMessage({type:'kgrv:document',version:build})
 }
 async function check(force=false){
  if(busy||reloading)return
  if(!navigator.onLine||(!force&&Date.now()-lastCheck<30000))return identify()
  busy=true
  lastCheck=Date.now()
  try{
   const reg=await sw.getRegistration(root.href)
   if(reg?.scope!==root.href||reg.active?.scriptURL!==script||reg.updateViaCache!=='none'){
    await sw.register(script,{scope:root.href,updateViaCache:'none'})
   }else if(!reg.installing)await reg.update()
  }catch{
   // Offline startup, a partial deployment or a transient CDN failure is recoverable.
   if(navigator.onLine)window.dispatchEvent(new Event('pwa-error'))
   lastCheck=0
  }finally{busy=false;identify()}
 }
 sw.addEventListener('message',onVersion)
 sw.addEventListener('controllerchange',identify)
 window.addEventListener('online',()=>check(true))
 window.addEventListener('pageshow',e=>{if(e.persisted)check(true)})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
 check(true)
}
