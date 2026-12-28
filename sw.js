const VERSION='kgrv-31-test-180de6fdcaf2c8eb'
const FILES=[
  "ai/memory-tool.js","ai/context.js","ai/hub.js","ai/memory.js","ai/tools.js","ai/agent.js","ai/search.js","ai/insights.js","ai/routing.js",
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/agent.js": "sha256-3HoVSOTpKK8COkMuFOGp6V0r8lm/jf+9Sw3/etLeghE=", "ai/api.js": "sha256-n4E+Iodbu6w6Uu60CqoLgY72pF1QE0qcjwkWqKwEutw=", "ai/attachments.js": "sha256-wb9T8auqDIPKNWxOpmQ8qbyHyiHytDVM7Wdsa6nhjVw=", "ai/chat.css": "sha256-VdRpT4o1kLb7Y1z5x4yroeaazkEdPl21CjEfCKApp5M=", "ai/chat.js": "sha256-WfbMXFVBmiuBs45gqn9OraJyAmff6fUj/zeVke1CQ0c=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-49Bd4JNzJTU/wB64dajcmM4CgzKAeJ5UfazaI0MNfQM=", "ai/commands.js": "sha256-1WeSsIDHHKZuRTYzcDPJc1cuncBvh5MAnn2Mn8BphXA=", "ai/context.js": "sha256-GjCGWRzL8WQHGVsxKzpapa0UAvftwSE6Bk6Onmhs6X0=", "ai/daily.js": "sha256-GHwxYdeOUWFmD+2Tj/4Ert/VAcQHv0EfPQ3/DYPfJcU=", "ai/documents.js": "sha256-MyVf0s0uvo0OL1OPjjyeeL49CIpH72cEJ3ux5Yahb/o=", "ai/files.js": "sha256-7ersqJY2D00oxul8u0wEnDFGlWnSWRWfx2d5gc55YRo=", "ai/hub.js": "sha256-JDOebbsXIvUJ8Xmr8d3ge+nSEHflrYTuJcslgXiRVn4=", "ai/insights.js": "sha256-xqaIr93RIc1ET9JeDsh6xzPNoR5alvqichIFo2bNmIk=", "ai/memory-tool.js": "sha256-4MMD2+w3WepxX78DSw2MVxnyumZKk2Io/ZbJ074rTpQ=", "ai/memory.js": "sha256-/SUGuitqf9YsVssCyjas43oUk++mOArHNwbo7VCGp24=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-ThaAmO0yMBFifyit56tPxBWAiIIn/PkqD1nlkYkOEDI=", "ai/proposal.js": "sha256-721vMpwyi8bhNmZ+2DzocGOXfDZckpxFvqXzj95Xva0=", "ai/render.js": "sha256-qbgiuzKJebrfdk7nMqO41lkd/Vbb1+0fVVoavg9LKtI=", "ai/routing.js": "sha256-Npq9tQnc0ydsNucy4Xs22q2kr1XhmlIK/NHuZrex9OU=", "ai/search.js": "sha256-DpDz3IjQ4GjM9gh7Ne8gPC/fIjixRpNkuzTl4dV+NQ4=", "ai/shell.js": "sha256-TcuIVwN7ihQ3jHRtTmHr+AEXNZh6YcA0vr006FXZvxs=", "ai/store.js": "sha256-OuMyTmsIkIlIpyVDHEXqytPlac0hds9PnMsWMJILRnM=", "ai/tools.js": "sha256-v7vKyWesdtoTeKBlaWST0gop9UGbR/mw1TaE6dYmhJk=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-uFsUM1FPXtbIhTgKqIBkHEf0crJC1g986zkeQITPSrQ=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-wthFXRq6vsFl4v9dqDowVYhdcTjFcCTgYpL+Shlp2IA=", "appearance.js": "sha256-aCXMq/Caig5l8bcuO+j1FMUvnh3AnNHeLjcjCOMzgak=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-L3Dxc+mm5CalhOyTHzoAERzO5eKFEoHDGqMPU/G+2mM=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-AepQvBOpQ/8uJVZX8/wNnrOaOAV1og7nek/iVyWjFdo=", "calendar.js": "sha256-d17ld0tCRvRtDkUb+93owGebSo4CXKAw8DfxIYz6inY=", "catalog.js": "sha256-1s5SPAoXuAs8go5RUUdnwJ4pZCodLOvl/b2iUJ4FPnQ=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-PQ7e5OejeHLDIDYX3bH90WUBqcNqAyWxTMXBoABQ+PU=", "core.js": "sha256-KE7NJfEiW5Td+kkId3poO4dAXAKYegYm9Woi8b1Nb/w=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-E91G/CKSXK/zdgBY/9n8m035WMJ6Tszrv1jX3D7Dk1g=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-g5WqstyYgrywDv6oVuKijIEfpnhb8p1AoO3VTJYR9Vc=", "editor.js": "sha256-JVfPgTZUADE1E0rpeFg5WUqUf9EHb37ifEA7gKf0CLI=", "food.js": "sha256-KfYg5H+0/VagIw8RCCv84IBRnQMkA2cdkmaNPA1V4vU=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-0L7lxkmKMlq0MCJU1SvnZV5mYI3A5suqF/QzEpRcYXw=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-2a9NeECQbWdiQX5jkTcz5h1nD81Zg48GCYZ+KxTrf84=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-pgIuV3XRoWGJP7wpqo7RH++OqaZUln/+4SEXsbJjO+4=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "life.js": "sha256-Fag1A8gnouhRMIgwi+wk3jbcmO9Qc6JDLTDShWFoeYk=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-Iqv5MT9kBSqGr3+VrTEbcSL+kAc+SDga0Cm2UxPnQqU=", "nutrition.js": "sha256-9KUgh418JXXZF+K/CelbMZXhm7sR8tnXvGZyXpsg9w0=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-Nt3+1XN/E6BH8HR4N3Wpc/n8N0DtuB7st9pOGkWWjCA=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-mzRsJa3Y+gdRYd1C4vA6KtfLzxSQZlbUNkK6uhBuJaM=", "profile.js": "sha256-HkULRlaU+R9nNep4tnoysl/+sc9YSzIMsbLKKj2d9Jk=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "schedule.js": "sha256-HCnjWbyLIXVr4whdK4HRrXPUjmlFkMw6Hi1LpO2OOd4=", "signals.js": "sha256-YFOv6vuicMogl+c8NcaXXNrnuerwHAKnzTO8q+4sE3s=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-fqAOu/GMPHz6A5E/ABHWv+fh3HXDmFnI6FSlu+Is/Xc=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-eg1LibkPe/vrPkwxnS/WTUMHD0sPAAxJ1d6T592uLxA=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-alUTvbq6Sk+d8bT1bo5gUKh85VokaAGqpdxQELiMzMY=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-tsN9OS7RG7E4q5cyoAAWAGemNX+sNOyMSi05cASa2sU=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-LcUoQf3/MWbbPMsonV4azwFcUVfQibccSBkk9cQF/FE=", "validation.js": "sha256-Yqoyi2UcBbAVdLaaHDMxriO2LD+sc7Jylb0e3B9sm+U=", "vision.js": "sha256-FkgqKT8WODnXKPjXSou6D1mNJ+onCIcGeN/XqmxxVMA="}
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
