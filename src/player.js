/* Leitura e sincronia local. Nenhum arquivo sai do navegador. */
let player=null, libraryAudio=null, mixer=null, muted=false;
/* O navegador pode esconder o pôster ao buscar o primeiro quadro de um corte. */
function previewPoster(video){
 if(!video.poster||video.readyState>=2)return;
 video.style.backgroundImage=`url("${video.poster}")`;
 video.style.backgroundSize='cover';
 video.style.backgroundPosition=video.style.objectPosition||'center';
 const ready=()=>{video.style.backgroundImage=''};
 video.addEventListener('loadeddata',ready,{once:true});
}
function destroyPlayer(){
 if(!player)return;
 const p=player;player=null;
 p.observer?.disconnect();cancelAnimationFrame(p.raf);
 p.v.pause();p.a.pause();
 p.nodes?.forEach(x=>x.disconnect());
 for(const m of [p.v,p.a]){m.removeAttribute('src');m.load()}
}
function setVolume(p){
 const orig=muted?0:draft.org/100,song=muted||p.waitingForVideo?0:draft.music/100;
 if(p.gains){p.gains[0].gain.value=orig;p.gains[1].gain.value=song}
 else{p.v.volume=orig;p.a.volume=song;p.v.muted=muted||!orig;p.a.muted=muted||!song}
 $('#mute').innerHTML=icon(muted?'volume-x':'volume-2',18);
 labelButton($('#mute'),muted?'Ativar som':'Silenciar prévia');
}
function routeMedia(p){
 if(p.mixed)return;
 p.mixed=true;
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return;
  if(!mixer)mixer=new Ctx();
  mixer.resume().catch(()=>{});
  const inn=[p.v,p.a].map(x=>mixer.createMediaElementSource(x));
  const gains=inn.map(()=>mixer.createGain());
  inn.forEach((a,i)=>{a.connect(gains[i]);gains[i].connect(mixer.destination)});
  p.gains=gains;p.nodes=[...inn,...gains];
  for(const a of [p.v,p.a]){a.muted=false;a.volume=1}
 }catch{}
}
function bindMixer(p){
 routeMedia(p);setVolume(p);
}
function labelButton(button,label){button.title=label;button.setAttribute('aria-label',label)}
function stopPlay(p=player,ended=false){
 if(!p||player!==p)return;
 p.running=false;p.waitingForVideo=false;p.epoch++;
 p.v.pause();p.a.pause();
 if(ended){p.finished=true;$('#seek').value=draft.clip.duration}
 cancelAnimationFrame(p.raf);
 $('#play').innerHTML=icon('play',19,'solid');labelButton($('#play'),'Reproduzir');labelButton($('#toggleClip'),'Reproduzir vídeo');
 document.getElementById('phone').classList.remove('playing');
 $('.music-glyph').innerHTML=icon('play',17,'solid');labelButton($('.track-play'),'Ouvir música com o vídeo');
 position(p);
}
function syncToVideo(p,force=false){
 const desired=draft.start+elapsed(p.v,draft.clip);
 if(force||Math.abs(p.a.currentTime-desired)>.108){
  try{p.a.currentTime=desired}catch{}
 }
}
async function togglePlay(){
 const p=player;
 if(!p||missingFile(draft))return note('Selecione os arquivos locais novamente.');
 if(p.running){stopPlay();return}
 if(p.failed){return showDialog('choose-video')}
 if(p.finished||elapsed(p.v,draft.clip)>=draft.clip.duration-.04||p.v.currentTime<clipStart(draft.clip)){p.v.currentTime=clipStart(draft.clip);p.finished=false}
 if(p.v.error||p.a.error){note('Este navegador não conseguiu ler o arquivo. Tente outro formato.');return}
 bindMixer(p);mixer?.resume().catch(()=>{});
 const current=++p.epoch;
 p.running=true;
 p.waitingForVideo=p.v.readyState<3;
 setVolume(p);
 syncToVideo(p,true);
 $('#play').innerHTML=icon('pause',19,'solid');labelButton($('#play'),'Pausar');labelButton($('#toggleClip'),'Pausar vídeo');
 $('#phone').classList.add('playing');
 $('.music-glyph').innerHTML=icon('pause',17,'solid');labelButton($('.track-play'),'Pausar prévia com música');
 const next=()=>{
  if(!p.running||p!==player||p.epoch!==current)return;
  if(p.v.ended||elapsed(p.v,draft.clip)>=draft.clip.duration-.011){endOfCut(p);return}
  if(p.v.readyState>=2&&!p.v.seeking&&!p.a.seeking)syncToVideo(p);
  position(p);p.raf=requestAnimationFrame(next);
 };
 try{
  await Promise.all([p.v.play(),p.a.play()]);
  if(player!==p||p.epoch!==current)return;
  syncToVideo(p,true);next();
 }catch(e){if(player===p&&current===p.epoch){stopPlay(p);note('Não foi possível reproduzir. Toque em reproduzir ou tente outro arquivo.')}}
}
function position(p=player){
 if(!p||p!==player)return;
 const t=p.finished?draft.clip.duration:elapsed(p.v,draft.clip);
 const frac=clamp(t/draft.clip.duration,0,1);
 $('#played').textContent=stamp(Math.floor(t));$('#seek').value=t;
 $('#seek').style.setProperty('--pc',frac*100+'%');
 $('#film-band')?.style.setProperty('--cursor',frac*100+'%');
 $('#selection i').style.left=frac*100+'%';
}
function paintWave(){
 const c=$('#bars');if(!c)return;
 const rect=c.getBoundingClientRect(),W=rect.width,H=rect.height;
 if(!W||!H)return;
 const dpi=Math.min(window.devicePixelRatio||1,2.5);
 c.width=W*dpi;c.height=H*dpi;
 const ctx=c.getContext('2d');ctx.scale(dpi,dpi);
 const samples=WAVES[draft.track.id]||WAVES.luz;
 const from=draft.start/draft.track.duration,to=(draft.start+draft.clip.duration)/draft.track.duration;
 const count=Math.max(28,Math.floor(W/4.15)),stride=W/count;
 if(db.snap&&draft.track.bpm){
  const gap=W*60/draft.track.bpm/draft.track.duration;
  for(let k=1;k*gap<W;++k){
   ctx.fillStyle=k%4?'#c8acff17':'#c8acff4a';ctx.fillRect(k*gap,0,1,H);
  }
 }
 const gradient=ctx.createLinearGradient(W*from,0,W*to,0);
 const [,,,,left,mid,right]=seriesFor(draft.track);
 gradient.addColorStop(0,left);gradient.addColorStop(.52,mid);gradient.addColorStop(1,right);
 const sy=H/2;ctx.lineWidth=Math.min(2.68,stride-1.18);ctx.lineCap='round';
 for(let i=0;i<count;i++){
  const f=(i+.5)/count,x=W*f;const idx=Math.floor(samples.length*f);
  const a=samples[idx]/100,b=samples[Math.max(0,idx-1)]/100;
  const h=clamp((a*.84+b*.16)**.82*(.95+.12*Math.sin(i*.47))*.89,.065,.9)*sy;
  ctx.beginPath();ctx.moveTo(x,sy-h);ctx.lineTo(x,sy+h);
  ctx.strokeStyle=f>=from&&f<=to?gradient:'#626277';ctx.stroke();
 }
}
function updateWave(){
 const v=$('#wave'),sel=$('#selection'),d=draft;
 if(!v)return;
 v.setAttribute('aria-valuenow',d.start);v.setAttribute('aria-valuetext',rangeLabel(d));
 sel.style.width=100*d.clip.duration/d.track.duration+'%';
 sel.style.left=d.start/d.track.duration*100+'%';
 $('#clip-range').textContent=rangeLabel(d);
 $$('[data-action="nudge"]').forEach(b=>b.disabled=Number(b.dataset.id)<0?d.start<=.0001:d.start>=maxStart(d)-.0001);
 paintWave();updateAnchor();
}
function setStart(val,precision=1){
 if(!Number.isFinite(val))return;
 draft.start=clamp(+(val.toFixed(precision)),0,maxStart(draft));
 updateWave();
 if(player){syncToVideo(player,true);position()}
 $('#link-badge').innerHTML=linkBadge(draft);dirty=true;
}
function initPlayer(){
 const v=$('#clip'),a=new Audio(),wave=$('#wave');
 previewPoster(v);
 const p=player={v,a,running:false,finished:false,epoch:0};
 const src=trackURL(draft.track);
 if(src){a.preload='auto';a.src=src}
 v.addEventListener('ended',()=>{if(v.ended)endOfCut(p)});
 v.addEventListener('error',()=>{if(player===p&&!missingFile(draft)){p.failed=true;note('Formato de vídeo incompatível. Tente um MP4 em H.264.')}});
 // Silenciar sem pausar preserva o play() de áudio ainda pendente na troca de vídeo.
 v.addEventListener('waiting',()=>{
  if(p!==player||!p.running||v.readyState>=3)return;
  p.waitingForVideo=true;setVolume(p);
 });
 v.addEventListener('playing',()=>{
  if(p!==player||!p.running)return;
  syncToVideo(p,true);
  p.waitingForVideo=false;setVolume(p);
  if(a.paused)a.play().catch(()=>{});
 });
 v.addEventListener('seeked',()=>{if(p===player)position(p)});
 $('#seek').oninput=e=>scrubVideo(Number(e.target.value));
 for(const el of $$('.volume')){
  el.oninput=()=>{draft[el.id]=Number(el.value);el.style.setProperty('--pc',el.value+'%');el.nextElementSibling.textContent=el.value+'%';setVolume(p);dirty=true};
  el.onchange=()=>save();
 }
 const cap=$('#caption');
 cap.oninput=()=>{
  draft.caption=cap.value;$('#text-count').textContent=cap.value.length+' / '+MAX_TEXT;
  $('.mock-caption').textContent=cap.value;dirty=true;save();
 };
 let drag=null;
 const dragTo=e=>{
  if(!drag)return;
  const {left,width}=wave.getBoundingClientRect();
  const secs=(e.clientX-left)/width*draft.track.duration-drag.offset;
  setStart(db.snap&&draft.track.bpm?beatPoint(secs):secs,db.snap?3:1);
 };
 wave.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  e.preventDefault();const r=wave.getBoundingClientRect();
  const pos=(e.clientX-r.left)/r.width*draft.track.duration;
  const hit=pos>=draft.start&&pos<=draft.start+draft.clip.duration;
  drag={offset:hit?pos-draft.start:draft.clip.duration/2};wave.setPointerCapture(e.pointerId);wave.classList.add('dragging');dragTo(e);
 };
 wave.onpointermove=dragTo;
 wave.onlostpointercapture=()=>{drag=null;wave.classList.remove('dragging');save()};
 wave.onkeydown=e=>{
  const dir=['ArrowLeft','ArrowDown'].includes(e.key)?-1:['ArrowRight','ArrowUp'].includes(e.key)?1:0;
  if(dir||e.key==='Home'||e.key==='End'){e.preventDefault();setStart(dir?draft.start+dir*(e.shiftKey?1:.1):e.key==='Home'?0:maxStart(draft));save()}
 };
 p.observer=new ResizeObserver(paintWave);p.observer.observe(wave);
 updateWave();setVolume(p);position(p);
}
function stopLibrary(){
 if(libraryAudio){libraryAudio.pause();libraryAudio.removeAttribute('src');libraryAudio=null}
 $$('.song-audition.active').forEach(b=>{b.classList.remove('active');b.innerHTML=icon('play',14,'solid');labelButton(b,'Ouvir prévia')});
}
function audition(track,b){
 const playing=b.classList.contains('active');stopLibrary();if(playing)return;
 const src=trackURL(track);if(!src)return note('Escolha o arquivo de áudio novamente.');
 const a=libraryAudio=new Audio(src);
 b.classList.add('active');b.innerHTML=icon('pause',14,'solid');labelButton(b,'Pausar prévia');
 a.volume=.68;a.currentTime=track.start||0;
 a.onended=stopLibrary;a.play().catch(()=>{if(libraryAudio===a){stopLibrary();note('Prévia de áudio indisponível.')}});
}
function uploadProbe(file,isAudio){
 return new Promise((res,rej)=>{
  if(!file||file.size>300*1024*1024||file.size<=0)return rej(Error('Escolha um arquivo de até 300 MB que tenha conteúdo.'));
  const url=URL.createObjectURL(file),m=document.createElement(isAudio?'audio':'video');m.muted=true;m.playsInline=true;m.preload='auto';
  let done=false;
  const expire=setTimeout(()=>failed('Não conseguimos abrir o arquivo. Tente outro formato.'),12000);
  function failed(s){
   if(done)return;done=true;clearTimeout(expire);URL.revokeObjectURL(url);m.removeAttribute('src');rej(Error(s));
  }
  m.onerror=()=>failed('Formato incompatível. Experimente '+(isAudio?'MP3 ou WAV.':'MP4 em H.264.'));
  m.onloadedmetadata=()=>{
   if(!Number.isFinite(m.duration)||m.duration<1||(!isAudio&&!m.videoWidth))return failed('A mídia precisa ter ao menos um segundo e duração reconhecível.');
   if(isAudio)success();else m.currentTime=Math.min(.43,m.duration*.3);
  };
  m.onseeked=()=>{if(!isAudio)success()};
  function success(){
   if(done)return;done=true;clearTimeout(expire);
   const id='file-'+uid(),seconds=Math.floor(m.duration*10)/10;
   if(!isAudio){
    const c=document.createElement('canvas');c.width=450;c.height=800;
    const factor=Math.max(c.width/m.videoWidth,c.height/m.videoHeight),w=m.videoWidth*factor,h=m.videoHeight*factor;
    c.getContext('2d').drawImage(m,(c.width-w)/2,(c.height-h)/2,w,h);
    tempData.set(id+'-poster',c.toDataURL('image/jpeg',.83));
   }
   tempData.set(id,url);m.removeAttribute('src');
   res({id,local:true,rawDuration:seconds,duration:Math.min(isAudio?120:30,seconds),file:file.name.slice(0,145)});
  }
  m.src=url;
 });
}
async function readPeaks(file,id,duration){
 try{
  if(file.size>25*1024*1024)return;
  const ctx=new (window.AudioContext||window.webkitAudioContext)();
  try{
   const buffer=await ctx.decodeAudioData(await file.arrayBuffer());
   const channel=buffer.getChannelData(0);const step=Math.floor(duration*buffer.sampleRate/576);
   const peaks=Array.from({length:576},(_,k)=>{
    let total=0;for(let i=0;i<step;i+=5)total+=channel[k*step+i]**2;
    return Math.sqrt(total/step);
   });
   const max=Math.max(.0001,...peaks);WAVES[id]=peaks.map(x=>Math.max(3,100*x/max));
   if(tab==='studio'&&draft.track.id===id)paintWave();
  }finally{ctx.close()}
 }catch{}
}
