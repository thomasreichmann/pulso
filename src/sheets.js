let toastTimer=null;
function note(msg){
 const box=$('#message');if(sheet.open)sheet.appendChild(box);else document.body.appendChild(box);
 box.textContent=msg;box.classList.add('show');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('show'),3400);
}
function dismiss(){
 stopLibrary();
 const box=$('#message');if(box&&box.parentNode!==document.body)document.body.appendChild(box);
 if(sheet.open)sheet.close();
 modal='';modalData={};
}
function dialogUI(title,html,foot='',size=''){
 const msg=$('#message');if(msg){document.body.appendChild(msg);msg.classList.remove('show')}
 sheet.className='sheet '+size;
 sheet.innerHTML=`<div class="sheet-layout">
  <div class="sheet-head"><h2 id="sheetTitle">${title}</h2><button class="square closer" data-action="close" ${attr('Fechar janela')}>${icon('x',20)}</button></div>
  <div class="sheet-body">${html}</div>${foot?`<div class="sheet-foot">${foot}</div>`:''}</div>`;
 if(!sheet.open)sheet.showModal();
}
const button=(action,label,ic='',type='primary',id='')=>`<button class="${type}" data-action="${action}" ${id!==''?`data-id="${esc(id)}"`:''}>${ic?icon(ic,17):''}${label}</button>`;
const closeButton=(txt='Cancelar')=>button('close',txt,'','secondary');
const primaryEnd=(id,label,ico='arrow-right')=>`<button class="primary" data-action="${id}">${label}${icon(ico,17)}</button>`;
const hint=(ico,text,tone='')=>`<div class="hint ${tone}">${icon(ico,17)}<div>${text}</div></div>`;
const badge=(name,tone='')=>`<span class="badge ${tone}">${esc(name)}</span>`;
const detail=(label,txt)=>`<div class="spread brief"><span>${label}</span><strong>${txt}</strong></div>`;
const dot=(n)=>`<span class="net-symbol">${social(n,20)}</span>`;
function showDialog(kind,data={}){
 stopPlay();stopLibrary();
 modal=kind;modalData=data;
 const d=draft,t=d.track;
 switch(kind){
  case 'help':
   dialogUI('Conheça o Pulso',`
   <p class="lead">Prepare um único corte para TikTok, Reels e Shorts. Toda a experiência é uma simulação local.</p>
   <div class="steps">
    <div>${icon('audio-lines')}<div><b>Encontre o trecho</b><p>Toque no vídeo ou pressione a barra de espaço. Arraste a seleção roxa para sincronizar a música. As setas movem o trecho em 0,1 s.</p></div></div>
    <div>${icon('link-2')}<div><b>Confira os vínculos</b><p>Abra o indicador ao lado da música para ver a gravação vinculada em cada rede. Toque no identificador para abrir a página do som.</p></div></div>
    <div>${icon('calendar-clock')}<div><b>Avance o tempo</b><p>Confirme um agendamento e escolha “Simular horário” na Agenda. Nada será publicado em uma conta real.</p></div></div>
    <div>${icon('chart-no-axes-combined')}<div><b>Avalie o investimento</b><p>Ajuste a frequência e os custos na aba Potencial para estimar o tempo poupado nas redes selecionadas.</p></div></div>
   </div>
   ${hint('info','Músicas, perfis, contagens, permissões, páginas de áudio e recibos são ilustrativos. Seus arquivos permanecem nesta aba. Não há conexão com as redes.') }`,
   button('credits','Créditos e fontes','','secondary')+closeButton('Entendi'));
   break;
  case 'credits':
   dialogUI('Créditos e fontes',`<p class="lead">Pulso é um protótipo independente. A demonstração pressupõe integração completa com as três redes. As permissões por faixa são fictícias.</p>
   <div class="prose"><h3>Documentação das plataformas</h3><p>O vínculo automático é uma hipótese de produto. A documentação pública não garante acesso a todas as músicas. O Pulso não consulta o catálogo real.</p>
   <ul><li><a href="https://developers.google.com/youtube/data/reference/rest/v3/videos/insert" rel="noopener noreferrer" target="_blank">YouTube · envio de vídeo</a></li>
   <li><a href="https://developers.tiktok.com/docs/en/content-posting-api-add-music" rel="noopener noreferrer" target="_blank">TikTok · música em Direct Post</a></li>
   <li><a href="https://business-api.tiktok.com/portal/docs/publish-a-public-video-post-to-an-owned-account/v1.3" target="_blank" rel="noopener noreferrer">TikTok Business · trecho e volume</a></li>
   <li><a href="https://developers.facebook.com/documentation/instagram-platform/content-publishing/audio-api" rel="noopener noreferrer" target="_blank">Instagram · Audio API</a></li></ul>
   <h3>Mídia de demonstração</h3><p>Vídeos de Themba Mtegha, Rcastro creative e Hasan basri Yentekün. Vídeos e fotos sob <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer">licença Pexels</a>. As pessoas retratadas não endossam o produto. As trilhas e os sons de ambiente foram sintetizados para a demonstração.</p>
   <h3>Interface</h3><p>Fontes Inter e Manrope, sob SIL OFL. Ícones Lucide, sob ISC e MIT. As marcas das redes pertencem aos respectivos titulares. Os links desta página abrem a documentação externa.</p></div>`,button('help','Voltar','arrow-left','secondary')+closeButton('Fechar'));
   break;
  case 'profile':
   dialogUI('Perfis de demonstração',`<p class="lead">Cada perfil representa três contas fictícias conectadas. A troca só altera o corte aberto no estúdio.</p>
    <div class="choices">${PROFILES.map(p=>`<button class="profile-option choice" data-action="set-profile" data-id="${p.id}" aria-pressed="${d.profile.id===p.id}">${portrait(p)}<span><b>${p.name}</b><small>${p.handle}</small></span><span class="spacer"></span><span class="mini-nets">${ALL.map(n=>social(n,16)).join('')}</span> <span class="checkmark">${icon('check',13)}</span></button>`).join('')}</div>
    ${hint('hard-drive','O navegador guarda suas escolhas e a agenda neste dispositivo quando o armazenamento local está disponível. Os arquivos importados precisam ser escolhidos de novo após fechar a aba.') }`,
    button('reset','Limpar demonstração','rotate-ccw','secondary')+closeButton('Fechar'));
   break;
  case 'reset':
   confirmDialog('Restaurar a demonstração?','Isso apaga os rascunhos e registros simulados do Pulso neste navegador e restaura o exemplo inicial. Os arquivos do seu dispositivo não serão alterados.','reset-ok','Restaurar');
   break;
  case 'usage':
   dialogUI('Finalidade do vídeo',`<p class="lead">Uma publicação orgânica também pode promover uma marca ou um serviço.</p><div class="choices">
   ${[['personal','user-round','Uso pessoal','Conteúdo do criador, sem promoção de marca ou serviço.'],['promo','megaphone','Promocional','Valida a liberação comercial fictícia da faixa, mesmo sem anúncio pago.']].map(([id,ic,name,sub])=>choice('set-usage',id,ic,name,sub,d.usage===id)).join('')}</div>
   ${hint('info','Os direitos de uso são simulados. Em um produto real, seria necessário verificá-los por finalidade, conta e território.') }`,closeButton('Voltar'));
   break;
  case 'links':linksDialog();break;
  case 'sound-page':soundPage(data);break;
  case 'choose-song':libraryDialog();break;
  case 'local-song':customSongDialog(data.file);break;
  case 'choose-video':
   dialogUI('Trocar vídeo',`<button data-action="upload-video" class="drop" id="drop-video">${icon('upload',24)}<b>Escolher um vídeo</b><span>Ou arraste o arquivo para cá</span><small>MP4, WebM ou MOV compatível · até 300 MB</small></button>
   <div class="subhead">Exemplos verticais</div><div class="clip-picks">${CLIPS.map(c=>`<button class="clip-pick" data-action="pick-video" data-id="${c.id}" aria-pressed="${c.id===d.clip.id}"><span class="clip-art"><img src="${poster(c)}" alt="">${c.id===d.clip.id?`<span class="checkmark">${icon('check',13)}</span>`:''}<small>${stamp(c.duration)}</small></span><b>${esc(c.title)}</b></button>`).join('')}</div>
    ${hint('info','A prévia usa um recorte central 9:16 dos primeiros 30 s. O arquivo fica apenas nesta aba. A legenda que você escrever será preservada.') }`,closeButton());
   const dz=$('#drop-video');
   dz.ondragover=e=>{e.preventDefault();dz.classList.add('over')};dz.ondragleave=()=>dz.classList.remove('over');
   dz.ondrop=e=>{e.preventDefault();dz.classList.remove('over');if(e.dataTransfer.files.length)importMedia(e.dataTransfer.files[0],false)};
   break;
  case 'precise':
   dialogUI('Ajustar trecho',`<div class="now-playing">${trackInfo(t)}</div>
   <p class="lead">O trecho acompanha os ${num(d.clip.duration)} s do vídeo. Escolha um início entre 0 e ${num(maxStart(d))} segundos.</p>
    <label class="field">Início em segundos<input class="input" id="exact" type="number" inputmode="decimal" value="${d.start}" min="0" max="${maxStart(d)}" step=".1"></label>
    <div class="error" id="modal-error" role="status"></div>`,
    closeButton()+button('exact-ok','Aplicar','check'),'small');
   $('#exact').onkeydown=e=>{if(e.key==='Enter')exactOK()};
   break;
  case 'emoji':
   dialogUI('Adicionar emoji',`<div class="emoji-grid">${'🔥 🌅 🛹 ⚡ 🚀 💥 ✨ 🎧 😎 👀 🌊 🏄 🤙 💜 🎮 🎬 🏍️ 💫 😅 🌴 🏆 🫶 🥶 💯'.split(' ').map(s=>button('emoji-pick',s,'','emoji',s)).join('')}</div>`,'','small');break;
  case 'time':timeDialog();break;
  case 'review':reviewDialog();break;
  case 'scheduled':scheduledDialog(data.job);break;
  case 'details':receiptDialog(data.job);break;
  case 'manual':manualDialog(data.job,data.net);break;
  case 'cancel-job':confirmDialog('Cancelar agendamento?','O corte ficará na agenda com a indicação de cancelamento. Você poderá usá-lo como modelo para uma nova publicação.','cancel-ok','Cancelar agendamento');break;
  case 'delete-job':confirmDialog('Excluir registro?','Esta ação remove o registro da agenda local. Não afeta publicações ou contas reais.','delete-ok','Excluir');break;
  case 'load-job':confirmDialog('Abrir no estúdio?','O corte atual será guardado como rascunho antes de abrir o item selecionado.','load-ok','Salvar e abrir');break;
 }
}
function confirmDialog(title,txt,action,label){dialogUI(title,`<p class="lead">${txt}</p>`,closeButton('Voltar')+button(action,label),'small')}
function choice(action,id,ic,title,sub,on){return `<button class="choice" data-action="${action}" data-id="${id}" aria-pressed="${on}">${icon(ic,20)}<span><b>${title}</b><small>${sub}</small></span><span class="checkmark">${icon('check',13)}</span></button>`}
function linksDialog(){
 const d=draft;
 dialogUI('Vínculo nativo',`<div class="now-playing">${trackInfo(d.track)}<b class="period">${rangeLabel(d)}</b></div>
 <p class="lead">O botão de som deve abrir a página da gravação exata. Neste teste, as referências são fictícias.</p>
 <div class="link-list">${sortedNets(d).map(n=>{
  const v=verdict(d,n);
  return `<section class="net-detail"><div class="spread"><b class="row">${social(n,20)} ${NETWORKS[n].name}</b>${badge(v.title,stateTone(v.kind))}</div><p>${v.reason}</p><button class="text-action" data-action="sound-page" data-id="${n}">${apiID(d,n)} ${icon('arrow-up-right',14)}</button></section>`;
 }).join('')||'<p class="lead">Marque uma rede para ver o resultado.</p>'}</div>
 ${hint('flask-conical','A associação automática é simulada. Nenhuma conta real será alterada.') }`,closeButton('Fechar')+button('nav','Ver potencial','chart-line','primary','impact'));
}
function soundPage(data){
 const d=data.job?.data||draft,n=data.net||d.active;
 const actual=data.job?.results?.[n]?.actual;
 const divergent=actual&&actual!==apiID(d,n);
 let t=divergent?(TRACKS.find(x=>actual.endsWith(x.code))||{...d.track,title:d.track.title+' (outra versão)',art:224}):d.track;
 dialogUI('Página do som',`<div class="sound-demo"><div class="row">${social(n,22)} ${NETWORKS[n].format} ${badge('Simulação','violet')}</div><img src="${cover(t)}" class="sound-cover" alt="">
 <h2>${esc(t.title)}</h2><p>${esc(t.artist)}</p>${badge(actual||apiID(d,n),divergent?'bad':'dim')}</div>
 ${detail('Conta',esc(d.profile.handle))}${detail('Trecho solicitado',rangeLabel(d))}
 ${hint(divergent?'triangle-alert':'info',divergent?'Este botão abriu uma versão diferente. O ID solicitado era '+apiID(d,n)+'.':actual?'Este é o destino simulado do botão de som após a publicação.':'Esta é a página esperada no exemplo, sem confirmação real da rede.',divergent?'bad':'') }`,
 data.job?button('back-receipt','Voltar ao resultado','arrow-left','secondary'):button('links','Ver vínculos','link-2','secondary'), 'small');
}

function allSongs(){
 const custom=customSongs.slice();
 if(draft.track.local&&trackURL(draft.track)&&!custom.some(t=>t.id===draft.track.id))custom.unshift(draft.track);
 return [...custom,...TRACKS];
}
function libraryDialog(){
 modalData.filter='all';
 dialogUI('Escolher música',`<label class="search-field">${icon('search',18)}<input type="search" placeholder="Buscar música ou artista" id="song-q" maxlength="90" aria-label="Buscar música ou artista"></label>
 <div class="filters" id="library-tabs">${[['all','Todas'],['hot','Em alta'],['starred','Favoritas'],['cml','Comerciais']].map(([k,label])=>`<button data-action="filter-library" data-id="${k}" aria-pressed="${k==='all'}">${label}</button>`).join('')}</div>
 <div class="songs" id="song-list"></div>
 <p class="small-note">Faixas de demonstração. Confira a disponibilidade para o uso selecionado à direita. Toque na capa para escutar.</p>`,
 button('upload-song','Usar meu áudio','upload','secondary')+closeButton('Voltar'),'wide');
 $('#song-q').oninput=renderSongs;renderSongs();
}
function renderSongs(){
 const input=normalize($('#song-q').value),filter=modalData.filter;
 $$('#library-tabs button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.id===filter)));
 const out=allSongs().filter(t=>
  normalize(t.title+' '+t.artist+' '+t.style+' '+t.tag).includes(input)&&
  (filter==='all'||(filter==='hot'&&t.tag==='Em alta')||(filter==='starred'&&db.stars.includes(t.id))||(filter==='cml'&&t.commercial)));
 $('#song-list').innerHTML=out.map(t=>{
  const d={...draft,track:t,start:Math.min(t.start,Math.max(0,t.duration-draft.clip.duration))};
  const on=t.id===draft.track.id,heart=db.stars.includes(t.id),playing=libraryAudio?.src===trackURL(t);
  return `<div class="song-row ${on?'selected':''}">
   <button class="song-audition ${playing?'active':''}" style="background-image:url('${cover(t)}')" data-action="listen" data-id="${t.id}" ${attr((playing?'Pausar ':'Ouvir ')+t.title)}>${icon(playing?'pause':'play',14,'solid')}</button>
   <button class="song-select" data-action="set-song" data-id="${t.id}"><span class="track-name">
   <b>${esc(t.title)}</b><span>${esc(t.artist)} · ${t.bpm? t.bpm+' BPM':esc(t.style)}</span></span>
   <span class="library-meta"><span class="song-style">${esc(t.style)}</span>
   <span class="mini-nets">${sortedNets(d).map(n=>{const v=verdict(d,n);return `<span class="dotwrap ${stateTone(v.kind)}" aria-label="${NETWORKS[n].name+' '+v.title}">${social(n,16)}<i></i></span>`}).join('')}</span>
   <span class="current-song">${on?icon('check',17):icon('chevron-right',15)}</span></span></button>
   <button class="square ${heart?'purple':''}" aria-pressed="${heart}" data-action="star" data-id="${t.id}" ${attr((heart?'Remover dos favoritos · ':'Favoritar · ')+t.title)}>${icon('heart',16,heart?'solid':'')}</button></div>`
 }).join('')||`<div class="empty small-empty">${icon('music-2',25)}<b>Nenhuma faixa encontrada</b><p>Experimente outra busca ou ouça um arquivo seu.</p></div>`;
 $('#song-list').insertAdjacentHTML('beforeend',`<div class="legend"><span class="good">●</span> Automático <span class="bad">●</span> Restrito</div>`);
}
function customSongDialog(file){
 dialogUI('Seu áudio no teste',`<p class="lead">O arquivo serve de referência local. Informe o título e o artista para simular o vínculo nas redes selecionadas. Não validamos direitos ou correspondências reais.</p>
  <div class="fields">
  <label class="field">Música<input class="input" id="local-title" maxlength="65" value="${esc(file.file.replace(/\.[^.]*$/,'').slice(0,65))}"></label>
  <label class="field">Artista<input class="input" id="local-artist" placeholder="Artista de referência" maxlength="60"></label>
  </div>
  <label class="checkbox"><input id="local-rights" type="checkbox">Simular autorização promocional</label>
  <p class="small-note">Usamos até 120 s do arquivo. Ao recarregar a página, você precisará importá-lo de novo.</p>
  <p class="error" id="modal-error" role="status"></p>`,closeButton()+button('local-ok','Usar referência','check'));
}
function timeDialog(){
 const d=draft;
 dialogUI('Quando publicar?',`<div class="choices">
  ${choice('timing','now','send','Agora','Simular o envio após sua confirmação.',!!d.now)}
  ${choice('timing','later','calendar-clock','Agendar','Escolher a data e o horário da simulação.',!d.now)}
  </div><div id="time-data" ${d.now?'hidden':''}>
  <div class="fields"><label class="field">Data<input type="date" class="input" id="new-date" min="${plusDate(0)}" value="${esc(d.date)}"></label>
  <label class="field">Horário<input type="time" class="input" id="new-time" value="${esc(d.time)}"></label></div>
  <div class="filters quick-days">${[0,1,2].map(i=>button('quick-date',pretty(plusDate(i)),'','compact',String(i))).join('')}</div>
  <div class="small-note">Horário de Brasília (UTC−3)</div></div>
  <div class="error" id="modal-error" role="status"></div>`,
  closeButton()+button('time-ok','Aplicar','check'),'small');
 modalData.now=d.now;
}
function reviewDialog(){
 const d=draft;const c=counts(d);
 const actionName=d.now?'Simular publicação':'Confirmar agendamento';
 dialogUI('Revisar publicação',`<div class="review-head"><img src="${poster(d.clip)}" alt=""><div>
  <b>${esc(d.clip.file)}</b>
  <p>${esc(d.profile.handle)} · ${num(d.clip.duration)} s · ${d.usage==='promo'?'Promocional':'Uso pessoal'}</p>
  <div class="review-caption">${esc(d.caption||'Sem legenda')}</div></div></div>
  ${detail('Quando',timeLabel(d)+(d.now?'':' · Brasília'))}
  ${detail('Música',esc(d.track.title)+' · '+rangeLabel(d))}
  ${detail('Volumes','Original '+d.org+'% · Música '+d.music+'%')}
  <div class="subhead">Destinos · ${d.nets.length===1?'1 rede':d.nets.length+' redes'}</div>
  ${sortedNets(d).map(n=>{const v=verdict(d,n);return `<div class="row net-review">${social(n,18)}${NETWORKS[n].name}<span class="spacer"></span>${badge(v.title,stateTone(v.kind))}</div>`}).join('')}
  <div class="title-small audience-title"><b>Visibilidade</b><small>Escolha para este corte</small></div>
  <div class="two" id="audience">${[['public','globe','Público'],['private','lock-keyhole','Somente eu']].map(([id,ic,name])=>`<button class="secondary" data-action="audience" data-id="${id}" aria-pressed="false">${icon(ic,16)} ${name}</button>`).join('')}</div>
  ${c.auto?`<details class="test-event"><summary>${icon('flask-conical',15)} Testar um imprevisto ${icon('chevron-down',14)}</summary>
  <div class="fields"><label class="field">Evento<select class="input" id="event">${Object.entries(EVENTS).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select></label>
  <label class="field">Rede afetada<select class="input" id="event-net">${sortedNets(d).map(n=>`<option value="${n}">${NETWORKS[n].name}</option>`).join('')}</select></label></div>
  </details>`:''}
  <p class="error" id="modal-error" role="status"></p>
  <div class="small-note">Sua confirmação vale para este corte. Nenhuma rede real receberá o vídeo.</div>`,
  closeButton('Voltar')+primaryEnd('commit',actionName,d.now?'send':'calendar-check'));
 modalData.audience='';
}
function scheduledDialog(job){
 const d=job.data;
 dialogUI('Agendamento simulado',`<div class="success-stamp">${icon('calendar-check',35)}</div>
  <center><h2>${pretty(d.date,true)}, às ${esc(d.time)}</h2><p class="lead">Horário de Brasília · ${d.nets.length===1?'1 rede':d.nets.length+' redes'}</p></center>
  <div class="now-playing">${trackInfo(d.track)}${netList(d)}</div>
  ${hint('fast-forward','Use “Simular horário” para ver o que aconteceria na publicação. O relógio não dispara envios.') }`,
  button('nav','Ver agenda','','secondary','agenda')+button('simulate','Simular horário','fast-forward','primary',job.id),'small');
}
function descriptionFor(job,n,r){
 const st={
  ok:['Vínculo confirmado','A versão e o ID do som conferem com a escolha aprovada.'],
  manual:['Pendente','Este registro anterior ficou sem confirmação de envio.'],
  check:['Conferir vínculo','Este registro anterior ainda não tem uma confirmação do som.'],
  missing:['Aguardando prova','O vídeo recebeu um protocolo, mas falta o ID final do som. Consulte o recibo sem reenviar.'],
  expired:['Faixa indisponível','A faixa saiu do catálogo antes do envio. Nenhum vídeo foi publicado nesta rede e não houve substituição.'],
  wrong:['Versão divergente','O ID recebido não é o solicitado. A divergência exige revisão. Nenhum segundo envio será feito.'],
  done:['Conferido no app','Você simulou a confirmação manual do vínculo. Este caso não foi totalmente automático.']
 };
 return st[r.kind]||['Sem registro',''];
}
function receiptDialog(job){
 const d=job.data;const processed=job.status==='processed';
 const [label,tone]=jobStage(job);
 const total=Object.values(job.results||{}).filter(x=>['ok','done'].includes(x.kind)).length;
 const info=processed?`<b>${total} de ${d.nets.length} vínculos confirmados</b>`:`<b>${esc(d.clip.file)}</b>`;
 dialogUI(processed?'Resultado da simulação':'Detalhes da publicação',`
  <div class="spread receipt-title">${info}${badge(label,tone)}</div>
  <p class="small-note">${esc(d.profile.handle)} · ${timeLabel(d)}${job.audience?' · '+(job.audience==='public'?'Público':'Somente eu'):''}</p>
  <div class="now-playing">${trackInfo(d.track)}<b class="period">${rangeLabel(d)}</b></div>
  <div class="link-list">${sortedNets(d).map(n=>{
   const r=job.results?.[n],v=verdict(d,n);
   const [title,txt]=r?descriptionFor(job,n,r):[v.title,v.reason];
   const id=apiID(d,n);
   return `<section class="net-detail"><div class="spread"><b class="row">${social(n,19)} ${NETWORKS[n].name}</b>${badge(title,stateTone(r?.kind||v.kind))}</div><p>${txt}</p>
    ${r?`<div class="proof-ids"><span>Esperado <b>${id}</b></span><span>Recebido <b>${r.actual||'—'}</b></span></div>
    <div class="receipt-links"><small>${r.receipt||'Sem envio'}</small>
     ${r.actual?button('open-sound','Abrir som','arrow-up-right','text-action',n):
     ['manual','check','missing'].includes(r.kind)?button('manual',r.kind==='manual'?'Simular etapa manual':r.kind==='missing'?'Consultar recibo':'Simular conferência','chevron-right','text-action',n):''}</div>`:''}</section>`;
  }).join('')}</div>
  <p class="small-note">Simulação local. Estes identificadores não existem nas redes.</p>`,
 job.status==='scheduled'?button('cancel-job','Cancelar agendamento','','secondary',job.id)+button('simulate','Simular horário','fast-forward','primary',job.id):
 button('delete-job','Excluir','trash-2','secondary',job.id)+button('load-job',job.status==='draft'?'Editar rascunho':'Usar como modelo',job.status==='draft'?'pencil':'copy','primary',job.id));
}
function manualDialog(job,n){
 const r=job.results[n],manual=r.kind==='manual',query=r.kind==='missing';
 dialogUI(query?'Consultar recibo':manual?'Terminar no aplicativo':'Conferir a música',
 `<div class="mock-request">${social(n,28)}<b>${NETWORKS[n].name}</b>${badge('Simulação','violet')}</div>
 <div class="now-playing">${trackInfo(job.data.track)}</div>
 ${detail('Referência',esc(r.expected))}${detail('Trecho',rangeLabel(job.data))}
 <p class="lead">${manual?'Simule a abertura do app, a seleção desta versão e a confirmação da publicação pelo usuário.':query?'Simule uma resposta tardia que identifica a música no mesmo post, sem repetir o envio.':'Simule a abertura do botão de som pelo usuário e a comparação com a página esperada.'}</p>`,
 button('back-receipt','Voltar','','secondary')+button('manual-ok',query?'Obter confirmação':manual?'Concluir no app':'Confirmar vínculo','check'),'small');
}
