const VERSION='kgrv-33-test-107372c6840d5c40'
const FILES=[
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
const INTEGRITY={"OFL.txt": "sha256-W5MhpCmM/razQ1QWShw6/D2xFFaZhMUCubNdmI/VjFc=", "ai/access.js": "sha256-S/4/uRyhO5w06LNQYSLm3QzlkqheLlYgqSZzdEXdpTQ=", "ai/agent.js": "sha256-hcCMQiGTjsLGwZuEKZXWsKyrv8nraMBedc1e4xqUSI4=", "ai/api.js": "sha256-P9Oz/1g2nx1xGFQ+H5iy2NwbFPksB5kfP0OB4Avzs5c=", "ai/attachments.js": "sha256-M5Zo+pPjaAqEMZAs0UByDIdw8wDo6QSzFEqsNIb/Azc=", "ai/chat.css": "sha256-lhGilypw4Cf2OBrdEa43USm0FbeFstCUl7veG4jROt4=", "ai/chat.js": "sha256-v53xlFMH3q3zBl97hKxpFo0CqPyVdnEyABVQHO0oYB8=", "ai/claude.svg": "sha256-fCMvyA0KfoYeScK6/vqaZE93WLXF6crAJ4qGu/MIt64=", "ai/clipboard.js": "sha256-4M+k0XB4UOs0SKt79E4PQgOVajV407ypH6W9ivXB6Bw=", "ai/commands.js": "sha256-96z4lk7ZrzsQt3hqUaw6WUgKfKOFdagamW6AKBbSX0M=", "ai/context.js": "sha256-1LKJSAIrWLA+KW3F4B2E1flKZjiHb9DePwPoI+Sb890=", "ai/daily.js": "sha256-fhEYuZlm6vtyp/p4yka8dSBz0758UfOIDFWDP2IFa6c=", "ai/diagnostics.js": "sha256-Z55Ayj0rp8K32YHC2fu5jGSpS8L7sfsCRM6kyR0wnog=", "ai/documents.js": "sha256-BRpiyDje2DkYh0V1rOts7mxBcjhM4uys0ZgNlSAgmhc=", "ai/files.js": "sha256-KiPWvcraU/Wm+Dd0eHEs9uN0o4jdlzrLcHR97wFsUMo=", "ai/hub.js": "sha256-hIfbrWYl8pATJgwm1NXqW5Z4i6u9ufW4znrFn+xhqpg=", "ai/insights.js": "sha256-i2Kp3x2UAGw/4CtFXVh5aNghfHsBzo5phI+qnzJOXbE=", "ai/intent.js": "sha256-0YAzSXvufkp8mV7a/nfOtTi9n0XrNvcQ1x19uM3YovI=", "ai/memory-tool.js": "sha256-pJe5dc4Vax1EQGikW7VZOT1Y2yG/LEPVWYhcFFHKNZY=", "ai/memory.js": "sha256-XNxUA1TgllMijxQS7Pa3Lz5KM90g/DNBd7KGYYdqm5M=", "ai/models.js": "sha256-6r3GZsyf5uExC6r+Uh52AzJBs99O7H6PkVjfaiv8+hI=", "ai/openai.svg": "sha256-V3GqmYMuoD+czaLX7Oz1hGTLQCF/wSoTIefM0XDXOuA=", "ai/panels.js": "sha256-GdHuiwM0GvksnLR4V2aNSERAyzb5Cw37lCJ/6a31CiU=", "ai/proposal.js": "sha256-4og25TAZXttp6wp15q+kLhb/uM1qe0hBmqhHG9BOlBI=", "ai/render.js": "sha256-/c5lPJe0hX3K3uYdVABXVAyTKhmm57FlVJ8Jmes9bd4=", "ai/routing.js": "sha256-zVoc3Y78hFqUI1NcA59uJ3ET3aN5m/eyIpcTrvhyZRU=", "ai/shell.js": "sha256-ow+8scI7pHrrHxvYa4PMuCQO6ExbKYoYTZNa1xqfqbQ=", "ai/store.js": "sha256-W0X9/UvQZAnLzMTX4JuoVfqSdP10MWCo54ID1Vdmh5Y=", "ai/tools.js": "sha256-XjQzCWGbxXBzjJqMACd72WkcWzFzxz2sCE+epQH+5sY=", "ai/vendor/DOCUMENT-LICENSES.txt": "sha256-/9D5O5atT+UaXPTg1EwbxG8BIzcx4dAK46TYMo8u43o=", "ai/vendor/LICENSES.txt": "sha256-HWwXggADkpgdvMDk98HNRVzUA1LJ83TRWrTVj0Qb0uo=", "ai/vendor/office.js": "sha256-jwg8y8wX1cqYqbLaLVn4dx7aFpJA12rikhv9oFZtENQ=", "ai/vendor/pdf.js": "sha256-JGsIj0FDWWN+ZAN1Oh6BXKpL0g6cZFvkte9MifQFqvo=", "ai/vendor/pdf.worker.js": "sha256-iLKaZW7PCxBMLvG2IL4JnFI74qV/J/u4pCvaxrjJpMA=", "ai/vendor/text.js": "sha256-f6K6ZfgZ/5Ri/bJGsIUfQoy9zhTM9ZW7Go3wCqk25sk=", "ai/workout.js": "sha256-sPEXsO/LhfAAGOJcpsDklo98vwJ2KyL3WC1PYsisGKM=", "alert.wav": "sha256-2mg+qMEvSqTPf3U/BGwBVfG9UKmGRzflXjfXFAwD1gk=", "app.js": "sha256-gLgYOzirFVXbHH914OInnnbu5a+3PxJNQ0iEZstxOL0=", "appearance.js": "sha256-KhSbVTAg6vyGzYRA/Bz2oIq8pNAeCc/whqDHQuMC10E=", "apple-touch-icon.png": "sha256-CBdGsycukGb2XQRPGnn1P9QiNIZzWXra06Bpw8SDjNI=", "backup-codec.js": "sha256-MgerGulD75LnKVE67JQb2FlS2mJ974PKJUnbwzTO7p8=", "backup.js": "sha256-uk2iT1PuxdMrtHo47F6zemVxpqlTy/QCpU5ccY05C+4=", "bar.svg": "sha256-eYGo2USMughMelk6vVO4V8dqrLrbXzg1reqayT0Bh+s=", "base.css": "sha256-wZxOUaQ2JI0CWk9DOaTfhbsKAiwXJp7pCYC2panyhPs=", "calendar.js": "sha256-01Rjg5pnRyCBplfg5P7x2wyo036nHIUSxEeNusJApf0=", "catalog.js": "sha256-1Cz1zvm+PfVPVE0dFOqFsLcQXVbq1EKyGZex1n4XH4Q=", "chrome.webp": "sha256-FWnN/eJiqHmQqPVAOFm1aV8HmggF6gXV9n+K5RYSRd8=", "controls.js": "sha256-cbGGXV56K6Yz/EfEf22SapPHc1w/SMWX4Ju5QXD46Rw=", "core.js": "sha256-QXlRuaoXJ53aYF6gbZBcQHQ7/L6SItN4pU9smReu9A4=", "cyrillic.woff2": "sha256-Htz9AK3SSrfT1WFcWB68/LBfGEkGeQktJe05VR26CGw=", "daily.js": "sha256-kXNI4fnMUr1RjrP4OEPfn8a7iEwuO8A2Ofcu8g+nKD4=", "detail.css": "sha256-O1zU9pz/qhjP+A381hQ/99d8ATUddTD9M5EW7vDGCLI=", "diary-photos.svg": "sha256-KhwSf1pHgf3fvlDCVNGCGFZxyrdPz232hotQsNttc8w=", "diary-tape.svg": "sha256-h85PAriPOxcQYjBTOBOcfk0LTOol8iOUSHkDepz+MS0=", "diary.css": "sha256-/9sIXIqQLAzKoA7HxrOCAqLW/8s6DrIwp5oQ1+q+SQA=", "diary.js": "sha256-dePBhJNUVTWlv4I9Bj5p4uxzqDilD9dNg/74rMeJ06c=", "editor.js": "sha256-zG+JTpaNVtPHQqN9V3x44tccdvEMSEZ33qOLtImamZ0=", "entitlement.js": "sha256-zJh9BYFh8yYX099vSaC0va7ojHhfUQpXW4w+UvhsJl8=", "food.js": "sha256-XgDv/bmcTN7GXDFfI9GOnOm1m4AsfPHcd7tHSdI7kaM=", "forge-192.png": "sha256-dODqHA5jaT0YK/GhVvP6ZrJuuntsT23oYAJe/nbkQT8=", "forge-512.png": "sha256-Jf1v/S15pR5G1EItx5YqqEYbbwTz4u8nzUHpT6Xuz3s=", "forge.webp": "sha256-7BXXSm7VOuStwQrUG/hEcvNqRQxI+1+koBGRL9NGfhY=", "genesis.css": "sha256-5M/LNzccBBQa9QlHUn5wEnbgNDofPqtIvCDVdHvewSM=", "glass.js": "sha256-HO0PLf9LT/ICUpcBZjJemOwqHkkMmVpY1Lzt0xe5UfE=", "history.js": "sha256-4MLaRUY/iniEkkCxQMEB+PmCXH3vHMMqXYpcNVZRjXY=", "home.css": "sha256-fensSxrXWekfU9auT2AL97btpy/5VG3Azav6m69lbYY=", "home.js": "sha256-n9AmKTUEwzloYoEnmJ/wnYzkDdcE5E2DF/LK8Y1ZOCc=", "icons.js": "sha256-vir5br2ztMMZw+9k2+oGen9iPKgSVVor+V7cvUQu368=", "index.html": "sha256-Vtgl1ny3RX0NM2+Q/19Hmn8K7soyRPqeuovkKe7T0Hk=", "latin.woff2": "sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=", "life.js": "sha256-K+vCHgCTIcvTM6+BKt/dTDas+3xZS8iB8npsO5WVEZo=", "manifest.webmanifest": "sha256-bsNY8w00Jy/d0bXefVMWkuNjr9cDNcGLUnYF9AZkVnE=", "maskable.png": "sha256-wZQmeNFYLJcHAz3pWDGa1idBWzY2QaVpy+XQ8n+mQd8=", "nav.css": "sha256-/RQERrwtm9vuv8YMCL1PwB+byAVV2RN5Kh4kbBrq0Gw=", "nav.js": "sha256-D9434yC10Tkq4TX+Y6cwE9q89DxB+YZr85B7nx+lUP8=", "nutrition.js": "sha256-JnPR1JbpJTbMHwLkLf7S3VxHpXVXnDCygzsPJiF62ug=", "optics.js": "sha256-OmuUCOiI91dsA85cqsA8TSzdhyEVdSmSIBmi+m45a8I=", "overview.js": "sha256-YGbPKOBojmFDXDYp1YLUUvBlIor08LuZzhoa9sC8hFo=", "palette.css": "sha256-YByC+iUkNQE7yf8dOinY8voau2BiqhS17hZ8Di7A7/I=", "picker.js": "sha256-PX9ALm5/PLEToGWRRYOSpdH/aO1Ahtkbu/oIDhK49z8=", "policy.js": "sha256-W1raMeYbrCSmc0iyxGkiZNT2a+kP+dcpgKBjX10cIy4=", "premium.css": "sha256-VXodfzDiC+KwUhTd8b/Zm4LSf5x0CWatpXuJeMnHLls=", "premium.js": "sha256-or3/JIQmWx9Jowti5D1sOffAhk73imOyuWe7vVM54ug=", "profile.js": "sha256-IW4GlLXC3sKEIx10SOo3LF2LN1GnIGlxDvEQEx8QUUQ=", "recovery.webp": "sha256-JhieEATrhQB4U3U9Bfi66cWLvK8zeRCYvC9AfAIrLYQ=", "remote.js": "sha256-8hpyRq/0RmAr1WmldiiojAQh4UvJmBgp8IlQSwatfXU=", "schedule.js": "sha256-4+a/B8R+cI58x2Wd5GlZqjrEKz6gAJXcs4D1jQBVIO4=", "signals.js": "sha256-31yp90PlaNdAukLzRlsNUDlF7l9evTyDYNmn9cjoJ24=", "solver.js": "sha256-Udi0yVHqtiM2zbztDZ65eeavIvSYk42Xg665JhYF7qU=", "stats.js": "sha256-vUYV3Ah5bXFEioLfd7pek+sUARuJ9O26fPauVxdVgw8=", "studio.css": "sha256-Q2TDxXgoOG95Sm3fCStm0e5d3Joz7u/jLUt7pxlYiv4=", "studio.js": "sha256-I05ztPg+ICgDwaaUidpzOO3rvLw0Vp99SuhaE3rbU0c=", "themes.js": "sha256-mLvlu781+h0bp6VKeJO+fIaZN+5UBP4apcweUT03BO8=", "tools.js": "sha256-2TwSD5/l/LXDUasHpqNkuQ6cCM257dcKGux4nolixgM=", "training.css": "sha256-g+XiHyGwEy49JZHLUcFryvHRXryzu+8Hdqe7dJVMB7s=", "training.js": "sha256-2sLr0xdF/D9BKz629utnFienycp0JgW5LeJ61fEH7FM=", "trend.svg": "sha256-/4PzYqi06644vNLXxDNiu0kkCn7n9CrMsbvyVaFoqu8=", "update.js": "sha256-FU6Euv54QNNGrLpaD68K2ozcCsz59DhzTJOT9UAzIoc=", "validation.js": "sha256-epqxZRIkviqR9Muag7QyZowe/P+GlBjoIUuazrTGk1Q=", "vision.js": "sha256-22cFt6dEvkOnOJ0nUnWEPj8joV3yuucz6yzdOmFoXpU="}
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
