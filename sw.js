const VERSION='kgrv-34-test-e2072953e71119f2'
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-7ze7hOFL5/zmq/PGOOgH522+i/9ZxV3BfyGa7eQph4g=", "ai/api.js": "sha256-U2Hacn28meXLIKijhMNuWfIKCIbfWwPIMhWmY+Kud0g=", "ai/attachments.js": "sha256-1/ELRf8e+nvilOQJyVCOUoAJfsQfrhMWmRUt46Ts0i4=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-PFQcDRKa4TSd08mTGOkdlRsqJrehS/SprYgZFkZGkr0=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-7eDopDbJlCdFZjsk2TF7BGsZG+I54NovY8s3mTG9S3E=", "ai/commands.js": "sha256-11W6WyAdRNUOv0/5dHZimkLaLyIUdOFKoqAKZX/VsC0=", "ai/context.js": "sha256-iy8EXkzWpE8ypBOcbOdqT/Yl+ap/Vs9ER8sGtb2zeP0=", "ai/daily.js": "sha256-DxA6o43vwD4gEdY4L7xQHzOrRk6e4oKSrA/sKlzZhc0=", "ai/diagnostics.js": "sha256-hPFWSoR3jPRLGn8ZFV3nscrGVU60nta232RLSv+ASEw=", "ai/documents.js": "sha256-fkKy9bMC2qNjE8cmXpCkwQa8d8Uo5VqcLJ+kxDs4TB0=", "ai/files.js": "sha256-MfRg6YhbUMUk14Ooj6TctUHY81BR89oQzLXv7kKcr8c=", "ai/hub.js": "sha256-a9EbgcMG3+Yjo9zsL1jbk0jF3o7FTF6unA4mI115JR8=", "ai/insights.js": "sha256-8nUYicaTU4s5Zc0YPU2Bz+DzHEwnbW6oYnnkfXIRKKA=", "ai/intent.js": "sha256-BmnTPYGpYw1ULdZu+8GRbNOXJEdsZMrsJCftQaYa2WU=", "ai/memory-tool.js": "sha256-5Rm+/qE71EXvBFNFdfco1Thb6s8sLMN0agLD9WWRtXM=", "ai/memory.js": "sha256-N3pFWcucnEjPesdT+0ZtzUHY8LE0vh9eFM4eHJJGlrQ=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-eQ4KNArHvCWLQ8Iy8iMW/Q+TcYX/TuqMQswezYtU2Fg=", "ai/proposal.js": "sha256-kOaDZFPGM4VmYkFP922rhqyhKP7raBFREXVU2Pa3Lz4=", "ai/render.js": "sha256-3nwyEYVb29iSM9sQ/OzZxzeTR2mu6mTWH9jbIxBp6Rk=", "ai/routing.js": "sha256-RZjk2uO/wmnTkMULKlIHcMJXadAcfuuAVOSPAm8BMFg=", "ai/shell.js": "sha256-4A6UxqOTg++qcJlNLDkM5TC+nrJ+1BVnhbFf+C0S2fc=", "ai/store.js": "sha256-KfchB/vZGTlsS5MnVvOj7Xn8Vuc6Nm7Z96WAPVeUFUg=", "ai/tools.js": "sha256-PKouZq9/gUIUIDMofxKHEaVEVoFYZz2hSp0TXMZ+d0g=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-QlHL1AzZ4ih0sMHLuHN3UC0FUvXROEUDF+4LLaHu/7g=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-4n0LkuerGcGKjQ8tMbztfjqra3e8P0fX3PZbU1kRk5s=", "appearance.js": "sha256-eNuPD+6HuJhKu1MKb+PVVo8QDgndLWW0v7H1C3KgOIc=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-s8nmw7CGJuVgvxCYPtYxkJmiBRx0Z7y3QUmlif+BvOI=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-wZxOUaQ2JI0CWk9DOaTfhbsKAiwXJp7pCYC2panyhPs=", "calendar.js": "sha256-T4OwMmAldNEQ3CAumajvEqYnD9vxXwUcL3yJKAj7K+8=", "catalog.js": "sha256-jPM1tJ9EE+yW2oVLeCaCFsT+ooot9KG1TjLg7nWQqiA=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-cgNkc3NH4FsBRcAOfaCuGUXrGpCKwNyZWRLkUpOYwnc=", "core.js": "sha256-vo3ZCtrazv8217r0deuFrBeG2L2EXy2jAsjZXFEzNww=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-mWKjvuqpvS8BN/g54N31bxcqlOOtn7de2UuMTj1nJwE=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-FLeRlaLzOmzu+KAXr1h/s1OZRjErqn72OUE0+P9cZls=", "editor.js": "sha256-3DmcLZ8bc+TI87h2yNMvi1LRldIdBFmby02lkfYhZNI=", "entitlement.js": "sha256-E+yJzXHM6i05j9us4m/n2DmSv3n5vL2QfBNx1POc7IA=", "food.js": "sha256-mn/SdjP9KWBBmVDIzaIcfCWhlhCn38t7P9DwPhLSBZo=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-onEgX1IyVIU4erGWmfDgmCtsjqiNUOi4r6jp/e8Xqhg=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-cdXNUPrpCTqOZiX0QFDWcdPjJHSiebiHUeujaVc30M0=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-hYKhK09M6qLnw6zi5LcH+0vDIzBeU0mk73h1ko3SJR8=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "library/assistant.js": "sha256-7iQcjXM/+V6SGgAzHDMJQq+XK1SfLVVbHPjGxSekfK8=", "library/identity.js": "sha256-iJH5qeD/9gRltdOte5gZljH2B74H2MFb0FEY815lw0s=", "library/images.js": "sha256-xNb02lJCP5VxcAW/VDVYW728ZGmIXjvAewkcvplE/Zo=", "library/index.json": "sha256-wkWlVGBEfVQ0PMUaG4Rr7X1X2Nq/r3lJCuCyUXJjR+M=", "library/legacy.js": "sha256-u52ycGIHx5fSq7BT/0P8ZYtzkBKMmjXgPBcERVX/PY8=", "library/map.js": "sha256-HFcO0Yj7JTDPdkKplsHHC3BRP9A7pRtakq0g7V6qa/I=", "library/media.json": "sha256-LNjMWFLn0vKZb9s5uc02MiBUTZppRk3zZdPESRjRQCI=", "library/search.js": "sha256-a68Ra/pt7mgztgsVt+UkOMFs0FUHr5+dPWwSREo0pAo=", "library/technique.json": "sha256-IA54PeHAG739iOxE48nxc8fctRppVXXCarnMQ/dOqEo=", "library/view.css": "sha256-x73wWz0O3Q/grn4yE5fcGGKoE9FKAj5krJwvVdapl3s=", "library/view.js": "sha256-W8wKnAZ7KEW5d9ui3lqv473zJO6NSeSXB1gzVHJD4eM=", "life.js": "sha256-/NyhVMDLzt1dSmgx+4g4YvPKsAwHUFLA2AbWw1dVfaw=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-YI9TsKsVI7DtFKD6FJZv7qKe/fuf54PJSFxjnnzV+jc=", "nutrition.js": "sha256-lLCPpGT+lWnmkcuX269JVkThoCNx3V8ZTSJnT5/ThRY=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-Pje3CVOw4ZGu4XZ5P1WgsS9sKroEK2ZAJy0z5tL/SFA=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-1vWf2+3WSiukABJt0dBjbk12CsTa3D4NNkVAu2mWUho=", "policy.js": "sha256-g43Qk3snZWHrHTkiwPQRWMJQvEG+m0/YJ3PDFp0PQPM=", "premium.css": "sha256-VXodfzDiC+KwUhTd8b/Zm4LSf5x0CWatpXuJeMnHLls=", "premium.js": "sha256-EKjslDOjJpM9562iI5hrb7ongG6U+yZceE/3q67drwA=", "profile.js": "sha256-589+IxKbMDpIfsoObcYHskBG9FpvllN4rKGCocNTeBI=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "remote.js": "sha256-P4j+Cn6ZT18YKT8kojtJktkdgm5nBuOl9DUaccsqVrY=", "schedule.js": "sha256-RrDzfCUQ/dHxs/owBkxVJ0dKS4OspCB3jWN21KHbMtE=", "signals.js": "sha256-dVoHeUhagzAweRMXCiiN1qcNHqFwHd9eAf20IvFgAeM=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-xhndvr1Hk7ySqgAh+3gnDmGJrXjHyaxmfN5OegarL5A=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-0UtgKWBJWDiC0bFroHyF7GtvZTxTXG1vfRYS62Hq0fw=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-PRv9w/EICRVJ6aWnKCdRXDUuCY3cUGSBFvTiOpZj0Dc=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-N/Z4gNyPN9EifmoST4TkQXCNl7Eh7Zx4gHYG/BuXqq0=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-Ij5GqO6nvwFBTOx/5o0Y/fTD7VTy3lxpHtH8btbviOU=", "validation.js": "sha256-oLYGcDJ7/eJcBS6OQXE/GWAZAXsbk5HB/e7DpT4isW0=", "vision.js": "sha256-Rn0tmbGWymNhe+Tq23mW9riFq8cm/0ij+N/MnFG/Yy4="}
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
