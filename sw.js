const VERSION='kgrv-30-test-4-0d0806a002ef1b4e'
const FILES=[
  "update.js",
  "backup-codec.js","validation.js","life.js","schedule.js","overview.js","daily.js","genesis.css","food.js","nutrition.js","vision.js",
  "themes.js","palette.css","signals.js","studio.js","studio.css","picker.js",
  "ai/api.js","ai/daily.js",
  "ai/attachments.js",
  "ai/files.js",
  "ai/documents.js",
  "ai/chat.css",
  "ai/chat.js",
  "ai/claude.svg",
  "ai/clipboard.js",
  "ai/models.js",
  "ai/openai.svg",
  "ai/panels.js",
  "ai/render.js",
  "ai/shell.js",
  "ai/store.js",
  "ai/vendor/text.js",
  "ai/workout.js",
  "ai/commands.js",
  "ai/proposal.js",

  "OFL.txt",
  "alert.wav",
  "app.js",
  "appearance.js",
  "apple-touch-icon.png",
  "backup.js",
  "bar.svg",
  "base.css",
  "calendar.js",
  "catalog.js",
  "chrome.webp",
  "controls.js",
  "core.js",
  "cyrillic.woff2",
  "detail.css",
  "diary-photos.svg",
  "diary-tape.svg",
  "diary.css",
  "diary.js",
  "editor.js",
  "forge-192.png",
  "forge-512.png",
  "forge.webp",
  "glass.js",
  "history.js",
  "home.css",
  "home.js",
  "icons.js",
  "index.html",
  "latin.woff2",
  "manifest.webmanifest",
  "maskable.png",
  "nav.css",
  "nav.js",
  "optics.js",
  "profile.js",
  "recovery.webp",
  "solver.js",
  "stats.js",
  "tools.js",
  "training.css",
  "training.js",
  "trend.svg"
]
// Cache document parsers only on first use. Saved previews never depend on these.
const parsers=['ai/vendor/pdf.js','ai/vendor/pdf.worker.js','ai/vendor/office.js']
const ROOT=self.registration.scope
if(ROOT!==new URL('/kgrv-ai-test/',self.location.origin).href)throw Error('Неверная область тестового кэша')
const PREFIX='kgrv-ai-test:'+ROOT+':'
const CACHE=PREFIX+VERSION
// Populated by the Pages builder. Cache.addAll commits the complete release
// in one batch only after all responses pass their integrity checks.
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/api.js": "sha256-/XykTuUHDS8uZPMWl8fELzsoeZkpzCkxMzN7xWUi+tQ=", "ai/attachments.js": "sha256-487ZQozYKZtgo0yFNXy+VfrBU7j9pYETDEkR8L0y6VQ=", "ai/chat.css": "sha256-i9NULmX/UtzOHpmKz50ADKqpxoOUII+dZZaf8H4LUmQ=", "ai/chat.js": "sha256-+PKq+ip34sjwhRoUwB8SU9TSfsf4GGsslVD4cdRGtwk=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-vabORvENTqav1lixz7GQpDG0WoYr43djG3gpLnas3C8=", "ai/commands.js": "sha256-KF/iQUrVdqnfYsU1RkSHQkcaULVbmiLUs4kcM4BjRE4=", "ai/daily.js": "sha256-IOaCERCo/BY3ajrQSLSsLjMVdD9MBLnlIPdO8N6cIc4=", "ai/documents.js": "sha256-4wFcvZtNW4MpDtstyan4DJ4sOOXys5b1kHu9w1JkjIM=", "ai/files.js": "sha256-HC7Ad1Vamc2FMS0T7heLhrVjZ8lIKmVqAhhRcrGzN5w=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-O/EHhFQgjZpjjStXy0Tyj4CCqCf/seJPBoTJ8RM1LFE=", "ai/proposal.js": "sha256-Ji6NtL/qsvQS00+IOFg3lLZG8BxtzX2fWlhos+GmsJs=", "ai/render.js": "sha256-zyoanXmcDS75u4c6RP2DlNaeKrf8iiAkV0vUC4jeE3g=", "ai/shell.js": "sha256-iSLI9n0yHzQP35Mbkg6PJb4e6v8ghtJZYa+CDbG/xqY=", "ai/store.js": "sha256-DBHOa7q6jMQ6ImkwCWgZXHp5KoY0plfDR9cILzh6Fdg=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-Ex04Ic0kSORPqgdvnB8oKA4b1YRudcisDr2NdG8knCg=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-v9e6tLldeg4PRNNo/5UxoZFJ9NravdBTKlQPG9THWjM=", "appearance.js": "sha256-w4Q9NAfQZDoY8bpPi4SG70CCzQPDqCBIGl622D3+cXw=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-8xWg8TmBwEZRHVp1trt6XJGYiGxkr9aJzNG1GefVce0=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-AepQvBOpQ/8uJVZX8/wNnrOaOAV1og7nek/iVyWjFdo=", "calendar.js": "sha256-y4vUKDXpY+Z/kfzqLfceqyerLr1BzA6cG264iZyILWY=", "catalog.js": "sha256-qMnzwrxQv7X95Bx9CKXVeD7OrEImbFwEhlph2MDMOqM=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-O7C3uwTvQQfbfd75qIzFGwrbX7w8bvRaNafaNjw6qHo=", "core.js": "sha256-yxSw+tWMUvaMvgj5ZLaG1TIu02jGjNjP+qLfLAdzz8c=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-q6Q1STCszVJRzvjIgffe7+jG1PWDclDo164OPjy2XpQ=", "detail.css": "sha256-/kEFrL9K+JQPjFwCwaT0ja3/wZnbUmIDCeF8MzuBLmk=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-EfIVRw2fOOEhh6pWeFnkWYV802PVHpJr3WaYAD5sng0=", "editor.js": "sha256-AsKxnHPZLzwJp7qsT1hZXp1uaXZhL4t7SigpK7WHARk=", "food.js": "sha256-Etwg5utoxIMZIFRE0/V+X6Ca/w90ePg3bmxMvBn+K6c=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-6fBZlyI5QHEwexsRkcfcK+Rd1dhmthhvVk/yRxZUp6Q=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-V+tk1EYVhYjhCKtCsmlY5PJXR76uqpMLhi3jQAeupKo=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-TJp0qVhIjC+j8f+Duod85Pov4YXlExOK2kvBSynBgMI=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "life.js": "sha256-YTT+7meZhHU1beIXxBek0aWiseyRy1wVCMnd+4gVh8E=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-TrM6mU5+nP2/5Tq5PBC5IICAsceIKuZVbTR7O6fxLwg=", "nutrition.js": "sha256-8YjZAUYLZ7Kjo84gp/UstMRFbIONo0zxfVKN5AZPiWo=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-2bx+NC5l1oAl+AWg0Ak0u4Jnp5qfA6q9fBzQXV0eJsk=", "palette.css": "sha256-ZLGdyRbUukrU5KcXvdEVeJeSIjhC6r0XIJ8A7V65EBQ=", "picker.js": "sha256-bwK2Q2PffQjAxHD2NfPxAo3M2u8WgQ4QuXem7osC1+8=", "profile.js": "sha256-0t6iK7onCKjgxoEliijipE/iG481bX+1e1+99Ded1Vk=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "schedule.js": "sha256-3xVLWNztNxfT3Pd+njnNC+9AeEr90lEi0ZfJAuDmk/I=", "signals.js": "sha256-1dceigA5a2RAF4BFoQNjo9QX7wJYdFixbWgvTbJzoqI=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-dqguWz54WCxlLm+c5Y+Itbnnn4rk0JhQOgOPlaBm7uA=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-n79iG6Yp65SX6OEee3mUkEugRG2hahnrifjyj8o07lU=", "themes.js": "sha256-mbtckLHS1E672DEO4Fd0h1pB8Q75pjoFTSMesjf9lr4=", "tools.js": "sha256-i+Z9dFIOzeX00t0csybRptHbwTLP/5bDDzQhzCxNEtc=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-nRoDN2bc6A/HODDIHi0+jNFYI2Kz6idGdGdAffg++FA=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-tnRFHTzC70TY3EkGMMdv9sQ5mF9Fm3+85I9VOS1Vtn4=", "validation.js": "sha256-9yc54RyhGpvqT87m3LQZ/l34IIn2d4AyFXg2SDS0bLc=", "vision.js": "sha256-BoDpzp1HTmt+ckeqlbO6RGQD33qrlsJDSc2EuHcqty8="}
const documents=new Map()
const valid=v=>typeof v==='string'&&/^kgrv-[a-z0-9-]{1,72}$/.test(v)
function asset(path,version=VERSION){
 const url=new URL(path,ROOT)
 if(/\.(html|js|css)$/.test(path))url.searchParams.set('v',version)
 return url.href
}
const resource=path=>new Request(asset(path),{
 cache:'reload',redirect:'error',credentials:'omit',integrity:INTEGRITY[path]||''
})
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 await cache.addAll(FILES.map(resource))
 const index=await cache.match(asset('index.html'))
 if(!(await index.text()).includes('./app.js?v='+VERSION+'"'))throw Error('Несовместимая версия страницы')
 await self.skipWaiting()
})()))

// Unidentified windows include pre-coordinator builds. Their lazy imports
// must continue to resolve to their own release, even while offline.
async function collect(){
 const keys=await caches.keys()
 const old=keys.filter(k=>k!==CACHE&&k.startsWith(PREFIX)&&valid(k.slice(PREFIX.length)))
 if(!old.length)return
 const live=(await self.clients.matchAll({includeUncontrolled:true,type:'window'}))
  .filter(c=>c.url.startsWith(ROOT))
 const ids=new Set(live.map(c=>c.id))
 for(const id of documents.keys())if(!ids.has(id))documents.delete(id)
 // The worker may have been evicted between checks. Ask still-open apps
 // to reidentify. Older releases do not reply, so retain their assets.
 const unknown=live.filter(c=>!documents.has(c.id))
 if(unknown.length){
  for(const client of unknown)client.postMessage({type:'kgrv:identify',scope:ROOT})
  return
 }
 const needed=new Set(live.map(c=>PREFIX+documents.get(c.id)))
 if(self.registration.installing||self.registration.waiting)return
 await Promise.all(old.filter(k=>!needed.has(k)).map(k=>caches.delete(k)))
}
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 await collect()
})()))
self.addEventListener('message',event=>{
 const c=event.source,m=event.data
 if(!c?.url?.startsWith(ROOT)||m?.type!=='kgrv:document'||!valid(m.version))return
 documents.set(c.id,m.version)
 c.postMessage({type:'kgrv:active',scope:ROOT,version:VERSION})
 event.waitUntil(collect())
})

// Never introduce a newer index into an older module graph. Try a fresh
// navigation with a bounded wait, falling back to the last complete shell.
async function navigate(cache){
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),1500)
 try{
  const fresh=await fetch(new URL('index.html',ROOT),{cache:'no-store',redirect:'error',credentials:'omit',signal:controller.signal})
  if(fresh.ok&&fresh.headers.get('Content-Type')?.includes('text/html')){
   const html=await fresh.clone().text()
   if(html.includes('./app.js?v='+VERSION+'"')&&html===await (await cache.match(asset('index.html')))?.text())return fresh
  }
 }catch{}finally{clearTimeout(timer)}
 return await cache.match(asset('index.html'))||fetch(resource('index.html'))
}
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||req.headers.has('Authorization')||req.cache==='no-store'||!req.url.startsWith(ROOT))return
 const path=req.url.slice(ROOT.length).split(/[?#]/)[0]||'index.html'
 if(!FILES.includes(path)&&!parsers.includes(path))return
 event.respondWith((async()=>{
  if(path==='index.html'&&req.mode==='navigate')return navigate(await caches.open(CACHE))
  const version=new URL(req.url).searchParams.get('v')
  if(valid(version)&&version!==VERSION){
   const old=await caches.match(asset(path,version),{cacheName:PREFIX+version})
   return old||fetch(req)
  }
  const cache=await caches.open(CACHE)
  const hit=await cache.match(asset(path))
  if(!hit){
   const response=await fetch(resource(path))
   if(response.ok)await cache.put(asset(path),response.clone()).catch(()=>{})
   return response
  }
  const range=req.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
  if(range){
   const data=await hit.arrayBuffer(),a=Number(range[1]),b=range[2]?Math.min(+range[2],data.byteLength-1):data.byteLength-1
   if(a>b)return new Response(null,{status:416})
   return new Response(data.slice(a,b+1),{status:206,headers:{'Content-Range':'bytes '+a+'-'+b+'/'+data.byteLength,'Content-Length':String(b-a+1),'Content-Type':hit.headers.get('Content-Type'),'Accept-Ranges':'bytes'}})
  }
  return hit
 })())
})
