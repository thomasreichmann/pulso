/* A confirmação cobre o conjunto visível de redes. Visibilidade nunca é herdada de outro post. */
function reviewTiming(){
 const now=modalData.now;
 return now?{now:true}:{now:false,date:$('#review-date').value,time:$('#review-time').value};
}
function reviewDialog(data){
 const d=draft,t=d.track;
 const now=data.now??d.now;
 const whenToSend=now&&!(when(d.date,d.time)>Date.now())?suggest():d;
 data.now=now;
 data.audience??='';
 const netNames=sortedNets(d);
 const custom=netNames.filter(n=>d.captions?.[n]!=null);
 const row=(action,id,ic,txt)=>`<button type="button" class="secondary" data-action="${action}" data-id="${id}" aria-pressed="false">${icon(ic,16)} ${txt}</button>`;
 const summary=`<div class="review-summary"><div class="review-head">
 ${poster(d.clip)?`<img src="${poster(d.clip)}" alt="">`:''}
 <div><b>${esc(d.profile.handle)}<span> · ${num(d.clip.duration)} s · ${d.usage==='promo'?'Promocional':'Uso pessoal'}</span></b>
 <div class="review-caption">${esc(custom.length===netNames.length?'Legenda personalizada em cada rede':d.caption||'Sem legenda')}</div></div></div>
 <button data-action="revise-music" class="review-music print-band" ${attr('Trocar música · '+t.title+' · '+rangeLabel(d))} style="${printStyle(t)}">${scene(t,'strip-scene')}${trackInfo(t)}
 <div class="review-period">${icon('audio-lines',15)} ${rangeLabel(d)}</div>${icon('pencil',15)}</button></div>`;
 const dest=`<div class="review-scope">
  <div class="review-heading"><b>${d.nets.length===1?'Destino':'Destinos'}</b><span class="good">${icon('link-2',15)} ${d.nets.length===1?'Música vinculada':'Mesma música nas '+netCount(d)}</span></div>
  <div class="review-sites">${netNames.map(n=>`<div class="review-site" title="${platformName(n)}">${social(n,18)} ${networkLabel(n)} ${icon('check',14,'good')}</div>`).join('')}</div>
  <details class="review-extra">
   <summary>${custom.length?'Ver legendas por rede':'Ver legenda, volumes e IDs'} ${icon('chevron-down',15)}</summary>
   <div class="review-extras">
   ${detail('Vídeo',esc(d.clip.file))}${detail('Volume','Vídeo '+d.org+'% · Música '+d.music+'%')}
   ${netNames.map(n=>`<div class="review-network"><strong>${social(n,16)}${platformName(n)}</strong><code>${esc(apiID(d,n))}</code></div>
   ${custom.length?`<p class="review-copy">${esc(captionFor(d,n)||'Sem legenda')}</p>`:''}`).join('')}
   ${!custom.length?`<p class="review-copy">${esc(d.caption||'Sem legenda')}</p>`:''}
   </div>
  </details></div>`;
 dialogUI('Revisar publicação',`${summary}${dest}
 <section class="review-section" aria-labelledby="when-title">
 <div class="review-heading"><b id="when-title">Quando publicar?</b><span class="review-zone" ${now?'hidden':''}>Horário de Brasília</span></div>
 <div class="two" id="review-mode" role="group" aria-labelledby="when-title">${row('review-mode','now','send','Agora')}${row('review-mode','later','calendar-days','Agendar')}</div>
 <div class="when-later" ${now?'hidden':''}>
  <div class="fields">
   <label class="field">Data<span class="date-field"><input type="date" class="input" id="review-date" min="${plusDate(0)}" value="${esc(data.date||whenToSend.date)}"><span aria-hidden="true" class="date-display"></span></span></label>
   <label class="field">Horário<span class="date-field"><input type="time" class="input" id="review-time" value="${esc(data.time||whenToSend.time)}"><span aria-hidden="true" class="date-display"></span></span></label>
  </div>
  <div class="review-days">${[0,1,2].map(i=>button('review-day',pretty(plusDate(i)),'','compact',String(i))).join('')}</div>
 </div></section>
 <section class="review-section" aria-labelledby="privacy-title">
  <div class="review-heading"><b id="privacy-title">Quem pode ver?</b><span class="visibility-hint">Escolha uma opção</span></div>
  <div class="two" id="audience" role="group" aria-labelledby="privacy-title">${row('audience','public','globe','Público')}${row('audience','private','lock-keyhole','Somente eu')}</div>
 </section>
 <p class="error" id="modal-error" role="alert"></p>
 <details class="test-event"><summary>${icon('flask-conical',15)} Testar um imprevisto ${icon('chevron-down',14)}</summary>
  <div class="fields"><label class="field">Evento<select class="input" id="event">${Object.entries(EVENTS).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select></label>
  <label class="field">Rede afetada<select class="input" id="event-net">${netNames.map(n=>`<option value="${n}">${NETWORKS[n].name}</option>`).join('')}</select></label></div>
 </details>`,
 `<div class="demo-notice">${icon('flask-conical',14)} Simulação · Nenhuma rede receberá o vídeo.</div>
 ${closeButton('Voltar')}<button class="primary" data-action="commit" aria-describedby="privacy-title"></button>`,'release');
 for(const field of $$('.when-later input'))field.oninput=()=>refreshReview();
 if(data.event){$('#event').value=data.event;$('#event-net').value=data.net;$('.test-event').open=data.event!=='ok'}
 if(data.scroll)$('.sheet-body',sheet).scrollTop=data.scroll;
 refreshReview();
}
function refreshReview(validate=false){
 if(modal!=='review')return false;
 const d={...draft,...reviewTiming()},a=modalData.audience;
 const invalid=valid(d);
 const error=invalid.includes('horário')?'Escolha Agora ou defina um horário futuro em Brasília.':invalid;
 $('#review-date + .date-display').innerHTML=(d.date?d.date.split('-').reverse().join('/'):'Escolher data')+icon('calendar-days',16);
 $('#review-time + .date-display').innerHTML=esc(d.time||'Escolher hora')+icon('clock-3',16);
 $('.when-later').hidden=d.now;
 $('.review-zone').hidden=d.now;
 for(const b of $$('#review-mode button'))b.setAttribute('aria-pressed',String((b.dataset.id==='now')===d.now));
 for(const b of $$('.review-days button'))b.setAttribute('aria-pressed',String(plusDate(Number(b.dataset.id))===d.date));
 for(const b of $$('#audience button'))b.setAttribute('aria-pressed',String(b.dataset.id===a));
 $('.visibility-hint').textContent=a?'':'Escolha uma opção';
 const send=$('[data-action=commit]');
 send.disabled=!!error||!a;
 const publishLabel=(d.now?'Publicar':'Agendar')+' em '+netCount(d);
 send.innerHTML=icon(d.now?'send':'calendar-check',17)+publishLabel;
 const caption=d.now?'Simular publicação agora':'Simular agendamento para '+timeLabel(d)+' em Brasília';
 send.title=caption;send.setAttribute('aria-label',publishLabel+' · '+caption);
 $('#modal-error').textContent=error||(validate&&!a?'Escolha quem pode ver esta publicação.':'');
 return !send.disabled;
}
function studioValidation(d){
 const err=valid({...d,now:true});
 const action=$('.publish-btn'),alert=$('#validation');
 action.disabled=!!err;
 action.setAttribute('aria-disabled',String(!!err));
 action.innerHTML=`<span>Revisar<span class="publish-long"> publicação</span></span>${icon('arrow-right',17)}`;
 labelButton(action,'Revisar publicação · '+netCount(d));
 $('#select-all-slot').innerHTML=selectAllControl(d);
 if(!d.now&&when(d.date,d.time)<=Date.now())$('.time-btn span').textContent='Rever horário';
 if(!err){alert.innerHTML='';return}
 const available=ALL.filter(n=>connected(d,n));
 const [label,doit]=!d.nets.length&&available.length?['Selecionar '+(available.length===ALL.length?'as três':'redes'),'all-networks']:
  !d.nets.length||d.nets.some(n=>!connected(d,n))?['Ver contas','connections']:
  !elig(d)?['Escolher outra','commercial-picks']:
  !clipURL(d.clip)?['Escolher vídeo','choose-video']:['Escolher música','choose-song'];
 const prompt=!d.nets.length&&!available.length?'Conecte uma conta para continuar.':
 d.nets.length&&!elig(d)?'Esta música é só para uso pessoal.':err;
 alert.innerHTML=`<div>${icon('circle-alert',16)} <span>${esc(prompt)}</span></div>${button(doit,label,'arrow-right','text-action')}`;
}
function selectAllControl(d){
 if(d.nets.length&&d.nets.length<3&&ALL.filter(n=>connected(d,n)).length===3){
  return button('all-networks','Marcar todas','','text-action');
 }
 return '';
}
Object.assign(proActions,{
 'revise-music':()=>{
  const returnReview={now:modalData.now,date:$('#review-date').value,time:$('#review-time').value,
   audience:modalData.audience,event:$('#event').value,net:$('#event-net').value,scroll:$('.sheet-body',sheet).scrollTop};
  showDialog('choose-song',{returnReview});
 },
 'review-mode':id=>{
  modalData.now=id==='now';refreshReview();
  const body=$('.release .sheet-body');
  if(!modalData.now){
   const limit=body.getBoundingClientRect().bottom;
   const lower=$('#audience').getBoundingClientRect().bottom;
   if(lower>limit-6)body.scrollTop+=lower-limit+12;
  }
 },
 'review-day':id=>{$('#review-date').value=plusDate(Number(id));refreshReview()},
 'all-networks':()=>{
  draft.nets=ALL.filter(n=>connected(draft,n));
  if(!draft.nets.includes(draft.active))draft.active=draft.nets[0]||'tk';
  dirty=true;save();refreshStudio();$('.publish-btn')?.focus({preventScroll:true});
 }
});
