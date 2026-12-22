"""Toque simulado de ponta a ponta na seleção e no envio imediato."""
from view import Session

def run():
 with Session(390,844) as s:
  p=s.b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,locale='pt-BR',timezone_id='America/Sao_Paulo')
  p.set_default_timeout(11000)
  p.on('pageerror',lambda e:s.errors.append(str(e)))
  p.on('console',lambda m:s.errors.append(m.text[:150]) if m.type=='error' else None)
  p.on('request',lambda req:s.external.append(req.url) if req.url.startswith('http') and not req.url.startswith(s.base+'/') else None)
  p.goto(s.pg.url,wait_until='domcontentloaded');ev=p.evaluate
  def tap(action,id=''):
   scope='dialog[open] ' if p.locator('dialog[open]').count() else ''
   item=p.locator(scope+f'button[data-action="{action}"]'+(f'[data-id="{id}"]' if id else '')+':visible').first
   item.tap()
  def wait(condition):
   for _ in range(160):
    if ev(condition):return
    p.wait_for_timeout(80)
   raise AssertionError([condition,ev('[modal,tab,$("#message").textContent]'),s.errors])
  def width(w,h):
   p.set_viewport_size(dict(width=w,height=h))
   p.wait_for_timeout(80)
  def fits():
   delta=ev('''()=>{
    const root=sheet.open?sheet:document.body;
    const wide=[root,...root.querySelectorAll('.sheet-body,.pick-preview,.pick-options,.pick-end,.review-summary,.review-music,.review-sites,.submit-row,.proof-step,.proof-bottom,.sheet-foot,.viewer-transport')];
    return [document.documentElement.scrollWidth-innerWidth,...wide.filter(el=>el.clientWidth>0&&el.getBoundingClientRect().right>innerWidth+1).map(el=>el.className),...wide.filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+2).map(el=>[el.className,el.clientWidth,el.scrollWidth])]
   }''')
   assert delta==[0],[ev('innerWidth'),ev('modal'),delta]
  ev("""()=>{window.presses=[];document.addEventListener('click',e=>{let b=e.target.closest('[data-action]');if(b)presses.push(b.dataset.action)},true)}""")
  for w,h in ((320,650),(390,844),(430,932)):
   width(w,h);fits()
   ev("presses.length=0")
   tap('choose-song');fits()
   assert ev('$("#song-list").clientHeight>=143')
   tap('listen','lenta')
   wait("postPlayer?.running && postPlayer.v.currentTime>.16 && !postPlayer.a.paused && Math.abs(postPlayer.a.currentTime-10-postPlayer.v.currentTime)<.26")
   assert ev('draft.track.id==="luz" && modalData.sample.track.id==="lenta"')
   tap('pick-review')
   fits()
   assert ev("modal==='review' && !postPlayer && !modalData.audience && $('[data-action=commit]').disabled && !$('.when-later').offsetHeight")
   tap('audience','public');tap('commit');fits()
   assert ev('presses.join()')=='choose-song,listen,pick-review,audience,commit'
   assert ev("modal==='details' && db.jobs[0].data.now && db.jobs[0].audience==='public' && Object.values(db.jobs[0].results).length===3 && Object.values(db.jobs[0].results).every(r=>r.actual===r.expected&&r.expected.endsWith('149'))")
   print(w,'5 toques, 3 destinos e uma única gravação',flush=True)
   tap('new')
  width(390,844)
  tap('choose-song');tap('listen','neon');tap('sample-size')
  wait('postPlayer.running && !postPlayer.a.paused')
  assert ev("sheet.classList.contains('watch-sample') && $('#post-video').getBoundingClientRect().width>180")
  for w,h in ((320,650),(360,740),(390,844),(540,860),(680,840),(740,900)):
   width(w,h);fits()
  width(390,844);tap('post-mute')
  assert ev("postPlayer.muted")
  tap('sample-size');assert ev("modalData.sample.track.id==='neon' && !sheet.classList.contains('watch-sample')")
  tap('listen','vento')
  assert ev("modalData.sample.track.id==='vento' && postPlayer.muted")
  tap('close')
  assert ev("draft.track.id==='luz'&&!postPlayer&&!player.running")
  tap('choose-song');p.fill('#song-q','https://www.youtube.com/source/YT-DEMO-268/shorts')
  tap('listen','sinal')
  for w,h in ((320,580),(390,710),(768,1024),(900,650),(1024,768),(1366,768),(390,844)):
   width(w,h);fits()
  tap('pick-review');tap('review-mode','later')
  tap('review-day','2');tap('audience','private');tap('revise-music')
  tap('listen','noite');tap('pick-review')
  assert ev("modalData.audience==='private' && $('#review-date').value===plusDate(2) && !modalData.now")
  tap('commit');assert ev("modal==='scheduled'")
  tap('simulate');tap('view-post','yt')
  wait("postPlayer?.running && !postPlayer.a.paused")
  assert ev("db.jobs.length===4 && db.jobs[0].audience==='private' && db.jobs[0].data.track.id==='noite'")
  print('Prévia expandida, toque, busca por link, agendamento e edição na revisão OK',flush=True)
  p.close()
if __name__=='__main__':run()
