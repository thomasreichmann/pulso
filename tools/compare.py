from pathlib import Path
from base64 import b64encode
import json
import sys
sys.path.insert(0,'tests')
from view import launch_browser
from playwright.sync_api import sync_playwright
pack=lambda p:b64encode(p.read_bytes()).decode('ascii')
def inline(path):
 return 'data:image/png;base64,'+pack(Path('docs')/path)
views={
 'studio':{'old':inline('before/1440-picker.png'),'new':inline('Pulso-escolha.png')},
 'sons':{'old':inline('before/1440-review.png'),'new':inline('after/1440-review.png')},
 'phone':{'old':inline('before/390-picker.png'),'new':inline('after/390-listen.png')},
}
html=Path('tools/compare.html').read_text().replace('%%FONT%%',pack(Path('assets/manrope.woff2'))).replace('%%BRAND%%',Path('design/pulso.svg').read_text().strip().replace('role="img" aria-label="Pulso"','aria-hidden="true"')).replace('%%VIEWS%%',json.dumps(views,separators=(',',':')))
assert '%%' not in html and '/workspace' not in html
out=Path('dist/Pulso-comparativo.html');out.write_text(html)
print(out,out.stat().st_size)
with sync_playwright() as w:
 b=launch_browser(w)
 p=b.new_page(viewport={'width':1400,'height':925});errs=[];web=[]
 p.on('pageerror',lambda e:errs.append(str(e)))
 p.on('request',lambda req:web.append(req.url) if req.url.startswith('http') else None)
 p.context.set_offline(True);p.set_content(html);p.evaluate("document.fonts.ready")
 p.set_default_timeout(3300)
 def see(name):
  p.evaluate("async()=>await Promise.all(Array.from(document.images,im=>im.decode()))")
  assert all(d==([390,844] if name=='phone' else [1440,900]) for d in p.evaluate("Array.from(document.images,im=>[im.naturalWidth,im.naturalHeight])"))
  assert p.locator('a').get_attribute('href').endswith('/pulso-demo/')
  assert p.locator('nav button[aria-pressed=true]').get_attribute('data-view')==name
  assert p.evaluate("document.body.scrollWidth<=innerWidth")
 for name in ('studio','sons','phone'):
  p.click('[data-view='+name+']')
  see(name)
  p.mouse.move(10,20);p.screenshot(path='work/qa/v2-compare-'+name+'.png')
  for val in ('100','0'):
   p.click('[data-pos="'+val+'"]')
   assert p.locator('input').input_value()==val
   assert p.locator('[data-pos="'+val+'"]').get_attribute('aria-pressed')=='true'
  p.locator("input").press("ArrowRight");assert p.locator('input').input_value()=='1'
  area=p.locator('input').bounding_box()
  p.mouse.move(area['x']+9,area['y']+36);p.mouse.down()
  p.mouse.move(area['x']+area['width']*.76,area['y']+36,steps=12);p.mouse.up()
  assert 73<=int(p.locator('input').input_value())<=79
 for width,height in [(320,650),(360,740),(390,844),(425,915),(540,880),(544,854),(620,900),(651,810),(780,990),(820,650),(960,740),(1440,900),(1920,1080)]:
  p.set_viewport_size({'width':width,'height':height});p.goto("about:blank");p.set_content(html)
  p.evaluate("document.fonts.ready")
  see('phone' if width<=650 else 'studio')
  if width in [320,390,651]:p.screenshot(path='work/qa/v2-compare-m'+str(width)+'.png',full_page=True)
  for name in ('studio','sons','phone'):
   p.click('[data-view='+name+']')
   see(name)
   assert p.evaluate('Math.abs(document.querySelector("[data-pos=split]").getBoundingClientRect().top-document.querySelector("footer a").getBoundingClientRect().top)<22'),width
   ratio=p.evaluate('document.querySelector("figure").offsetHeight/document.querySelector("figure").offsetWidth')
   assert abs(ratio-(844/390 if name=='phone' else 900/1440))<.012,(width,ratio,name)
 p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
 p.context.set_offline(True);p.set_content(html)
 see('phone')
 p.tap('[data-view=sons]')
 see('sons')
 p.tap('[data-pos="0"]')
 assert p.locator('input').input_value()=='0'
 p.tap('[data-pos="split"]')
 assert p.locator('input').input_value()=='50'
 print('offline capture sizes, navigation, range, touch, keyboard, 13 viewports OK')
 print('errors',errs,'remote',web)
 assert not errs and not web
 b.close()
