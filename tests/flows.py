"""End-to-end checks against the actual packaged file, served only on loopback."""
from view import Session, root
from pathlib import Path
import math, json
def run():
 with Session(1366,820) as s:
  c,p=s.action,s.pg
  value=p.evaluate
  def txt(sel):return p.locator(sel).first.inner_text()
  def row():return value('db.jobs[0]')
  def waitfor(condition):
   for counter in range(90):
    if value(condition):return
    p.wait_for_timeout(75)
   raise AssertionError((condition,txt('#message')))
  def play():
   c('toggle')
   waitfor('player.running && !player.a.paused && player.v.currentTime>.19')
   p.wait_for_timeout(420)
   diff=value('player.a.currentTime - player.v.currentTime - draft.start')
   assert abs(diff)<.35,diff
   assert value('player.a.readyState>=2 && player.v.readyState>=2')
   c('toggle')
   assert value('player.v.paused && player.a.paused && !player.running')
  def top():p.evaluate('window.scrollTo(0,0)')
  def title(s):assert s in txt('#sheetTitle'), (s,txt('#sheetTitle'))
  def picker(track):c('choose-song');c('set-song',track)
  def commit(event=None,net='ig'):
   c('review');title('Revisar')
   assert p.locator('[data-action=commit]').is_disabled() and 'Escolha' in txt('.visibility-hint')
   c('audience','public')
   if event:
    p.locator('.test-event summary').click();p.select_option('#event',event);p.select_option('#event-net',net)
   c('commit')
   if row()['status']=='scheduled':c('simulate')
   title('Resultado')
  try:
   assert value('draft.nets.length')==3
   assert value('draft.track.id')=='luz'
   play()
   c('mute');assert value('player.gains[1].gain.value')==0;c('mute')
   p.locator('#music').focus();p.keyboard.press('ArrowLeft')
   assert value('draft.music')==74 and abs(value('player.gains[1].gain.value')-.74)<.001
   for n in ['ig','yt','tk']:
    c('preview',n)
    assert value('draft.active')==n
    c('sound-page');title('Página do som')
    assert n.upper()+'-DEMO' in txt('#sheet');c('close')
   c('choose-song');assert p.locator('.song-row').count()==10
   c('filter-library','starred');assert p.locator('.song-row').count()==2
   c('filter-library','all');p.fill('#song-q','ultima luz')
   assert p.locator('.song-row').count()==2
   c('star','lenta');assert value('db.stars.includes("lenta")')
   c('listen','lenta');waitfor('postPlayer.a.currentTime>10.1 && !postPlayer.a.paused && !postPlayer.v.paused')
   c('listen','lenta');assert value('postPlayer.a.paused && postPlayer.v.paused && draft.track.id===\"luz\"')
   c('set-song','lenta');assert value('draft.track.id')=='lenta'
   assert value('apiID(draft,"ig")')=='IG-DEMO-149'
   c('usage');c('set-usage','promo');assert 'restrito' in txt('#link-badge').lower()
   assert p.locator('.publish-btn').is_disabled();c('links');title('Vínculo');c('close')
   c('usage');c('set-usage','personal');picker('luz')
   start=value('draft.start')
   box=p.locator('#wave').bounding_box();y=box['y']+box['height']/2
   p.mouse.move(box['x']+.51*box['width'],y);p.mouse.down()
   p.mouse.move(box['x']+.7*box['width'],y,steps=5);p.mouse.up()
   assert value('draft.start')>start+4
   p.locator('#wave').focus();p.keyboard.press('Home')
   assert value('draft.start')==0
   assert p.locator('[data-action="scenario"],[data-action="scenario-info"],.scenario').count()==0
   assert value('counts(draft)')==dict(blocked=0,auto=3)
   c('precise');p.fill('#exact','100');c('exact-ok');assert txt('#modal-error')
   p.fill('#exact','12.3');c('exact-ok');assert value('draft.start')==12.3
   assert value('counts(draft)')==dict(blocked=0,auto=3)
   c('nudge','-1');assert value('draft.start')==12.2
   c('links');assert 'Vínculo nativo' in txt('dialog');c('sound-page','ig');c('close')
   print('Player, wave, keyboard, volumes, music, search, eligibility and swaps OK',flush=True)
   for net in ['tk','ig','yt']:c('toggle-net',net)
   assert 'Escolha pelo menos' in txt('#validation')
   assert p.locator('.publish-btn').is_disabled() and not value('sheet.open')
   for net in ['tk','ig','yt']:c('toggle-net',net)
   p.fill('#caption','<b>Teste seguro</b>');p.locator('#caption').focus();p.keyboard.press('End');c('emoji');c('emoji-pick','🔥')
   assert '<b>Teste seguro</b>' in txt('.mock-caption')
   assert p.locator('.mock-caption b').count()==0
   c('time');c('timing','later');p.fill('#new-date','2001-01-01');c('time-ok');assert 'futuras' in txt('#modal-error')
   c('quick-date','1');p.fill('#new-time','18:21');c('time-ok')
   assert 'Amanhã' in txt('.time-btn')
   c('draft');assert row()['status']=='draft'
   value('''()=>{const old=JSON.parse(localStorage.getItem(KEY));old.draft.tier="api";old.jobs[0].data.tier="custom";old.jobs[0].data.partners=["ig"];old.plan.extra=[];localStorage.setItem(KEY,JSON.stringify(old))}''')
   p.reload();assert value('draft.start')==12.2 and '🔥' in txt('.mock-caption') and len(value('db.jobs'))==1
   assert value('counts(draft).auto===3 && !draft.tier && !db.plan.extra && !db.jobs[0].data.partners && !db.jobs[0].data.tier')
   c('nav','agenda');c('details',row()['id']);c('load-job')
   assert value('draft.start===12.2 && draft.track.id==="luz" && counts(draft).auto===3') and '🔥' in txt('.mock-caption')
   commit()
   assert len(value('db.jobs'))==1
   assert value('Object.values(db.jobs[0].results).every(x=>x.kind==="ok" && x.expected===x.actual)')
   c('open-sound','yt');title('Página');c('back-receipt');c('close')
   c('nav','studio');commit('expired')
   assert row()['results']['ig']['receipt']==None and row()['results']['ig']['kind']=='expired'
   c('close');c('nav','studio');commit('wrong','yt')
   c('open-sound','yt');assert 'Slowed' in txt('dialog')
   c('back-receipt');r=row()['results']['yt'];assert r['actual']!=r['expected'];c('close')
   c('nav','studio');commit('missing','tk')
   receipt=row()['results']['tk']['receipt']
   c('manual','tk');c('manual-ok');assert receipt==row()['results']['tk']['receipt'] and row()['results']['tk']['kind']=='ok'
   c('close')
   print('Schedule, audience, draft persistence, legacy draft migration, three exceptions and receipts OK',flush=True)
   c('nav','studio');c('review');c('audience','private');c('commit');c('close')
   job=row()
   c('nav','studio');picker('orla')
   assert row()['data']['track']['id']=='luz'
   c('nav','agenda');c('details',job['id']);c('cancel-job');c('cancel-ok')
   assert row()['status']=='cancelled'
   c('details',job['id']);c('load-job')
   if value('modal==="load-job"'):c('load-ok')
   assert value('draft.track.id')=='luz'
   c('time');c('timing','now');c('time-ok');commit()
   jid=row()['id'];c('close');c('details',jid);c('delete-job');c('delete-ok')
   c('nav','impact')
   assert value('planMath(draft,db.plan).actions')==91
   assert abs(value('planMath(draft,db.plan).hours')-(7*52/12*11/60))<.00001
   assert p.locator('[data-action="toggle-plan-all"],[data-action="use-plan"],[data-action="partner"]').count()==0
   assert p.locator('#by-network .savings-row:not(.plan-labels)').count()==3 and 'APIs atuais' not in txt('main')
   p.fill('[name=perWeek]','12');p.fill('[name=manual]','10');p.fill('[name=price]','60');p.fill('[name=expense]','100')
   assert abs(value('planMath(draft,db.plan).monthly')-992)<.01
   p.fill('[name=setup]','1984');assert abs(value('planMath(draft,db.plan).payback')-2)<.0001
   assert '2 meses' in txt('#limit')
   p.fill('[name=expense]','1093');assert 'Sem retorno' in txt('#limit')
   c('reset-plan');c('nav','studio')
   c('review');assert value('Array.from(document.querySelector("#event-net").options).map(o=>o.value)')==['tk','ig','yt'];c('close')
   c('profile');c('set-profile','studio');assert '@estudio.sol' in txt('#social-preview')
   c('profile');c('reset');c('reset-ok');assert value('db.jobs.length')==0
   print('Cancellation, duplication, privacy, instant mode, full access, cost arithmetic and reset OK',flush=True)
   c('choose-video');c('pick-video','rio');assert value('draft.clip.duration')==10
   play()
   c('choose-video')
   p.set_input_files('#videofile',root/'assets'/'skate.mp4')
   waitfor('!sheet.open && draft.clip.local')
   assert value('draft.clip.duration')==12
   c('choose-song')
   p.set_input_files('#audiofile',root/'assets'/'neon.mp3')
   waitfor('modal==="local-song"')
   p.fill('#local-title','Demo local');p.fill('#local-artist','Visitante');p.check('#local-rights');c('local-ok')
   assert value('draft.track.local') and 'Demo local' in txt('.track-home')
   play()
   p.reload()
   assert value('missingFile(draft)') and p.locator('.no-file').is_visible()
   c('profile');c('reset');c('reset-ok')
   print('Importing audio and video, local playback and reloading without raw files OK',flush=True)
   s.width(375,781)
   c('choose-video');c('pick-video','road');c('choose-song');c('set-song','noite');c('preview','ig')
   commit();assert '3 de 3' in txt('.receipt-title')
   c('close');s.snap('mobile-agenda')
   print('Mobile editing and publication OK',flush=True)
  except Exception:
   s.snap('flow-failure',False)
   raise
if __name__=='__main__':run()
