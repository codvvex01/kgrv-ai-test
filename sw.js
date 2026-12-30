const VERSION='kgrv-34-test-fd620341e62ba0a6'
const FILES=[
  "library/legacy.js","library/identity.js","library/assistant.js","library/index.json","library/media.json","library/technique.json","library/search.js","library/images.js","library/map.js","library/view.css","library/view.js",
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-WmoCEXnXuuccGfuhrrFB9UhfEv5qv1a9C4GG3Cvx9Ek=", "ai/api.js": "sha256-qqmKSaERuaOdexCq5sa9EM+0bxUw45Sc37Q1ruh99w8=", "ai/attachments.js": "sha256-gCT4FskF1ZJ9EuQpMbcjwQXY+1Dd79I2uLBENe5A654=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-3k70WA4wQp9HXuSTr0G/cvXeBADQ2ncwDYTpB2S3n2w=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-3OuGjjCE6SPvyx2ugc7oNejHpd77ZKc5pLQ9+Inx/uk=", "ai/commands.js": "sha256-NVtxLIeEk0b0kn1TSAbQ6k2YvkvmVeJad3W+xkOZSZ4=", "ai/context.js": "sha256-ISxGqyRMLxDyWUOV61v+Ot4z8G1fHI7sffcF1PthF+Y=", "ai/daily.js": "sha256-GeIJsI9rc8JrCZZa4jTFkUYuDvsVhg0v8fF1s+tIEp0=", "ai/diagnostics.js": "sha256-d6SaJ32OUuiQY2paU/gvLHHD8Ke/yBy0rUVSTEPDn7Q=", "ai/documents.js": "sha256-oRrrJOexy5yLvIAhc2gGMjPPV+m5+YNAqzHqGZiw2os=", "ai/files.js": "sha256-pOKUwqApY82cRPc5h4pEqjBprzMIHnqfn7qVDswJfR0=", "ai/hub.js": "sha256-S0d15En13ExKL3PH0gQ7ACEok6vK7fcOce6HU7uBwJg=", "ai/insights.js": "sha256-bhgi3LHcsZH5EdkXufy9bsqisUQMSeEEoxZ5RhPGY+A=", "ai/intent.js": "sha256-IddOjg3IJGBFrMpJwJEZ8XFOf7BJFeX0a2aCgsYymcY=", "ai/memory-tool.js": "sha256-XOWJvjvSwhjYl4vjVwZp5htlmb0jReRH+L+7vFKC7iA=", "ai/memory.js": "sha256-M2XoKmHpaL4d7k6G25deGRJ/qmfEfV0qXyjjkFDk73E=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-kFppDnm3KkGzu44CsIsH4taJ96J2ejvG5Os2As7EHNI=", "ai/proposal.js": "sha256-0UUAOqw6TRyXVr6trBdaEqqz3hnjMDebJ3IUENspRaE=", "ai/render.js": "sha256-pNTxnB2IcWrF4Li3kwyh3NfjH4AWmR9zqHt4iPcfYKc=", "ai/routing.js": "sha256-UX3WdKyKu6yerHU+GmVX4N1H/hAiiI07PJbHXe//QvE=", "ai/shell.js": "sha256-R0kx2C9O1uV7UdA1Y/sMXbEFgfGlibjI+JG66DdgccQ=", "ai/store.js": "sha256-pT9MP5OmgCEbcs4kvG4jGWqhU+yyQZSwA8k+9MhR0IA=", "ai/tools.js": "sha256-5Sz8a3u/7H1V95jPbyGiB71V+OiiCoRQt3+lGy60m1o=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-R7Ax6dbdkyMGnIzF6Qg6TSPmgXmUYU61PJlDnD9/1Y4=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-7R4Lh4lUaYZ+OGQYgCA/FJ/mtsJqAmyTVUJkWzFcezM=", "appearance.js": "sha256-FLsgvN3olNELXnEQ16eVQlJzVosYwk2TEpSfZ0EXD58=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-U4hNXA1c4Z+RU5krHeDJawRmbqD3aino+JHXP+uu1nc=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-wZxOUaQ2JI0CWk9DOaTfhbsKAiwXJp7pCYC2panyhPs=", "calendar.js": "sha256-cSeDgC3RR3EK24ZVlpxq1+CsqKLxwt6cNAf55VQFK5U=", "catalog.js": "sha256-sRimZY0v3XqUgmxSLocAOE8s7dbNjOGWSY5wd51elio=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-W2OT6Pudv1FqaKqbngPqtWjoW4DFlkkfjxjaFJ3Ery8=", "core.js": "sha256-5bixXrkpmouKr/SSyBvOpG2XFScyO0CElfOkx7dcjQI=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-GKCGieaaLXwsedr4sHhKfn+5Z8UTCL43P3bcs4Hr04I=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-1Mf4egrvZBfULStYrUVooa9JLrePzNUMYkaadWBIblc=", "editor.js": "sha256-IxYzipeUDESj8bukQKcQT7KuXhv1Zq5gzIYCE1xV2Nw=", "entitlement.js": "sha256-rWmn7H1vzgPt4ACEAuAs7lCNo3o10VmlgQV9VqePqAI=", "food.js": "sha256-3WkX2e0vx/qicruS9hTybsT928mUjNpo9AiBlyc/CIk=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-8hSW9heTdsuaZzvSl+DAWth+nuwFcCVqeqA9hWOp/Yc=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-VfWyVha5rTChxZzQ0x9c5CJM7o2z8PmpgyaISDRSZz4=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-r1UZPHu3rBg7HbW+X6XpVqdUUDoGzb3IR5tYWI0spM4=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "library/assistant.js": "sha256-M1acrAeefBd+J7jGVElycdKUUzOtpjpGEVBfuN56Pe4=", "library/identity.js": "sha256-YzRfktAdxhORgA6J8DhjmSo4drOfVj/KQz3vKKXc/2w=", "library/images.js": "sha256-guv2xlPlfTfphZGrcPFwk1Yb0APUx/tLHkM4Ca10qz0=", "library/index.json": "sha256-rIBNSZuG64vxR0TlYPCqgsccQP8kPx3kCy0bHyh3CMI=", "library/legacy.js": "sha256-u52ycGIHx5fSq7BT/0P8ZYtzkBKMmjXgPBcERVX/PY8=", "library/map.js": "sha256-HFcO0Yj7JTDPdkKplsHHC3BRP9A7pRtakq0g7V6qa/I=", "library/media.json": "sha256-LNjMWFLn0vKZb9s5uc02MiBUTZppRk3zZdPESRjRQCI=", "library/search.js": "sha256-sBt2tr6O5lob9MW8jeWyve9qo4IhlLTHFuQGlp36GDY=", "library/technique.json": "sha256-EVXtn9Ss4iiZiouJI3/HclXKC2VA6QjWyxip0r1eCbI=", "library/view.css": "sha256-x73wWz0O3Q/grn4yE5fcGGKoE9FKAj5krJwvVdapl3s=", "library/view.js": "sha256-GAw0dFAWueDxebCVtlBTncCdHjbCMsxi0ZNG7U5dCzw=", "life.js": "sha256-W5RRQi2yq9se3MPy6qXG3puRGa3FvVZZHmZQ9nyDmCA=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-Om7LQdUgfNaJCIN4RLJ2lGxxrLmTfp/hM/DclUnD4Pw=", "nutrition.js": "sha256-3ShpTuWt02W3uNCVwFoth9DDy+zQDE1V+5Drl/37glI=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-J4DgYbzjVJgmoiOkRT8wbVLO3JF8zBwoa3kwTnPaQ3w=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-aa5LHZFBtRrQ0bbbZpXLu39gWZMKL+j5EKmJP5B/PJ8=", "policy.js": "sha256-FzPUksnYLQbaQUmv4Eeavr4kcn5S7WEtsHPZqlX1B7o=", "premium.css": "sha256-VXodfzDiC+KwUhTd8b/Zm4LSf5x0CWatpXuJeMnHLls=", "premium.js": "sha256-Q9KChplLpQWBNws//UhzqUujQiUt1+V+9mt7/Zsp4qc=", "profile.js": "sha256-NzFVvh1emKm1n0khMzDM80xZQEl2xu9/xffvy1fUYmg=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "remote.js": "sha256-8/sYHq393InTSGCNHr2Ft8zl7KlvQoNcgFP4H6zyw/U=", "schedule.js": "sha256-HZcQXcBIDDWBIzimiv5h3D2ccslqW0jtIObdaDkHtbQ=", "signals.js": "sha256-gEYAQ8P/BrCPoeZkIrW1Sk3otS1tk9/3srE3TQ6M5FI=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-TOClsqarT6Vqe9C2uNcVgEfNssA9F0NSlvtGWIEVLkk=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-7e3JsG3XWlo8XvycYV8rrwaM/gDRjSCvRaJLKK+MZVQ=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-Jfk8BcS50EUFsd0A5vxw7dSOy+mIIKXNW6SM7g++RFQ=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-fkhQLeiGolvLMubflJkTxW/X5UCUgreyCw/oFVmietA=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-z5eOIXDZb/QaIOEGrlHhmeMuEc4CQb2JjPV1IEj/bBk=", "validation.js": "sha256-o5i4qJDykLdn7VpSnWcE3uoOb1HMP12zuFaHo6lDa5Q=", "vision.js": "sha256-dgPHE0BhM0Xeqaokrs70jvanBbS1lcPPL5q863GUwVs="}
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
