"""Reprodução assistida da própria interface para vídeo de apresentação."""
from pathlib import Path
import subprocess as sp,base64,sys,json
sys.path.insert(0,'tests')
from view import Session,root
out=root/'work'/'ux-movie';out.mkdir(exist_ok=True)
W,H=1440,900
scenes=[];frames=[];timing=[]
def button(name,id=None):
 return f'button[data-action="{name}"]'+(f'[data-id="{id}"]' if id else '')
def frame(count):
 name='frame%03d.jpg'%len(frames)
 p.screenshot(path=str(out/name),quality=95,type="jpeg",animations='disabled')
 frames.append((name,count))
def chapter(n,label,text,seconds):
 print(n,label,text,seconds,flush=True)
 scenes.append((n,label,text));timing.append(('bar%02d.png'%len(scenes),round(seconds*25)))
def scene(n,label,text,seconds,target='',x=.84,y=.71):
 chapter(n,label,text,seconds)
 p.mouse.move(20,20)
 p.wait_for_timeout(350)
 p.evaluate('''([selector,x,y])=>{
  document.querySelector('#tourMouse')?.remove();
  if(!selector)return;
  let el=document.querySelector(selector);
  if(!el)throw Error(selector);
  const box=el.getBoundingClientRect(),me=document.createElement('div');
  me.id='tourMouse';
  me.style.cssText='pointer-events:none;position:fixed;width:35px;height:35px;border-radius:100%;background:#ba9eff4d;box-shadow:inset 0 0 0 1.6px #eadfffbb,0 1px 12px #5c2dc452;z-index:2147483647;top:'+(box.top+box.height*y-17)+'px;left:'+(box.left+box.width*x-17)+'px';
  me.innerHTML='<svg style="position:absolute;top:15px;left:14px;filter:drop-shadow(0 2px 3px #000a)" width="22" height="27" viewBox="0 0 22 27"><path d="M2 2 L3 22 L8 17 L12 26 L16 24 L12 15 L20 15 Z" fill="#fbfaff" stroke="#251d36" stroke-linejoin="round" stroke-width="1.6"/></svg>';
  (el.closest('dialog')||document.body).append(me);
 }''',[target,x,y])
 frame(round(seconds*25))
 p.evaluate("document.querySelector('#tourMouse')?.remove()")
segments=[]
def moving(n,section,phrase,secs,start,player='postPlayer',events=None):
 chapter(n,section,phrase,secs)
 frames_n=round(secs*25)
 p.mouse.move(10,10)
 p.wait_for_timeout(170)
 p.evaluate("""handle=>{
   let t=handle==='player'?player:postPlayer;
   t.running=false;t.v.pause();t.a.pause();cancelAnimationFrame(t.raf);
   const phone=handle==='player'?document.querySelector('#phone'):document.querySelector('.viewer-phone .phone');
   phone.classList.add('playing');
 }""",player)
 track,musicStart=p.evaluate("handle=>handle==='player'?[draft.track.id,draft.start]:modalData.picking?[modalData.sample.track.id,modalData.sample.start]:modalData.trial?[modalData.track.id,referenceStart(modalData.track,draft)]:[modalData.job.data.track.id,modalData.job.data.start]",player)
 segments.append((sum(q[1] for q in frames),frames_n,track,musicStart+start,start))
 for i in range(frames_n):
  if events:events(i)
  p.evaluate("""async ([handle,at])=>{
   const t=handle==='player'?player:postPlayer,v=t.v;
   await new Promise(done=>{
     v.addEventListener('seeked',done,{once:true});v.currentTime=at;
   });
   if(handle==='player')position();else {
     const slider=document.querySelector('#post-slider');
     slider.value=at;slider.style.setProperty('--pc',at/(+slider.max)*100+'%');
     document.querySelector('#post-elapsed').textContent=stamp(Math.floor(at));
   }
   const disc=document.querySelector(handle==='player'?'#phone .disc .edition':'.viewer-phone .disc .edition');
   if(disc)disc.style.transform='rotate('+(at*72)+'deg)';
   if(handle==='player')document.querySelectorAll('.equalizer i').forEach((bar,j)=>{bar.style.transform='scaleY('+(.69+.31*Math.cos(2*Math.PI*(at*2+j*.33)))+')'});
   await new Promise(requestAnimationFrame);
  }""",[player,start+i/25])
  frame(1)
def record():
 global p
 with Session(W,H) as b:
  p=b.pg;c=b.action
  p.add_style_tag(content="*{animation:none!important;transition:none!important;scroll-behavior:auto!important;} #message{display:none!important;}")
  p.add_style_tag(content="*{caret-color:transparent!important}")
  scene(1,'Música','As três redes já estão marcadas. Abra Escolher música.',2.6,button('choose-song'))
  c('choose-song')
  scene(2,'Prévia','Busque pelo nome, artista ou link. Toque na faixa para testar.',2.8,button('listen','lenta'),.053,.6)
  c('listen','lenta')
  p.locator('#post-video').evaluate("v=>v.readyState>=2?null:new Promise(r=>v.addEventListener('loadeddata',r,{once:true}))")
  moving(2,'Prévia','Ouça a versão Slowed no seu corte. Arraste o trecho para ajustar.',4.2,1.5)
  p.evaluate("postPlayer.pause()")
  scene(3,'Revisão','Usar e revisar leva a música e o trecho para as três redes.',2.6,button('pick-review'))
  c('pick-review')
  scene(4,'Visibilidade','Publique agora ou agende. Escolha quem pode ver o vídeo.',3.2,button('audience','public'))
  c('audience','public')
  scene(5,'Publicação','Confirme uma vez para TikTok, Reels e Shorts.',2.8,button('commit'))
  c('commit')
  assert p.evaluate('db.jobs.length===1&&Object.values(db.jobs[0].results).every(r=>r.actual===r.expected&&r.actual.endsWith("149"))')
  scene(5,'Resultado','Confira os três vínculos. O envio é simulado.',3.0,button('view-post','ig'))
  c('view-post','ig')
  p.locator('#post-video').evaluate("v=>v.readyState>=2?null:new Promise(r=>v.addEventListener('loadeddata',r,{once:true}))")
  moving(5,'Resultado','Abra o Reel e toque no nome da música para conferir a gravação.',5.6,1.1)
  p.locator('.viewer-overlay .mock-song').click()
  scene(5,'Resultado','A página do som confirma a versão escolhida na demo.',3.2)
  assert sum(i[1] for i in frames)==sum(i[1] for i in timing)
  (out/'timings.json').write_text(json.dumps([scenes,frames,timing]))
  (out/'segments.json').write_text(json.dumps(segments))
  print('Seconds',sum(i[1] for i in frames)/25,flush=True)
def soundtrack():
 import numpy as np
 from scipy.io import wavfile
 rate=48000
 def audio(name):
  return np.frombuffer(sp.check_output(['ffmpeg','-nostdin','-loglevel','error','-i',f'assets/{name}','-vn','-ac','1','-ar',str(rate),'-f','f32le','-']),dtype='<f4')
 hz=rate//25
 _,_,timing=json.loads((out/'timings.json').read_text())
 seconds=sum(i[1] for i in timing)/25
 use=json.loads((out/'segments.json').read_text())
 sources={'luz':audio('luz.mp3'),'lenta':audio('lenta.mp3')}
 ambient=audio('skate.mp4')
 y=np.zeros(int(hz*sum(i[1] for i in timing)),np.float32)
 def piece(start,stop,source,offset,gain,video=None):
  w=stop-start;z=source[round(rate*offset):round(rate*offset)+w].copy()*gain
  assert len(z)==w
  if video is not None:z+=ambient[round(rate*video):round(rate*video)+w]*.17
  fade=min(len(z)//2,round(rate*.058))
  z[:fade]*=np.linspace(0,1,fade)
  z[-fade:]*=np.linspace(1,0,fade)
  y[start:stop]+=z
 at=0
 for frame,count,track,offset,video in use:
  begin=frame*hz
  if at<begin:
   if at==0:piece(at,begin,sources['luz'],12,.37)
   else:piece(at,begin,sources['lenta'],15.7,.30)
  at=begin+count*hz
  piece(begin,at,sources[track],offset,.59,video)
 if at<len(y):piece(at,len(y),sources['lenta'],16.7,.32)
 y[:rate//2]*=np.linspace(0,1,rate//2)
 y[-2*rate:]*=np.linspace(1,0,2*rate)
 wavfile.write(out/'demo.wav',rate,(y*31000).astype('int16'))

def drawbars():
 global scenes,frames,timing
 scenes,frames,timing=json.loads((out/'timings.json').read_text())
 with Session(W,900) as b:
  bar=b.b.new_page();bar.set_viewport_size(dict(width=W,height=92))
  ff=base64.b64encode((root/'assets'/'inter.woff2').read_bytes()).decode()
  bar.set_content('''<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Inter;src:url(data:font/woff2;base64,'''+ff+''');font-weight:100 900}*{box-sizing:border-box}body{background:linear-gradient(105deg,#211e2f,#191922 62%);color:#fff;font-family:Inter;margin:0;}section{height:92px;display:flex;align-items:center;padding:0 48px;border-top:2px solid #38334a;gap:23px}b{display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:660;width:44px;height:44px;background:linear-gradient(120deg,#8756f7,#7040ea);color:#fff;border-radius:13px}strong{color:#c5afff;letter-spacing:.1px;font-size:22px;font-weight:650;margin-right:6px}span{font-size:21px;letter-spacing:-.3px;border-left:1px solid #524b65;padding-left:29px;font-weight:500}i{background:#4c4459;width:27px;height:5px;border-radius:8px}div{margin-left:auto;display:flex;gap:6px}.on{background:#b599ff}.on:nth-child(3){background:#d59aff}.on:nth-child(4){background:#ed94c3}.on:nth-child(5){background:#ffad90}</style><section></section>''')
  for (n,label,txt),(name,t) in zip(scenes,timing):
   bar.locator('section').evaluate('(s,v)=>s.innerHTML=v',f'<b>0{n}</b><strong>{label}</strong><span>{txt}</span><div>'+''.join('<i class="on"></i>' if k<n else '<i></i>' for k in range(5))+'</div>')
   bar.evaluate('document.fonts.ready')
   assert bar.locator('span').bounding_box()['height']<40,txt
   bar.screenshot(path=str(out/name))
  bar.close()
 for file,arr in [('browser.txt',frames),('captions.txt',timing)]:
  (out/file).write_text(''.join(f"file '{name}'\nduration {count/25:.2f}\n" for name,count in arr)+f"file '{arr[-1][0]}'\n")
 dur=sum(i[1] for i in timing)/25
 sp.run(['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',str(out/'browser.txt'),'-f','concat','-safe','0','-i',str(out/'captions.txt'),'-i',str(out/'demo.wav'),'-filter_complex','[0:v]fps=25,format=yuv444p,setsar=1[x];[1:v]fps=25,format=yuv444p,setsar=1[y];[x][y]vstack[v];[2:a]volume=1.1[a]','-map','[v]','-map','[a]','-t',str(dur),'-c:v','libx264','-threads','3','-pix_fmt','yuv420p','-preset','fast','-crf','17','-c:a','aac','-b:a','160k','-movflags','+faststart','-metadata','title=Pulso · Uma música em três redes em cinco toques','dist/Pulso-demo.mp4'],check=True)
if __name__=='__main__':
 if not sys.argv[1:]:record()
 soundtrack()
 drawbars()
