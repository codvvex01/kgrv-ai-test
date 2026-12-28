const VERSION='kgrv-32-test-654eb4bbc68cd3f7'
const FILES=[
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-PYeSCUQgkRN/uTjYn9tPvld4UL8I/expPyolthAqDFE=", "ai/api.js": "sha256-HH1h/2oHzJ5GDVWV+FX3pgFGE/PIxsRG9dJzRtNWsoE=", "ai/attachments.js": "sha256-eN5hwvjdcjb8atWBUibvbvBriADfSCnrDc7uYsHAzIk=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-eHrey91Wjtu6dAIHyk4qRqJLvzKtA6kGzhp7U6fs92w=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-yIrXn5cY29MdzG9DTy/50TX5FYnjUrSzBj/42mCOFfA=", "ai/commands.js": "sha256-sa0JRYWNND25KC0yBMs0/qhPhPgyoyLIadlvHjvmMyY=", "ai/context.js": "sha256-JrWFvoMGFcYLbWwrudioG4Tojr+HOQ6/rmW44z8vNtU=", "ai/daily.js": "sha256-2c+iDV2GFoeUALwAizYecj14lvrbx4mYw07cuVCmUGs=", "ai/diagnostics.js": "sha256-u7h1zUuxXfJI4UbpNlR1ei+Q8NbWEKbI5o82TmwBUvQ=", "ai/documents.js": "sha256-+gMacbkYuFJmaTBw2toSh7D7btWEpRlcwXq/euGI8ps=", "ai/files.js": "sha256-rwVVO8OmV3sGY956w/PP6NeACeGmfOaTc+TPlDv34sE=", "ai/hub.js": "sha256-u8BQSC44Jxc7hhBJaXldOMQiEQPbPEXk28ksOTIlQE0=", "ai/insights.js": "sha256-93MztdpT4StFCleDyFl4I45hO4/bOYyqdCBF6W6r2FQ=", "ai/intent.js": "sha256-VC+KwtApIXBx/d87pIDpfSBrHPXv/Wd7dHET+U6lKAk=", "ai/memory-tool.js": "sha256-P6kXHwuXJDnxcmVpi1YwHRR5K9Qn9Q7YNRg4jPt5DNM=", "ai/memory.js": "sha256-zFgMWr+EryYQCmHk5KDtp4scaig47l8FF+t3cD7PrLE=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-nOwt9sEsRDc4IMPnvMXtz/4246selidnRpb1wInsx3I=", "ai/proposal.js": "sha256-ULCjhUSjBRt3d5KjKRs/3bKoR/FH27hgpqcccjePlks=", "ai/render.js": "sha256-8EAzxW/CwGx4lTj05OYID64UKlNGeqRWK7Rp7TdBDwQ=", "ai/routing.js": "sha256-lcyI36P7YISluVCMYHk9JFqQJwoCe8b4ZbcS7uq3uPE=", "ai/shell.js": "sha256-NbOQuVglRpIWyi11GehjOKoIYzcvjiL/GC409532lFI=", "ai/store.js": "sha256-CJZJCrWeFT/ftnlz2qUX+PrtP373r/MD7+DVDDgaOZg=", "ai/tools.js": "sha256-ryLPydvE94j2fMUqkyNJkJS+EoFDc0IQMIsPdZ7Ijoo=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-rCMvkGXWdymaxf0XxpPc7lJGX4Wi5rROZkMbXhivJlM=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-/5xrtwRyD9MV6TpJ5SSVxndM/EcuDqDE61HVPol17Ug=", "appearance.js": "sha256-HRTuzm9kWgG1/XcXCaoWMNllZ5RGI+a3gA5HZZz71dc=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-4x7/xCosePfHoIUX4gx7aFKNKyPw2o50vpu9Zlhc5/A=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-AepQvBOpQ/8uJVZX8/wNnrOaOAV1og7nek/iVyWjFdo=", "calendar.js": "sha256-WNx/ogB+relaq4gZVf3oL/ScXYdtzXv+ie1Fj/x9xwk=", "catalog.js": "sha256-QGHXpqu+C5uhEKCOaDFHChSaEqdiB80kHuib9DVJD3k=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-PJbgECpub3qqR/iShvcwgFjJEz2VHS5ydeEMsVyVnPc=", "core.js": "sha256-lbqbE90JpaOE8uWE0ZHbZvS4UVElupwlEy8lOq5c6Qk=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-xRAUnQXO0Z28Hxx0FozQBROIKjK3IHN+KTkki9W8cCI=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-c3uJwXZ18iA1e1XUxge9k1Ix4bsSOGC5xcNwgCVGaWI=", "editor.js": "sha256-Juzp15esBnSYilEb8knbUIp6dKW0Gm4pdrxAuIEuGC4=", "entitlement.js": "sha256-igJAECyfmXhLWjri7xRj+GrUum3UOdhu5UdNs9ipniM=", "food.js": "sha256-kKF4Q89LubwgvFe405iYKm71Pz2QiYkG9slYt7SD4Rc=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-ZNjPVHqtz8Bof8FiGl2+l3Xnev0EaeIB4u0bh3htcvw=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-Dr00sBmJzaknywSV5AQnAW82TKt5J9twWZ028xuGkgM=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-CfxkPQ1vGFZoLtCbfyIt2e3fx41f+Ua05ndjdtx4Zn0=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "life.js": "sha256-Pcgn5zjgNnRDWvnBFPg4dfj4DXMDpoX0tMBC8uO8z+I=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-ZU0efCB6yKGUvx1+NSwNxpYWfawaNccJe6VbXGl6pvg=", "nutrition.js": "sha256-2A1p8F/L9+aXdxpwi/3/s1Z3YCipmwFwJaGrQ9cZlrU=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-4vgQpSiIBqrOSBT7zOiXRkwDBp5/YVMlco9z7QW7F58=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-sK4FYwl38DHFBdYgZ5izK5BGlqWtOn0dqXh/s0tVL7E=", "premium.css": "sha256-e5/XdqixKlVfmyUD6KFo2VDc0Nm10UMxvM0CYVworTI=", "premium.js": "sha256-AYEwb/f+WwhNt7MtcpN3aZhpRnpgAdZfJ7bFX8JFd/w=", "profile.js": "sha256-VP9pRutOrhK5TjsSuDECsGPnbEhAICC2h3yZm6jgsu4=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "schedule.js": "sha256-qVNWL5c7G2Bf7x5EYLx37mVbkZyEBkxH36QpsQfLWgs=", "signals.js": "sha256-5KtCrTbAvut8fay7lyYGpJqghX74Wgsk5NRb+Y+hp9I=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-UCHVT4NcHRvr2kq7XAKg+XhYDZeJ8eGssIKCI+MDUm4=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-OmcXUWAzjq710GKTWxulh5Id9nqerxh+pdzJOQPa2Mc=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-TgcdymvPO5XVS3vs6EaK0UkRDgPW7UwoObzAyyHHlDA=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-DYEBMso/GuISLNzk+ljcexqbG4pRPG5wYpYTMBRR09o=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-f5ul+G/9C3U8TGMLQOH5CiR74Y9aiXmUi2paXl17qJA=", "validation.js": "sha256-qFVPJtj0ZzWt5fHOQHfOU5TH1CO/fIeFfDsMkwCpZ28=", "vision.js": "sha256-nuB855Ba8BosMTdetn+dw6YLj8k4RYIzRVxnGGU6fQs="}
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
