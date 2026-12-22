/* Referências fictícias reconhecidas sem consultar as plataformas. */
const sampleLinks=[
 ['tk','luz','https://www.tiktok.com/music/ultima-luz-TK-DEMO-144'],
 ['ig','lenta','https://www.instagram.com/reels/audio/IG-DEMO-149/'],
 ['yt','sinal','https://www.youtube.com/source/YT-DEMO-268/shorts']
];
function parseReference(value){
 const raw=value.trim();
 if(!raw)return null;
 const hostDemo=u=>['thomasreichmann.github.io',location.hostname].includes(u.hostname);
 const recording=(n,id)=>({track:TRACKS.find(t=>t.id===id),net:n});
 const exact=raw.toUpperCase().match(/^(TK|IG|YT)-DEMO-(\d{3})$/);
 if(exact)return {net:exact[1].toLowerCase(),track:TRACKS.find(t=>t.code===exact[2]),unknown:true};
 const direct=raw.match(/^#som\/(tk|ig|yt)\/([a-z]+)$/);
 if(direct)return recording(direct[1],direct[2]);
 try{
  const u=new URL(raw);
  if(!['http:','https:'].includes(u.protocol)||u.username||u.password)return {};
  if(hostDemo(u)&&u.hash.startsWith('#som/'))return parseReference(u.hash)||{};
  const hosts={tk:'tiktok.com',ig:'instagram.com',yt:'youtube.com'};
  const n=ALL.find(k=>u.hostname===hosts[k]||u.hostname.endsWith('.'+hosts[k]))||(u.hostname==='youtu.be'?'yt':'');
  if(!n||u.pathname.length<2)return {};
  const id=u.pathname.toUpperCase().match(/(TK|IG|YT)-DEMO-(\d{3})(?:\/|$)/);
  if(id&&id[1].toLowerCase()===n)return {track:TRACKS.find(t=>t.code===id[2]),net:n};
  return {net:n};
 }catch{return {}}
}
function referenceDialog(){
 dialogUI('Encontrar pelo link',`<p class="lead">Cole um link de som ou um ID da demonstração para comparar a mesma gravação nas três redes.</p>
 <label class="search-field song-link">${icon('link-2',17)}<input id="input-link" type="text" inputmode="url" autocomplete="off" autocapitalize="off" maxlength="1024" aria-label="Link da música ou ID da demo" placeholder="Link do som ou ID da demo"></label>
 <div id="reference-hits" aria-live="polite"></div>
 <p class="small-note">Só os exemplos e IDs do Pulso têm correspondência automática. Links externos ficam neste campo e não são consultados nem salvos.</p>`,
 button('reference-back','Voltar','arrow-left','secondary')+button('match-track','Usar no vídeo','arrow-right','primary'),'ref-sheet');
 const input=$('#input-link');
 input.oninput=()=>showMatches(input.value);
 input.onkeydown=e=>{if(e.key==='Enter'&&modalData.track)updateSong(modalData.track)};
 input.value=modalData.input||'';showMatches(input.value,modalData.manual||null);
 if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
}
function showMatches(value,choice=null){
 stopLibrary();
 const r=parseReference(value);
 modalData.manual=choice;
 const target=$('#reference-hits'),ok=$('[data-action=match-track]');
 const exampleRows=`<div class="subhead">Testar com um exemplo</div><div class="ref-list">${sampleLinks.map(([n,id])=>{
  const t=getSong(id);
  return `<button data-action="sample-link" data-id="${n}" class="ref-example">${edition(t,'ref-record')}<span><b>${esc(t.title)}</b><small>${NETWORKS[n].format} · ${apiID({track:t},n)}</small></span>${social(n,20)}${icon('arrow-up-right',17)}</button>`
 }).join('')}</div>`;
 const t=modalData.track=choice||r?.track;
 modalData.net=r?.net;ok.disabled=!t;
 if(!t&&!r?.net){
  target.innerHTML=(r?`<p class="error">Use um link do TikTok, Instagram, YouTube ou da própria demo.</p>`:'')+exampleRows;return;
 }
 if(!t){
  target.innerHTML=hint('info','Link do '+NETWORKS[r.net].name+' reconhecido. Para simular a associação, escolha uma faixa do catálogo local.')+
  `<label class="field reference-choice">Faixa para este teste<select id="manual-reference" class="input"><option value="">Selecione a gravação</option>${TRACKS.map(t=>`<option value="${t.id}">${esc(t.title)} · ${esc(t.artist)}</option>`).join('')}</select></label>`+exampleRows;
  $('#manual-reference').onchange=e=>showMatches(value,getSong(e.target.value));return;
 }
 const n=modalData.net;
 target.innerHTML=`<div class="match-heading">${social(n,18)} ${NETWORKS[n].format} ${icon('arrow-right',15)} ${badge(choice?'Escolha manual':'Exemplo reconhecido',choice?'dim':'good')}</div>
 <div class="matched"><button data-action="listen" data-id="${t.id}" class="song-audition" data-print="${seriesFor(t)[0]}" style="${printStyle(t)}" ${attr('Ouvir '+t.title)}>${icon('play',14,'solid')}</button>
 <div class="track-name"><b>${esc(t.title)}</b><span>${esc(t.artist)} · ${t.bpm} BPM</span></div>
 ${button('ref-detail','Detalhes','arrow-up-right','text-action',t.id)}</div>
 <div class="subhead">Vínculos simulados</div>
 <div class="ref-map">${ALL.map(k=>`<div>${social(k,18)}<strong>${NETWORKS[k].format}</strong><code>${apiID({track:t},k)}</code>${icon('circle-check',16,'good')}</div>`).join('')}</div>
 <div class="ref-exchange">${button('clear-link','Testar outro link','rotate-ccw','text-action')}${button('ref-test','Testar no vídeo','clapperboard','secondary compact')}</div>`;
}
// Os endereços ficam apenas na navegação temporária entre a busca e a prévia.
function referenceContext(){
 const {manual,back}=modalData;
 return {fromList:true,net:modalData.net,track:modalData.track,returnReview:back?.returnReview,
   returnRef:{input:$('#input-link').value,manual,back}};
}
function openReference(){
 const back=pickSnapshot(),q=(back?.query??(tab==='sounds'?discover.query:'')).trim();
 const input=parseReference(q)?.net||/^https?:\/\//i.test(q)?q:'';
 showDialog('reference',{back,input});
}
Object.assign(proDialogs,{reference:referenceDialog});
Object.assign(proActions,{
 reference:openReference,
 'reference-back':()=>modalData.back?showDialog('choose-song',modalData.back):dismiss(),
 'sample-link':id=>{const input=$('#input-link');input.value=sampleLinks.find(([n])=>n===id)[2];showMatches(input.value)},
 'clear-link':()=>{const input=$('#input-link');input.value='';showMatches('');input.focus()},
 'match-track':()=>updateSong(modalData.track),
 'ref-detail':()=>showDialog('sound-page',referenceContext()),
 'ref-test':()=>{
  if(!clipURL(draft.clip))return note('Escolha novamente o seu vídeo para testar.');
  showDialog('viewer',{...referenceContext(),trial:true})
 }
});

