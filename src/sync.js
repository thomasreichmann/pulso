/* Alinha um evento do vídeo a uma batida da gravação. */
const milliseconds=n=>Math.round(n*1000)/1000;
function currentAnchor(d){
 const a=d.anchor;
 if(!a||a.clip!==d.clip.id||a.track!==d.track.id||a.offset!==clipStart(d.clip)||a.duration!==d.clip.duration||Math.abs(a.hit-a.frame-d.start)>.002)return null;
 return a;
}
function updateAnchor(){
 const a=currentAnchor(draft),button=$('[data-action=align]');
 if(!button)return;
 button.classList.toggle('aligned',!!a);
 button.title=a?'Batida em '+stamp(a.frame,true)+' do vídeo':'Sincronizar uma batida com o vídeo';
 for(const [el,loc] of [[$('#wave'),a?.hit/draft.track.duration],[$('#film-band'),a?.frame/draft.clip.duration]]){
  if(!el)continue;
  const prev=$('.beat-mark',el);
  if(!a){prev?.remove();continue}
  const mark=prev||document.createElement('span');mark.className='beat-mark';
  mark.style.left=loc*100+'%';if(!prev)el.append(mark);
 }
}
function alignStart(){
 if(missingFile(draft))return note('Importe seus arquivos novamente para sincronizar.');
 const c=draft.clip,t=draft.track,p=player;
 const playhead=p&&!p.finished?elapsed(p.v,c):0;
 const saved=currentAnchor(draft);
 const suggestFrame=saved?.frame??(c.coverAt!=null?c.coverAt-clipStart(c):c.id==='skate'?4.3:Math.min(4,c.duration*.43));
 const frame=clamp(round1(playhead>.08?playhead:suggestFrame),0,c.duration);
 const state={c,t,frame,spare:maxStart(draft),beat:t.bpm?60/t.bpm:0,advanced:false};
 const hit=saved?.hit??(state.beat?32*state.beat:draft.start+frame);
 state.hit=closestHit(state,hit);
 showDialog('align',state);
}
function closestHit(s,next){
 const min=s.frame,max=min+s.spare;
 if(!s.beat||s.spare<s.beat)return milliseconds(clamp(round1(next),min,max));
 const first=Math.ceil((min-.00001)/s.beat),last=Math.floor((max+.00001)/s.beat);
 return milliseconds(clamp(Math.round(next/s.beat),first,last)*s.beat);
}
function alignDialog(s){
 const {c,t,frame}=s;
 const right=iconButton('beat-step','chevron-right',s.beat?'Próxima batida':'Avançar 0,1 s','1');
 const left=iconButton('beat-step','chevron-left',s.beat?'Batida anterior':'Voltar 0,1 s','-1');
 dialogUI('Sincronizar música',`<div class="sync-wrap" style="${printStyle(t)}">
  <div class="sync-scene"><video id="sync-video" preload="auto" playsinline poster="${poster(c)}" src="${clipURL(c)}" style="object-position:${framing(c)}"></video><i></i>
  <button data-action="hear-sync" class="darkglass">${icon('play',14,'solid')} Ouvir ajuste</button></div>
  <div class="sync-fields">
   <div class="spread"><b>Momento do vídeo</b><output id="frame-label"></output></div>
   <div class="align-strip" id="sync-strip"><div class="film-art"></div><i></i><input type="range" min="0" max="${c.duration}" step=".1" value="${frame}" id="align-frame" aria-label="Quadro do vídeo"></div>
   <div class="cut-units"><span>00:00</span><span>${stamp(c.duration,true)}</span></div>
   <div class="spread sync-music"><b>${s.beat?'Batida da música':'Momento da música'}</b><output id="beat-label"></output></div>
   <div class="align-strip" id="beat-strip"><div class="synced-song">${miniBars(t)}</div><div class="align-window"></div><i></i>
   <input type="range" min="0" max="${t.duration}" step=".01" id="align-hit" aria-label="Ponto de sincronização da música"></div>
   <div class="sync-adjust">${left}${right}<span class="spacer"></span>${s.beat?button('select-drop','Ir à virada','sparkles','text-action'):button('sync-origin','Restaurar','rotate-ccw','text-action') }</div>
   <div class="sync-identity">${trackInfo(t)}<div><span>Trecho</span><strong id="sync-range"></strong></div></div>
  </div>
 </div>
 ${hint('crosshair','Marque o instante do vídeo e o ponto da música que deve tocar ali. '+(s.beat?'A virada sugerida está no início do nono compasso.':'O áudio local permite ajuste manual.'))}
 <div id="modal-error" role="status" class="error"></div>`,closeButton()+button('apply-align','Aplicar sincronia','check'),'wide sync-sheet');
 const v=s.v=$('#sync-video'),a=s.a=new Audio(trackURL(t)),pick=$('#align-frame'),hit=$('#align-hit');
 previewPoster(v);
 s.epoch=0;fillStrip($('#sync-strip .film-art'),c);
 s.stop=(reset=true)=>{
  s.epoch++;s.running=false;v.pause();a.pause();cancelAnimationFrame(s.raf);
  if(modalData!==s)return;
  $('[data-action=hear-sync]').innerHTML=icon('play',14,'solid')+' Ouvir ajuste';
  $('.sync-scene').classList.remove('pulse');
  if(reset&&v.readyState>=1)v.currentTime=Math.min(clipStart(c)+s.frame,sourceSeconds(c)-.02);
 };
 const loaded=()=>{if(!s.running&&modalData===s)s.stop()};
 v.onloadedmetadata=loaded;if(v.readyState>=1)loaded();
 v.onended=()=>s.stop();
 v.onwaiting=()=>{if(s.running&&v.readyState<3){if(s.gains)s.gains[1].gain.value=0;else a.muted=true}};
 v.onplaying=()=>{
  if(!s.running)return;
  if(s.gains)s.gains[1].gain.value=draft.music/100;else a.muted=!draft.music;
  a.currentTime=s.start+elapsed(v,c);
 };
 pick.oninput=()=>{s.frame=+pick.value;s.hit=closestHit(s,s.hit);s.stop();paintSync(s)};
 hit.oninput=()=>setHit(+hit.value);
 hit.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();setHit(s.hit+(s.beat||.1)*(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1));
  }
 };
 releaseCurrent=()=>{
  s.stop(false);v.onloadedmetadata=v.onplaying=v.onended=v.onwaiting=null;
  for(const node of s.nodes||[])node.disconnect();
  for(const media of [v,a]){media.removeAttribute('src');media.load()}
 };
 paintSync(s);
}
function paintSync(s){
 s.start=clamp(milliseconds(s.hit-s.frame),0,s.spare);
 $('#frame-label').textContent=stamp(s.frame,true);$('#beat-label').textContent=stamp(s.hit,true);
 $('#align-hit').value=s.hit;
 $('#align-hit').setAttribute('aria-valuetext',stamp(s.hit,true));
 $('#align-frame').setAttribute('aria-valuetext',stamp(s.frame,true));
 $('#sync-strip').style.setProperty('--at',100*s.frame/s.c.duration+'%');
 $('#beat-strip').style.setProperty('--at',100*s.hit/s.t.duration+'%');
 $('.align-window').style.left=100*s.start/s.t.duration+'%';
 $('.align-window').style.width=100*s.c.duration/s.t.duration+'%';
 $('#sync-range').textContent=rangeLabel({start:s.start,clip:s.c});
 $$('[data-action=beat-step]').forEach(b=>b.disabled=Math.abs(closestHit(s,s.hit+(s.beat||.1)*Number(b.dataset.id))-s.hit)<.002);
 $('[data-action=select-drop]')?.toggleAttribute('disabled',32*s.beat<s.frame||32*s.beat>s.frame+s.spare);
}
function setHit(next){
 const s=modalData;s.stop();s.hit=closestHit(s,next);paintSync(s);
}
async function hearSync(){
 const s=modalData,{v,a,c}=s;
 if(s.running)return s.stop();
 s.running=true;routeMedia(s);mixer?.resume().catch(()=>{});
 const token=++s.epoch;
 if(s.gains){s.gains[0].gain.value=draft.org/100;s.gains[1].gain.value=0}
 else {v.volume=draft.org/100;a.volume=draft.music/100;a.muted=true}
 const before=clamp(s.frame-1.8,0,Math.max(c.duration-2,0)),end=Math.min(s.frame+1.8,c.duration);
 v.currentTime=clipStart(c)+before;a.currentTime=s.start+before;
 $('[data-action=hear-sync]').innerHTML=icon('pause',14,'solid')+' Pausar';
 const tick=()=>{
  if(!s.running||modalData!==s||s.epoch!==token)return;
  const at=elapsed(v,c);
  if(at>=end-.013||v.ended){s.stop();return}
  if(!a.seeking&&!v.seeking&&Math.abs(a.currentTime-at-s.start)>.11)a.currentTime=s.start+at;
  $('.sync-scene').classList.toggle('pulse',at>=s.frame-.018&&at<s.frame+.21);
  s.raf=requestAnimationFrame(tick);
 };
 try{await Promise.all([a.play(),v.play()]);tick()}
 catch{if(modalData===s&&s.epoch===token){s.stop();$('#modal-error').textContent='Espere o vídeo carregar e toque em ouvir.'}}
}
Object.assign(proDialogs,{align:alignDialog});
Object.assign(proActions,{
 align:alignStart,'hear-sync':hearSync,
 'beat-step':id=>setHit(modalData.hit+(modalData.beat||.1)*Number(id)),
 'select-drop':()=>setHit(modalData.beat*32),
 'sync-origin':()=>setHit(draft.start+modalData.frame),
 'apply-align':()=>{
  const {frame,hit,c,t,start}=modalData;
  draft.anchor={clip:c.id,track:t.id,offset:clipStart(c),duration:c.duration,hit,frame};
  dismiss();setStart(start,3);save();scrubVideo(frame);note('Ponto sincronizado em '+stamp(frame,true)+' do vídeo.');
 }
});

