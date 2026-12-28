const VERSION='kgrv-31-test-df9b2b75bf35ae95'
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/agent.js": "sha256-reM9HF3twe5S1f0JXcYk9c/CPq2argOmjg0SCxNM6zI=", "ai/api.js": "sha256-lYd3UHC/KOcr/gVf6r42iMmhryBaGgTql08pXUMX+wc=", "ai/attachments.js": "sha256-t/0Xn1gfCZG/oH7h9Te2Ad7GQGWDmCYG/QMfBSAVU+o=", "ai/chat.css": "sha256-70aDoIy9rMmU8ROeS9QMz5t6cY1gFunS/CpUJk14+l4=", "ai/chat.js": "sha256-CuJLotIEaLJ7JJZPzxdipr6/QUDfJLM4f+pkI5cHwqc=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-3vD6lUQg6XAkixukJD2S+c+OBqi/1oUB+EZH8EUCPBc=", "ai/commands.js": "sha256-5Tmrl0xrNJ91Y/xxqprabVO1eAOYh0aJTfz4p/z2IdI=", "ai/context.js": "sha256-3AOL6yB7yuWFDAurIo0ZQb+SJnjwaUVNBmyp9cc25IQ=", "ai/daily.js": "sha256-n1eA+CfWGNfhticEo5Z4pwqou3jm0yTHciqzLE3KcEY=", "ai/documents.js": "sha256-yVDMs84fqn9C7RWSKrRldaeykjJqj4gTJBEL5+GzFfE=", "ai/files.js": "sha256-b/9ij+ixn7sheLHTr7wUqLJ1pgbrm/hv2YSqUV7VcN8=", "ai/hub.js": "sha256-K9XQcf9fMyySk8WDkgfmno2R4+GmZxxwxSb9Prbs9ZY=", "ai/insights.js": "sha256-Mzz31F+7SxkG56EI9lHRgHJ8HyE27F412xbVhgPL9uM=", "ai/memory.js": "sha256-QEdlf0fvCI6Q5fgiQ0tEw9YIix4RzrwOaw+GEkZRwKc=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-9xtQ1/v6uba9KRxUse0mTlL1wK2iD5ezFCdaF5KJtFk=", "ai/proposal.js": "sha256-jzDg6J0zJ4sdRBil4HcOt8MYY1Bf57r5jXOWzRmYuEc=", "ai/render.js": "sha256-wQgxT1jRgWUVQCNDBxv5c1/U5TZJ7S0f1hR/JiiG6zo=", "ai/routing.js": "sha256-24uw6p2wWDaWVlVurHY4Q9jUSRw0hEz12+B0LMOGPNI=", "ai/search.js": "sha256-BkUC/6Dxp8sal4z5Nz4lVK4sLpQnqm7w0T3ZPeMsQQI=", "ai/shell.js": "sha256-9TsgmgQTjn41yzhfySG26nrTKpxcsbaQTVtkMd17wF8=", "ai/store.js": "sha256-k27rk93jZKjpKGS5mjxb+TyWR9xu9zxtrWHdPrvMQu8=", "ai/tools.js": "sha256-mgBkChGSme3/3b44LZXorUHMyNzl6AqoEejFeE1i260=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-nIdgnEw6jZjk/UNriix9MWw5S0YealED0TxK3Qts2js=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-3hdYV3tyIccIC2FhzvsWx8Jf4q3rItu+WkBit9EYPn8=", "appearance.js": "sha256-oudTWI5iIJmf4Mq5+LlZwmRoIgIhSCYAA7MFBU0peXg=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-Sxtfrpf0d/XW5YdmAG4wpo93zMpzS3synlhn5MJRJvM=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-AepQvBOpQ/8uJVZX8/wNnrOaOAV1og7nek/iVyWjFdo=", "calendar.js": "sha256-qja+bDjxhPO4zpuJrb4F4N/vhYSEEp1MaZMEu9DXnyQ=", "catalog.js": "sha256-zxX44vthA3XUkI23f1LtoSESPUOMZVpdhjsjSSEAptY=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-33Q0/VQWyuiAknHZ/KseXIvBZDIwo+WKpQNYXrzhOK8=", "core.js": "sha256-/4mPoMa061M+MAjsZzulus8lJXNYji5GWskijbHamFw=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-7IUoubInr98mX2lNb/ou/1ABU84mIk0fI7EV4dfNnCs=", "detail.css": "sha256-/kEFrL9K+JQPjFwCwaT0ja3/wZnbUmIDCeF8MzuBLmk=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-Xnox8nTzzY+XstxCFDDp/1BxmVFWQPBx7BRChAwAmuo=", "editor.js": "sha256-2XijPYk+cl03tNHVSpihnAEMoJIN5n9mrrhIhdjkzpI=", "food.js": "sha256-y7g0hBwaUD2Lu4BBksN9jCcR86mWkwyzqbNvVpOnW2k=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-pIdFvrVARg9x7KkoMKjP8xmVn1px4zaBxjRc06NLP2A=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-c1bKvirwN+0ijBK+r1l3/Ebr2g1CVKwosNXjt/mFzA4=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-YgT3ppB0kvHEAcva2JdKz7iFmAwuJQg79XEwqo/L0kE=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "life.js": "sha256-NWPrHyFXue0VtlntzskdhTybEPcU00K/BY9Jus1Gr3I=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-dd0b+WMirR0EtZA+R5OEOBdDYBkgD80L8iATjkHZLBo=", "nutrition.js": "sha256-izogVjwKzlrMfmXxmAR2HBBM7ptq/Z9PhXyy/PlCz0A=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-2tOy79p0VVUKpvmUYIwx4XE5kj4VefhJi2ovM1cw42I=", "palette.css": "sha256-ZLGdyRbUukrU5KcXvdEVeJeSIjhC6r0XIJ8A7V65EBQ=", "picker.js": "sha256-eHZHYMtpPOQXjpslyoV7iFv8vF1slzIUOPt7aGJzFVQ=", "profile.js": "sha256-QMxH+ZHhWWi7mmFZ8xCKLCJwJhBijJsaSHKN7IksAoI=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "schedule.js": "sha256-GJABezMhqERoxhIrVCtqRK7YKu3e46B1dwAKbB0WeOE=", "signals.js": "sha256-x1xznEgIfe2Cc16N6gtmoSEAGjjqqr98Zx+ubNJw7Fc=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-g8e1Zp249EYJ8TJA5IuUJAqRO2/kKKo4J3R9uC6DKsc=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-VYlSINTSpsGrpWPGM8xlgdOgnyRJHK7ZCw/V9B1OxhM=", "themes.js": "sha256-mbtckLHS1E672DEO4Fd0h1pB8Q75pjoFTSMesjf9lr4=", "tools.js": "sha256-p5tB05c3tNXNOXN1xO6HZBjXKOaQxsAQzA3C2Mt2ThY=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-LCObZZCbcUjr5XUUNhAsifyMYjK3y7T+9ZBuHvMjnw0=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-5Cyx/9nuUFR0D5kwiYoo/2vZLDr+v1SM7bklJgiPhdA=", "validation.js": "sha256-+0NJ3O4ioUICHDxozjAEIGORoNfheAMEkEWXBvR6D3o=", "vision.js": "sha256-A6CFIUHf4osURIGq1PW69jv3V8dzzQHKJcafosKWLL4="}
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
