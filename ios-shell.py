"""Geometry regressions. Use a staged directory. The iOS metrics are simulated."""
from pathlib import Path
import sys
exec(Path(__file__).with_name('library-browser.py').read_text().split('with sync_playwright() as pw:')[0])
point(build)
def check(engine):
 b=getattr(pw,engine).launch(**({'executable_path':shutil.which("chromium")} if engine=='chromium' and shutil.which("chromium") else {}))
 c=b.new_context(viewport=dict(width=402,height=874),screen=dict(width=402,height=874),is_mobile=True,has_touch=True,service_workers='block',user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148')
 c.add_init_script("""{
  const request=window.fetch
  window.fetch=(url,...args)=>new URL(url.url||url,location.href).origin===location.origin?
   request(url,...args):Promise.resolve(new Response('{}',{status:503}))
  Object.defineProperty(navigator,'standalone',{value:true,configurable:true})
 }""")
 p=c.new_page()
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 # Substitute physical insets in the test document only, before CSS parsing.
 import re
 def css(route):
  response=route.fetch()
  sheet=re.sub(r'env\(safe-area-inset-(bottom|top)[^)]*\)',lambda m:'var(--'+m[1][0]+',0px)',response.text())
  route.fulfill(response=response,body=sheet)
 p.route('**/*.css*',css)
 p.goto(url)
 p.wait_for_selector('#cal')
 p.evaluate("""()=>{
  const root=document.documentElement
  window.fit=(height,top=0,mode=true,scale=1,event='resize')=>{
   Object.defineProperty(navigator,'standalone',{value:mode,configurable:true})
   for(const [key,value] of Object.entries({height,offsetTop:top,scale}))Object.defineProperty(visualViewport,key,{value,configurable:true})
   const small=innerWidth>innerHeight
   root.style.setProperty('--t',small?'0px':'62px')
   root.style.setProperty('--b',small?'21px':'34px')
   const dest=event==='resize'?visualViewport:event==='visibilitychange'?document:window
   dest.dispatchEvent(new Event(event))
  }
  window.size=()=>{
   const r=id=>document.querySelector(id).getBoundingClientRect()
   const fade=getComputedStyle(document.body,'::after')
   return [r('#app').bottom,r('#nav').bottom,r('#nav').height,parseFloat(fade.bottom),parseFloat(fade.height)]
  }
  fit(874)
 }""")
 def expectBox(height,margin=46,bar=64,fade=56):
  target=[height,height-margin,bar,0,fade]
  for attempt in range(20):
   p.wait_for_timeout(75)
   actual=p.evaluate('()=>size()')
   if all(abs(a-t)<1 for a,t in zip(actual,target)):return
  raise AssertionError((target,actual,p.evaluate('''()=>[innerHeight,document.documentElement.clientHeight,visualViewport.height,visualViewport.offsetTop,visualViewport.scale,navigator.standalone,matchMedia('(display-mode: standalone)').matches,document.documentElement.style.cssText,document.activeElement?.tagName]'''),errors))
 expectBox(874)
 for tab in [1,2,3,4,0]:
  p.locator('[data-tab="%s"]'%tab).click()
  p.wait_for_selector('[data-tab="%s"][aria-current]'%tab)
  p.evaluate("()=>document.querySelector('#app').scrollTop=200")
  expectBox(874)
 # Short layout after resume. Screen size in context stays 402 x 874.
 p.set_viewport_size(dict(width=402,height=812))
 p.evaluate("""()=>{
  Object.defineProperty(screen,'height',{value:874,configurable:true})
  fit(812,0,true,1,'pageshow')
 }""")
 expectBox(874)
 # Don't stretch a Safari tab to the screen height. Ignore pinch zoom.
 p.evaluate("()=>fit(732,0,false)")
 expectBox(732)
 p.evaluate("()=>fit(366,0,false,2)")
 expectBox(732)
 p.evaluate("""()=>{
  const input=document.createElement('input')
  input.id='testField'
  document.querySelector('#content').prepend(input)
  input.focus({preventScroll:true})
  fit(395,60,false)
 }""")
 expectBox(455,12,64,22)
 p.evaluate("()=>{document.querySelector('#testField').blur();fit(732,0,false,1,'visibilitychange')}")
 expectBox(732)
 p.evaluate("()=>fit(812,0,true,1,'pageshow')")
 expectBox(874)
 p.set_viewport_size(dict(width=874,height=402))
 p.evaluate("()=>fit(402,0,true,1,'orientationchange')")
 expectBox(402,27,56,43)
 p.set_viewport_size(dict(width=402,height=874))
 p.evaluate("()=>fit(874)")
 expectBox(874)
 assert not errors,errors
 print('PASS',engine,'5 tabs, safe area, scroll, standalone resume, Safari bars, zoom, keyboard, rotate')
 b.close()
with sync_playwright() as pw:
 for engine in os.getenv('ENGINES','chromium').split(','):check(engine)
