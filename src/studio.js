const BRAND=`<svg width="39" height="39" viewBox="0 0 39 39" aria-hidden="true"><defs><linearGradient x1="18" x2="30" y1="34" y2="7" gradientUnits="userSpaceOnUse" id="pulse-gradient"><stop stop-color="#ae86ff"/><stop offset=".57" stop-color="#ef90cc"/><stop offset="1" stop-color="#ffb18c"/></linearGradient></defs><g fill="none" stroke-linecap="round" stroke-width="5.45"><path d="M3.9 23.2 7 14.2" stroke="#a08aff"/><path d="m9.9 30.6 8-23.1" stroke="#bb96ff"/><path d="M19 33.6 29.1 4.5" stroke="url(#pulse-gradient)"/><path d="m30.6 25.6 3.9-11.1" stroke="#ff9cae"/></g></svg>`;
const tickNote='M13 2h3.45c.16 2.96 1.81 4.76 4.77 5.03v3.38a9.02 9.02 0 0 1-4.77-1.57v6.82a6.57 6.57 0 1 1-6.56-6.58c.36 0 .69.03 1 .09v3.6a3.1 3.1 0 1 0 2.11 2.94Z';
const SOCIAL={
 tk:`<g transform="translate(-.45 -.34)"><path fill="#25f4ee" transform="translate(-.8 -.6)" d="${tickNote}"/><path fill="#fe2c55" transform="translate(1.1 .96)" d="${tickNote}"/><path fill="white" d="${tickNote}"/></g>`,
 ig:`<defs><radialGradient id="ig_$" cx=".18" cy="1.05" r="1.2"><stop stop-color="#ffde5e"/><stop offset=".27" stop-color="#ff7c32"/><stop offset=".54" stop-color="#fa2656"/><stop offset=".78" stop-color="#cb22a9"/><stop offset="1" stop-color="#7142ee"/></radialGradient></defs><rect width="22" height="22" x="1" y="1" rx="6.3" fill="url(#ig_$)"/><rect x="4.5" y="4.5" width="15" height="15" rx="4.5" fill="none" stroke="white" stroke-width="1.7"/><circle cx="12" cy="12" r="3.72" fill="none" stroke="white" stroke-width="1.66"/><circle cx="16.8" cy="7.24" r="1.03" fill="white"/>`,
 yt:`<path d="M12.7 1.1a5.35 5.35 0 0 1 5.1 9.4l-.6.34a5.35 5.35 0 0 1 .1 9.37l-6.2 3.05a5.35 5.35 0 0 1-5-9.45l.6-.33A5.35 5.35 0 0 1 6.64 4.2Z" fill="#ff1736"/><path fill="white" d="M10 8.45v7.3l6-3.7Z"/>`
};
let socialSerial=0;
function social(n,size=22){return `<svg aria-hidden="true" class="social" width="${size}" height="${size}" viewBox="0 0 24 24">${SOCIAL[n].replaceAll('_$','_'+(++socialSerial))}</svg>`}
const navs={studio:['Estúdio','clapperboard'],sounds:['Sons','audio-lines'],agenda:['Agenda','calendar-days'],impact:['Potencial','chart-no-axes-combined']};
function header(){
 document.title='Pulso · '+navs[tab][0];
 $('#top').innerHTML=`<header class="nav"><div class="shell nav-inner">
   <button class="brand" data-action="nav" data-id="studio" aria-label="Pulso, início">${BRAND}<span>Pulso</span></button>
   <nav aria-label="Principal">${Object.entries(navs).map(([k,[title,i]])=>`<button data-action="nav" data-id="${k}" ${tab===k?'aria-current="page"':''}>${icon(i,18)}${title}${k==='agenda'&&db.jobs.some(j=>j.status==='scheduled')?'<em class="signal"></em>':''}</button>`).join('')}</nav>
   <div class="nav-end">
     <button class="demo-pill" data-action="help" title="Conheça a simulação">${icon('flask-conical',15)} <span>Modo demo</span></button>
     <span class="sep"></span>
     <button class="account" data-action="profile" ${attr('Perfil e preferências de '+draft.profile.name)}><span class="profile-circle ${ALL.some(n=>connected(draft,n))?'':'no-accounts'}">${portrait(draft.profile)}</span><span class="account-name">${esc(draft.profile.name)}</span>${icon('chevron-down',15)}</button>
   </div></div></header>`;
}
const portrait=p=>`<img class="avatar" src="${avatar(p)}" alt="">`;
function trackInfo(t,size='',art=true){
 return `<span class="track-identity ${size}${t.id==='lenta'?' variant':''}">${!art?'':size==='featured'?jacket(t):edition(t,'art')}<span class="track-name"><b>${esc(t.title)}</b><span>${esc(t.artist)}${size==='featured'&&t.style?`<i class="style-name">·</i><span class="style-name">${esc(t.style)}</span>`:''}${t.bpm?` <i>·</i> ${t.bpm} BPM`:''}</span></span></span>`;
}
const netList=s=>`<span class="mini-nets">${sortedNets(s).map(n=>social(n,17)).join('')}</span>`;
function showTab(id,reset=true){
 if($('#message .undo-note'))$('#message').classList.remove('show');
 dismiss();stopDiscovery();destroyPlayer();tab=id;
 header();main.className='shell page '+tab;
 if(tab==='studio')studio();else if(tab==='agenda')agenda();else if(tab==='sounds')soundsPage();else impact();
 syncNavHash();if(reset)window.scrollTo({top:0,behavior:'instant'});
}
function networkButtons(){
 return ALL.map(n=>`<button class="net-tile" data-action="toggle-net" data-id="${n}" aria-label="${platformName(n)}${!connected(draft,n)?', reconectar':''}" aria-pressed="${draft.nets.includes(n)}">${social(n,24)}<span>${NETWORKS[n].name}${n==='tk'?'':'<span class="shorts-text"> '+NETWORKS[n].format+'</span>'}${!connected(draft,n)?'<small>Reconectar</small>':''}</span><span class="checkmark">${icon('check',13)}</span></button>`).join('');
}
function linkBadge(d){
 const c=counts(d);
 const [tone,txt]=!d.nets.length?['dim','Sem destinos']:c.blocked?['bad','Uso restrito']:['good',c.auto===1?'1 rede':c.auto+' redes'];
 return `<button data-action="links" class="link-badge ${tone}" aria-label="${txt} · Ver vínculo por plataforma" title="Ver vínculo por plataforma">${icon(c.blocked?'lock-keyhole':!c.auto?'link-2':'circle-check',16)}<span>${txt}</span>${icon('chevron-right',14)}</button>`;
}
function volControl(id,title,ico,value){
 return `<div class="vol-ctrl">
 <label for="${id}">${icon(ico,16)} ${title}</label>
 <div class="vol-inner"><input class="range volume" style="--pc:${value}%" type="range" min="0" max="100" step="1" id="${id}" value="${value}"><output for="${id}">${value}%</output></div>
 </div>`;
}
function studio(){
 const d=draft;
 if(d.nets.length&&!d.nets.includes(d.active))d.active=sortedNets(d)[0];
 main.innerHTML=`<div class="title-row">
 <div class="title-start"><h1>${d.savedId?'Editar rascunho':'Nova publicação'}</h1><span id="save-state" role="status"></span></div>
 <div class="edit-tools">
 <button data-action="undo" class="square" ${attr('Desfazer (Ctrl + Z)')}>${icon('undo-2',18)}</button>
 <button data-action="redo" class="square" ${attr('Refazer (Ctrl + Shift + Z)')}>${icon('redo-2',18)}</button>
 <span class="sep"></span><button class="secondary compact" data-action="edit-cut" aria-label="Editar vídeo">${icon('scissors',16)}<span>Editar vídeo</span></button>
 </div></div>
 <div class="desk">
 <div class="edit-col">
  <section class="destinations" aria-labelledby="dest-title">
   <div class="title-small"><h2 id="dest-title">Publicar em<span id="select-all-slot">${selectAllControl(d)}</span></h2><button class="muted-link" data-action="profile">${esc(d.profile.handle)} ${icon('chevron-down',14)}</button></div>
   <div id="net-select" class="net-select" role="group" aria-labelledby="dest-title">${networkButtons()}</div>
   <button class="secondary mobile-video" data-action="choose-video">${icon('replace',16)} Trocar vídeo</button>
  </section>
  <section class="panel sound" aria-labelledby="sound-title" style="${printStyle(d.track)}">
    ${scene(d.track,'studio-scene')}
    <div class="section-header">
     <h2 id="sound-title">${icon('audio-lines',21,'purple')} Música nativa</h2>
     <button class="secondary compact pick-trigger" data-action="choose-song" aria-label="Escolher música">${icon('search',16)} <span>Escolher música</span></button>
    </div>
    <div class="identity-row"><button data-action="toggle" class="track-play featured" aria-label="Ouvir música com o vídeo">${jacket(d.track)}<span class="music-glyph">${icon('play',17,'solid')}</span></button>
      <button data-action="choose-song" class="track-home" ${attr('Trocar música · '+d.track.title)}>${trackInfo(d.track,'featured',false)}</button>
      <div id="link-badge">${linkBadge(d)}</div>
    </div>
    <div class="audio-clip">
     <div class="wave-row">
      <div id="wave" role="slider" tabindex="0" aria-label="Início do trecho na música em segundos" aria-valuemin="0" aria-valuemax="${maxStart(d)}" aria-valuenow="${d.start}" aria-describedby="drag-tip">
        <canvas id="bars"></canvas><div class="selection" id="selection"><b></b><i></i><b></b></div>
      </div>
      <div class="ticks">${Array.from({length:7},(_,i)=>`<span>${stamp(i*d.track.duration/6)}</span>`).join('')}</div>
     </div>
     <div class="trim-foot"><span id="drag-tip">${icon('move-horizontal',16)} Arraste o trecho</span>
     <div class="snap-tools"><button data-action="align" ${attr('Sincronizar uma batida com o vídeo')}>${icon('crosshair',15)}<span>Sincronizar</span></button><button data-action="snap" aria-pressed="${!!db.snap}" ${attr('Ajustar o trecho à batida')}>${icon('magnet',15)} <span>Batidas</span></button><button data-action="loop" aria-pressed="${!!db.loop}" ${attr('Repetir prévia')}>${icon('repeat-2',15)}</button></div>
     <div class="trim-right"><button data-action="nudge" data-id="-1" ${attr('Voltar 0,1 segundo')}>${icon('minus',14)}</button>
      <button class="rangeText" data-action="precise" id="clip-range" title="Editar início exato">${rangeLabel(d)}</button>
      <button data-action="nudge" data-id="1" ${attr('Avançar 0,1 segundo')}>${icon('plus',14)}</button></div>
     </div>
    </div>
    <div class="volumes">${volControl('org','Som original','volume-2',d.org)}${volControl('music','Música','music-2',d.music)}</div>
  </section>
  <section class="panel caption">
    <div class="title-small"><h2><label for="caption">Legenda</label></h2><button class="caption-custom" data-action="overrides">${icon('layers-2',15)} ${overrideLabel(d)}</button><span class="spacer"></span><span id="text-count">${d.caption.length} / ${MAX_TEXT}</span></div>
    <textarea spellcheck="true" id="caption" placeholder="Escreva a legenda do vídeo…" rows="2" maxlength="${MAX_TEXT}">${esc(d.caption)}</textarea>
    <div class="caption-bottom"><div class="icons-inline">
     <button class="square" data-action="emoji" ${attr('Adicionar emoji')}>${icon('smile',18)}</button>
     <button class="square" data-action="hash" ${attr('Adicionar hashtag')}>${icon('hash',18)}</button>
     <button class="square" data-action="at" ${attr('Adicionar menção')}>${icon('at-sign',18)}</button></div>
     <button class="muted-link" data-action="usage">${icon(d.usage==='promo'?'megaphone':'user-round',15)} ${d.usage==='promo'?'Promocional':'Uso pessoal'} ${icon('chevron-down',14)}</button>
    </div>
  </section>
  <div class="submit-row">
   <div id="validation" role="status"></div>
   <button class="secondary time-btn" data-action="time" aria-label="Escolher quando publicar">${icon('calendar-days',19)}<span>${timeLabel(d)}</span>${icon('chevron-down',16)}</button>
   <div class="spacer"></div>
   <button class="secondary draft-btn" data-action="draft" ${attr('Salvar rascunho na agenda')}>${icon('bookmark',17)}<span>Salvar rascunho</span></button>
   <button class="primary publish-btn" data-action="review">Revisar publicação${icon('arrow-right',18)}</button>
  </div>
 </div>
 <aside class="preview-col" aria-label="Prévia do vídeo">
   <div class="title-small"><h2>Prévia <span class="preview-duration">${stamp(d.clip.duration,true)}</span></h2>
   <div id="view-nets" class="view-nets" role="group" aria-label="Alternar prévia da rede">${viewNets()}</div></div>
   <div class="preview-shell">
   <div class="phone" id="phone">
    <video id="clip" style="object-position:${framing(d.clip)}" playsinline preload="metadata" disablepictureinpicture ${poster(d.clip)?`poster="${poster(d.clip)}"`:''} ${clipURL(d.clip)?`src="${clipURL(d.clip)}"`:''}></video>
    <div class="shade"></div>
    <button id="toggleClip" data-action="toggle" class="play-area" ${attr('Reproduzir vídeo')}></button>
    <div class="phone-head">
     <span class="chip darkglass ratio">${icon('rectangle-vertical',13)} 9:16</span>
     <button class="darkglass change-video" data-action="choose-video">${icon('replace',15)} Trocar vídeo</button>
    </div>
    <div id="social-preview">${socialPreview(d)}</div>
    <div class="no-file" ${missingFile(d)?'':'hidden'}>${icon('file-video',32)}<strong>Selecione seu arquivo novamente</strong><button class="secondary" data-action="${d.clip.local&&!tempData.has(d.clip.id)?'choose-video':'choose-song'}">Escolher arquivo</button></div>
   </div>
   <div class="film-band" id="film-band"><div class="film-art"></div><div class="film-fill"></div><i></i><button class="film-open" data-action="edit-cut" ${attr('Cortar e escolher capa')}>${icon('scissors',14)}</button></div>
   <div class="player-controls">
    <button id="play" class="square" data-action="toggle" ${attr('Reproduzir')}>${icon('play',19,'solid')}</button>
    <span id="played">00:00</span>
    <input type="range" id="seek" aria-label="Posição do vídeo" min="0" max="${d.clip.duration}" value="0" step=".01" class="range seek" style="--pc:0%">
    <span>${stamp(d.clip.duration)}</span>
    <button class="square" data-action="mute" id="mute" ${attr('Silenciar prévia')}>${icon('volume-2',18)}</button>
    <button class="square" data-action="expand" id="expand" ${attr('Ampliar vídeo')}>${icon('maximize',16)}</button>
   </div></div>
 </aside>
 </div>`;
 initPlayer();refreshStudio();initComposer();
}
function viewNets(){
 return (draft.nets.length?sortedNets(draft):ALL).map(n=>`<button data-action="preview" data-id="${n}" aria-pressed="${n===draft.active}" ${attr('Prévia em '+NETWORKS[n].format)}>${social(n,17)}<span>${networkLabel(n)}</span></button>`).join('');
}
function socialPreview(d){
 const n=d.active,t=d.track;
 const rail=(id,title,fill=false)=>`<div class="mock-counter">${icon(id,24,fill?'solid':'')}<span>${title}</span></div>`;
 const record=`<button class="record ${n==='tk'?'disc':''}" data-action="sound-page" ${attr('Abrir página simulada do som')}> ${edition(t)}</button>`;
 const user=`<strong>${esc(n==='ig'?d.profile.artist:d.profile.handle)}</strong>`;
 const c=`<div class="mock-caption">${esc(captionFor(d,n))}</div>`;
 const music=`<button class="mock-song" data-action="sound-page" title="Ver som nativo simulado">${icon('music-2',14,'solid')} <span>${esc(t.title)} · ${esc(t.artist)}</span></button>`;
 let right,body;
 if(n==='tk'){
  right=`<div class="mock-avatar">${portrait(d.profile)}<span>+</span></div>${rail('heart','12,8 mil',true)}${rail('message-circle-more','284',true)}${rail('bookmark','937',true)}${rail('forward','152',true)}${record}`;
  body=user+c+music;
 }else if(n==='ig'){
  right=rail('heart','8.341')+rail('message-circle','142')+rail('repeat-2','98')+rail('send','316')+rail('ellipsis','')+record;
  body=`<div class="mock-inline">${portrait(d.profile)}${user}<small>Seguir</small></div>${c}${music}`;
 }else{
  right=rail('thumbs-up','5,4 mil',true)+rail('thumbs-down','Não curti',true)+rail('message-square-text','122',true)+rail('forward','Enviar',true)+record;
  body=`<div class="mock-inline">${portrait(d.profile)}${user}<small>Inscrever-se</small></div>${c}${music}`;
 }
 return `<div class="mock ${n}"><div class="rail" aria-label="Exemplo visual da interface">${right}</div><div class="mock-text">${body}</div></div>`;
}
function refreshStudio(){
 if(tab!=='studio'||!$('#link-badge'))return;
 $('#link-badge').innerHTML=linkBadge(draft);
 $('#net-select').innerHTML=networkButtons();
 $('#view-nets').innerHTML=viewNets();
 $('#social-preview').innerHTML=socialPreview(draft);
 const custom=$('.caption-custom');if(custom)custom.innerHTML=icon('layers-2',15)+' '+overrideLabel(draft);
 tintStudio();
 studioValidation(draft);
}
