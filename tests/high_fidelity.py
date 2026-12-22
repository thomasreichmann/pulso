"""Experiências de edição, descoberta, agendamento e entrega, sem API."""
from view import Session, root
import math
def run():
 with Session(1366,820) as s:
  c,p=s.action,s.pg
  val=p.evaluate
  def check(fn,seconds=9):
   for k in range(seconds*10):
    if val(fn):return
    p.wait_for_timeout(100)
   raise AssertionError((fn,val('modal'),p.locator('#message').inner_text(),s.errors))
  def text(sel):return p.locator(sel).first.inner_text()
  def number(sel,n):
   p.fill(sel,str(n));p.locator(sel).press('Tab')
  def set_range(sel,sec):
   p.locator(sel).evaluate("(node,n)=>{node.value=n;node.dispatchEvent(new Event('input',{bubbles:true}))}",sec)
  def count(sel):return p.locator(sel).count()
  def reset():
   c('profile');c('reset');c('reset-ok')
  def caption(value):p.fill('#override-value',value)
  def schedule():
   c('review');c('review-mode','later');c('audience','public');c('commit')
  def noAudio():
   assert val('!postPlayer && !libraryAudio && (!player || !player.running) && (!listening || listening.audio.paused)')
  try:
   c('edit-cut');check("modalData.v.readyState>1&&!modalData.v.seeking")
   number('#crop-in',2.1);number('#crop-out',7.6)
   assert val('modalData.lo===2.1 && modalData.hi===7.6')
   slider=p.locator('#crop-line')
   slider.focus();slider.press('Home');slider.press('Shift+ArrowRight');slider.press('ArrowRight')
   assert val('modalData.at===3.2')
   c('choose-frame');check("!modalData.busy&&modalData.cover===3.2&&document.querySelector('#cut-cover').src.startsWith('data:image/jpeg')")
   c('apply-cut');check('!sheet.open && draft.clip.duration===5.5 && draft.clip.offset===2.1')
   assert val('!!db.covers[draft.clip.coverKey] && draft.clip.coverAt===3.2')
   c('undo');assert val('draft.clip.duration===12 && !draft.clip.offset')
   c('redo');assert val('draft.clip.duration===5.5 && draft.clip.offset===2.1')
   c('toggle');check('player.running&&!player.a.paused && player.v.currentTime>2.4')
   p.wait_for_timeout(250)
   assert val('Math.abs(player.a.currentTime - (draft.start+player.v.currentTime-draft.clip.offset))<.26')
   c('toggle');set_range('#seek',1.5)
   check('Math.abs(player.a.currentTime-draft.start-1.5)<.16 && Math.abs(player.v.currentTime-3.6)<.16')
   c('loop');set_range('#seek',5.15);c('toggle')
   check('player.running&&player.v.currentTime<3.5&&player.v.currentTime>2.15')
   c('toggle');c('loop')
   c('precise');number('#exact',10.3);c('exact-ok');c('snap');assert val('draft.start===10.5')
   box=p.locator('#wave').bounding_box()
   p.mouse.click(box['x']+box['width']*.75,box['y']+box['height']/2)
   assert val('draft.start*2===Math.round(draft.start*2)')
   c('snap')
   c('hash');c('tag-select',val("[...modalData.items][0]"));p.fill('#tag-input','viajar');c('tags-ok')
   assert '#viajar' in val("draft.caption")
   p.fill('#caption','Texto geral')
   c('overrides');c('caption-tab','ig');caption('Exclusivo no Instagram 🛹');c('caption-tab','yt');caption('O título do Short')
   c('caption-tab','tk');caption('Não guardar');c('restore-caption');c('apply-captions')
   assert val('!draft.captions.tk && draft.captions.yt.includes("Short")')
   c('preview','ig');assert 'Exclusivo no Instagram' in text('.mock-caption')
   p.fill('#caption','Legenda comum');assert 'Exclusivo no Instagram' in text('.mock-caption')
   c('preview','tk');assert text('.mock-caption')=='Legenda comum'
   p.reload();check('draft.clip.offset===2.1 && draft.captions.ig && draft.clip.duration===5.5 && !!db.covers[draft.clip.coverKey]')
   print('Corte, miniaturas, capa, histórico, sincronização, loop, batidas, hashtags e legendas OK',flush=True)
   c('nav','sounds');assert count('.chart-item')==10
   c('chart-net','ig');assert val('discover.net==="ig"') and 'Sinal Aberto' in text('.hero-title')
   c('chart-net','yt');assert 'Noite Zero' in text('.hero-title')
   c('chart-net','tk');p.fill('#chart-query','ultima luz');assert count('.chart-item')==2
   p.select_option('#chart-style','Lo-fi');assert count('.chart-item')==0
   c('clear-chart');assert count('.chart-item')==10
   c('save-song','lenta');c('chart-filter','starred');assert count('.chart-item')==3
   c('chart-filter','all');p.select_option('#chart-sort','tempo');assert p.locator('.chart-item').first.get_attribute('data-song')=='tarde'
   c('discover-play','sinal');check('listening&&listening.audio.currentTime>7.7&&!listening.audio.paused')
   set_range('#listen-range',22);check('listening.audio.currentTime>22')
   c('skip-song','1');check('listening.track.id!=="sinal" && !listening.audio.paused')
   c('song-detail','luz');noAudio();c('sound-net','ig');assert 'IG-DEMO-144' in text('dialog')
   c('detail-play');check('!modalData.a.paused');c('song-version','lenta')
   check('modalData.shown.id==="lenta"&&!modalData.a.paused')
   c('try-song');check('postPlayer.running&&postPlayer.v.currentTime>2.3')
   c('post-play');check('!postPlayer.running')
   set_range('#post-slider',2.35);check('Math.abs(postPlayer.v.currentTime-4.45)<.08')
   c('compare-track','luz');check('!postPlayer.running&&Math.abs(postPlayer.v.currentTime-4.45)<.12')
   assert 'Luma' in text('.viewer-track')
   c('post-net','yt');assert 'O título do Short' in text('.viewer-overlay')
   c('compare-track','lenta');c('post-play');check('postPlayer.running&&postPlayer.a.currentTime>12')
   c('post-mute');assert val("postPlayer.gains.every(g=>g.gain.value===0)")
   c('set-song','lenta');noAudio();assert val('tab==="studio"&&draft.track.id==="lenta"&&draft.clip.offset===2.1')
   c('undo');assert val('draft.track.id==="luz"');c('redo');assert val('draft.track.id==="lenta"')
   print('Biblioteca, busca, favoritos, ordenação, player, comparação e troca de gravação OK',flush=True)
   schedule();assert val('modal==="scheduled"')
   c('close');scheduled=val('db.jobs[0].id')
   c('reschedule',scheduled);c('quick-date','2');p.fill('#new-time','20:21');c('time-ok')
   assert val("db.jobs[0].data.date===plusDate(2)&&db.jobs[0].data.time==='20:21'&&db.jobs[0].data.clip.offset===2.1")
   c('filter-day',val("plusDate(2)"));assert count('.queue-item')==1
   c('filter-job','draft');assert count('.queue-item')==0
   c('all-jobs');c('examples');assert val('db.jobs.length===6')
   p.fill('#job-query','nOiTe zERo');assert count('.queue-item')==1
   p.fill('#job-query','');p.select_option('#job-order','time')
   assert val("""[...document.querySelectorAll('.queue-main')].map(el=>jobWhen(byId(el.dataset.id))).every((v,i,a)=>!i||v>=a[i-1])""")
   c('move-week','1');assert val('week===1');c('move-week','0')
   c('clear-examples');c('discard-samples');assert val('db.jobs.length===1&&!db.jobs[0].example')
   c('simulate',scheduled)
   assert count('[data-action=view-post]')==3
   with p.expect_download() as d:
    c('download-proof')
   file=d.value.path().read_text()
   assert 'Exclusivo no Instagram' in file and 'IG-DEMO-149' in file and 'SIMULAÇÃO' in file
   c('view-post','ig')
   check('postPlayer.running && postPlayer.v.currentTime>2.23 && !postPlayer.a.paused')
   assert 'Exclusivo no Instagram' in text('.viewer-overlay .mock-caption')
   c('post-net','tk');check('postPlayer.running && postPlayer.v.currentTime>2.23 && postPlayer.a.readyState>=2')
   p.locator('.viewer-overlay .record').click()
   assert val('!postPlayer && modal==="sound-page"') and 'TK-DEMO-149' in text('#sheet')
   c('back-receipt');c('view-post','yt');p.locator('.viewer-overlay .mock-song').click()
   assert 'YT-DEMO-149' in text('#sheet')
   c('close');noAudio()
   print('Filtros, reagendamento, exemplos, download do recibo, post e vínculo a cada rede OK',flush=True)
   c('nav','studio');schedule();c('close');c('profile');c('connections');c('account-connection','tk');c('account-ok','tk');c('close')
   c('simulate',val('db.jobs[0].id'));assert val('db.jobs[0].results.tk.kind==="disconnected" && !db.jobs[0].results.tk.receipt')
   c('close');c('nav','studio');c('toggle-net','tk');c('account-connection','tk');c('account-ok','tk');c('close')
   assert val('draft.nets.length===3 && connected(draft,"tk")')
   c('nav','impact');p.fill('[name=setup]','2000');c('choose-month','3')
   assert val("forecastMonth===3 && document.querySelector('#proj-value').textContent===money(planMath(draft,db.plan).monthly*3-2000)")
   p.fill('[name=expense]','10000');assert val("$('#proj-value').classList.contains('bad')")
   c('nav','sounds');p.go_back();check("tab==='impact'");p.go_forward();check("tab==='sounds'")
   p.goto(p.url.split('#')[0]+'#som/tk/lenta');check('modal==="sound-page" && modalData.shown.id==="lenta"')
   c('close');assert val('location.hash')=='#sons'
   reset();assert val('tab==="studio" && !db.jobs.length && !draft.captions')
   print('Conexões, projeção, navegação com histórico, link de som e limpeza OK',flush=True)
  except:
   print('DEBUG',val('[tab,modal,location.hash,document.querySelector("#message")?.textContent]'),s.errors,flush=True)
   s.snap('debug-hifi',False)
   raise
if __name__=='__main__':run()

