"""Toque com viewport móvel, edição de um arquivo horizontal e troca de versão."""
from view import Session,root
from tempfile import TemporaryDirectory
from pathlib import Path
import subprocess
def run():
 with TemporaryDirectory() as tmp,Session(390,844) as s:
  file=Path(tmp)/'longo.mp4'
  subprocess.run(['ffmpeg','-loglevel','error','-nostdin','-f','lavfi','-i','testsrc2=size=320x180:rate=12:duration=74','-c:v','libx264','-crf','33','-preset','veryfast','-threads','2','-pix_fmt','yuv420p',str(file)],check=True)
  p=s.b.new_page(viewport={'width':390,'height':844},locale='pt-BR',timezone_id='America/Sao_Paulo',is_mobile=True,has_touch=True,device_scale_factor=2)
  p.set_default_timeout(14000)
  p.on('pageerror',lambda e:s.errors.append(str(e)))
  p.on('console',lambda m:s.errors.append(m.text[:200]) if m.type=='error' else None)
  p.on('request',lambda r:s.external.append(r.url) if r.url.startswith('http') and not r.url.startswith(s.base+'/') else None)
  p.goto(s.pg.url,wait_until='domcontentloaded')
  val=p.evaluate
  def tap(a,id=None):
   sel=('dialog[open] ' if p.locator('dialog[open]').count() else '')+'button[data-action="'+a+'"]'+('' if id==None else '[data-id="'+id+'"]')+':visible'
   p.locator(sel).first.tap()
  def waitfor(test):
   for k in range(120):
    if val(test):return
    p.wait_for_timeout(100)
   raise AssertionError((test,p.locator('#message').inner_text(),s.errors))
  def part(sel,x=.5,y=.5):
   el=p.locator(sel);el.scroll_into_view_if_needed()
   b=el.bounding_box()
   p.touchscreen.tap(b['x']+b['width']*x,b['y']+b['height']*y)
  tap('choose-video');p.set_input_files('#videofile',file)
  waitfor('!sheet.open && draft.clip.local && draft.clip.duration===30')
  tap('edit-cut')
  waitfor('modalData.axis==="x" && modalData.v.readyState>1')
  part('#span-position',.75)
  waitfor('modalData.lo>29 && modalData.hi-modalData.lo>29.98')
  p.fill('#crop-in','42');p.locator('#crop-out').tap()
  p.fill('#crop-out','52');p.locator('#crop-in').tap()
  assert val("modalData.lo===42&&modalData.hi===52")
  part('#cut-position',.2);waitfor('modalData.x<40')
  part('.crop-scrub',.633)
  assert val('modalData.lo===42 && modalData.hi===52 && modalData.at>=46 && modalData.at<=48')
  tap('choose-frame');waitfor('modalData.chosen && !modalData.busy')
  tap('apply-cut');waitfor("!sheet.open && draft.clip.duration===10 && draft.clip.offset===42 && draft.clip.x<40")
  assert val('!JSON.stringify(db).includes("data:image/jpeg")')
  tap('toggle');waitfor('player.running && player.v.currentTime>42.2 && !player.a.paused');tap('toggle')
  tap('choose-video');tap('pick-video','skate')
  part('#wave',.8);waitfor('draft.start>19')
  tap('align');tap('select-drop');tap('apply-align');waitfor('!!currentAnchor(draft)')
  tap('nav','sounds');tap('reference');tap('sample-link','ig');tap('ref-test');waitfor('postPlayer.running&&!postPlayer.a.paused')
  tap('compare-track','luz');waitfor('modalData.track.id==="luz" && postPlayer.running')
  tap('set-song','luz');tap('overrides');tap('caption-tab','yt');p.fill('#override-value','Legenda de um Short');tap('apply-captions')
  tap('review');tap('audience','private');tap('commit');waitfor('modal==="details" && db.jobs[0].data.now')
  tap('view-post','yt');waitfor('postPlayer.running && postPlayer.v.readyState>1')
  assert 'Legenda de um Short' in p.locator('.viewer-overlay .mock-caption').inner_text()
  p.locator('.viewer-overlay .mock-song').tap()
  assert 'YT-DEMO-144' in p.locator('dialog').inner_text()
  tap('back-receipt');tap('close')
  print('Toque, edição horizontal, faixa depois dos 30 s, escolha de capa, alinhamento e publicação no celular OK',flush=True)
  p.close()
if __name__=='__main__':run()

