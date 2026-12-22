/* Resultados, conferência de gravações e visualização das cópias simuladas. */
function showCompletion(job){showDialog('details',{job,justFinished:true})}
function proofCard(job,n,i){
 const d=job.data,r=job.results?.[n],v=verdict(d,n);
 const [title,txt]=r?descriptionFor(job,n,r):[v.title,v.reason];
 const tone=stateTone(r?.kind||v.kind),matches=r&&r.actual===r.expected;
 const needsQuery=['manual','check','missing'].includes(r?.kind);
 const preview=r?.actual&&!receivedSong(job,n).unknown&&!missingFile(d);
 const native=!!r?.actual;
 return `<section class="proof-step" data-state="${tone}" style="--idx:${i}">
 <div class="spread"><div class="row"><strong>${social(n,19)}${NETWORKS[n].name}</strong></div>${badge(title,tone)}</div>
 ${!matches?`<p>${txt}</p>`:''}
 <div class="proof-bottom">
 ${native?`<button data-action="open-sound" data-id="${n}" class="proof-sound ${matches?'':'unexpected'}">${icon('music-2',15)}<span>${esc(receivedSong(job,n).title)}</span> ${icon('arrow-up-right',14)}</button>`:''}
 ${preview?button('view-post','Ver post','play','secondary compact',n):needsQuery?button('manual',r.kind==='missing'?'Consultar recibo':'Simular conferência','refresh-cw','soft compact',n):''}
 ${!r?`<code>${apiID(d,n)}</code>`:''}
 </div>
 ${r?`<details class="proof-info" ${!matches?'open':''}><summary>${icon('fingerprint',15)}${matches?'Conferir IDs':'Identificadores'}${icon('chevron-down',14)}</summary>
 <div class="proof-ids"><span>Esperado <b>${esc(r.expected)}</b></span><span>Recebido <b>${esc(r.actual||'—')}</b></span><span>Post <b>${esc(r.receipt||'Sem envio')}</b></span></div>
 </details>`:''}
 </section>`;
}
function receiptDialog(job){
 if(!job)return dismiss();
 const d=job.data,[label,tone]=jobStage(job),processed=job.status==='processed',scheduled=job.status==='scheduled';
 const total=Object.values(job.results||{}).filter(x=>['ok','done'].includes(x.kind)).length;
 const summary=processed?total+' de '+d.nets.length+(d.nets.length===1?' vínculo confirmado':' vínculos confirmados'):esc(d.clip.file);
 const subtitle=job.status==='draft'?'Rascunho':pretty(datesFor(job),true)+' · '+esc(timeFor(job));
 const arrived=processed&&modalData.justFinished;
 const info=`<div class="receipt-title"><div class="receipt-token ${tone}">${icon(processed?(tone==='good'?'check-check':'circle-alert'):scheduled?'calendar-check':'file-video',24)}</div><div><b>${summary}</b><small>${esc(d.profile.handle)} · ${subtitle}${job.audience?' · '+(job.audience==='public'?'Público':'Somente eu'):''}</small></div>${badge(label,tone)}</div>`;
 dialogUI(processed?'Resultado da simulação':'Detalhes da publicação',`${info}
 <div class="receipt-song print-band" style="${printStyle(d.track)}">${scene(d.track,'strip-scene')}${trackInfo(d.track)}<span class="receipt-duration">${rangeLabel(d)}</span></div>
 ${scheduled?`<div class="reschedule"><span>${icon('clock-3',15)}${timeLabel(d)} · Brasília</span>${button('reschedule','Reagendar','calendar-clock','text-action',job.id)}</div>`:''}
 ${missingFile(d)?hint('hard-drive','A prévia usava um arquivo local desta sessão. Importe o arquivo novamente no estúdio para usá-lo em outro corte.') :''}
 <div class="proof-list">${sortedNets(d).map((n,i)=>proofCard(job,n,i)).join('')||'<p>Escolha os destinos no estúdio.</p>'}</div>
 ${processed?`<div class="receipt-end"><p class="small-note">${total===d.nets.length?'Publicação simulada '+targetLabel(d)+'.':'Simulação sem envio real.'}</p>${button('download-proof','Recibo','download','muted-link',job.id)}</div>`:''}`,
 scheduled?button('cancel-job','Cancelar agendamento','','secondary',job.id)+button('simulate','Simular horário','fast-forward','primary',job.id):
 arrived?button('nav','Ver agenda','calendar-days','secondary','agenda')+button('new','Nova publicação','plus'):
 button('delete-job','Excluir','trash-2','secondary',job.id)+button('load-job',job.status==='draft'?'Editar rascunho':'Usar como modelo',job.status==='draft'?'pencil':'copy','primary',job.id),
 'delivery'+(modalData.justFinished?' reveal-steps':''));
}
function downloadProof(job){
 const d=job.data;
 const data=['PULSO  •  RECIBO DE SIMULAÇÃO','Nenhuma publicação real foi feita. IDs e perfis fictícios.','',
  'Conta   '+d.profile.handle,'Data   '+datesFor(job)+' '+timeFor(job)+' (Brasília)','Visibilidade   '+(job.audience==='public'?'Público':'Somente eu'),
  'Vídeo   '+d.clip.file+' · '+stamp(clipStart(d.clip),true)+' – '+stamp(clipStart(d.clip)+d.clip.duration,true),
  'Gravação   '+d.track.title+' · '+d.track.artist,'Trecho   '+rangeLabel(d),
  'Volume   Original '+d.org+'% · Música '+d.music+'%','',
  ...sortedNets(d).flatMap(n=>{
   const r=job.results[n];
   return [NETWORKS[n].name+'    '+descriptionFor(job,n,r)[0],'ID solicitado   '+r.expected,'ID recebido   '+(r.actual||'—'),'Post   '+(r.receipt||'Sem envio'),'Legenda   '+captionFor(d,n),'']
  })];
 const file=URL.createObjectURL(new Blob([data.join('\n')],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.download='Pulso-simulacao-'+job.id.slice(0,6)+'.txt';a.href=file;a.click();setTimeout(()=>URL.revokeObjectURL(file),1200);
}

let postPlayer=null;
function viewer(data){
 const {trial,job,net:n}=data;
 const d=clone(job?job.data:draft);d.active=n;
 const t=trial?data.track:receivedSong(job,n);
 d.start=referenceStart(t,d);d.track=t;
 if(missingFile(d)||t.unknown)return dismiss();
 const available=trial?ALL:sortedNets(d).filter(k=>job.results?.[k].actual&&!receivedSong(job,k).unknown);
 const other=t.id==='luz'?getSong('lenta'):t.id==='lenta'?getSong('luz'):null;
 const mismatch=job&&job.results[n].actual!==job.results[n].expected;
 const switchSong=trial&&other?`<div class="viewer-versions"><span>Comparar versões</span><div class="filters">${[getSong('luz'),getSong('lenta')].map(k=>`<button data-action="compare-track" data-id="${k.id}" aria-pressed="${k.id===t.id}">${k.id==='luz'?'Original':'Slowed'} · ${k.bpm} BPM</button>`).join('')}</div></div>`:'';
 const back=trial?button('trial-back','Voltar','arrow-left','secondary'):button('back-receipt','Voltar ao resultado','arrow-left','secondary');
 const end=trial?button('set-song','Usar no vídeo','check','primary',t.id):button('open-sound','Abrir som','music-2','primary',n);
 dialogUI(trial?'Testar no vídeo':'Post simulado',`<div class="viewer-wrap">
 <div class="viewer-phone">
  <div class="phone"><video id="post-video" playsinline preload="auto" poster="${poster(d.clip)}" src="${clipURL(d.clip)}" style="object-position:${framing(d.clip)}"></video>
  <div class="shade"></div><button data-action="post-play" class="play-area" aria-label="Reproduzir vídeo"></button>
  <div class="viewer-overlay">${socialPreview(d)}</div>
  <span class="post-network">${social(n,18)} ${NETWORKS[n].format}</span></div>
  <div class="viewer-transport">${iconButton('post-play','play','Reproduzir vídeo')}<span id="post-elapsed">00:00</span>
  <input class="range seek" aria-label="Posição no vídeo" id="post-slider" type="range" min="0" max="${d.clip.duration}" step=".01" value="0" style="--pc:0%"><span>${stamp(d.clip.duration)}</span>${iconButton('post-mute','volume-2','Silenciar')}</div>
 </div>
 <div class="viewer-info">
  ${songTabs('post-net',n,available)}
  ${!trial?`<div class="post-info">${portrait(d.profile)}<div><b>${esc(d.profile.handle)}</b><small>${pretty(datesFor(job),true)} · ${timeFor(job)}</small></div></div><div class="post-caption">${esc(captionFor(d,n)||'Sem legenda')}</div>`:''}
  <button class="viewer-track print-band" style="${printStyle(t)}" data-action="sound-page">${scene(t,'strip-scene')}${trackInfo(t)}${icon('arrow-up-right',17)}</button>
  ${switchSong}
  <div class="viewer-facts">${detail('Trecho',rangeLabel(d))}${detail('ID do som',esc(apiID(d,n)))}${detail('Volume','Vídeo '+d.org+'% · Música '+d.music+'%')}</div>
  ${hint(mismatch?'triangle-alert':'mouse-pointer-click',mismatch?'A publicação simulada está com outra versão. Compare o som com o pedido no resultado.':trial?'A prévia usa seu corte atual. A escolha só muda ao tocar em “Usar no vídeo”.':'Toque no nome da música ou no disco do vídeo para ver a gravação vinculada.',mismatch?'bad':'')}
 </div></div>`,back+end,'viewer');
 attachViewerPlayer(d,data);
}
function attachViewerPlayer(d,data){
 previewPoster($('#post-video'));
 const v=$('#post-video'),a=new Audio(trackURL(d.track)),slider=$('#post-slider'),el=$('.viewer-phone .phone'),btn=$('.viewer-transport [data-action=post-play]');
 const p=postPlayer={v,a,running:false,muted:!!data.muted,epoch:0};
 function volume(){
  const levels=[p.muted?0:d.org/100,p.muted||p.waiting?0:d.music/100];
  if(p.gains)p.gains.forEach((node,i)=>node.gain.value=levels[i]);
  else [v,a].forEach((m,i)=>{m.volume=levels[i];m.muted=!levels[i]});
  const b=$('[data-action=post-mute]');b.innerHTML=icon(p.muted?'volume-x':'volume-2',16);labelButton(b,p.muted?'Ativar som':'Silenciar');
 }
 function update(){
  const pos=p.finished?d.clip.duration:elapsed(v,d.clip);
  slider.value=pos;slider.style.setProperty('--pc',pos/d.clip.duration*100+'%');
  $('#post-elapsed').textContent=stamp(Math.floor(pos));
  if(data.picking)$('#sample-window')?.style.setProperty('--head',Math.min(pos/d.clip.duration,1)*100+'%');
 }
 function sync(force=false){
  const desired=d.start+elapsed(v,d.clip);
  if(force||Math.abs(desired-a.currentTime)>.11)a.currentTime=desired;
 }
 function ui(){
  el.classList.toggle('playing',p.running);
  btn.innerHTML=icon(p.running?'pause':'play',17,'solid');
  $$('[data-action=post-play]').forEach(b=>labelButton(b,p.running?'Pausar vídeo':'Reproduzir vídeo'));update();
  if(data.picking)syncPicker();
 }
 p.pause=(end=false)=>{
  if(postPlayer!==p)return;
  p.epoch++;cancelAnimationFrame(p.raf);p.running=false;v.pause();a.pause();p.finished=!!end;ui();
 };
 const tick=()=>{
  if(!p.running||postPlayer!==p)return;
  if(v.ended||elapsed(v,d.clip)>=d.clip.duration-.015){p.pause(true);return}
  if(v.readyState>=2&&!v.seeking&&!a.seeking)sync();update();p.raf=requestAnimationFrame(tick);
 };
 p.toggle=async()=>{
  if(p.running)return p.pause();
  routeMedia(p);mixer?.resume().catch(()=>{});
  if(p.finished||elapsed(v,d.clip)>=d.clip.duration-.04||v.currentTime<clipStart(d.clip))v.currentTime=clipStart(d.clip);
  p.finished=false;p.running=true;p.waiting=v.readyState<3;const token=++p.epoch;volume();sync(true);ui();
  try{
   await Promise.all([v.play(),a.play()]);
   if(postPlayer===p&&p.epoch===token){sync(true);tick()}
  }catch{
   if(postPlayer===p&&p.epoch===token){p.pause();note('Toque em reproduzir para ouvir a prévia.')}
  }
 };
 p.mute=()=>{p.muted=!p.muted;volume()};
 // A troca de música mantém o mesmo quadro e o mesmo player de vídeo.
 p.realign=()=>{sync(true);update()};
 p.switchSource=()=>{
  const atEnd=p.finished||elapsed(v,d.clip)>=d.clip.duration-.15;
  p.pause(atEnd);
  a.src=trackURL(d.track);a.currentTime=d.start+(atEnd?0:elapsed(v,d.clip));
  p.toggle();
 };
 v.onwaiting=()=>{if(p.running&&v.readyState<3){p.waiting=true;volume()}};
 v.onplaying=()=>{if(p.running){p.waiting=false;volume();sync(true);if(a.paused)a.play().catch(()=>{})}};
 v.onended=()=>{if(p.running)p.pause(true)};
 v.onseeked=()=>{sync(true);update()};
 slider.oninput=()=>{p.finished=false;v.currentTime=clipStart(d.clip)+Number(slider.value);sync(true);update()};
 if(data.at!==undefined||clipStart(d.clip))v.currentTime=clipStart(d.clip)+clamp(data.at||0,0,d.clip.duration);
 volume();ui();
 releaseCurrent=()=>{
  p.pause();postPlayer=null;v.onwaiting=v.onplaying=v.onseeked=v.onended=null;
  for(const node of p.nodes||[])node.disconnect();
  for(const media of [v,a]){media.removeAttribute('src');media.load()}
 };
 if(data.play!==false)p.toggle();
}
function swapViewer(options){
 const p=postPlayer,c=modalData.job?.data.clip||draft.clip;
 if(!p)return;
 showDialog('viewer',{...modalData,at:elapsed(p.v,c),play:p.running,muted:p.muted,...options});
}
Object.assign(proDialogs,{viewer});
Object.assign(proActions,{
 'view-post':(net,el,job)=>showDialog('viewer',{net,job}),
 'post-mute':()=>postPlayer?.mute(),'post-play':()=>postPlayer?.toggle(),
 'post-net':net=>swapViewer({net}),'compare-track':id=>swapViewer({track:getSong(id)}),
 'trial-back':()=>modalData.returnRef?leaveSheet():showDialog('sound-page',{track:modalData.track,net:modalData.net,fromList:modalData.fromList}),
 'download-proof':(id,el,job)=>downloadProof(job)
});

