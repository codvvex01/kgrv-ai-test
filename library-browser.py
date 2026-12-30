"""Pass generated test deployment. Optional second path is previous test build."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,json,threading,sys,tempfile,shutil,time
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
build=Path(sys.argv[1]).resolve()
old=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else None
work=tempfile.TemporaryDirectory()
os.chdir(work.name)
def point(path):
 dest=Path('next')
 dest.symlink_to(path,target_is_directory=True)
 dest.replace('kgrv-ai-test')
class Handler(SimpleHTTPRequestHandler):
 unavailable=False
 def do_GET(self):
  if Handler.unavailable:return self.send_error(503)
  if 'If-Modified-Since' in self.headers:del self.headers['If-Modified-Since']
  super().do_GET()
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)+'/kgrv-ai-test/'
def verify(browser,engine):
 Handler.unavailable=False
 point(old or build)
 c=browser.new_context(viewport=dict(width=390,height=844),has_touch=True,is_mobile=engine!='firefox')
 c.add_init_script("""{
  const request=window.fetch
  window.fetch=(url,...args)=>new URL(url.url||url,location.href).origin===location.origin?
   request(url,...args):Promise.resolve(new Response('{}',{status:503}))
 }""")
 p=c.new_page()
 p.set_default_timeout(10000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def shots(name):
  if os.getenv('LIB_SHOTS'):
   p.wait_for_timeout(360)
   p.screenshot(path=os.getenv('LIB_SHOTS')+'/'+name+'.png')
 def load():
  p.wait_for_selector('#cal,.tr-head,.tr-session')
  p.evaluate("""async()=>{window.v=new URL(document.querySelector('script[type=module]').src).search
   window.core=await import('./core.js'+v)
  }""")
 def txt(t):p.get_by_text(t,exact=True).filter(visible=True).first.click()
 def sel(q):return p.locator('.ex-page:not([hidden]) '+q)
 def back():sel('[data-back]').click()
 p.goto(url)
 load()
 p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 if old:
  p.reload();load()
  print('before',p.evaluate('v'))
  before=p.evaluate("""async()=>{
    const x=core.state,day=x.programs[0].days[0]
    const b=await new Promise(r=>document.createElement('canvas').toBlob(r,'image/jpeg'))
    const chat=await import('./ai/store.js'+v)
    const old=chat.newChat('claude')
    Object.assign(old,{title:'История',count:1,last:Date.now()});await chat.saveChat(old,[[0,{role:'user',time:Date.now(),content:'Старое сообщение'}]])
    const h=structuredClone(day)
    Object.assign(h,{date:core.today(),started:Date.now(),duration:45})
    Object.assign(h.exercises[0].sets[0],{done:true,weight:55})
    x.history.push(h)
    x.custom.push({id:core.id(),name:'Тяга 3.3',mode:'weight',muscle:'Спина',equipment:'Блок'})
    const k=core.id()
    x.profile.avatar=k
    await core.saveMedia({put:[[k,b]]})
    await (await import('./training.js'+v)).startWorkout(day,undefined,x.activeId)
    return [JSON.stringify(x),old.id,b.size]
  }""")
  point(build)
  p.evaluate("""async()=>{
    const reg=await navigator.serviceWorker.ready
    const change=new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(true),{once:true}))
    await reg.update()
    await Promise.race([change,new Promise((_,no)=>setTimeout(()=>no(Error("activation timeout")),20000))])
  }""")
  p.wait_for_timeout(300)
  assert p.evaluate("JSON.stringify(core.state)")==before[0]
  p.close();p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
  c.set_offline(True)
  p.goto(url);load()
  assert 'kgrv-34-test' in p.evaluate('v')
  assert p.evaluate("""async()=>[JSON.stringify(core.state),(await (await import('./ai/store.js'+v)).latest('claude')).id,(await core.media(core.state.profile.avatar)).size]""")==before
  print('PASS previous build to 3.4 offline',flush=True)
  c.set_offline(False)
  p.locator('.tr-active h2 button').first.click()
  sel('h1').wait_for()
  txt('Ваши результаты')
  back()
  assert p.evaluate('JSON.stringify(core.state.session)')==json.dumps(json.loads(before[0])['session'],ensure_ascii=False,separators=(',',':'))
  p.evaluate('async()=>{core.state.session=null;await core.save()}')
  p.reload();load()
 p.locator('[data-tab="1"]').click() if not p.get_by_text('Библиотека упражнений',exact=True).count() else None
 txt('Библиотека упражнений')
 sel('[data-count]').wait_for()
 assert p.evaluate("document.querySelector('.ex-page').scrollWidth<=innerWidth")
 sel('.ex-star').first.click()
 sel('[data-view]').click()
 sel('.ex-grid img[src]').first.evaluate('(n)=>n.decode()')
 shots('grid')
 for width in [320,768,1280,390]:
  p.set_viewport_size(dict(width=width,height=844))
  assert p.evaluate('''async()=>{
   const {presets,applyTheme}=await import('./themes.js'+v)
   const el=document.querySelector('.ex-page')
   for(const t of Object.values(presets)){
    applyTheme(t)
    if(el.scrollWidth>el.clientWidth+1)return false
   }
   applyTheme(presets.Original)
   return Object.keys(presets).length===10
  }'''),width
 sel('input').fill('Bench press')
 sel('.ex-main').first.click()
 sel('.ex-film img[src]').first.evaluate('(n)=>n.decode()')
 shots('exercise')
 sel('.ex-map').scroll_into_view_if_needed()
 shots('anatomy')
 back()
 sel('[data-filter]').click()
 txt('Грудь')
 txt('Применить')
 sel('[data-reset]').click()
 sel('[data-pick]').first.click()
 sel('input').fill('Молотки')
 sel('[data-pick]').first.click()
 sel('[data-submit]').click()
 oldlen=p.evaluate('core.state.programs[0].days[0].exercises.length')
 sel('[data-plan]').first.click()
 assert p.evaluate('core.state.programs[0].days[0].exercises.length')==oldlen
 p.click('#confirm .primary')
 p.wait_for_selector('.ex-lib',state='detached')
 assert p.evaluate('core.state.programs[0].days[0].exercises.slice(-2).every(e=>e.libraryId)') and p.evaluate('core.state.programs[0].days[0].exercises.length')==oldlen+2
 txt('Библиотека упражнений')
 sel('[data-create]').click()
 sel('[name=title]').fill('Мой тест <i>текст</i>')
 sel('[name=primary]').select_option('bi')
 sel('[name=tools]').select_option('db')
 sel('input[type=file]').set_input_files(str(build/'forge-192.png'))
 sel('[data-photos] img').wait_for()
 sel('form .primary').click()
 sel('.ex-main').filter(has_text='Мой тест').click()
 assert sel('h1').inner_text()=='Мой тест <i>текст</i>'
 back();back()
 with p.expect_download() as ev:
  p.evaluate("async()=>await (await import('./backup.js'+v)).exportBackup(true)")
 data=ev.value.path().read_text()
 assert p.evaluate("""async text=>{
  const backup=await (await import('./backup.js'+v)).inspect(text)
  const k=backup.data.custom.at(-1).pics[0]
  return backup.put.some(([name,b])=>name===k&&b.size>0)&&backup.data.exerciseLibrary.stars.length===1
 }""",data)
 print('controller',p.evaluate('navigator.serviceWorker.controller?.state'),p.evaluate('caches.keys()'),flush=True)
 if engine=='chromium':c.set_offline(True)
 else:Handler.unavailable=True
 if engine=='chromium':p.reload()
 else:
  p.close()
  p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
  resp=p.goto(url)
  print('restart',resp.status,resp.from_service_worker,p.evaluate('navigator.serviceWorker.controller?.state'),errors,flush=True)
 load()
 p.locator('[data-tab="1"]').click() if not p.get_by_text('Библиотека упражнений',exact=True).count() else None
 txt('Библиотека упражнений')
 txt('Избранное')
 sel('.ex-main').first.click()
 sel('.ex-film img[src]').first.evaluate('(n)=>n.decode()')
 back();back()
 print('PASS',engine,'offline, custom image, export, pick, filters; errors',errors,flush=True)
 assert not errors
 c.close()
with sync_playwright() as pw:
 for engine in os.getenv('ENGINES','chromium').split(','):
  b=getattr(pw,engine).launch(**({'executable_path':shutil.which('chromium')} if engine=='chromium' and shutil.which('chromium') else {}))
  verify(b,engine)
  b.close()
