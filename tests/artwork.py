"""Verifica a arte no arquivo único e no HTML estático servido pela equipe de testes."""
from view import Session

def run():
 with Session(1440,900) as s:
  p,c=s.pg,s.action
  p.emulate_media(reduced_motion='reduce')
  ev=p.evaluate
  def wait(f):
   for _ in range(180):
    if ev(f):return
    p.wait_for_timeout(100)
   raise AssertionError(f)

  media=ev("""async ()=>{
    const covers=TRACKS.map(t=>[seriesFor(t).slice(0,3).join('/'),t.id])
    const sizes=await Promise.all(['horizonte','cenarios','discos'].map(async name=>{
      const img=new Image();img.src=blobURL(name+'.webp');await img.decode();
      return [img.naturalWidth,img.naturalHeight];
    }))
    return [covers,sizes]
  }""")
  assert len(media[0])==len({v[0] for v in media[0]})==10
  assert media[1]==[[2172,724],[1254,1254],[1536,1024]],media[1]
  c('choose-song')
  for w,h in [(1440,900),(1024,768),(680,900),(430,932),(390,844),(375,812),(350,680),(320,635)]:
   s.width(w,h)
   error=ev("""()=>{
    const buttons=$$('.song-row .use-pick').map(b=>b.getBoundingClientRect())
    const vid=$('#post-video').getBoundingClientRect()
    return [$$('.picker-target .social').length,buttons.length, Math.max(...buttons.map(b=>Math.abs(b.right-buttons[0].right))),$('#song-list').clientHeight,vid.width,vid.height]
   }""")
   assert error[0:2]==[3,10] and error[2]<1.5 and error[3]>104 and error[4]>=50 and abs(error[4]/error[5]-9/16)<.02,(w,error)
  c('listen','tarde')
  wait('postPlayer && !postPlayer.a.paused && !postPlayer.v.paused && modalData.sample.track.id==="tarde"')
  assert ev("$('#song-list').scrollTop>0")
  c('close')
  s.width(1440,900)
  c('nav','sounds')
  assert ev("$$('.chart-item .art-play .edition').length===10")
  assert ev("$('#chart-results').classList.contains('gallery')")
  for w in (320,375,390,680,681,760,963,1024,1280):
   s.width(w,842)
   assert ev('''()=>{
    const search=$('.sound-controls .search-field').getBoundingClientRect(),button=$('.art-view').getBoundingClientRect();
    return search.right+5<button.left && $$('.gallery .art-play').every(b=>b.clientWidth>120 && Math.abs(b.clientHeight-b.clientWidth)<2)
   }'''),w
  s.width(1440,900)
  p.fill('#chart-query','Última Luz')
  c('discover-play','lenta')
  wait("listening && !listening.audio.paused")
  c('art-view')
  assert ev("!discover.gallery && visibleSongs().length===2 && !listening.audio.paused && listening.track.id==='lenta'")
  c('art-view')
  assert ev("discover.gallery && $('.gallery .audible').dataset.song==='lenta' && $('#chart-query').value==='Última Luz'")
  c('stop-discovery')
  p.fill('#chart-query','')
  for n,t in [('ig','sinal'),('yt','noite'),('tk','luz')]:
   c('chart-net',n)
   assert ev("$('.hero-title').dataset.id")==t
   assert ev("$('.sleeve-type b').textContent === $('.hero-title').textContent")
   assert ev("$('.album-deck-cover').dataset.print === $('.hero-scene .edition').dataset.print")
   c('discover-play',t)
   wait('listening && !listening.audio.paused')
   assert ev("$('.sound-hero').classList.contains('is-listening')")
   assert ev("getComputedStyle($('.disc-grooves .edition')).animationName==='none'")
   p.emulate_media(reduced_motion='no-preference')
   assert ev("getComputedStyle($('.disc-grooves .edition')).animationName==='spin-label'")
   p.emulate_media(reduced_motion='reduce')
   c('discover-play',t)
   assert ev("!$('.sound-hero').classList.contains('is-listening')")
  c('nav','studio')
  for _,t in media[0]:
   c('choose-song');c('set-song',t)
   wait('!!player && document.querySelector("#bars")?.width>300')
   state=ev("""()=>{
     const t=draft.track, [file,col,row,tone,start,middle,end]=seriesFor(t);
     const matches=$$('.jacket .art,.studio-scene .edition,.record .edition').filter(el=>
      el.dataset.print===file && getComputedStyle(el).backgroundImage.includes(blobURL(file+'.webp')));
     const wave=$('#bars'),ctx=wave.getContext('2d');
     paintWave();
     const pixels=ctx.getImageData(0,wave.height>>1,wave.width,1).data;
     const mid=[1,3,5].map(k=>parseInt(middle.slice(k,k+2),16))
     let found=false;
     for(let i=0;i<pixels.length;i+=4)if(pixels[i+3]>155 && mid.every((v,k)=>Math.abs(v-pixels[i+k])<12)){found=true;break}
     return [t.id,matches.length,found,$('.panel.sound').style.getPropertyValue('--tint')===tone]
   }""")
   assert state==[t,3,True,True],state
  c('choose-song');c('set-song','luz')
  c('toggle');wait("player.running&&player.v.currentTime>0")
  assert ev("getComputedStyle($('.equalizer')).display==='flex'")
  c('toggle');assert ev("getComputedStyle($('.equalizer')).display==='none'")
  c('links')
  assert ev("$('.strip-scene .edition').dataset.print==='horizonte'")
  c('close')
  c('nav','agenda')
  assert ev('!!$(".zero-jobs .ribbon")')
  c('examples')
  assert ev("$$('.cal-day img.day-art').length>=3 && $$('.job-art').length===5")
  c('nav','impact')
  assert ev("$$('.metric-sketch').length===3")
  bars=lambda:ev("$$('.hours-bar i').map(el=>Math.round(parseFloat(el.style.width)))")
  assert bars()==[20,100,100],bars()
  p.locator('input[name=manual]').fill('0')
  assert bars()==[100,0,0]
  p.locator('input[name=verify]').fill('0')
  assert bars()==[0,0,0]
  print('Dez capas, três destaques, seletor, formas de onda, movimento reduzido, agenda e economia verificados.',flush=True)
if __name__=='__main__':run()
