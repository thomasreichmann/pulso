from view import Session,root
def run():
 with Session(390,844) as s:
  c,p=s.action,s.pg;val=p.evaluate
  def waitfor(test):
   for _ in range(140):
    if val(test):return
    p.wait_for_timeout(85)
   raise AssertionError((test,s.errors,p.locator('#message').inner_text()))
  def setRange(selector,value):
   p.locator(selector).evaluate("(el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))}",value)
  c('align')
  waitfor('modalData.v.readyState>=2&&!modalData.v.seeking')
  assert val('modalData.start===11.7 && modalData.frame===4.3 && modalData.hit===16')
  c('beat-step','-1');assert val('modalData.hit===15.5 && modalData.start===11.2')
  c('select-drop')
  setRange('#align-frame',4.5)
  assert val('modalData.start===11.5')
  c('hear-sync')
  waitfor('modalData.running && !modalData.v.paused && modalData.v.currentTime>2.95 && !modalData.a.paused && modalData.gains[1].gain.value>0')
  assert val('Math.abs(modalData.v.currentTime + modalData.start - modalData.a.currentTime)<.22')
  c('apply-align')
  waitfor('draft.start===11.5 && !!currentAnchor(draft) && player.v.currentTime===4.5')
  assert p.locator('.beat-mark').count()==2
  c('nudge','1');assert p.locator('.beat-mark').count()==0
  c('undo');assert p.locator('.beat-mark').count()==2
  p.reload();assert val('currentAnchor(draft).frame===4.5')
  c('choose-song');c('reference');c('sample-link','ig')
  assert p.locator('.ref-map code').all_text_contents()==['TK-DEMO-149','IG-DEMO-149','YT-DEMO-149']
  c('ref-test');waitfor("postPlayer.running && modalData.track.id==='lenta' && postPlayer.v.readyState>=2")
  c('set-song','lenta');assert val('draft.track.id==="lenta" && !currentAnchor(draft)')
  c('align');assert val('modalData.hit===19.2 && modalData.start===14.9')
  setRange('#align-frame',10);setRange('#align-hit',34)
  assert val('modalData.start+draft.clip.duration<=36')
  c('close')
  c('nav','sounds');c('reference')
  for n,code in [('tk','144'),('ig','149'),('yt','268')]:
   c('sample-link',n)
   assert val('modalData.track.code')==code
   c('clear-link')
  p.fill('#input-link','https://unrelated.invalid/instagram.com')
  assert p.locator('[data-action=match-track]').is_disabled()
  p.fill('#input-link','https://www.tiktok.com/music/link-do-usuario-00000?nao_deve_ficar_salvo=never')
  p.select_option('#manual-reference','sinal')
  assert "Escolha manual" in p.locator('dialog').inner_text()
  c('clear-link')
  for example in ['TK-DEMO-144','#som/tk/luz',p.url.split('#')[0]+'#som/tk/luz']:
   p.fill('#input-link',example)
   assert val('modalData.track.id')=='luz'
  c('listen','luz');waitfor("libraryAudio&&!libraryAudio.paused");c('match-track')
  assert val('draft.track.id==="luz" && !JSON.stringify(db).includes("nao_deve_ficar_salvo") && !libraryAudio')
  c('nav','sounds');c('chart-net','ig');c('song-detail','sinal')
  c('copy-song')
  waitfor('!!$("#share-url")||$("#message").textContent.includes("copiado")')
  if p.locator('#share-url').count():assert p.input_value('#share-url').endswith('#som/ig/sinal')
  c('close');c('nav','studio')
  c('choose-song');p.set_input_files('#audiofile',root/'assets'/'noite.mp3')
  waitfor('modal==="local-song"');p.fill('#local-title','Música local');c('local-ok')
  c('align');setRange('#align-frame',1.2);setRange('#align-hit',11.6)
  assert val('!modalData.beat && modalData.start===10.4')
  c('apply-align')
  assert val('currentAnchor(draft).frame===1.2')
  c('nav','sounds');c('discover-play',val('draft.track.id'));waitfor('!listening.audio.paused')
  c('profile');c('reset');c('reset-ok')
  assert val('tab==="studio"&&!postPlayer&&!listening')
  print('Sincronização, versões, links, busca manual, faixas locais e privacidade OK',flush=True)
if __name__=='__main__':run()

