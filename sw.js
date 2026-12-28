const VERSION='kgrv-31-test-9106c6b226c799d9'
const FILES=[
  "ai/memory-tool.js","ai/context.js","ai/hub.js","ai/memory.js","ai/tools.js","ai/agent.js","ai/access.js","ai/intent.js","ai/diagnostics.js","ai/insights.js","ai/routing.js",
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-U1T/BJCRypJMX4CL/oc9A+E5O2gWqNhVkj2MACdTyRI=", "ai/api.js": "sha256-Ks8kHfIZ0MtoYCXTQHXFeU6yfQrpU41NPM3C+Thx3tE=", "ai/attachments.js": "sha256-4MIAY8juPWIap5pDRFVV+yx5I0+zZbCtdd2k+fr89IE=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-Jhre5ovIJIBeUit9oefqSb/AnQpXAFFQds3freZWie4=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-G1EHhnSe1MsE8ToKibSME+eiTUA5zIQwRja2UXoL9+E=", "ai/commands.js": "sha256-HGZfu2v7nPzd2uwjQ8EU/4p3L5/VI7OEIhEfTDq3dWk=", "ai/context.js": "sha256-KyoMjPDWPKNTEb9TSxiJgDSPlsbUeQP1sQP6cR4g4/E=", "ai/daily.js": "sha256-UbMqVH+idof1WVFDiqJ33oj+FoTgjJQ0iYqVrreIVXg=", "ai/diagnostics.js": "sha256-XQG2NvkQ7T331avJ+pVgk3e+ozXcf4VZVi97Fw2rNR0=", "ai/documents.js": "sha256-qVjGEtqCafvHHDVzLYUulS+mUl95wSssZTyNngPamGg=", "ai/files.js": "sha256-Bz9Q1htOaNxiHC7Xlhp/EEfHmpB+F4EaPK4bTwvWeJc=", "ai/hub.js": "sha256-A+iLRW2ePpgYaeDa93z2Zwaw7Fc9ywaSmGTq9RhozJ0=", "ai/insights.js": "sha256-/gYwmTBhc/gVpiG9EhgYHM6s1UX3GEmLS+ZYKa9DvaU=", "ai/intent.js": "sha256-/RurbF2dwcfgdBirFyWr6AVYImXYava5tLbUmCOanyg=", "ai/memory-tool.js": "sha256-Xd+p6avLx16xMgzqoY/NfJRX1VNJzVuv7WfTSgH21UU=", "ai/memory.js": "sha256-JZWHlhHUsM+ZbqNR/7xQTZIYRO1hMdTYDfliVoubrBI=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-EyspbAfFw3SB1eUDFR06Uzkeron/td1ZRDfEF5i7vZg=", "ai/proposal.js": "sha256-6UkvyK1zE6RoRBfCLUbbSvcQDBxi8ORYGrq7OTv6+WE=", "ai/render.js": "sha256-17o79OsUf4+jdDLctrrXtHQajnXvXi4Fy/0rWu98Itc=", "ai/routing.js": "sha256-fnu3JDA6zK+JrEhETpcmOnMyNeH7Q2dCcLFB9b+iubo=", "ai/shell.js": "sha256-8hv6fO/QC8yJChQBECOj98rLh86gkHJdILJERkq8Ais=", "ai/store.js": "sha256-562XwRp6gpny8xl0nC2OirueQqdSBTftIm1tnuPvt/Y=", "ai/tools.js": "sha256-Hsc6I6K5UHNDi9bSslS6EDmyyTsOy9m4LGTmJlgXrx8=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-ihegYMxo18Ugt7I7l6FtCap2Y24INoxulStsogGPDiQ=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-KV/mCJDbZbG+PykVVsuXF14hH5f1xU/ECpiIHsJreQk=", "appearance.js": "sha256-3X/wZr8WzUOZWGmiw2S8DKXexj488KDCR+a5hv7CNns=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-yXwXYsH38dDEWzqamnzpqJiOmjQPIx3ks7hYIF9AxFk=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-AepQvBOpQ/8uJVZX8/wNnrOaOAV1og7nek/iVyWjFdo=", "calendar.js": "sha256-Q6XX4rlwAJpwPqehga+8dMvNy//ZNAAgXFLfjX2/K0E=", "catalog.js": "sha256-LXMykCW29Em+9ROb2hTzdrxA6QMbMAUnwpNmYLkLpE8=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-p+iCHOadxTdlAIoVdfcKePMiyAPl/v4IhWKZPD/Zew8=", "core.js": "sha256-AGE7TEIUo7clDL0kbJLzrh854UMLgRwpP33QV0n7B3Q=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-IPU8lBuuaC5CRk8tUcPz6zVLlGoFYfH2kv0T6ceqpT0=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-KXq7OVgBrOnQizyVH0lm3VKA1cI9PLw0l764edic0BI=", "editor.js": "sha256-w2INbfnnAVWPGs16I/NCWEYlb9whoHi7c7CfeqarJ3I=", "food.js": "sha256-w71AZe0BbYPMYqYxEmM92VwwyiTw07ratO44aZ+HVDQ=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-qKEw+k+t+kagbaf5AmQtWJGr9uE4s8tXp/kZH+Awe4M=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-DqcerhJk52ncY2Vsvs+kEn/fR2//jNoR9tuHyGf+3NQ=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-tauIzgOpjF/b+hFVjnlxXpaEHer42Ogep6uGtAztAow=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "life.js": "sha256-TFsORa3gJmZ5cxJh4E/8g1qcIdm3JlvQgXh084ftMNM=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-U2bBEZBibp+YiYUnQNksMhz6hfJbCswTQdghUInQEvg=", "nutrition.js": "sha256-B9vdmcCug739zP6wrNtk82fohW9ADkGXpWnqTCok4dY=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-1caokEtGjCmrA0wEP2+86MdJ7xSf4qvJky8psgoXDUk=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-8vpo8ZBJuo5inF4qeipBaOHk4swyAFC+39e+ruuYydU=", "profile.js": "sha256-XYxqXphSiIwG9kbYWyutnXub1X68hgHV89KdMqlAbNE=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "schedule.js": "sha256-hJf+6ESrBG8ZTL23hlYHQtZur/Pqk4xws+rM6yLyN84=", "signals.js": "sha256-rDmgg5OwBngRaKA/ICldKCh4WF2NcAzfHcMUexgY2nE=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-Bd2WmOAHete0YEsP0CPeY8j0lsoKE5Top5LhI5l9nRk=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-O3Nrt9mxPrqCbvRbrX/ZoA48/GFyqBfg6OULqZTxgX4=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-o+D1X6L23eaye2w1zqZZRjgrHpPLMtYDepJJQouBtVE=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-K6VaCq00JCNMv8yqiImS9tuolB8YvHisif0DPgGsRrI=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-Zc4yAxQIc5npjJxfL5JnmMQuouPsWuEPz6Fxw8W5l9A=", "validation.js": "sha256-w4jG2OQZaH9cwh8bQuhKdVEq30u1WcC+scBDHO76Jg8=", "vision.js": "sha256-m602P6vB6Ni/bjg24t8HXPArPQF4LM1Ja2jwwoL1BSg="}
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
