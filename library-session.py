"""Photo and cache regression checks on isolated local training state."""
from pathlib import Path
import sys
exec(Path(__file__).with_name('library-browser.py').read_text().split('with sync_playwright() as pw:')[0])
point(build)
def check(engine):
 b=getattr(pw,engine).launch(**({'executable_path':shutil.which("chromium")} if engine=='chromium' and shutil.which("chromium") else {}))
 c=b.new_context(viewport=dict(width=390,height=844),device_scale_factor=2,is_mobile=engine!='firefox',has_touch=True)
 c.add_init_script("""{
  const request=window.fetch
  window.fetch=(url,...args)=>new URL(url.url||url,location.href).origin===location.origin?
   request(url,...args):Promise.resolve(new Response('{}',{status:503}))
 }""")
 p=c.new_page(); errors=[]
 p.set_default_timeout(10000)
 p.on('pageerror',lambda e:errors.append(str(e)))
 def shot(name):
  if os.getenv('LIB_SHOTS'):
   p.wait_for_timeout(360)
   p.screenshot(path=os.getenv('LIB_SHOTS')+'/'+name+'.png')
 p.goto(url);p.wait_for_selector('#cal')
 p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 p.reload();p.wait_for_selector('#cal')
 p.evaluate("""async()=>{
  window.v=new URL(document.querySelector('script[type=module]').src).search
  window.core=await import('./core.js'+v)
  const {exercise}=await import('./catalog.js'+v)
  const {catalogData}=await import('./library/search.js'+v)
  const {rows,gear}=await catalogData()
  const plan=core.state.programs[0],day=plan.days[0]
  day.exercises=['Жим гантелей лёжа','Махи в стороны','Жим штанги лёжа','Вытяжение ноги лёжа на боку','Жим Ларсена','Прыжок на тумбу'].map(name=>{
   const x=rows.find(y=>y.name===name)
   return exercise({name,muscle:x.group,equipment:gear[x.tools[0]],libraryId:x.id,mode:x.mode})
  })
  await (await import('./training.js'+v)).startWorkout(day,undefined,plan.id)
 }""")
 def pair(n=2):
  expect(p.locator('.tr-pair button:enabled')).to_have_count(n,timeout=9000)
  return p.locator('.tr-pair img').evaluate_all('(imgs)=>imgs.map(i=>[i.alt,i.frameBlob.size])')
 def jump(n):
  p.locator('.tr-set').nth(n).click()
  p.wait_for_timeout(350)
 cache="""async()=> (await (await caches.open((await caches.keys()).find(x=>x.startsWith('exercise-art:')))).keys()).map(x=>x.url)"""
 first=pair()
 p.wait_for_function('async()=> (await ('+cache+')()).length>=4')
 a=p.evaluate(cache)
 assert len(a)==4 and all(s.endswith('-640.webp') for s in a),a
 print('PASS prefetch only',first,flush=True)
 p.locator('.tr-weight input').fill('12')
 p.locator('.tr-weight input').blur()
 shot('training-press')
 p.evaluate("""async()=>{(await import('./tools.js'+v)).startRest(130,'rest',false);await core.save()}""")
 state='JSON.stringify([core.state.session,core.state.rest.end,core.state.watch])'
 before=p.evaluate(state)
 p.locator('.tr-pair button').first.click()
 p.locator('.tr-photo-zoom img').click()
 shot('training-zoom')
 p.locator('.tr-photo-zoom button').click()
 p.locator('.tr-technique summary').click()
 expect(p.locator('.tr-pair')).to_be_hidden()
 p.locator('.tr-technique summary').click()
 assert before==p.evaluate(state)
 assert p.locator('.tr-weight input').input_value()=='12'
 if engine=="chromium":c.set_offline(True)
 else:Handler.unavailable=True
 jump(1)
 second=pair()
 assert 'Махи' in second[0][0] and second[0][1]!=first[0][1]
 shot('training-raises-offline')
 jump(0)
 assert pair()==first and p.locator('.tr-weight input').input_value()=='12'
 if engine=='chromium':
  p.reload()
  assert pair()==first and p.locator('.tr-weight input').input_value()=='12'
 if engine=="chromium":c.set_offline(False)
 else:Handler.unavailable=False
 jump(3);pair(1)
 shot('training-single')
 jump(4);expect(p.locator('.tr-technique')).to_contain_text('Нет фото техники')
 assert not p.locator('.tr-pair').count()
 jump(5);pair(3)
 assert not errors,errors
 print('PASS',engine,'collapse, zoom, timer, drafts, offline switch, single and absent photo',flush=True)
 b.close()
with sync_playwright() as pw:
 for engine in os.getenv('ENGINES','chromium').split(','):check(engine)
