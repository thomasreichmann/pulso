/* Catálogo de demonstração. Os valores e tendências ilustram a experiência. */
const chartSamples={
 luz:  [[348200,74],[249600,37],[136800,62]],
 noite:[[221300,48],[97800,24],[313700,88]],
 lenta:[[94400,29],[30400,16],[58700,21]],
 neon: [[30700,12],[42500,19],[77300,32]],
 orla: [[71500,18],[186300,64],[62300,28]],
 nuvem:[[12300,8],[19200,13],[38400,14]],
 sinal:[[134900,57],[412800,81],[72100,37]],
 vento:[[86900,33],[207900,56],[95300,42]],
 vinil:[[36500,14],[13700,9],[19200,7]],
 tarde:[[156400,40],[72800,31],[248100,68]]
};
function songContext(){
 const {returnRef,returnReview}=modalData;
 return {returnRef,returnReview};
}
const chartEntry=(t,n)=>chartSamples[t.id]?.[ALL.indexOf(n)]||[0,0];
const shortViews=v=>v>=1000000?num(v/1000000)+' mi':v>=1000?num(v/1000)+' mil':num(v);
const getSong=id=>allSongs().find(t=>id===t.id);
const songTabs=(a,n,avail=ALL)=>`<div class="platform-tabs">${avail.map(k=>`<button data-action="${a}" data-id="${k}" aria-pressed="${n===k}" ${attr(NETWORKS[k].format)}>${social(k,17)}<span>${networkLabel(k)}</span></button>`).join('')}</div>`;
const favButton=t=>`<button class="square save-song" data-action="save-song" data-id="${t.id}" aria-pressed="${db.stars.includes(t.id)}" ${attr((db.stars.includes(t.id)?'Remover dos favoritos · ':'Favoritar · ')+t.title)}>${icon('heart',17,db.stars.includes(t.id)?'solid':'')}</button>`;
function soundTrend(t,n){
 if(t.local)return '';
 const r=chartEntry(t,n)[1],seed=+t.code+ALL.indexOf(n)*22;
 const pts=Array.from({length:15},(_,i)=>{
  const rise=(i/14)*(r/85*.53+.34),delta=Math.cos((seed+i)*1.9)*.117+Math.sin(seed+i)*.085;
  return [i*7,+clamp(25-21*(rise+delta),2,27).toFixed(1)]
 });
 return `<svg class="spark-song" width="100" height="30" viewBox="0 0 100 30" aria-hidden="true"><path d="M${pts.join(' L')} L98,30 0,30Z" fill="currentColor" opacity=".08"/><polyline points="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
function soundHero(t,n){
 const [uses,delta]=chartEntry(t,n);
 return `<article class="sound-hero${isPlayingSong(t)?' is-listening':''}" style="--tone:${toneFor(t)}">
 ${scene(t,'hero-scene')}
 <div class="hero-inside"><span class="eyebrow">${icon('trending-up',17)} Em destaque no ${NETWORKS[n].format}</span>
 <button class="hero-title" data-action="song-detail" data-id="${t.id}">${esc(t.title)}</button>
 <div class="hero-artist">${esc(t.artist)} <i>·</i> ${esc(t.style)} <i>·</i> ${t.bpm} BPM</div>
 <div class="hero-stats"><span class="green-trend">${icon('arrow-up-right',16)}${delta}%</span>${soundTrend(t,n)}<b>${shortViews(uses)} vídeos</b><span>em 7 dias</span></div>
 <div class="hero-controls"><button class="white-action" data-action="discover-play" data-id="${t.id}">${playGlyph(t)} <span>${isPlayingSong(t)?'Pausar':'Ouvir'}</span></button>
 ${button('set-song','Usar no vídeo','plus','secondary compact hero-use',t.id)}</div></div>
 <button class="album-deck" data-action="song-detail" data-id="${t.id}" ${attr('Ver detalhes de '+t.title)}><span class="disc-grooves">${edition(t)}</span>${edition(t,'album-deck-cover')}${sleeveType(t)}</button>
 </article>`;
}
let discover={},listening=null;
function resetDiscover(){discover={net:'tk',filter:'all',query:'',sort:'growth',style:'all',gallery:true}}
resetDiscover();
function visibleSongs(){
 const {query,filter,net,sort,style}=discover;
 return allSongs().filter(t=>
 (style==='all'||style===t.style)&&(filter==='all'||(filter==='hot'&&chartEntry(t,net)[1]>=30)||(filter==='starred'&&db.stars.includes(t.id))||(filter==='cml'&&t.commercial))&&
 searchMatches(t,query))
 .sort((t,b)=>sort==='tempo'?b.bpm-t.bpm:sort==='name'?t.title.localeCompare(b.title,'pt-BR'):chartEntry(b,net)[+(sort==='growth')]-chartEntry(t,net)[+(sort==='growth')]);
}
const artworkView=()=>discover.gallery?icon('track-list',17)+' Lista':icon('cover-grid',16)+' Capas';
function soundsPage(){
 const {net,filter,query,sort,style}=discover;
 const opt=([k,v],s)=>`<option value="${esc(k)}" ${s===k?'selected':''}>${esc(v)}</option>`;
 const feature=[...TRACKS].sort((a,b)=>chartEntry(b,net)[1]-chartEntry(a,net)[1])[0];
 main.innerHTML=`<div class="title-row"><h1>Biblioteca de sons</h1><div class="chart-actions">${button('reference','<span>Pelo link</span>','link-2','secondary compact').replace('<button','<button aria-label="Encontrar som pelo link" title="Encontrar som pelo link"')}${button('upload-song','Importar áudio','upload','secondary compact')}</div></div>
 <div class="chart-top">${songTabs('chart-net',net)}<small>${icon('flask-conical',14)} Tendências simuladas <span>· 7 dias · Brasil</span></small></div>
 ${soundHero(feature,net)}
 <div class="sound-choices"><div class="filters">${[['all','Todas'],['hot','Em alta'],['starred','Favoritas'],['cml','Comerciais']].map(([k,label])=>`<button data-action="chart-filter" data-id="${k}" aria-pressed="${k===filter}">${k==='starred'?icon('heart',14):k==='hot'?icon('flame',15):''}${label}</button>`).join('')}</div>
 <div class="sound-controls"><label class="search-field">${icon('search',17)}<input type="search" id="chart-query" placeholder="Música, artista ou link" aria-label="Buscar por música, artista, BPM ou link" maxlength="1024" value="${esc(query)}"></label>
 <button class="secondary art-view" data-action="art-view" ${attr(discover.gallery?'Mostrar em lista':'Mostrar capas')}>${artworkView()}</button>
 <label class="soft-select"><select id="chart-style" aria-label="Gênero musical">${[['all','Gênero'],...[...new Set(allSongs().map(t=>t.style))].sort().map(x=>[x,x])].map(o=>opt(o,style)).join('')}</select>${icon('chevron-down',15)}</label>
 <label class="soft-select">${icon('arrow-up-down',15)}<select id="chart-sort" aria-label="Ordenar por">${[['growth','Em ascensão'],['uses','Mais usadas'],['tempo','BPM'],['name','Nome']].map(o=>opt(o,sort)).join('')}</select>${icon('chevron-down',15)}</label>
 </div></div>
 <section class="panel song-chart" aria-label="Faixas disponíveis" id="chart-results"></section>
 <p class="disclaimer row">${icon('info',15)} Números e permissões fictícios. Toque na faixa para conferir a gravação e testar no seu vídeo.</p>
 <div id="listen-dock"></div>`;
 $('#chart-query').oninput=e=>{discover.query=e.target.value;chartList()};
 $('#chart-style').onchange=e=>{discover.style=e.target.value;chartList()};
 $('#chart-sort').onchange=e=>{discover.sort=e.target.value;chartList()};
 chartList();drawDock();
}
const isPlayingSong=t=>listening?.track.id===t.id&&!listening?.audio.paused;
const playGlyph=(t,px=15)=>icon(isPlayingSong(t)?'pause':'play',px,'solid');
function chartList(){
 const n=discover.net,list=visibleSongs();
 $$('.sound-choices .filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===discover.filter)));
 $('#chart-results').classList.toggle('gallery',!!discover.gallery&&!!list.length);
 $('#chart-results').innerHTML=!list.length?parseReference(discover.query)?.net?`<div class="empty"><div class="empty-icon">${icon('link-2',27)}</div><h2>Escolha uma faixa para este link</h2><p>A demo usa apenas o catálogo local.</p>${button('chart-link','Ver opções','link-2','soft')}</div>`:
 `<div class="empty"><div class="empty-icon">${icon('audio-lines',28)}</div><h2>${discover.filter==='starred'?'Nenhuma favorita por aqui':'Nenhum som encontrado'}</h2><p>${discover.filter==='starred'?'Toque no coração de uma música para guardar aqui.':'Tente outro nome ou remova os filtros.'}</p>${button('clear-chart','Mostrar todas','rotate-ccw','soft')}</div>`:
 `<div class="chart-row chart-head"><span>#</span><span>Música e artista</span><span>Gênero</span><span>BPM</span><span>Vídeos</span><span>Últimos 7 dias</span><span></span></div>`+
 list.map((t,i)=>{
  const [uses,delta]=chartEntry(t,n),on=draft.track.id===t.id,current=isPlayingSong(t);
  return `<div class="chart-row chart-item ${current?'audible':''}" data-song="${t.id}">
  <span class="track-index">${pad(i+1)}</span>
  <div class="song-pair">
   <button class="art-play" data-action="discover-play" data-id="${t.id}" ${attr((current?'Pausar ':'Ouvir ')+t.title)}>${edition(t)}<i>${playGlyph(t)}</i></button>
   <button data-action="song-detail" data-id="${t.id}" class="track-name"><b>${esc(t.title)}</b><span>${esc(t.artist)} <small>${t.bpm?'· '+t.bpm+' BPM':''}</small></span></button>
  </div>
  <span class="table-genre">${esc(t.style)}</span><span class="table-bpm">${t.bpm||'—'}</span>
  <span class="table-uses">${t.local?'Local':shortViews(uses)}</span>
  <span class="green-trend" role="img" ${attr(t.local?'Áudio importado':'Crescimento de '+delta+'% em 7 dias')}>${t.local?(discover.gallery?'Local':'—'):soundTrend(t,n)+'<span>'+icon('arrow-up-right',15)+delta+'%</span>'}</span>
  <div class="chart-buttons">${favButton(t)}
  <button class="compact ${on?'soft':'secondary'}" data-action="set-song" data-id="${t.id}" ${attr((on?'Abrir no estúdio · ':'Usar no vídeo · ')+t.title)}>${icon(on?'check':'plus',16)}<span>${on?'Em uso':'Usar'}</span></button></div>
  </div>`
 }).join('');
}
function syncDiscoveryUI(){
 if(tab!=='sounds')return;
 $$('[data-action="discover-play"]',main).forEach(b=>{
  const t=getSong(b.dataset.id);if(!t)return;const current=isPlayingSong(t);
  labelButton(b,(current?'Pausar ':'Ouvir ')+t.title);
  if(b.closest('.music-dock')){b.innerHTML=playGlyph(t);return}
  b.closest('.sound-hero')?.classList.toggle('is-listening',current);
  if(b.matches('.art-play')){
   b.closest('.chart-item').classList.toggle('audible',current);
   $('i',b).innerHTML=playGlyph(t);
  }else b.innerHTML=playGlyph(t)+` <span>${current?'Pausar':'Ouvir'}</span>`;
 });
}
function pauseDiscovery(){
 if(!listening)return;
 listening.audio.pause();syncDiscoveryUI();drawDock();
}
function stopDiscovery(){
 if(!listening)return;
 const a=listening.audio;listening=null;a.pause();a.removeAttribute('src');a.load();
 syncDiscoveryUI();drawDock();
}
function dockTime(){
 if(!listening||!$('#listen-range'))return;
 const el=$('#listen-range'),sec=listening.audio.currentTime;
 el.value=sec;el.style.setProperty('--pc',100*sec/listening.track.duration+'%');
 $('#listen-time').textContent=stamp(Math.floor(sec));
}
function drawDock(){
 const box=$('#listen-dock');if(!box)return;
 main.classList.toggle('dock-on',!!listening);
 if(!listening){box.innerHTML='';return}
 const t=listening.track;
 box.innerHTML=`<div class="music-dock" style="${printStyle(t)}"><div class="shell">
 <button class="dock-track" data-action="song-detail" data-id="${t.id}">${trackInfo(t)}</button>
 <div class="mini-controls">${iconButton('skip-song','skip-back','Anterior','-1')}
 <button class="white-action" data-action="discover-play" data-id="${t.id}" ${attr(isPlayingSong(t)?'Pausar':'Reproduzir')}>${playGlyph(t)}</button>
 ${iconButton('skip-song','skip-forward','Próxima','1')}</div>
 <div class="dock-scrub"><span id="listen-time"></span><input id="listen-range" type="range" class="range" aria-label="Posição na música" min="0" max="${t.duration}" value="0" step=".01"><span>${stamp(t.duration)}</span></div>
 <button data-action="pick-trial" data-id="${t.id}" class="secondary compact try-dock" ${attr('Testar '+t.title+' no vídeo')}>${icon('clapperboard',16)}Testar no vídeo</button>${button('set-song','Usar no vídeo','plus','primary compact',t.id)}${iconButton('stop-discovery','x','Fechar player')}</div></div>`;
 $('#listen-range').oninput=e=>{listening.audio.currentTime=Number(e.target.value);dockTime()};
 dockTime();
}
async function discoverPlay(t){
 if(!t)return;
 if(listening?.track.id===t.id&&!listening.audio.paused){pauseDiscovery();return}
 if(listening?.track.id!==t.id){
  stopDiscovery();
  const a=new Audio(trackURL(t));a.volume=.65;
  listening={track:t,audio:a};a.ontimeupdate=dockTime;
  a.onended=()=>{if(listening?.audio===a){syncDiscoveryUI();drawDock()}};
  a.currentTime=t.start||0;
 }
 const a=listening.audio;
 if(a.ended||a.currentTime>=t.duration-.08)a.currentTime=0;
 try{const start=a.play();syncDiscoveryUI();drawDock();await start}
 catch{if(listening?.audio===a&&a.error)stopDiscovery();if(a.error)note('Não foi possível ouvir esta faixa.')}
}

function receivedSong(job,n){
 const d=job.data,actual=job.results?.[n]?.actual;
 if(!actual||actual===apiID(d,n))return d.track;
 return TRACKS.find(t=>actual===apiID({track:t},n))||{...d.track,title:d.track.title+' (outra versão)',code:'ALT',art:224,unknown:true};
}
function referenceStart(t,d){return t.id===d.track.id?d.start:clamp(t.start||0,0,Math.max(0,t.duration-d.clip.duration))}
function soundPage(data){
 const {job,fromList}=data,d=job?.data||draft,n=data.net||d.active;
 const t=data.track||(job?receivedSong(job,n):d.track);
 const s={...d,track:t,start:referenceStart(t,d)};
 const actual=job?.results?.[n]?.actual,divergent=!!job&&actual&&actual!==apiID(d,n);
 const [uses,delta]=chartEntry(t,n);
 const other=t.id==='luz'?getSong('lenta'):t.id==='lenta'?getSong('luz'):null;
 const ok=!!(trackURL(t)&&!t.unknown),canTest=ok&&t.duration>=d.clip.duration&&clipURL(d.clip);
 const words=divergent?'Esta gravação é diferente da solicitada. O estúdio esperava '+apiID(d,n)+'.':
 job&&!actual?'O recibo ainda não identifica a faixa. Esta é a gravação esperada.':
 'Quem tocar no nome da música no '+({tk:'vídeo do TikTok',ig:'Reel',yt:'Short'}[n])+' publicado verá esta gravação.';
 const title=fromList?'Detalhes da música':'Página do som';
 data.shown=t;data.net=n;
 const share=(!t.local&&!t.unknown)?iconButton('copy-song','link-2','Copiar link desta demo',t.id):'';
 const trySound=canTest?button('try-song','Testar no vídeo','clapperboard','secondary compact',t.id):'';
 const stat=!t.local&&!t.unknown?`<div class="track-stats"><strong>${shortViews(uses)} vídeos</strong><span class="green-trend">${icon('arrow-up-right',15)}${delta}%</span>${soundTrend(t,n)}<span>7 dias · Simulação</span></div>`:'';
 const modes=fromList?songTabs('sound-net',n):`<div class="row">${social(n,20)} ${NETWORKS[n].format} ${badge('Simulação','violet')}</div>`;
 const back=job?button('back-receipt','Voltar ao resultado','arrow-left','secondary'):fromList?closeButton('Voltar'):button('links','Ver vínculos','link-2','secondary');
 const foot=job?back+(data.viewer?button('view-post','Ver post','play','primary',n):''):back+(ok?button('set-song',d.track.id===t.id?'Abrir estúdio':'Usar no vídeo','arrow-right','primary',t.id):'');
 dialogUI(title,`<div class="detail-head spread">${modes}<div class="row">${ok?favButton(t):''}${share}</div></div>
 <div class="sonic-identity" style="--tone:${toneFor(t)}">
 ${scene(t,'sonic-scene')}
 <div class="sonic-info">${edition(t)}<div><h2>${esc(t.title)}</h2>
 <p>${esc(t.artist)}</p><div class="sonic-label">${esc(t.style)} ${t.bpm?'· '+t.bpm+' BPM ':''}· ${stamp(t.duration)}</div></div></div>
 ${ok?`<div class="sound-listen"><button class="white-action" data-action="detail-play" aria-label="Ouvir trecho">${icon('play',16,'solid')}</button><div class="listen-line"><div id="sound-wave" aria-hidden="true">${miniBars(t)}</div><input type="range" min="0" max="${t.duration}" step=".01" value="${s.start}" id="sound-position" aria-label="Posição do áudio"></div><span id="sound-time">${stamp(s.start)}</span></div>`:''}
 </div>
 <div id="copy-area"></div>${stat}
 ${!fromList?hint(divergent?'triangle-alert':'music-2',words,divergent?'bad':''):''}
 <div class="native-code">${detail('ID da gravação',`<code>${esc(actual||apiID(s,n))}</code>`)}
 ${detail('Trecho no vídeo',rangeLabel(s))}${detail('Uso simulado',t.commercial?'Pessoal e comercial':'Apenas pessoal')}</div>
 ${!job?`<div class="detail-actions">${other?button('song-version',other.id==='lenta'?'Ouvir Slowed':'Ouvir original','disc-3','soft compact',other.id):''}${trySound}</div>`:''}`,foot,'recording');
 if(ok)bindDetailPlayer(t,s);
}
function miniBars(t){
 const samples=WAVES[t.id]||WAVES.luz;
 return Array.from({length:95},(_,i)=>`<i style="height:${clamp(samples[Math.floor(i*samples.length/95)],10,100)}%"></i>`).join('');
}
function bindDetailPlayer(t,s){
 const a=new Audio(trackURL(t)),slider=$('#sound-position'),b=$('[data-action=detail-play]'),pos=$('.listen-line');
 const stampNow=()=>{slider.value=a.currentTime;pos.style.setProperty('--pos',100*a.currentTime/t.duration+'%');$('#sound-time').textContent=stamp(a.currentTime)};
 const show=()=>{b.innerHTML=icon(a.paused?'play':'pause',16,'solid');labelButton(b,a.paused?'Ouvir trecho':'Pausar trecho')};
 a.preload='metadata';a.volume=.67;a.currentTime=s.start;
 modalData.a=a;stampNow();
 a.ontimeupdate=stampNow;a.onplay=show;a.onpause=show;
 slider.oninput=()=>{a.currentTime=+slider.value;stampNow()};
 releaseCurrent=()=>{a.onpause=a.onplay=a.ontimeupdate=null;a.pause();a.removeAttribute('src');a.load()};
}
async function copySong(id){
 const link=location.href.split('#')[0]+'#som/'+modalData.net+'/'+id;
 if(location.protocol==='file:')return note('Abra a versão publicada para compartilhar o link.');
 try{await navigator.clipboard.writeText(link);note('Link da demonstração copiado.')}
 catch{
  const box=$('#copy-area');if(!box)return;
  box.innerHTML=`<label>Link da demonstração<input id="share-url" readonly value="${esc(link)}"></label>`;
  $('#share-url').select();
 }
}
Object.assign(proActions,{
 'pick-trial':id=>{
  const t=getSong(id);
  if(!fitsClip(t))return note(tooShort(t));
  showDialog('choose-song',{track:t,play:true,filter:discover.filter,query:discover.query});
 },
 'chart-link':()=>showDialog('reference',{input:discover.query}),
 'art-view':(_,btn)=>{
  discover.gallery=!discover.gallery;
  labelButton(btn,discover.gallery?'Mostrar em lista':'Mostrar capas');
  btn.innerHTML=artworkView();chartList();
 },
 'chart-net':id=>{discover.net=id;soundsPage()},
 'chart-filter':id=>{discover.filter=id;chartList()},
 'clear-chart':()=>{const {net,gallery}=discover;resetDiscover();Object.assign(discover,{net,gallery});soundsPage()},
 'save-song':id=>{
   db.stars=db.stars.includes(id)?db.stars.filter(v=>v!==id):db.stars.concat([id]);save(false);
   if(tab==='sounds')chartList();
   if(sheet.open&&modalData.shown)$('#sheet .save-song').outerHTML=favButton(modalData.shown);
   note(db.stars.includes(id)?'Guardada nas favoritas.':'Removida das favoritas.');
 },
 'song-detail':id=>showDialog('sound-page',{track:getSong(id),net:discover.net,fromList:true}),
 'sound-net':n=>showDialog('sound-page',{...songContext(),track:modalData.shown,net:n,fromList:true}),
 'song-version':id=>{
  showDialog('sound-page',{...songContext(),track:getSong(id),net:modalData.net,fromList:true});
  proActions['detail-play']();
 },
 'copy-song':copySong,
 'discover-play':id=>discoverPlay(getSong(id)),
 'stop-discovery':stopDiscovery,
 'skip-song':id=>{
  let list=visibleSongs();if(!list.length)list=allSongs();
  const index=list.findIndex(t=>t.id===listening?.track.id);
  const next=list[index<0?0:(index+Number(id)+list.length)%list.length];
  if(listening?.track.id===next.id)stopDiscovery();discoverPlay(next);
 },
 'detail-play':()=>{
  const a=modalData.a;if(!a)return;
  if(a.paused)a.play().catch(()=>{if(modalData.a===a)note('Não foi possível ouvir o trecho.')});else a.pause();
 },
 'try-song':()=>showDialog('viewer',{...songContext(),track:modalData.shown,net:modalData.net,trial:true,fromList:modalData.fromList})
});

