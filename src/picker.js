/* Uma escolha para todos os destinos. A prévia só grava mudanças ao aplicar a faixa. */
const netCount=d=>d.nets.length===1?'1 rede':d.nets.length+' redes';
const platformName=n=>({tk:'TikTok',ig:'Instagram Reels',yt:'YouTube Shorts'})[n];
const targetLabel=d=>d.nets.length===1?'no '+networkLabel(d.nets[0]):d.nets.length?'nas '+netCount(d):'no vídeo';
const fitsClip=t=>t.duration>=draft.clip.duration;
const fitsUsage=t=>elig({...draft,track:t});
const tooShort=t=>'Áudio de '+num(t.duration)+' s para um vídeo de '+num(draft.clip.duration)+' s.';
const isHot=t=>ALL.some(n=>chartEntry(t,n)[1]>=30);
function searchMatches(t,query){
 const clean=normalize(query);
 if(!clean)return true;
 const ref=parseReference(query);
 if(ref?.net)return ref.track?.id===t.id;
 const fields=normalize([t.title,t.artist,t.style,t.tag,t.bpm||'',t.id==='luz'?'original':'',t.id==='lenta'?'lenta slow':'',...ALL.map(n=>apiID({track:t},n))].join(' '));
 return clean.replace(/(\d)\s*bpm\b/g,'$1').split(/\s+/).every(word=>fields.includes(word));
}
function restrictionDialog(t){
 dialogUI('Faixa para uso pessoal',`<div class="now-playing">${trackInfo(t)}</div>
 <p class="lead">Este vídeo está marcado como promocional. Escolha uma música liberada para esse uso na simulação.</p>`,
 closeButton('Voltar')+button('commercial-picks','Ver músicas liberadas','music-2'),'small');
}
function pickSnapshot(){
 if(modal!=='choose-song')return null;
 const data=modalData;
 return {returnReview:data.returnReview,filter:data.filter,query:$('#song-q').value,starts:data.starts,track:data.sample.track,scroll:$('#song-list').scrollTop,at:postPlayer?elapsed(postPlayer.v,draft.clip):0};
}
function libraryDialog(data){
 const t=data.track||draft.track;
 data.filter??=draft.usage==='promo'?'cml':'all';
 data.starts??={[draft.track.id]:draft.start};
 data.sample={...draft,track:t,start:data.starts[t.id]??referenceStart(t,draft)};
 data.picking=true;
 const d=data.sample,video=clipURL(d.clip);
 const title=`<span>Escolher música</span><span class="picker-target">${netList(d)}${d.nets.length===1?'1 rede':d.nets.length?'Uma faixa para as '+netCount(d):'Sem redes selecionadas'}</span>`;
 dialogUI(title,`<div class="pick-options">
  <div class="pick-search"><label class="search-field">${icon('search',18)}<input type="search" placeholder="Música, artista ou link" id="song-q" maxlength="1024" autocapitalize="off" autocomplete="off" enterkeyhint="search" aria-label="Buscar por música, artista, BPM ou link" value="${esc(data.query||'')}"></label>
  <button class="secondary compact" data-action="reference" ${attr('Encontrar por link ou testar um exemplo')}>${icon('link-2',17)}<span>Pelo link</span></button></div>
  <div class="filters" id="library-tabs" role="group" aria-label="Filtrar músicas">${[['all','Todas'],['hot','Em alta'],['starred','Favoritas'],['cml','Comerciais']].map(([k,label])=>`<button data-action="filter-library" data-id="${k}">${k==='starred'?icon('heart',14):k==='hot'?icon('flame',14):''}${label}</button>`).join('')}</div>
  <div class="pick-hint" id="pick-hint" role="status"></div>
  <div class="songs" id="song-list" role="group" aria-label="Resultados da busca"></div>
  <div class="pick-resources">${button('upload-song','Importar áudio','upload','text-action')}${button('explore-picks','Explorar sons','arrow-up-right','text-action')}</div>
 </div>
 <aside class="pick-preview" aria-label="Prévia no vídeo">
  <div class="try-frame viewer-phone">
   <div id="try-scene"></div>
   <div class="phone">${video?`<video id="post-video" preload="auto" playsinline poster="${poster(d.clip)}" src="${video}" style="object-position:${framing(d.clip)}"></video>
    <button data-action="post-play" class="play-area" aria-label="Reproduzir vídeo">${icon('circle-play',34)}</button>`:icon('file-video',25)}</div>
   <div class="viewer-transport" ${video?'':'hidden'}>
    ${iconButton('post-play','play','Reproduzir vídeo')}
    <span id="post-elapsed">00:00</span>
    <input id="post-slider" class="range seek" type="range" aria-label="Posição no vídeo" min="0" max="${d.clip.duration}" step=".01" value="0" style="--pc:0%">
    <span>${stamp(d.clip.duration)}</span>${iconButton('post-mute','volume-2','Silenciar')}
   </div>
  </div>
  <div class="pick-details">
   <button type="button" data-action="sample-size" class="sample-size square" aria-expanded="false" ${attr('Ampliar prévia do vídeo')} ${video?'':'hidden'}>${icon('maximize',16)}</button>
   <div id="sample-info" aria-live="polite"></div>
   <div class="sample-cue"><span>${icon('move-horizontal',15)} Arraste o trecho</span><output for="sample-start" id="sample-time"></output></div>
   <div id="sample-wave"><div class="sample-bars" aria-hidden="true"></div>
    <div id="sample-window" aria-hidden="true"><i></i></div>
    <input id="sample-start" type="range" aria-label="Início do trecho de música na prévia" min="0" step=".1" max="${maxStart(d)}" value="${d.start}">
   </div>
  </div>
  <div class="pick-end"><div class="pick-warning" role="status"></div><button class="secondary sample-back" data-action="sample-size">${icon('arrow-left',16)} Músicas</button><button class="primary" data-action="pick-review"></button></div>
 </aside>`,'','picker');
 const input=$('#song-q'),list=$('#song-list');
 input.oninput=()=>renderSongs(true);
 input.addEventListener('focus',()=>sheet.classList.add('searching'));
 input.addEventListener('blur',()=>sheet.classList.remove('searching'));
 input.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==='Escape'&&input.value){e.preventDefault();e.stopPropagation();input.value='';renderSongs(true);return}
  if(e.key==='Enter'||e.key==='ArrowDown'){
   e.preventDefault();
   const first=$('.song-select:not(:disabled)',list);
   if(first){first.focus();if(e.key==='Enter')first.click()}
   else if(e.key==='Enter')$('[data-action=inspect-link]',list)?.click();
  }
 };
 list.onkeydown=e=>{
  if(!['ArrowDown','ArrowUp'].includes(e.key)||!e.target.closest('.song-row'))return;
  const items=$$('.song-select:not(:disabled)',list),i=items.indexOf($('.song-select',e.target.closest('.song-row')));
  e.preventDefault();
  if(i===0&&e.key==='ArrowUp')input.focus();
  else items[clamp(i+(e.key==='ArrowDown'?1:-1),0,items.length-1)]?.focus();
 };
 $('#sample-start').oninput=e=>{
  const value=clamp(+e.target.value,0,maxStart(d));
  d.start=value;data.starts[d.track.id]=value;
  drawPreviewRange();postPlayer?.realign();syncPicker();
  const row=$('.song-row[data-song="'+d.track.id+'"]');
  if(d.track.id===draft.track.id&&row&&row.classList.contains('selected')!==(draft.start===value))renderSongs();
 };
 renderSongs();
 drawSample();
 if(video&&trackURL(t))attachViewerPlayer(d,{picking:true,at:data.at??(player&&!player.finished?elapsed(player.v,d.clip):0),play:!!data.play});
 else if(video&&allSongs().length){
  // Um arquivo local pode ter expirado entre duas sessões.
  const alternate=allSongs().find(t=>fitsClip(t)&&fitsUsage(t));
  if(alternate){d.track=alternate;d.start=referenceStart(alternate,d);drawSample();attachViewerPlayer(d,{picking:true,at:0,play:false})}
 }
 list.scrollTop=data.scroll||0;
 if(data.play)$('.song-row.auditioning')?.scrollIntoView({block:'nearest'});
 if(window.visualViewport&&matchMedia('(pointer:coarse)').matches){
  const v=window.visualViewport;
  const bounds=()=>{
   const keyboard=innerHeight-v.height>128&&v.scale===1;
   sheet.classList.toggle('soft-keyboard',keyboard);
   if(keyboard){
    sheet.style.setProperty('--visible',v.height+'px');
    sheet.style.setProperty('--keyboard-inset',Math.max(0,innerHeight-v.height-v.offsetTop)+'px');
   }
  };
  const previous=releaseCurrent;
  releaseCurrent=()=>{v.removeEventListener('resize',bounds);v.removeEventListener('scroll',bounds);sheet.style.removeProperty('--visible');sheet.style.removeProperty('--keyboard-inset');previous()};
  v.addEventListener('resize',bounds);v.addEventListener('scroll',bounds);bounds();
 }
 if(matchMedia('(pointer:fine) and (min-width:760px)').matches&&!data.play)input.focus({preventScroll:true});
}
function renderSongs(resetScroll=false){
 const input=$('#song-q').value.trim(),r=parseReference(input),filter=modalData.filter;
 const ref=!!r?.net||/^(https?:\/\/|#som\/)/i.test(input);
 $$('#library-tabs button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.id===filter&&!ref)));
 const rows=allSongs().filter(t=>ref?r?.track===t:searchMatches(t,input)&&
   (filter==='all'||(filter==='hot'&&isHot(t))||(filter==='starred'&&db.stars.includes(t.id))||(filter==='cml'&&t.commercial)));
 const hint=$('#pick-hint');
 hint.innerHTML=ref?(r?.track?social(r.net,16)+' Gravação encontrada · '+NETWORKS[r.net].name:'Buscar por link'):
  icon('circle-play',15)+' Toque na faixa para ouvir com o vídeo';
 const list=$('#song-list');
 list.innerHTML=rows.map(t=>{
  const on=t.id===draft.track.id&&(modalData.starts[t.id]??draft.start)===draft.start,heart=db.stars.includes(t.id),short=!fitsClip(t),blocked=!fitsUsage(t),disabled=short||blocked;
  const action=short?'Curta':blocked?'Só pessoal':on?'Em uso':'Usar';
  const why=short?tooShort(t):blocked?'Apenas para uso pessoal':on?'Voltar ao editor com '+t.title:'Usar '+t.title+' '+targetLabel(draft);
  return `<div class="song-row ${on?'selected':''}" data-song="${t.id}" style="--tint:${toneFor(t)}">
    <button class="song-select" data-action="listen" data-id="${t.id}" ${short?'disabled':''} ${attr('Ouvir '+t.title+' no vídeo')}>
     <span class="song-audition" data-print="${seriesFor(t)[0]}" style="${printStyle(t)}">${icon('play',16,'solid')}</span>
     <span class="track-name"><b>${esc(t.title)}</b><span>${esc(t.artist)} ${t.bpm?'· '+t.bpm+' BPM':''}</span></span>
    </button>
    <button class="square" aria-pressed="${heart}" data-action="star" data-id="${t.id}" ${attr((heart?'Remover dos favoritos · ':'Favoritar · ')+t.title)}>${icon('heart',17,heart?'solid':'')}</button>
    <button class="use-pick" data-action="set-song" data-id="${t.id}" ${attr(why)} ${disabled?'disabled':''}>${disabled?icon('lock-keyhole',13):on?icon('check',14):''}${action}</button>
  </div>`
 }).join('')||`<div class="pick-empty">${icon(ref?'link-2':'search',22)}<b>${ref?r?.net?'Link sem música de exemplo':'Link não reconhecido':'Nenhuma faixa encontrada'}</b>
 <p>${ref?(r?.net?'Escolha a música da demo para testar esse link.':'Use um link do TikTok, Instagram ou YouTube.'):filter==='starred'&&!input?'Toque no coração de uma música para salvar aqui.':'Tente outro nome ou limpe os filtros.'}</p>
 ${ref&&r?.net?button('inspect-link','Escolher pelo link','link-2','soft compact'):button('clear-picks','Mostrar todas','rotate-ccw','soft compact')}</div>`;
 if(resetScroll)list.scrollTop=0;
 syncPicker();
}
function starPick(id){
 db.stars=db.stars.includes(id)?db.stars.filter(v=>v!==id):db.stars.concat([id]);
 save(false);
 const first=$('#song-list').scrollTop;
 renderSongs();
 $('#song-list').scrollTop=first;
 ($('[data-action=star][data-id="'+id+'"]')||$('#library-tabs [aria-pressed=true]'))?.focus({preventScroll:true});
}
function syncPicker(){
 if(modal!=='choose-song')return;
 const d=modalData.sample,t=d.track;
 const playing=!!postPlayer?.running;
 $$('.picker .song-row').forEach(row=>{
  const on=row.dataset.song===t.id,active=on&&playing;
  row.classList.toggle('auditioning',on);
  const b=$('.song-select',row),art=$('.song-audition',b);
  if(b.getAttribute('aria-pressed')===String(active))return;
  b.setAttribute('aria-pressed',String(active));art.classList.toggle('active',active);
  art.innerHTML=icon(active?'pause':'play',16,'solid');
  labelButton(b,(active?'Pausar ':'Ouvir ')+getSong(row.dataset.song).title+' no vídeo');
 });
 const changed=draft.track.id!==t.id||draft.start!==d.start;
 const error=!fitsUsage(t)?'Apenas para uso pessoal. Escolha uma faixa comercial.':
  !clipURL(d.clip)?'Selecione o vídeo novamente para ouvir a prévia.':
  !d.nets.length?'Escolha as redes no estúdio.':valid({...d,now:true});
 const b=$('[data-action=pick-review]');
 $('.pick-warning').textContent=error;
 const hiddenChoice=!$('.picker .song-row.auditioning')&&!sheet.classList.contains('watch-sample');
 const label=hiddenChoice?'Escolha uma música':changed?'Usar e revisar':modalData.returnReview?'Voltar à revisão':'Revisar publicação';
 b.disabled=!!error||hiddenChoice;
 b.innerHTML=label+(hiddenChoice?'':icon('arrow-right',17));
 labelButton(b,hiddenChoice?label:label+' · '+t.title+' '+targetLabel(d));
}
function drawSample(){
 const d=modalData.sample,t=d.track;
 const area=$('.pick-preview');
 area.style.cssText=printStyle(t);
 $('#sample-info').innerHTML=`<div class="preview-heading">${icon('clapperboard',15)} Prévia no vídeo</div>${trackInfo(t)}`;
 $('#try-scene').innerHTML=scene(t,'try-paint');
 $('.sample-bars').innerHTML=miniBars(t);
 const input=$('#sample-start');
 input.max=maxStart(d);input.disabled=!maxStart(d);
 input.value=d.start;
 drawPreviewRange();syncPicker();
}
function drawPreviewRange(){
 const d=modalData.sample,w=$('#sample-wave');
 w.style.setProperty('--begin',100*d.start/d.track.duration+'%');
 w.style.setProperty('--length',100*d.clip.duration/d.track.duration+'%');
 $('#sample-start').setAttribute('aria-valuetext',rangeLabel(d));
 $('#sample-time').textContent=rangeLabel(d);
}
function toggleSampleSize(){
 const full=sheet.classList.toggle('watch-sample');
 const btn=$('.sample-size');
 btn.setAttribute('aria-expanded',String(full));
 labelButton(btn,full?'Reduzir prévia':'Ampliar prévia do vídeo');
 btn.innerHTML=icon(full?'minimize':'maximize',16);
 syncPicker();btn.focus({preventScroll:true});
}
function sampleSong(id){
 const t=getSong(id),data=modalData,d=data.sample;
 if(!t||!fitsClip(t))return;
 if(!postPlayer)return note('Escolha o vídeo novamente para ouvir a prévia.');
 if(d.track.id===id){postPlayer.toggle();return}
 d.track=t;d.start=data.starts[t.id]??referenceStart(t,draft);
 drawSample();postPlayer.switchSource();
}
Object.assign(proActions,{
 'sample-size':toggleSampleSize,
 'pick-review':()=>updateSong(modalData.sample.track,{start:modalData.sample.start,review:true}),
 'commercial-picks':()=>showDialog('choose-song',{filter:'cml'}),
 'explore-picks':()=>{
  const {filter,query}=pickSnapshot();
  discover.filter=filter;discover.style='all';discover.query=query;
  showTab('sounds');
 },
 'clear-picks':()=>{modalData.filter='all';$('#song-q').value='';renderSongs(true)},
 'inspect-link':()=>showDialog('reference',{back:pickSnapshot(),input:$('#song-q').value})
});
