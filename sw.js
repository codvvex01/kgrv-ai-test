const VERSION='kgrv-34-test-7519c4801b9cd94b'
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-IQwKxCJQ8/7Y+gpA8gZeddZVx3NANBa9cY0ERYDn1XQ=", "ai/api.js": "sha256-AYK8c1s+yrN4A1bIE4ALFJzEKRlvgoAinbYhGFDGKzk=", "ai/attachments.js": "sha256-V8mev8cE1z8wQjAqWmtn7gc4B8dGh4IalxTVvwmR/xg=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-kQ9t9wt6L6Tq1xG7c8I18DVK39ByRdGG7aVhDuEX2sg=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-6aaTmgoZ3IcZCEiaNp1xf1nfis2EMHxmUajEOs5v2Tc=", "ai/commands.js": "sha256-7uK/L+1SZGePHYIeXG7IdKaVMvu1L3xceESTsq4P0JQ=", "ai/context.js": "sha256-AW1ho8JOHwc4HAr55J3jwbgLSkbrSFgiV6tDOSiiSm0=", "ai/daily.js": "sha256-udx3Q+OKlz4tWS607emTr0MJ0IFnfhaAK6m1ZVer528=", "ai/diagnostics.js": "sha256-BMWIGPNd9zxkpd0++MKk4OQjrJBLR1tSLOa7ODAIcRQ=", "ai/documents.js": "sha256-BFhKIEY9jDNOz4drnVQkVHKVkLA6pG6aub9NBBO4ZnM=", "ai/files.js": "sha256-qUYjy60YJT/FmcM4eBYa57VkkC7TBqNq0NXlFl/R4dk=", "ai/hub.js": "sha256-iulZ09yIqvRsmQSXxYbFu0zqfoZal9Ram3oAJQjlZiw=", "ai/insights.js": "sha256-ww0JxLSPVWBe5UPRSVlf8i5f9CiJjJxZBwLH+nPpuYY=", "ai/intent.js": "sha256-sl22Ob0bmUNGv0H12rrrAvAI75AUV1D/DKmoM2LXDME=", "ai/memory-tool.js": "sha256-GN69Enh/ITjVyOaeymBGdLeRMvPhxpzcykcHRc+00+k=", "ai/memory.js": "sha256-/KOfolKmnXf0Xy9p86VNRjtZ5Yu9pCW3Kzp7iLSp/5A=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-gOpsPXexm2lUazsL0oyXegGL3tQQ4AiO34Q6yt44SWQ=", "ai/proposal.js": "sha256-SMaafhXGN7MR9zzEK5HaGgpLNQevrGwFJb14UDxtEL0=", "ai/render.js": "sha256-LgVpcOWTVn1lYzzpR4CmzFXSPR3GRVF6f2333/WSIsM=", "ai/routing.js": "sha256-Wk4Dj8ymesesr31ipysWsbBkacnjkbd9SpJEjbotjg4=", "ai/shell.js": "sha256-G57iGBoqjX90mTGSYovg44YxgrLJHakJxJOxPBpvR3k=", "ai/store.js": "sha256-yPY5Wse+d4ML1AasSz25AjQRA7MmMT31NCeavTkF7xg=", "ai/tools.js": "sha256-0j2IiGHnU2H19MU36ax7olcMT0vA7gqIGk9YdD6qE3I=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-zc8cjLgdPodUTLl9JMQY63G2YoyULzvPaQet2Kfgkww=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-nU58ugqsDrNoPhAOnJJafdZpi72+aQ3Bup7CPpIWoYA=", "appearance.js": "sha256-0AAeQHK9vLxK3E9Wt58mR29nQmLA/TVSTnDLvWA1YFM=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-jl2aoD2AGnnix1ThYuYFCb/S24a1XXhNkuIF3qT4mHM=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-wZxOUaQ2JI0CWk9DOaTfhbsKAiwXJp7pCYC2panyhPs=", "calendar.js": "sha256-BjZPz38lz2zAIRSZni6PFaVGFboe5scGqv7PdhvdT6g=", "catalog.js": "sha256-7ZIXXXJCmUlmG6BTOnXlW0ddZ2Q2VAEPqTQaBDEvWEU=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-mpB4HBKXlZDIfCEkhZL3Gkq3o1agYbAfKZPnsrkJIZg=", "core.js": "sha256-xehZKs7cjI9S4nbnjIUgG1jINXWkWFTdY1zfELKvutM=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-0BqOyF+G1htwsgOq28sVtpOSvPFbNLkpHG7O3wLr7OA=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-CKi/mEUYfeWX5TDWN5ShwHnBxGyEvPetNg69/0TYI/A=", "editor.js": "sha256-YnRJlfJ6eb4q92B9n0+Qj/0mskxoLWRmlAecdy56OwE=", "entitlement.js": "sha256-XJpH+2wXTf82NEjBekx5TtPSyKMoXwj9DODkan1nin0=", "food.js": "sha256-WKjIkq/CoMHZoQJj98iwEHwkt8eJayYHoS7+FegOFaY=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-RmlHzYC2QVm6uKRy3tpIoKXKQAMeje8y9MPtDqzgtn4=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-KoF/rIZOI06zjXHOMbKlIUn6ABP7OioUZl6OtUattPI=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-U6sa8HftHxjDFSVwUkRBQeaLj5LXxT0XAlRdl9Ra0Do=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "library/assistant.js": "sha256-I+15oUbt/wxVjD0vmXrUYLa7ZSThsXhW1cNft0ws2YY=", "library/identity.js": "sha256-tndba//BbroQXKQRa04RMbjOIhx/Yvp4RCbycWVJPcE=", "library/images.js": "sha256-OZbiBU10j6ighg8dG/27Bx+2vxmse8wZLyzLkPXz5YY=", "library/index.json": "sha256-QHwHH7vwLubNQ+ZKOkog/EaVfgDtNqTHiWBK2ZHG5Lo=", "library/legacy.js": "sha256-u52ycGIHx5fSq7BT/0P8ZYtzkBKMmjXgPBcERVX/PY8=", "library/map.js": "sha256-HFcO0Yj7JTDPdkKplsHHC3BRP9A7pRtakq0g7V6qa/I=", "library/media.json": "sha256-Lg1LnxhJ1wKBm0NdfdLMZlqphFJ5yBFC1CTSYWCgZ6Q=", "library/redirects.js": "sha256-Nv9BsBKT9Ngew4pehxnagiQB2Q/2ZC3Zq1KhvyCi/Po=", "library/search.js": "sha256-wtp7yBJrUEoMGkS3tid3tiFj5rzoRPyx+iS5KRxgl/I=", "library/session.js": "sha256-vJBbL2o80FkTzfcDZv0nfO09oVlyutyrMnDkBmYWbiw=", "library/technique.json": "sha256-t+igyyWj0pVlh5mGWCBCX/9bldj4C46us9ZjgeffvH8=", "library/view.css": "sha256-W2qOsaWcSNDW9E+Qu2PbpeH3Os2lrk3pyjZ2XW8HF+A=", "library/view.js": "sha256-isrjqumypI0qW2t2aiCQPorqx2mrutNupU73jWLHAjE=", "life.js": "sha256-HLTbcvlYtXfI/hnu2WPbj9E1/4jbJCMlqdOj6dMj5zI=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-ztOMaFJQ9X9ECbrpJaPX/ejOV4n5PtF4KzUjolY98JQ=", "nutrition.js": "sha256-2Cub1ecil2AU3p4UvM7m5flhRqh3GM9468Ntxk+m0j4=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-+TiZksI2hUgqEsd2IiUdfao2Zv4V9d9j3GQ7SC1OT/k=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-hrlYNUzqF9LtgQ6xXBOXub6SzsoiYOGhurBA4/1xa+k=", "policy.js": "sha256-8VSNmqUKiALo3i6EDQtwy/tgosD6FFYLS7zocseZLHw=", "premium.css": "sha256-VXodfzDiC+KwUhTd8b/Zm4LSf5x0CWatpXuJeMnHLls=", "premium.js": "sha256-Lz2y55MBm58VC1EnCh9GTHdBYklyfeM7weezoQPkr5c=", "profile.js": "sha256-xaaZWlyxqe6DmCtx9gjE8D140R6xzB38Czr4Ltih4ZE=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "remote.js": "sha256-loMKF7WOXjUuQyou9ZpqKicfdgO4H/TTPjfinwjGxxg=", "schedule.js": "sha256-F46TE8X/ls9dgD2aAQRNOXo7F6nEHmj5ax/ZJOPJMOs=", "signals.js": "sha256-xkfBQL9haDGRXbQugv0JQ6uXnOxUdD5o063STqajFc4=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-+qz2Mcc78pxYmmonSeSAlFwD4yBp6VQQ+g9cvuhUiGM=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-XHtEvd8KpdEfCo0ofyI4RveYb2YZUbfh41yY2fA4JHE=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-JToaFL8yrmVkITWSw43YNciVdp+OxogQL5Us1HcoohA=", "training.css": "sha256-bQy3xb4Ap3wHs8PdPa9ZmgIkcxAPmG++ZQgYiYfyCVs=", "training.js": "sha256-ib6SDTlTEgItPrApr2NJ3lLWxLnr5JjiTEs/I9UVKYM=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-QkB+P+wN+4Q8+pkuiLDTevwvOZuUvj2t9qoI+lKwCMA=", "validation.js": "sha256-Cj+PRnC6K8KiyVGBDoyN1OCa8SjMN3gHL5kaQtFppzY=", "vision.js": "sha256-ffZl2tGLU5FjwAoP7PSvpZJU55epvINzLnfSo5I5um8="}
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
