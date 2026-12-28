const VERSION='kgrv-31-test-498cd21f9e9c0e5d'
const FILES=[
  "ai/context.js","ai/hub.js","ai/memory.js","ai/tools.js","ai/agent.js","ai/search.js","ai/insights.js","ai/routing.js",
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/agent.js": "sha256-4SQlkwmUYreSv0K6w1IUzA5sNNCIlr9a/om2dO+2Omg=", "ai/api.js": "sha256-XPlr1wbe9D41ag4F9hTGg6lW/1Hw3EZN9qzcAE2kUzE=", "ai/attachments.js": "sha256-8Oc8Qp8Dtgap+7gliCtPbDcfWadij+OAn/CeLo+mpQU=", "ai/chat.css": "sha256-9j1iWuZD8wzyhvTQURB7VEiPI4JVKTMdOA2CoEgp9ac=", "ai/chat.js": "sha256-t5U+67u++cwwBWVba1JWb/jl0SL/OY6fFh+knXxxJw0=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-Zd7mgpc3KffgtWoLdhkxjEgR5jq/W5jtqgh6hun/9Is=", "ai/commands.js": "sha256-pxZqUxun6wLxWvVjgVWYo5cYgo5T0n5I+hqL7k7M98U=", "ai/context.js": "sha256-Xb1cJtagWjBUN04fmIy+p91oDfv+lq1vUryVTnPczzw=", "ai/daily.js": "sha256-Ap9FM6UlZeP3/iRUgpdmM2B+b4M8FZFbj/dGaRCx0Q8=", "ai/documents.js": "sha256-DjfPZbxSMk6hn8xMAMfaDY4IbV5Gdb0Mp7zM5kKY5e4=", "ai/files.js": "sha256-emOojKLFV6MCiJ/X8mIcF7r4LJZf8FdiMomAw0am98c=", "ai/hub.js": "sha256-8PuDI6Ij3eSieNpRQvIPQ5I89hASIQ8C6Q6bRKbQHJA=", "ai/insights.js": "sha256-1RUdEexw6CA7E2IOJzezdPJlUAl4NGoGivuLnbxta5k=", "ai/memory.js": "sha256-IGPGIHYMweoytovMSfK1zJT1d9cXYx+S4tR8RUPQI5M=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-zJhkgr3FXAUyaEV66HZubV7mLxhvQdz4HawqRMufHdM=", "ai/proposal.js": "sha256-TgxRnWK8tdA/0u8CNOygswUCNaJONXukkq07Riv0eOE=", "ai/render.js": "sha256-JAarKEdEyub3CZXqEWl/h/MR8uLOaNUFja0RDuL1SvU=", "ai/routing.js": "sha256-JhcLpa+ZmV2OJ6ZZRn6L5MM63bb5n72T1XiJ9KtE158=", "ai/search.js": "sha256-MZ/qxcs0ELlspe6GYcB2qjA+/fkrzAsh/mca3SxgQIM=", "ai/shell.js": "sha256-kAzw660UCzDVqn/Cl8WYd2O4/af8VYV8lVpFXRei2TU=", "ai/store.js": "sha256-5mco7/kMpHnT/LiXpj/6k7M7UZr6mSqdZnN0Uv+8WSI=", "ai/tools.js": "sha256-dRjA86obT+XZ6DA9na5r1X51VDB8NJ1fMH0PNB+1m88=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-kL/ji7RqGkygPKrATrMGbwMFvO1Ot0gECnfOzh3ffqw=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-2eT942gmlufwJ9Mmgp8OBGVtjGoMqstYerOkL/FoNQ0=", "appearance.js": "sha256-lHG+k3WDFxI86yVo16ox2SRJrwJlXc1w12SoVBhOurE=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-JRFKiITKBdhjaSyfmXAtlHBkJnVZYdTWiGFu8BRFnjI=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-AepQvBOpQ/8uJVZX8/wNnrOaOAV1og7nek/iVyWjFdo=", "calendar.js": "sha256-VYKQZU6nE2U+xwhEtJDIjABCBW/rVYBISZ9AvT1r0+4=", "catalog.js": "sha256-WdBHtol+CBUK2V0fH6EM3HqKo35GQd8NHmt+/9v8kdQ=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-Uor32uWVd5k11IjnO3Ral/iQ64CmR4tbeRB5RQ9tv9I=", "core.js": "sha256-3YT9nE6pno+efhhaWGR4Qqtt6OewAo3/z5fCbGO+OmE=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-9ntbuCG5u87KGEE4zxdD2utLmfDT92onRMUxSb25Keo=", "detail.css": "sha256-/kEFrL9K+JQPjFwCwaT0ja3/wZnbUmIDCeF8MzuBLmk=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-E0DNf3dnwAZAMrMxKuyJ2JlYMAx83befI55rh3Y6Dj8=", "editor.js": "sha256-b/Q/mO5EEKLCo8/zq7kt285F7lY8ObFCpBJRDQnGFSI=", "food.js": "sha256-PmpWW4BarTr20YSPASmI5tWmoRwrQopJb/3n7OJWLUw=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-gzh4LtGGr2wPaifVDyK4m9bSNgn3qahXU9vUMr91hXo=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-y98hbiJ0XJg09zxfxZUxHODrdYdFvy655rUchN3Cm7U=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-HMW2fyvBPmsD7z7vQYXA+ENEe+EqUqQGwOnl5EXWPjE=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "life.js": "sha256-sL+VPQJDUwjmJ40ZQxZZeT0LXxYyLxcuthN14xMMWXE=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-MpiCKXdehJ6LSx/HbqnujcFQWF3vgKMJ66hUz8iFyv4=", "nutrition.js": "sha256-R+0RTHBT6UzyNiWeVB561KywwJNm4HQzNeO4RwwY3ks=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-dYTDbk1iq2yLF0DG/WRbgnfQKuRQ2rS4vChDvyXJIgU=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-SI6d4yEoZDA400Iqil4u+s4IpCmDknVo1lnFOWcXfWE=", "profile.js": "sha256-4ExexL/AMP276Ttq+YHXPhtmt5uq75syiZNa0WwWRkc=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "schedule.js": "sha256-sADVSknKFLptOZxrW2AL8si2Pfuf2uyXmnTj3n/rtrc=", "signals.js": "sha256-savWy9f+G0g98aJ0hO7BaPhx/EuFM6pE1FhPvoSVFJw=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-FKpHe1ofljbYNqKJZt8eExJt9l6mS3cJrSXUOKc2MSI=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-sD75RUcmasbwb5DCF7n4Q7FAjAPklzyvZvzped60uEw=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-QT0TZV0YSjToTxVd3KFd/k3p73ffSaGdUNblm5h7rCQ=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-bOqMD4nauU+zAY+lySRdt5zrnCqEYOpbHBF/3MWrIEQ=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-m2G3mk1KxA9VNgqHtylqqFhiQ/S04STWaHCBjXs2ELA=", "validation.js": "sha256-B+P+prTzzxZJBnij6f3ayiV4BE7KroG97Hi3IY6SoJI=", "vision.js": "sha256-+jpVWJC++alprycKve3JTBa6GH6n435y0hJPhgGsFBU="}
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
