/* As ações desta aplicação só alteram a simulação local. */
function commitDraft(notify=true){
 const id=draft.savedId&&db.jobs.some(j=>j.id===draft.savedId&&j.status==='draft')?draft.savedId:uid();
 draft.savedId=id;db.jobs=db.jobs.filter(j=>j.id!==id);
 db.jobs.unshift({id,status:'draft',created:Date.now(),data:clone(draft)});
 dirty=false;
 const persistent=save();
 if(notify)note(persistent?'Rascunho salvo na Agenda.':'Rascunho na agenda desta sessão.');
 return id;
}
function reviewOK(){
 if(modal!=='review'||!refreshReview(true))return;
 const d=draft;
 Object.assign(d,reviewTiming());
 const job={id:uid(),status:'scheduled',created:Date.now(),data:clone(d),audience:modalData.audience,
 event:$('#event')?.value||'ok',eventNet:$('#event-net')?.value||d.nets[0]};
 if(d.savedId){db.jobs=db.jobs.filter(j=>j.id!==d.savedId||j.status!=='draft');delete job.data.savedId}
 delete d.savedId;
 db.jobs.unshift(job);dirty=false;
 if(d.now)simulateJob(job);
 save();
 clearAgenda();resetEdits();showTab('agenda');
 if(d.now)showCompletion(job);else showDialog('scheduled',{job});
}
function updateSong(t,{start,review=false}={}){
 if(!t)return;
 if(t.duration<draft.clip.duration)return note('Escolha um áudio com pelo menos '+num(draft.clip.duration)+' s.');
 if(!elig({...draft,track:t}))return restrictionDialog(t);
 const changed=draft.track.id!==t.id;
 const next=clamp(start??(changed?t.start:draft.start),0,maxStart({...draft,track:t}));
 const adjusted=changed||next!==draft.start;
 if(adjusted){
  draft.track=t;draft.start=next;dirty=true;
  if(!currentAnchor(draft))delete draft.anchor;
  save();
 }
 const previousReview=modalData.returnReview||modalData.back?.returnReview;
 const fromLibrary=tab==='sounds';
 showTab('studio',fromLibrary);
 if((review||previousReview)&&!valid({...draft,now:true})){showDialog('review',previousReview||{});return}
 if(adjusted){
  const count=draft.nets.length;
  note(t.title+(count?' · '+(count===1?'1 rede':count+' redes'):'')+' · '+rangeLabel(draft),'undo');
 }
 $('[data-action=choose-song]')?.focus({preventScroll:true});
}
function updateClip(c){
 if(!c)return;
 if(c.duration>draft.track.duration)return note("Seu áudio é mais curto que este corte. Escolha uma música mais longa primeiro.");
 const defaultText=CLIPS.some(a=>a.caption===draft.caption);
 if(defaultText)draft.caption=c.caption||'';
 draft.clip=c;if(defaultText)draft.captions={};
 draft.start=Math.min(maxStart(draft),draft.start);
 dirty=true;save();showTab('studio',false);
 if(c.rawDuration>30)note('Selecione até 30 segundos em Editar vídeo.');
}
async function importMedia(file,isAudio){
 if(!file)return;
 const previous=modalData;
 try{
  const info=await uploadProbe(file,isAudio);
  if(previous!==modalData)return;
  if(!isAudio){updateClip(info);return}
  if(info.duration<draft.clip.duration)throw Error('Escolha um áudio com pelo menos '+num(draft.clip.duration)+' segundos.');
  showDialog('local-song',{file:info,back:pickSnapshot()});readPeaks(file,info.id,info.duration);
 }catch(e){note(e.message)}
}
function customOK(){
 const name=$('#local-title').value.trim();
 if(!name){$('#modal-error').textContent='Dê um título à referência.';return}
 const file=modalData.file;
 const t={...file,title:name,artist:$('#local-artist').value.trim()||'Áudio local',code:'LOCAL-'+file.id.split('-')[1].slice(0,5).toUpperCase(),style:'Importada',art:221,start:0,bpm:0,
 commercial:$('#local-rights').checked,tag:'Local'};
 customSongs.unshift(t);updateSong(t);
}
function exactOK(){
 const val=$('#exact').valueAsNumber;
 if(!Number.isFinite(val)||val<0||val>maxStart(draft)){$('#modal-error').textContent='Informe um início entre 0 e '+num(maxStart(draft))+' s.';return}
 setStart(val);dismiss();save();
}
function timeOK(){
 const date=$('#new-date').value,time=$('#new-time').value;
 if(!modalData.now&&(!date||!time||!Number.isFinite(when(date,time))||when(date,time)<=Date.now())){$('#modal-error').textContent='Escolha uma data e hora futuras em Brasília.';return}
 if(modalData.job){reschedule(modalData.job,date,time);return}
 draft.now=modalData.now;
 if(!draft.now){draft.date=date;draft.time=time}
 dirty=true;save();dismiss();$('.time-btn span').textContent=timeLabel(draft);refreshStudio();
}
function insertText(txt){
 const cap=$('#caption');cap.focus({preventScroll:true});
 const {selectionStart:left,selectionEnd:right}=cap;
 if((draft.caption.length+txt.length-right+left)>MAX_TEXT)return note('A legenda já atingiu o limite.');
 cap.setRangeText(txt,left,right,'end');cap.dispatchEvent(new Event('input'));
}
function launchJob(job){
 if(!job)return;
 if(dirty&&draft.savedId!==job.id){showDialog('load-job',{job});return}
 loadJob(job);
}
function loadJob(job){
 draft=clone(job.data);draft.active=draft.active||draft.nets[0]||'tk';
 if(job.status==='draft')draft.savedId=job.id;else{delete draft.savedId;Object.assign(draft,suggest());draft.now=false}
 if(!draft.now&&when(draft.date,draft.time)<Date.now())Object.assign(draft,suggest());
 dirty=job.status!=='draft';resetEdits();save();showTab('studio');
 if(missingFile(draft))note('Selecione novamente os arquivos locais para continuar.');
}
function manualOK(){
 const {job,net:n}=modalData;
 const r=job.results[n];if(!['missing','manual','check'].includes(r.kind))return;
 r.kind=r.kind==='missing'?'ok':'done';r.actual=r.expected;
 r.receipt=r.receipt||'APP-'+NETWORKS[n].id+'-'+job.id.slice(0,5).toUpperCase();
 save(false);agenda();showDialog('details',{job});
}
async function expandPlayer(){
 const el=$('.preview-shell');
 if(!el)return;
 const exit=document.fullscreenElement||el.classList.contains('big');
 if(document.fullscreenElement){await document.exitFullscreen()}
 else if(exit)el.classList.remove('big');
 else{try{if(!el.requestFullscreen)throw Error();await el.requestFullscreen()}catch{el.classList.add('big')}}
 changeFullscreen();
}
function changeFullscreen(){
 const big=!!document.fullscreenElement||$('.preview-shell')?.classList.contains('big');
 if($('#expand')){$('#expand').innerHTML=icon(big?'minimize':'maximize',16);labelButton($('#expand'),big?'Reduzir vídeo':'Ampliar vídeo')}
}
async function clickAction(el){
 const a=el.dataset.action,id=el.dataset.id,d=draft,job=db.jobs.find(j=>j.id===id)||modalData.job;
 if(Object.hasOwn(proActions,a))return proActions[a](id,el,job);
 if(['choose-song','choose-video','usage','links','profile','help','credits','time','precise','reset','emoji'].includes(a)){
  if(document.fullscreenElement)await document.exitFullscreen();
  $('.preview-shell.big')?.classList.remove('big');changeFullscreen();
  return showDialog(a);
 }
 switch(a){
  case 'nav':if(id==='agenda')clearAgenda();showTab(id);break;
  case 'go-studio':showTab('studio');break;
  case 'new':if(dirty)commitDraft(false);draft=fresh(d.profile);draft.nets=ALL.filter(n=>connected(draft,n));draft.active=draft.nets[0]||'tk';dirty=false;resetEdits();save();showTab('studio');break;
  case 'close':leaveSheet();break;
  case 'toggle':togglePlay();break;
  case 'mute':muted=!muted;setVolume(player);break;
  case 'expand':expandPlayer();break;
  case 'toggle-net':
   if(!d.nets.includes(id)&&!connected(d,id)){openConnections(id);break}
   d.nets=ALL.filter(n=>n===id?!d.nets.includes(id):d.nets.includes(n));
   if(!d.nets.includes(d.active)&&d.nets.length)d.active=d.nets[0];
   dirty=true;save();refreshStudio();$('[data-action="toggle-net"][data-id="'+id+'"]').focus({preventScroll:true});break;
  case 'preview':
   d.active=id;save(false);$('#social-preview').innerHTML=socialPreview(d);$$('.view-nets button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
   break;
  case 'set-profile':{const usedAll=d.nets.length===ALL.filter(n=>connected(d,n)).length;d.profile=PROFILES.find(p=>p.id===id);d.nets=(usedAll?ALL:d.nets).filter(n=>connected(d,n));if(!d.nets.includes(d.active))d.active=d.nets[0]||'tk';}dirty=true;save();showTab('studio');break;
  case 'set-usage':d.usage=id;dirty=true;save();showTab('studio',false);break;
  case 'sound-page':
   if(modal==='viewer'){
    const {net,trial,track,fromList}=modalData;
    showDialog('sound-page',trial?{...songContext(),net,track,fromList}:{net,job,viewer:true});break
   }
   if(document.fullscreenElement)await document.exitFullscreen();
   $('.preview-shell.big')?.classList.remove('big');changeFullscreen();showDialog('sound-page',{net:id||d.active});break;
  case 'upload-video':$('#videofile').click();break;
  case 'upload-song':$('#audiofile').click();break;
  case 'pick-video':updateClip(CLIPS.find(c=>c.id===id));break;
  case 'filter-library':
   modalData.filter=id;renderSongs(true);break;
  case 'star':starPick(id);break;
  case 'listen':if(modal==='choose-song')sampleSong(id);else audition(getSong(id),el);break;
  case 'set-song':updateSong(getSong(id),{start:modal==='choose-song'?modalData.starts[id]:undefined});break;
  case 'local-ok':customOK();break;
  case 'nudge':setStart(d.start+Number(id)*.1);save();break;
  case 'exact-ok':exactOK();break;
  case 'emoji-pick':dismiss();insertText(id);break;
  case 'at':case 'hash':{
   const cap=$('#caption'),before=cap.value.slice(0,cap.selectionStart);
   insertText((before&&!/\s$/.test(before)?' ':'')+(a==='at'?'@':'#'));break;
  }
  case 'timing':modalData.now=id==='now';$('#time-data').hidden=modalData.now;$$('[data-action="timing"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));$('#modal-error').textContent='';break;
  case 'quick-date':$('#new-date').value=plusDate(Number(id));break;
  case 'time-ok':timeOK();break;
  case 'draft':commitDraft();break;
  case 'review':{
   const msg=valid({...d,now:true});
   if(msg){if(msg.includes('horário'))showDialog('time');else if(!elig(d))showDialog('links');else note(msg);return}
   showDialog(a);break;
  }
  case 'audience':modalData.audience=id;refreshReview();break;
  case 'commit':reviewOK();break;
  case 'simulate':if(job&&job.status==='scheduled'){simulateJob(job);save(false);clearAgenda();showTab('agenda',false);showCompletion(job)}break;
  case 'filter-job':modeFilter=id;agenda();break;
  case 'details':showDialog('details',{job});break;
  case 'open-sound':showDialog('sound-page',{job,net:id});break;
  case 'manual':showDialog('manual',{job,net:id});break;
  case 'manual-ok':manualOK();break;
  case 'back-receipt':showDialog('details',{job});break;
  case 'load-job':launchJob(job);break;
  case 'load-ok':commitDraft(false);loadJob(job);break;
  case 'delete-job':case 'cancel-job':showDialog(a,{job});break;
  case 'delete-ok':case 'cancel-ok':
   if(a==='cancel-ok'&&job.status==='scheduled')job.status='cancelled';
   if(a==='delete-ok'){db.jobs=db.jobs.filter(x=>x.id!==job.id);if(d.savedId===job.id)delete d.savedId}
   save(false);showTab('agenda',false);note(a==='delete-ok'?'Registro excluído.':'Agendamento cancelado.');break;
  case 'reset-plan':db.plan=clone(defaults);save(false);impact();break;
  case 'reset-ok':
   stopDiscovery();stopLibrary();destroyPlayer();
   try{localStorage.removeItem(KEY)}catch{}
   tempData.forEach(x=>{if(x.startsWith('blob:'))URL.revokeObjectURL(x)});tempData.clear();customSongs.length=0;
   db=getModel();draft=db.draft;muted=false;clearAgenda();dirty=false;resetEdits();forecastMonth=12;resetDiscover();showTab('studio');note('Exemplo restaurado.');break;
  case 'scroll-preview':$('.preview-col')?.scrollIntoView({behavior:'smooth',block:'center'});break;
  case 'scroll-editor':$('.edit-col')?.scrollIntoView({behavior:'smooth',block:'start'});break;
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-action]');
 if(el&&!el.disabled)clickAction(el);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('.preview-shell.big'))expandPlayer();
 if(composerKeys(e))return;
 if(e.code==='Space'&&!e.repeat&&!sheet.open&&tab==='studio'&&!e.target.closest('input,textarea,button,select,summary')){
  e.preventDefault();togglePlay();
 }
});
sheet.addEventListener('cancel',e=>{e.preventDefault();leaveSheet()});
sheet.addEventListener('click',e=>{if(e.target===sheet)leaveSheet()});
for(const [id,isAudio] of [['#videofile',false],['#audiofile',true]]){
 $(id).onchange=e=>{const f=e.target.files[0];e.target.value='';importMedia(f,isAudio)};
}
document.addEventListener('fullscreenchange',changeFullscreen);
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopPlay();stopLibrary();pauseExtraMedia()}});
window.addEventListener('pagehide',()=>{if(player)stopPlay();stopLibrary();pauseExtraMedia();save(false)});
resetEdits();
readNavHash();
