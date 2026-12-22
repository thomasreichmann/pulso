from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
import os,shutil,threading
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
out=root/'work'/'qa';out.mkdir(exist_ok=True,parents=True)

def launch_browser(driver):
 """Use a local Chrome with H.264 and AAC support when available."""
 override=os.getenv('PULSO_BROWSER')
 if override:
  executable=shutil.which(os.path.expanduser(override))
  if not executable:
   raise SystemExit(f'PULSO_BROWSER must point to an executable file: {override}')
 else:
  mac=Path('Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
  candidates=(Path('/')/mac,Path.home()/mac,'google-chrome','chromium','chromium-browser')
  executable=next((path for item in candidates if (path:=shutil.which(str(item)))),None)
 if executable:
  return driver.chromium.launch(executable_path=executable,headless=True)
 return driver.chromium.launch(headless=True)

class Server(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kwargs):
  super().__init__(*a,directory=str(root/'dist'),**kwargs)
 def log_message(self,*a):pass
class Session:
 def __init__(self,w=1366,h=850):
  self.w,self.h=w,h
  self.errors=[];self.external=[]
 def __enter__(self):
  self.server=ThreadingHTTPServer(('127.0.0.1',0),Server)
  threading.Thread(target=self.server.serve_forever,daemon=True).start()
  self.base='http://127.0.0.1:'+str(self.server.server_port)
  self.pw=sync_playwright().start()
  self.b=launch_browser(self.pw)
  self.pg=p=self.b.new_page(viewport={'width':self.w,'height':self.h},locale='pt-BR',timezone_id='America/Sao_Paulo',device_scale_factor=1)
  p.set_default_timeout(5500)
  p.on('pageerror',lambda e:self.errors.append(str(e)))
  p.on('console',lambda m:self.errors.append(str(m.text)[:155]) if m.type=='error' else None)
  p.on('request',lambda r:self.external.append(r.url) if r.url.startswith('http') and not r.url.startswith(self.base+'/') else None)
  p.goto(self.base+'/Pulso.html',wait_until='domcontentloaded')
  p.evaluate('document.fonts.ready')
  return self
 def __exit__(self,*args):
  self.b.close();self.pw.stop();self.server.shutdown();self.server.server_close()
  print('errors',self.errors,'external',self.external,flush=True)
  if not args[0]:assert not (self.errors or self.external)
 def snap(self,name,full=True):
  p=self.pg;p.wait_for_timeout(270);p.screenshot(path=str(out/(name+'.png')),full_page=full)
  print(name,p.evaluate('()=>[document.body.scrollHeight,document.documentElement.scrollWidth,document.querySelector(".submit-row")?.getBoundingClientRect().bottom]'),flush=True)
 def action(self,name,id=None):
  sel='button[data-action="'+name+'"]'+('' if id is None else '[data-id="'+id+'"]')
  p=self.pg
  if p.locator('dialog[open]').count():sel='dialog[open] '+sel
  p.locator(sel+':visible').first.click()
 def width(self,w,h):
  self.pg.set_viewport_size({'width':w,'height':h})
if __name__=='__main__':
 with Session(1440,900) as b:
  c=b.action;p=b.pg;t=b.snap
  t('01-home');c('choose-song');t('02-music',False);c('close')
  c('review');t('03-review',False);c('review-mode','later');c('audience','public');c('commit');t('04-job',False)
  c('simulate');t('05-done',False);c('close');t('06-agenda')
  c('nav','impact');t('07-impact')
