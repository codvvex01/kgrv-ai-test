const VERSION='kgrv-34-test-f08f0d10a0f47d43'
const FILES=[
  "library/session.js","library/redirects.js","library/legacy.js","library/identity.js","library/assistant.js","library/index.json","library/media.json","library/technique.json","library/search.js","library/images.js","library/map.js","library/view.css","library/view.js",
  "policy.js","remote.js",
  "ai/memory-tool.js","ai/context.js","ai/hub.js","ai/memory.js","ai/tools.js","ai/agent.js","ai/access.js","ai/intent.js","ai/diagnostics.js","ai/insights.js","ai/routing.js",
  "update.js","premium.js","premium.css","entitlement.js",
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-iEZs7Kny7r2JJNM5Em+n+4fa9q0Go2g0Z56dur8FXH0=", "ai/api.js": "sha256-2YvbXqRRu775DdMlsZGRdkfy50p0PPCmpMtD0PrjLyg=", "ai/attachments.js": "sha256-brxZjI5hFEfvEblB7A9/dPU+jIC60SwxW5u8+xYjWAk=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-I+qKeZWY/sjggyAmD9IggLVkTHLjtIrP9Wf32qtIgIg=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-RelgBRor5yBzdqnrEBaiTD2thd0uESaReJ0/WjQ3wEI=", "ai/commands.js": "sha256-+P2GtzPyf+esMppc/S2jHwsvVNi4FvgyLeJzFHuY1bI=", "ai/context.js": "sha256-uQswkqEcBxyVneGSqYqZztG6Vsa8IiOksooO2m6sBE0=", "ai/daily.js": "sha256-Es2utFGvlTy+bNyqWlxLiC1sIY6l49VYvtY+JkvwREY=", "ai/diagnostics.js": "sha256-KjhgCobumc8mhQK28xqnoFzic3dCmXPwyv5ZhzHwBbQ=", "ai/documents.js": "sha256-NZlXkPfu1qe5QRD6w1r/mhI7BWLy7zathN3ungvPEHA=", "ai/files.js": "sha256-xLo3XAuGVrMhz4Svx3zNvd/6QRpqFowStnlECL7RcuE=", "ai/hub.js": "sha256-35ttBr4C0a6vAvRjW+/HdztSkVMAccvWCu7yvB3KwkE=", "ai/insights.js": "sha256-yMKsdMCfHVjn4f6IcERhER4bQeW/hCZ5eyWx+3oTY30=", "ai/intent.js": "sha256-u/Kk7JXgDID1FEj3na0hyJ3O2Pm+g8Opgtv/IXO/C00=", "ai/memory-tool.js": "sha256-GQw+o5YTNEwrOElkLakgQuQguZJS0ASG9anFA9aKLIg=", "ai/memory.js": "sha256-1Ze4RK2Lw5lHRjC+oUTkVyJ/o6yDZlBoXRC9rayXr0c=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-kOgi+++kYm3CLkE/ax7u0ermli3oJvDNZybS166BPLw=", "ai/proposal.js": "sha256-visMAdOePOzTRnESbGFw87hxaBcmVuDiRsZMMhpbiA4=", "ai/render.js": "sha256-1MX5r/jLWINuCUra0M00rpm+/xEXyv5rEOeUKDeQvfQ=", "ai/routing.js": "sha256-mxwgzEtiTUq9WmNUdYAym50ce37WU7j7rLGa/JziZiE=", "ai/shell.js": "sha256-CTYpcMhVrBQlaa2sza1uHXiVbKhG86Ws+HkURgb3P1s=", "ai/store.js": "sha256-NEXLAtp80d46q6j/tf1lK8NUHUqOt7HxKreBOBWhqeo=", "ai/tools.js": "sha256-AIgwmO4Tg4d+C4XNxcq/B6OVuQHNtvKnKIK4ZqSOKfE=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-UXaDIw+PpByQBNouO9xbEC71+7nO51cMTiOozt2L4vk=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-Y4Z6hyP3XW7r5lMpXvYCkRh8A62TURHed5DmGFnQrDE=", "appearance.js": "sha256-TURV49LM5OV+VHuJM+A1y5Lqq4rfYDO6tFZb6DxLomE=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-mYBhVVrCGFgUu0vqVeEqdf6tPUH4PluglRe8cp0azpQ=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-E3eWJVBk8PKBqIJycB4aBNef0wheNoVsA9ul/W5OF2g=", "calendar.js": "sha256-Al32W4Lj3ZGtfsHTaHOgGaIp9XRU1I3oVge9mTsHa5w=", "catalog.js": "sha256-QG5WcK7SCXgkAp1jRp9e/N+PW2RzroY/Y27d8lutWD4=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-oXa7rrF+RK3asNxV4w1g9zpSDglYVOoXa87rKxNrE3g=", "core.js": "sha256-AIR16lwMwCp3E0iwJpAya4Z38m12beb7KHawTV1JAZQ=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-lbWGdZMrkAx81uOVKD/9w6wxY81OpHLcnTw8ROcV+84=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-3olCt82jMB4TnLUA8d7JvgrGOikVSuDTzkIQuhL/GeU=", "editor.js": "sha256-TBBXLbeTR4urOpae26xoZKW5ZVzjjOGo/MQOCB2DE60=", "entitlement.js": "sha256-EG97Ra/NxJoO0i1yWt8IUPNJO31/8eO7SWCCVADbqDQ=", "food.js": "sha256-iKoPcoa2sUEo+XCVMkn7ZV5VHHIgkr6u7Lc5NFCRwcA=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-mvCzXvOLGK0MITvggToDKn1LZSD+bheOiVTOlje6Ow0=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-yKZXYS2LwDVVKzi8rUoShnbnZI29MhVCk7EHdmRrfAE=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-wc/1bWt1NBS+x8nP2hzjov09KTCq65M8YCFizjngpXw=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "library/assistant.js": "sha256-q8fg0FIkwyKD5QI91zxYvnabbowyUDzrlw+d4dRPhrU=", "library/identity.js": "sha256-VqaB9IIzAvmlWZhVbGDqezL26NHohNBBBkGPYf+RqL0=", "library/images.js": "sha256-YYpldhXqloznqVz1UhV3TnPSAfGGOCD2geKfEizruzs=", "library/index.json": "sha256-QHwHH7vwLubNQ+ZKOkog/EaVfgDtNqTHiWBK2ZHG5Lo=", "library/legacy.js": "sha256-u52ycGIHx5fSq7BT/0P8ZYtzkBKMmjXgPBcERVX/PY8=", "library/map.js": "sha256-HFcO0Yj7JTDPdkKplsHHC3BRP9A7pRtakq0g7V6qa/I=", "library/media.json": "sha256-Lg1LnxhJ1wKBm0NdfdLMZlqphFJ5yBFC1CTSYWCgZ6Q=", "library/redirects.js": "sha256-Nv9BsBKT9Ngew4pehxnagiQB2Q/2ZC3Zq1KhvyCi/Po=", "library/search.js": "sha256-msYYijf+gXT6toPTUE2dRU0qFZC/AB3BqU7GQPGrlTM=", "library/session.js": "sha256-noCu/kl/AW8GMRrhbsJC7EaleOlL8+RVyKGhQSdMr5o=", "library/technique.json": "sha256-t+igyyWj0pVlh5mGWCBCX/9bldj4C46us9ZjgeffvH8=", "library/view.css": "sha256-W2qOsaWcSNDW9E+Qu2PbpeH3Os2lrk3pyjZ2XW8HF+A=", "library/view.js": "sha256-IWdNEES51YoE+csPHq9UvG6EFiNJHbMRe+oNXw0+FSQ=", "life.js": "sha256-4fXiOxtRMGdcwX8lzxo9MkqPhChMrFAAKvOEVVdzX+E=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-LSBn2N2oqjZhfSbFDRqhfYkSROUpNL9rViaBBTwC1Sg=", "nav.js": "sha256-SyKP0UV2h1PJ9wsoU7AQbV1Na3pea2ZJfM3dtZWnHpk=", "nutrition.js": "sha256-Vouij8fTS2Fcr+py6tIr+IY1waeYsXZPDUlwz0FIoyk=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-rRp+0/l10ImDo5CkLxe082F2fM85aMUn3y9pBAX7ppc=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-K608iCajHUKGKWpgBuDdewSj542usvlnblGZ4RmekMA=", "policy.js": "sha256-E3f4I5/fkIOklJVOeIKqPjrWWcl06Myj0cv0+cwHFm0=", "premium.css": "sha256-VXodfzDiC+KwUhTd8b/Zm4LSf5x0CWatpXuJeMnHLls=", "premium.js": "sha256-9zHNmgpa/QUtkCQ9ZVThVZx2cjDDN8XR648LjudEQdY=", "profile.js": "sha256-9TXlvjXnq8mb8i+wCCHg2hW6j3D4y11JuXA1B8e860w=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "remote.js": "sha256-GpoxLtVa2NDXr1q3aGu79QdXdl32ig1atewdilqDOXk=", "schedule.js": "sha256-o+VjVp1js7kdJLoljnYql+0bd/cOWI+NuRYVD86UMEw=", "signals.js": "sha256-GU45MwvfpFuPLnJZ0Q8q3Ul6nZh+b/waan8BDWMeUq8=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-C0YeBQLJMtpOlfmHuY2Qrc9m/UhksETLpYi0+ppCl3I=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-4es77oRUzeWi+ncGCfGYNepX2PEkL1BnN+YXywpn5iY=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-AaYHVGtrXjShkb1he/OML92B3SdQPYVLHpgDfjlKyvI=", "training.css": "sha256-y3V4dIrab04zf+Jk0Lp/4z7mqT8jEbU0tL84vIpQiHI=", "training.js": "sha256-XIH7OLfZ9NrqEQHipaXCGcs5f4ZranX85pD+yG8dE+k=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-5OTnXkVnbiUowZlkzFGYTBMGfmmhhD2mGg9H8qUCyOY=", "validation.js": "sha256-diqJNSerJwLuyjObBCRJUEm4j0aGElNPAgjFNfCvE44=", "vision.js": "sha256-LRTtpKNd4QJXUx2BylkDGf6UgjUNA2mLhV0qWH70Szw="}
const documents=new Map()
const valid=v=>typeof v==='string'&&/^kgrv-[a-z0-9-]{1,72}$/.test(v)
function asset(path,version=VERSION){
 const url=new URL(path,ROOT)
 if(/\.(html|js|css|json)$/.test(path))url.searchParams.set('v',version)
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
