const VERSION='kgrv-34-test-2dcbbd785f537d50'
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-5F7gpHc0ZxZxeuMIBhen+9RP8Lq45WD5tUfqDPTOesU=", "ai/api.js": "sha256-Cm8z+3bUhuMTCAgn1qEvs1CchE+HfMxNV4Y8h8BjoCA=", "ai/attachments.js": "sha256-chRmPuOlsptPJzbZYS9S1BSac0TxmThju/KjPLRjKGc=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-ijYPEYoxMQWZ42HnfrVx+OOGdYKqPN+Eguw8wIoKnpM=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-9e1QWvBgPQJleHnvS5FL1EaGXLI/EZ2b8C1mwybuTn0=", "ai/commands.js": "sha256-9vqApQ1fNYWA8Aft7LLH1hAPRIyGGEHETL8TgLMOYy0=", "ai/context.js": "sha256-7Cvimx4hk7ctiiJUGJOkAP6qdFhQDbhSdJyPSOyA8Uc=", "ai/daily.js": "sha256-aLX3s1BN3mulkW4wfkWDtlHBV736OlZTeztn8KcmTWs=", "ai/diagnostics.js": "sha256-dYJAbgSrDLiuQ+BdVg+8i2LYx2daCQMO01Cu+1hpjsw=", "ai/documents.js": "sha256-VKkN6zTnBf/4i51CeWLMwq+Knx5nNIURhXZkjpdSAcE=", "ai/files.js": "sha256-H350lQXzEpvlfKX26xLFOkILnfHqi3hLHpIjApv38Ts=", "ai/hub.js": "sha256-Vu6aJ9nQ/EBAIi+Gz7KB1s3zKslZNFwz2AN0c9P7da0=", "ai/insights.js": "sha256-5D+xSL0Gt2sIvpiQ0hroKZAyfU10tyNiGg4z6/NehVU=", "ai/intent.js": "sha256-2h+NXyPB0AGMRCmBG3hnsXVHlTojd0Zw2Iu9ipyHFRU=", "ai/memory-tool.js": "sha256-u+MoWWDsZQujXEopy5NwbwKfWNmT5TwJLLvB1v8c2zI=", "ai/memory.js": "sha256-glI6nCZ5ghYLIypfMJrajGV/paz3l2tPOaXl7JniYvU=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-lD+6tnSGOr3IYnHxc2XtR06Eog0T/GsOI6TCAFgyhiw=", "ai/proposal.js": "sha256-HRvgj8/TszQOHVNM/wGQ7x4hxt2aDJ38i57WbE58Zkg=", "ai/render.js": "sha256-fNBV9kxW4rPL0vKLg88BcvTG7HQOSigtnmzmsbOpO40=", "ai/routing.js": "sha256-o4Q0y7f5hYW6G5X2mzG/FN8R9WWua1VqR5VIcNIDi1U=", "ai/shell.js": "sha256-NWYhWgTmGnlNbawGU8ZTzX2VPSxtKYr1g/0WoOhVEuw=", "ai/store.js": "sha256-NQbH9Uhr4KDu7HhMywXeYpQrXBfImNH5ozJUXIPM2lw=", "ai/tools.js": "sha256-OK0XxtaqcHT1h3lnYREpLAUFqqQyJ+KcrPHfQ0vefAU=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-wrav02M+zUWGW0z479zBSd8U2ek8IIpzBZXhyYC3M/8=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-dNoyWmyik3COS4/PL6Uc3xy6+qgLMJJtoaYe4mKPh84=", "appearance.js": "sha256-Nk3KPASUSQsnmOaBNtjRYTE4cp/oKj+0clLV+2S7+MU=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-0o3Bxer/85yrMqq5P4n+cgvN9PwvAJiLJ1+cujL7XlI=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-wZxOUaQ2JI0CWk9DOaTfhbsKAiwXJp7pCYC2panyhPs=", "calendar.js": "sha256-a2ioaSKuYR/6FpRm03In1xw/OUJ5JnWmJH81vf6yMP0=", "catalog.js": "sha256-W9W1KTIScuTrptey6ozwZlsCOWAqlsHUWhMFsKnUIkk=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-JiTG3a/4P+RQH6o8wymz1PqDvxXM8CyF5pfzeHAVFFM=", "core.js": "sha256-W4naF3v0YgGRj4CzBCSVO7jLsRtyIrmXvZLNogOM/So=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-dzp6IEaofsvM6FfXwIwVRT9fwHZYlhMoZs4FgQdQw4w=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-CObaqWtpT1jb3TIRoJy+zJpdpAlvuJzCSJ281QkdE4k=", "editor.js": "sha256-s/N9h2mvzc00rxpbaWNc2R15eWKMqAJD9403GD4p6FQ=", "entitlement.js": "sha256-7pyoNvFZ8+fnUJ5Ws4RMw0SM/2286VhQDkrCNjwvELU=", "food.js": "sha256-VJCd9FhGdXnOxwlLUx7Tl+HzgiUv8/CgmCTmnTk3R/0=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-0DFLA9gHvsuUMG6Q8lsrMwi8IdDju7gBKUgWzVBj83I=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-GhY826aHssqfRVS+4nzpWv7xmB6/LlLcVaS+JBoeLbc=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-W9CU15/OGSFZfec4m07/sP2Q3myfzNQGPTttNqxjnDE=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "library/assistant.js": "sha256-6l1vw/p09fhv537angVtDVHtY26/k4ULGkTJtAKekWM=", "library/identity.js": "sha256-hyDjefytbBvD4kT8sGcygexKmAPIH0gz1uO7W9Cwz1U=", "library/images.js": "sha256-MaGmiqKIHxUxWm+Ck82NJF8mLcpfjXnfW3C6MB5OFXM=", "library/index.json": "sha256-rIBNSZuG64vxR0TlYPCqgsccQP8kPx3kCy0bHyh3CMI=", "library/legacy.js": "sha256-u52ycGIHx5fSq7BT/0P8ZYtzkBKMmjXgPBcERVX/PY8=", "library/map.js": "sha256-HFcO0Yj7JTDPdkKplsHHC3BRP9A7pRtakq0g7V6qa/I=", "library/media.json": "sha256-LNjMWFLn0vKZb9s5uc02MiBUTZppRk3zZdPESRjRQCI=", "library/search.js": "sha256-UB31wwCoeqCA8JyKHaDPW33tfZTPAcdMqO2WCjnM3R0=", "library/technique.json": "sha256-EVXtn9Ss4iiZiouJI3/HclXKC2VA6QjWyxip0r1eCbI=", "library/view.css": "sha256-x73wWz0O3Q/grn4yE5fcGGKoE9FKAj5krJwvVdapl3s=", "library/view.js": "sha256-BCW36huPEY/Yuogv7CJy5di0fS2fh+/zTpYsC2XMXJU=", "life.js": "sha256-IOrsbbw/+LODXPiVjU2hGUk9Y6lWBp3fWHF4Ceu3VJI=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-xKvh+hkcxbHJGHKJVyKSHKkP3NwOlwh0KP9Nr3smJ7Y=", "nutrition.js": "sha256-Id4bLGr9mwu6qmO6NNXJccATV+zTm8adjmBnTYrorZY=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-6o4EEHt2LpLFieOfVDIO7VH6rpG8KHO5UJ81UAazVYU=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-1rWeBjEXWVb6TQqhbkpoPiWFRIUO72XewxAm/weI+4w=", "policy.js": "sha256-DBntpguj4tZKmmePNf8Nzz1owA9CdwG+EdMoXQnVyS8=", "premium.css": "sha256-VXodfzDiC+KwUhTd8b/Zm4LSf5x0CWatpXuJeMnHLls=", "premium.js": "sha256-ix+unvm1NnsmQa/ds+2PJQ+U9fbSkPO6xIrN3omRZJA=", "profile.js": "sha256-ZL+t3AO2O2Hnghf5lXtP3ZA9ToxXaZ40ePdiGo4wdWY=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "remote.js": "sha256-wl4MX1KINeyHiamUFKJlSC9kcMEKAEHCM2rMYqAyuTI=", "schedule.js": "sha256-tg+iyYwgpcZg/blEPHdh+DYp/vibdpwAy1A9AO/vfps=", "signals.js": "sha256-OLphlOitjxWxxVe7uAdjZaPFwULCy1vq/0GuozVvunE=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-j7Ftwl8DeGIXx4Ut6muSxlwG16sbJJyTvNQSw9B981w=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-wE3fkZZeB2gUlEeoIs7PMZg9CRHpYFYo6YEWnVQBTJQ=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-rkgFZFcszniw3iKGnKa4Xp3DrQCcubQts45ZZWZlMsk=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-as/mVWYCTimJgNHtbQ7hPKEA/Rth2iQWYTUT6rDyUQg=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-2VEwI2FxIwTIKc1Monxp7JK9ixehzQE4G/nthEcHxKs=", "validation.js": "sha256-N1YGUt+zhNtr3NFHwJWmF2mwSQyxbVU9bxdL0FFJJlI=", "vision.js": "sha256-3u5FHiE0c6e6ePn5qdAdXBsBKl+wxLmdxUCqnhr9fVs="}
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
