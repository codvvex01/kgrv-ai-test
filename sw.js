const VERSION='kgrv-34-test-c7d2fb8934832682'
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-8JCZ8pN9eLNdRe1z7StwcaGfsfunYrxOouB6b4U2u60=", "ai/api.js": "sha256-l50quhj9i7joMax26ghUp+Q2I8y6nmHHHdj0Q0SZ27g=", "ai/attachments.js": "sha256-lR1P2KZQ7zA3s7bS9yBPCxNV1+cUyyqU6Z2OQ+KC9ZU=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-1oCbiKjOqJ9OcCe2xSttgVrAJWYV6Em7u5u+4eMyKWQ=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-LpBx8w8trvIxQainR2D+Q+o8T2iCwj1YLStJibf4G6E=", "ai/commands.js": "sha256-6pYbZ7Wj1YLjXhS7rMlNTryR51jE1IsJd01mN41Ux0g=", "ai/context.js": "sha256-26CGmHzXFlfTV7cov/8gXA07Fq+RNZkw4b8UXUW6OkM=", "ai/daily.js": "sha256-bG8wG9sUmWSIHBbMR8WZSIxoc4Qtm/8PPKKUyGHZqhw=", "ai/diagnostics.js": "sha256-AoUhH7oe3uC/8lZcVEorSSURen8Bq8n+DWYEcx/hHZ4=", "ai/documents.js": "sha256-IDoWlnfqJWhKJ9aZlWslWOx+/N4csHC5737LNAl+/qQ=", "ai/files.js": "sha256-v+UagLrKQ40FcKNJVCGZjnMcECUyjBaQ4ng6/jEUV5I=", "ai/hub.js": "sha256-PQblDfdMNz8OeGGrUhyPo15nl/0mtoLvpZv65qPorlg=", "ai/insights.js": "sha256-K1v0tul8PwpBoAnIqAsOnlx+9pPAZiZaj7VIPCAOu6k=", "ai/intent.js": "sha256-kiKBzhQLvAH2xAvF8NP/SDK8EKvTT5rOkUaIuT2sMOg=", "ai/memory-tool.js": "sha256-5vRZUGhVqA34bBSonnkzK6jrAJPpujv2/lTYc2AvspE=", "ai/memory.js": "sha256-GA8VwGRYcOHmL3iA84cW72U+2bG6xp878CmOZ9lEo90=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-/beeByDu0QZ+DDaXoteTpTmjyvc1rWsucYCVOOl0zr4=", "ai/proposal.js": "sha256-GwLkNBbR8XPsouFjmp7pbX2f/rhoACevQZjnDNCAjIM=", "ai/render.js": "sha256-/fx28iwOmOUPw6sNDwSlTqTKnYhHj+uA9BopIUHBVL0=", "ai/routing.js": "sha256-hAIIEBArNG05gQNo9jm8SOCuenBAepjCic4CWDQ0/8A=", "ai/shell.js": "sha256-JI3OPYxtPQgmG5cgbOxw1yOoQ8wEwJdOIKCU4PIB180=", "ai/store.js": "sha256-agXopBZu4tRRRDLmPU3fkLKGm4pqloUCMJyhQSt994k=", "ai/tools.js": "sha256-j+Vgt5JqHUkgYtlHvi7LgJXPLG4GqsWr6pjLDv3wopo=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-B4BEfvdsGATOF9B9O2uDJw9QrTsKxMjIBMIjyDEimng=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-/fK8+nsvc/Dygr1CaoXI8iMT6GCYbQWwNGB9/BNkkjY=", "appearance.js": "sha256-FCTtumeAAeLjrJcZEaTOPi4pXqZ0x6tM6M956Bo0/Fk=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-aGm09pQD4pmV1XhWA12CFcEyjHhKCEJI/Wjbbt9R1t8=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-wZxOUaQ2JI0CWk9DOaTfhbsKAiwXJp7pCYC2panyhPs=", "calendar.js": "sha256-FpOqLlrObxdUBO0cyGf1C1HiNHHiW+eMVoVbtBO04O8=", "catalog.js": "sha256-vu3fLTp4YSTjJ3RJEJSbQxivofu4tsXA0tgBrTshACQ=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-w9k2DApGKo9u9qGItR56JQJAV5zstY5rVgx/wVoVnYw=", "core.js": "sha256-5hQAXbJ840mRI2BGJVPTlTR3UYJ7ckTKglfL14QyGq8=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-nfOMNYB8mV37nSaTFxDNqH6AdiFKhUspt1hhq/ODUaE=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-x3zLfUboCEUu5gcxQooLAj1TlgtbhQum85ebcxzaemI=", "editor.js": "sha256-3VSj72lOUVc7DdHO+olCmsV2QD3iMM3E8D6pATJOnUs=", "entitlement.js": "sha256-pKAhx7WbKYZWKlRLgMGCFYdg4wCHR2J5gxb/Mr0sWS8=", "food.js": "sha256-GDn/nZ9eDCoeZDKeqdh+0nNERYh6Yvuz95CFESFHmCg=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-a4sHLWyoItAX3CgTUnXEVn8g7miVS9OMax3MOp5dGqs=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-o2+HIJAju30sBjFyXKYCkF3HgDujxDFwRdUBBp7G20s=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-hVI+WYXQwVpcFB/fGxFklKUxeyEs4nRmY8rt9ulOJkY=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "library/assistant.js": "sha256-JdifeS86zOVfbfNpowpn+QjaThiZT50829bm/JY7CP4=", "library/identity.js": "sha256-N2Hz558uFgcxPA4bSbnAUSX6evTzi/ssaiCirff7Xnw=", "library/images.js": "sha256-pQF7rDRluenMpelL5X+gDDAk/hZJIiRiwFjwa2Qd3Cc=", "library/index.json": "sha256-QHwHH7vwLubNQ+ZKOkog/EaVfgDtNqTHiWBK2ZHG5Lo=", "library/legacy.js": "sha256-u52ycGIHx5fSq7BT/0P8ZYtzkBKMmjXgPBcERVX/PY8=", "library/map.js": "sha256-HFcO0Yj7JTDPdkKplsHHC3BRP9A7pRtakq0g7V6qa/I=", "library/media.json": "sha256-Lg1LnxhJ1wKBm0NdfdLMZlqphFJ5yBFC1CTSYWCgZ6Q=", "library/redirects.js": "sha256-Nv9BsBKT9Ngew4pehxnagiQB2Q/2ZC3Zq1KhvyCi/Po=", "library/search.js": "sha256-aQNY+Jyn0fJa5nseAbbqYe4wOOyfEy5f5GjJWQtmWyo=", "library/session.js": "sha256-nGR1mS8M6ivWfQawM1eq9YH4X1/x4ox5hF9fQ5YnIzc=", "library/technique.json": "sha256-t+igyyWj0pVlh5mGWCBCX/9bldj4C46us9ZjgeffvH8=", "library/view.css": "sha256-W2qOsaWcSNDW9E+Qu2PbpeH3Os2lrk3pyjZ2XW8HF+A=", "library/view.js": "sha256-+zaUw4QoSWhootwsZ3B15WuiZz6B7ysnUOyRfHlSYuw=", "life.js": "sha256-6lrLHlXLVJ+JdTbqxDZRQqeVQQw3w3JOW0QuocghLZI=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-piutTJJLUV9EliCjfoYSe2VoV9oslWq4Lx1YhvigiuQ=", "nutrition.js": "sha256-SFSDIuyRirRkUtdLM06UfkuhHPw7f7eu+P234eR+Uao=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-95iZ9JBq3HYTftJESWXc3F0ogLL3pa7PySpjzHjQAbQ=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-bT2i+WfL19oPYT1BhoVxx78sk/syjPwun0nbNTPdwvg=", "policy.js": "sha256-6WSn4xw6Em7OlVoOYvCPoNq7gQvJBw76yq58+DQZLR8=", "premium.css": "sha256-VXodfzDiC+KwUhTd8b/Zm4LSf5x0CWatpXuJeMnHLls=", "premium.js": "sha256-52d5Eo9b6mtUjxqkUvMirB/SpNqut0D1/6I1+cRxXTY=", "profile.js": "sha256-K81JOEsls5Vs0q0qcPRqYDo+A3CJKU+2j6/KAWI+38s=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "remote.js": "sha256-GDDGxro/KxI+0ojdTf6xDFdJ/k/WknLYJE///zH4zOo=", "schedule.js": "sha256-qboX4poKv8hmEqtuPJpkneMt+1XkinaA8HLMdBne53E=", "signals.js": "sha256-R4Zw50/KwKi3C+0hfuJ4dDaQGnu1YvhZNvmZa1Ru764=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-7s+y4fBkcuTjH/G4KsxWpbGDkbBrqqN4CNsqV64nvA0=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-ZBfs45UjYWthSbjenPfDUyqkcMIRp1bleV72UNv72r8=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-ZuoQJLu2o6y1SsI+QPqeKwtKGyUQdste1nlYXcIGFuc=", "training.css": "sha256-y3V4dIrab04zf+Jk0Lp/4z7mqT8jEbU0tL84vIpQiHI=", "training.js": "sha256-8vvghglu3yJVMlSch4+9zYOYRdxumLerX4MTylcbdmQ=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-txrh6Scbep20SdTI7T0614ET3+QNblI3m8TANgVsUYI=", "validation.js": "sha256-bthsBuRx99Ng30KRCtVv5ABPT1VmFQZDC5yoGRQCN2g=", "vision.js": "sha256-2O8PPZ3OpQWwU8aXLHAcrQ3UNJpW42eXPwyZgoOn97I="}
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
