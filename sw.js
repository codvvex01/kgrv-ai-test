const VERSION='kgrv-34-test-9765b59e5250356d'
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-qdT9jvrm2DaYnc7MTuVsZtiOaUdXw2DbAFt0twtVURw=", "ai/api.js": "sha256-TCqcwFqn4jjNYCkjA7Y+b5oC3kYLUSY5Y7i5dSn7QZs=", "ai/attachments.js": "sha256-IYDREn6/0ek0/cu0WeYQQeFW3ZBkJloZPU0yyav6K9A=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-lPwYnSEXmwzE8Biykcj+b/6HJDo1W3kbwFM+AdXgmBY=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-1OGZ7T8VU6V9lrOchNYxgd+3u5lQjrcn3PRi81JaAwA=", "ai/commands.js": "sha256-rYagLwv70zdMoj3yeWOBVuTiG1fYCwbLlkX72BcWfoY=", "ai/context.js": "sha256-xeoSI8aD/cDkWSch4LgQx0Ga1yzVMbBa1A9U4J4g7WI=", "ai/daily.js": "sha256-7eQFgoX/wjbDZf8nlxdZ2bK4apOPCo9LHbai4HFFvFY=", "ai/diagnostics.js": "sha256-atxbuCkSmICoFYT6uyryoRiG6aneTGUtk/wgTRT0IyM=", "ai/documents.js": "sha256-pjh+Ugzqq96r0NBTcRXMznU5YSQgGC7LrXY5ADyFd+g=", "ai/files.js": "sha256-LJgqYNrVA2uPxBsXPJEmU9ddQ4SMPoArN7JdiYPqWig=", "ai/hub.js": "sha256-0EsYjJPChUCa1PttXFpRgALUL/lDw41KMMcoi9yVeqI=", "ai/insights.js": "sha256-UO2Fu5yK8/eyLxKvgyTTvx1Adxf7jwwKTusT9Oiwpw8=", "ai/intent.js": "sha256-QpwtO2irmc8mcjnVCkPCQT78x3hwsJaK16qrpjRqLq0=", "ai/memory-tool.js": "sha256-UVWmqcbeZ1YcRfirTiSF/5LDpCrk0o6vsh+KW5vK0EU=", "ai/memory.js": "sha256-7o23Kv8saVLWeJ8lX1OMKF0D/FLWKaRMWZnbFTc0rjI=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-lgNKN4C3aXvHKpoE77qUpM83HzL0vn2nVAaVIbVI/EA=", "ai/proposal.js": "sha256-td4dTbFAPpVzCQBMg845CU+/jxXMDDCvhhpwdx2xujg=", "ai/render.js": "sha256-sfLAj+8NuteVS9SKFfHA4mlc2zCToNUE3o1dloh+PgU=", "ai/routing.js": "sha256-OYKk4Q9DC5AttCKL5ho4rGbJdWET8EiSrjVBn4A4oK0=", "ai/shell.js": "sha256-kWy7q1nQf6/yk6p46yE/rE5HeAQ+C9tfAbfmZsE2y9Y=", "ai/store.js": "sha256-WZZTKrmDwYNuAbrhCm/vBCKgGjQ/Q5FhrAioS9o+EKY=", "ai/tools.js": "sha256-+CeJOADvpAyRrihNpG/950ZZpJXgkIyMdAccg2lu/Jg=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-RmsDTWxaIiC6ukH+/nNmdOxJh3kglGcVdKOOuqKluKk=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-cF7nFqzBsxAVucE3QMxjFhOToCCDextH8/TzR4hMONY=", "appearance.js": "sha256-hFoWersKFodkGPHvZ9kWzDekmxg9RZktJHMie6xeVZw=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-P+9j85tErdROw/AedgaYPQ9/XlQWqGi4ddUYy009fl0=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-wZxOUaQ2JI0CWk9DOaTfhbsKAiwXJp7pCYC2panyhPs=", "calendar.js": "sha256-aGp32Ftj017mnJ6jtdpnGkpUsSDpTVoWTlNgPCxTYlk=", "catalog.js": "sha256-3gWWkNqmb16lMe/1O4CFHFV8Y1G7U/Tr8MUi6MxEx1U=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-y1zMs8H+jcrrEIecrGJNKVWYqlxT9ETeNv88Ui+1ATY=", "core.js": "sha256-t7mSWK7N9SFKnQWV9vAQJ5UHvO0SYINZKc316rDtLdk=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-j0jCF+Us/XUmhF3H9D/X+mvpdOSvqyGg/86rGi5VRyY=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-C0WSo5uhA8RPbGyNFgCDP8WG5aEy7d3GmKRYIXFISjc=", "editor.js": "sha256-ARAoAT3O7b27BooYhhRn9akcvmW9GpaN+tHPPKZj61E=", "entitlement.js": "sha256-H38qtPADi3rU+VtDLVJa0PkaJOL91PmCDY7+4OvrTLo=", "food.js": "sha256-UwSvl35Q539s54tdbifFE454uelfZ915Q5DhRvEPnRc=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-qObiwWVSCQNLI+jmeBpACX2+6D+3HoqSxAfpLd3Z7Fs=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-NXt6e0WRhm7JiDUCHz1Qc4rShoDzwVt8Clfg1XUZOMs=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-wLq1NPN/T+UF4WBBSrg9XOf5hQ1Fv+9eoRVYYruRT1o=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "library/assistant.js": "sha256-CjC5nDqPB6X1AcNMduaiK1JALspSF7rrUoTdPsyKFi8=", "library/identity.js": "sha256-v8FsGL8pBjqvaYSraoK1iKEbu6bpOoHdxeWogprAO38=", "library/images.js": "sha256-yBui2y39bzKa2Z5upYTPRHrOQO0xUz7UF3U8uDSiYgs=", "library/index.json": "sha256-QHwHH7vwLubNQ+ZKOkog/EaVfgDtNqTHiWBK2ZHG5Lo=", "library/legacy.js": "sha256-u52ycGIHx5fSq7BT/0P8ZYtzkBKMmjXgPBcERVX/PY8=", "library/map.js": "sha256-HFcO0Yj7JTDPdkKplsHHC3BRP9A7pRtakq0g7V6qa/I=", "library/media.json": "sha256-Lg1LnxhJ1wKBm0NdfdLMZlqphFJ5yBFC1CTSYWCgZ6Q=", "library/redirects.js": "sha256-Nv9BsBKT9Ngew4pehxnagiQB2Q/2ZC3Zq1KhvyCi/Po=", "library/search.js": "sha256-QVlZFvbwwMdrkpPwsSwFBYRfsnHJtnP0D/UtwQKeeTM=", "library/session.js": "sha256-IRLERFwb8v4cX5S3bND720y+dmYrnV38dN838v8lnJI=", "library/technique.json": "sha256-t+igyyWj0pVlh5mGWCBCX/9bldj4C46us9ZjgeffvH8=", "library/view.css": "sha256-W2qOsaWcSNDW9E+Qu2PbpeH3Os2lrk3pyjZ2XW8HF+A=", "library/view.js": "sha256-4PDeFrxrSuOye+XH8hNzpdrE8ZrkpT/N0/eOgNgf3EI=", "life.js": "sha256-G8PDgecn0m8cQoVGWgpvKRU5wQ9Vz80EUdMxDOQkIYw=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-FXdWORPUHY9s9NmdYeYdwRNj6UxTej/VLHbTHjSTueU=", "nutrition.js": "sha256-KfXhZnT9A8OVYfwapCNm4aZxNpK5x6LzUURKnwAmtlg=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-9gNpEXGwo7/rnAdyuFFHM/1SXdGvGMs/CeAPMGMIrPM=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-PeX47qlkSO02ELDr/V2PrK8oeyxarKX2psuBhuQ467g=", "policy.js": "sha256-7iGOIjyz1m4+rGx1qfvCcE3TLsB3QXnTTcPmZdZaXVQ=", "premium.css": "sha256-VXodfzDiC+KwUhTd8b/Zm4LSf5x0CWatpXuJeMnHLls=", "premium.js": "sha256-k97rb+nkb8bolv0xtRbnj8+SS/QgD64cesCfWiQPSXg=", "profile.js": "sha256-VntsvyHusO4YUrgCAO3suP0rFGnwJfAGGOe/OtEVtLc=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "remote.js": "sha256-jHKwPfSjfpTvyH1lOK/gq+30yF2CNcV101yH9aNJXks=", "schedule.js": "sha256-eOxQsznEpLUVI1yewwSxwKVY7ItQQl38A11pN2ZiA+c=", "signals.js": "sha256-YMNfWb9rF6nkmV3X1sXFGmxIbIO5IuvlurRcXfdVjac=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-yjw768478Ep50yiPF6qu3E3A8ERCm9JYez8guZHOI/g=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-rU1LYDmX1lLusTn1CQPvMXGLVaLEoiTdjvJEiLtE4fk=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-W/X45qa6sroPI4fzWS3VJKfZBsJWTx9Aj2CfYlGSqfo=", "training.css": "sha256-y3V4dIrab04zf+Jk0Lp/4z7mqT8jEbU0tL84vIpQiHI=", "training.js": "sha256-fxXjhyepiY7XhJL+DvD0l99uWEjn5NKRPyDkwCnu1FA=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-bEuIAO3JZMDEtqDlNtC6n97x9e9TAFf5BJbK/3s3e4U=", "validation.js": "sha256-CrtU0+pO/RA03tQ492roPunvBCyoahXMwNsKvFVthSY=", "vision.js": "sha256-/rvKgms8Ti1X7f0mFeHwTBMaIyIHEBlCZv0BJR2vy20="}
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
