from view import Session
with Session() as s:
 p=s.pg;c=s.action
 def check(name):
  p.wait_for_timeout(75)
  errors=p.evaluate('''()=>{
  const wide=[...document.querySelectorAll('body > header, .nav, header, main, .panel, input, button, dialog[open],dialog[open] .sheet-body,.player-controls, .destinations, aside:not(.sidebar)')].filter(n=>n.clientWidth&&n.scrollWidth-n.clientWidth>3).map(n=>[n.tagName,n.className,n.id,n.scrollWidth-n.clientWidth]);
  return [document.body.scrollHeight,document.documentElement.scrollWidth-window.innerWidth,Math.round(document.querySelector('.submit-row')?.getBoundingClientRect().bottom||0),wide];}''')
  assert errors[1]==0 and not errors[-1],(name,errors)
  if errors[1]!=0 or errors[-1] or name.startswith('home'):print(name,errors,flush=True)
 for w,h in [(1440,900),(1366,768),(1240,720),(1110,850),(1080,999),(1024,768),(945,775),(910,999),(850,1100),(768,1024),(681,920),(680,880),(430,932),(390,844),(360,778),(320,633)]:
  s.width(w,h);check('home'+str(w))
  if w in [1440,1366,1024,768,390,320]:s.snap('desk'+str(w))
 for w,h in [(375,844),(320,700),(768,990),(1440,900)]:
  s.width(w,h)
  c('review');check('review'+str(w))
  if w==375:s.snap('review'+str(w),False)
  c('close');c('choose-song');check('library'+str(w))
  if w==375:s.snap('lib'+str(w),False)
  c('close');c('choose-video');check('videoupload'+str(w));c('close');c('time');check('schedule'+str(w));c('close')
  c('nav','impact');check('impact'+str(w))
  if w in [320,1440,375]:s.snap('impact'+str(w))
  c('nav','studio')
 assert not p.locator('[data-action="scenario"], .scenario, .scenario-area').count()
 c('review');c('review-mode','later');c('audience','public');c('commit');c('close')
 for w in [1440,1024,768,390,320]:
  s.width(w,930);check('scheduled'+str(w))
  if w in [1440,390]:s.snap('queue'+str(w))
 c('simulate')
 for w in [1440,390,320]:
  s.width(w,844);check('done'+str(w))
  if w==390:s.snap('done390',False)
