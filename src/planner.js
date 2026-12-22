/* Agenda local. Só "Simular horário" avança um item programado. */
const statusFilters={all:'Tudo',scheduled:'Agendadas',draft:'Rascunhos',processed:'Resultados'};
const datesFor=j=>j.status==='draft'||j.data.now?zoned(new Date(j.created)).date:j.data.date;
const timeFor=j=>j.status==='draft'||j.data.now?zoned(new Date(j.created)).time:j.data.time;
const jobWhen=j=>when(datesFor(j),timeFor(j));
const dateObject=date=>new Date(date+'T12:00:00-03:00');
const weekday=date=>(dateObject(date).getUTCDay()+6)%7;
const monthText=(day,short=false)=>dateObject(day).toLocaleDateString('pt-BR',{month:short?'short':'long',timeZone:'America/Sao_Paulo'}).replace('.','');
let week=0,filterDate='',jobQuery='',ordering='recent';
function clearAgenda(){modeFilter='all';week=0;filterDate='';jobQuery='';ordering='recent'}
function weekStart(){return week*7-weekday(plusDate(0))}
function focusDay(date){
 const diff=Math.round((dateObject(date)-dateObject(plusDate(0)))/86400000);
 week=Math.floor((diff+weekday(plusDate(0)))/7);
}
function calendarWeek(){
 const base=weekStart(),from=plusDate(base),to=plusDate(base+6);
 const today=plusDate(0),same=from.slice(0,7)===to.slice(0,7);
 const title=same?monthText(from)+' '+from.slice(0,4):monthText(from,true)+' – '+monthText(to,true)+' '+to.slice(0,4);
 return `<section class="calendar-week panel" aria-label="Calendário semanal">
 <div class="spread calendar-bar">
  <div class="row"><h2>${title}</h2>${iconButton('move-week','chevron-left','Semana anterior','-1')}${iconButton('move-week','chevron-right','Próxima semana','1')}</div>
  <div class="row"><span class="tz">${icon('clock-3',14)} Horário de Brasília</span>${button('move-week','Hoje','','secondary compact','0')}</div>
 </div>
 <div class="calendar-grid">${Array.from({length:7},(_,i)=>{
   const day=plusDate(base+i),selected=filterDate===day;
   const inDay=db.jobs.filter(j=>j.status!=='cancelled'&&datesFor(j)===day);
   const thumbnail=inDay.length?poster(inDay[0].data.clip):'';
   const dateLabel=dateObject(day).toLocaleDateString('pt-BR',{dateStyle:'full',timeZone:'America/Sao_Paulo'});
   return `<button class="cal-day ${day===today?'today':''}" data-action="filter-day" data-id="${day}" ${attr(dateLabel+' · '+inDay.length+' '+(inDay.length===1?'item':'itens'))} aria-pressed="${selected}">
   ${thumbnail?`<img class="day-art" src="${esc(thumbnail)}" alt="">`:''}
   <span class="week-label">${['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'][i]}</span><b>${Number(day.slice(8))}</b>
   <span class="day-dots">${inDay.slice(0,4).map(j=>`<i class="${jobStage(j)[1]}"></i>`).join('')}${inDay.length>4?'<small>+'+(inDay.length-4)+'</small>':''}</span>
   </button>`
 }).join('')}</div>
 </section>`;
}
function agenda(){
 const totals=Object.fromEntries(Object.keys(statusFilters).map(key=>[key,db.jobs.filter(j=>key==='all'||j.status===key).length]));
 main.innerHTML=`<div class="title-row"><h1>Agenda</h1>${button('new','Nova publicação','plus')}</div>
 ${calendarWeek()}
 <div class="agenda-line"><div class="filters">${Object.entries(statusFilters).map(([id,label])=>`<button data-action="filter-job" data-id="${id}" aria-pressed="${modeFilter===id}">${label}<small>${totals[id]}</small></button>`).join('')}</div>
 <div class="row job-search">
 <label class="search-field">${icon('search',16)}<input type="search" id="job-query" maxlength="100" value="${esc(jobQuery)}" placeholder="Buscar publicação" aria-label="Buscar publicação"></label>
 <label class="soft-select">${icon('arrow-up-down',15)}<select aria-label="Ordenar publicações" id="job-order"><option value="recent">Recentes</option><option value="time" ${ordering==='time'?'selected':''}>Por horário</option></select>${icon('chevron-down',15)}</label>
 </div></div>
 ${filterDate?`<button class="filter-clear" data-action="filter-day" data-id="${filterDate}">${icon('calendar-days',14)}${pretty(filterDate,true)} ${icon('x',14)}</button>`:''}
 <div id="job-list"></div>
 <div class="spread agenda-end"><p class="disclaimer row">${icon('flask-conical',16)} Simulação local. O relógio não dispara envios.</p>
 ${db.jobs.some(j=>j.example)?button('clear-examples','Remover exemplos','trash-2','muted-link'):db.jobs.length?button('examples','Carregar exemplos','sparkles','muted-link'):''}</div>`;
 $('#job-query').oninput=e=>{jobQuery=e.target.value;agendaList()};
 $('#job-order').onchange=e=>{ordering=e.target.value;agendaList()};
 agendaList();
}
function agendaList(){
 const list=db.jobs.filter(j=>(modeFilter==='all'||j.status===modeFilter)&&(!filterDate||datesFor(j)===filterDate)
  &&normalize([j.data.caption,...Object.values(j.data.captions||{}),j.data.clip.file,j.data.track.title,j.data.track.artist,j.data.profile.handle,jobStage(j)[0],...j.data.nets.map(n=>NETWORKS[n].name)].join(' ')).includes(normalize(jobQuery)));
 if(ordering==='time')list.sort((a,b)=>jobWhen(a)-jobWhen(b));
 const out=$('#job-list'),empty=!db.jobs.length;
 if(!list.length){
  out.innerHTML=`<section class="panel empty zero-jobs">
   ${empty?`<div class="deck-back" style="${printStyle(draft.track)}">${audioRibbon()}</div><div class="deck-clips" aria-hidden="true">${[CLIPS[1],CLIPS[0],CLIPS[2]].map(c=>`<img alt="" src="${poster(c)}">`).join('')}<i>${icon('calendar-clock',19)}</i></div>`:`<div class="empty-icon">${icon('calendar-search',28)}</div>`}
   <h2>${empty?'Sua primeira semana no Pulso':'Nenhum item encontrado'}</h2>
   <p>${empty?'Agende um vídeo no estúdio ou explore uma semana de exemplo com rascunhos, agendamentos e resultados.':'Tente outra data, um novo termo ou limpe os filtros.'}</p>
   <div class="row">${empty?button('examples','Ver exemplos','calendar-days','secondary')+primaryEnd('go-studio','Abrir estúdio'):button('all-jobs','Limpar filtros','rotate-ccw','secondary')}</div>
  </section>`;return
 }
 out.innerHTML=`<section class="panel queue">${list.map(j=>{
  const d=j.data,[status,tone]=jobStage(j),scheduled=j.status==='scheduled',draftMode=j.status==='draft';
  const btnId=scheduled?'simulate':draftMode?'load-job':'details',btnLabel=scheduled?'Simular horário':draftMode?'Continuar':'Ver detalhes';
  const remaining=Object.values(j.results||{}).filter(r=>['ok','done'].includes(r.kind)).length;
  const image=poster(d.clip),name=d.caption.trim().split('\n')[0]||d.clip.file;
  const time=draftMode?'Sem horário':pretty(datesFor(j))+', '+esc(timeFor(j));
  const clock=scheduled?`<button data-action="reschedule" data-id="${j.id}" class="date-change" ${attr('Reagendar publicação')}>${time} ${icon('pencil',13)}</button>`:time;
  return `<div class="queue-item">
   <button class="queue-main" data-action="details" data-id="${j.id}">
   <span class="queue-image">${image?`<img alt="" src="${image}">`:icon('film',21)}<small>${stamp(d.clip.duration)}</small></span>
   <span class="job-name"><b>${esc(name)}</b><small>${edition(d.track,'job-art')} ${esc(d.track.title)} <i>·</i> ${esc(d.profile.handle)}</small>${netList(d)}</span></button>
   <div class="job-when"><strong>${clock}</strong><small>${j.example?'Exemplo':d.usage==='promo'?'Promocional':'Uso pessoal'}</small></div>
   <div class="job-status">${badge(status,tone)}${j.status==='processed'?`<small>${remaining}/${d.nets.length} vínculos confirmados</small>`:''}</div>
   <div class="job-buttons">${button(btnId,btnLabel,scheduled?'fast-forward':'',scheduled?'soft compact':'secondary compact',j.id)}
   ${iconButton('details','ellipsis','Detalhes do item',j.id)}</div>
  </div>`;
 }).join('')}</section>`;
}
function reschedule(job,date,time){
 if(job?.status!=='scheduled')return;
 job.data.date=date;job.data.time=time;job.data.now=false;
 save(false);clearAgenda();focusDay(date);showTab('agenda',false);
 note('Reagendada para '+pretty(date,true).toLowerCase()+', às '+time+'.');
}
function addExamples(){
 if(db.jobs.some(j=>j.example))return;
 const values=[
  ['scheduled',1,'19:30',1,'orla',['tk','ig'],'ok'],
  ['scheduled',2,'12:00',2,'noite',ALL,'ok'],
  ['draft',0,'16:00',0,'lenta',ALL,'ok'],
  ['processed',-1,'17:45',1,'vento',ALL,'ok'],
  ['processed',-2,'13:20',2,'sinal',['yt','ig'],'missing']
 ];
 const jobs=values.map(([status,i,time,clip,id,nets,event])=>{
  const t=getSong(id),d={...fresh(draft.profile),clip:CLIPS[clip],caption:CLIPS[clip].caption,track:t,start:t.start,nets:[...nets],active:nets[0],now:false,date:plusDate(i),time};
  const job={id:uid(),status:status==='draft'?'draft':'scheduled',created:i<0?when(d.date,d.time):Date.now(),example:true,data:d,event,eventNet:nets[0],audience:'public'};
  if(status==='processed'){simulateJob(job);job.finished=job.created}
  return job;
 });
 db.jobs.push(...jobs);save(false);clearAgenda();showTab('agenda',false);note('Cinco exemplos adicionados à agenda local.');
}
Object.assign(proActions,{
 'move-week':id=>{week=+id===0?0:clamp(week+Number(id),-5200,5200);filterDate='';agenda()},
 'filter-day':id=>{filterDate=filterDate===id?'':id;agenda()},
 'all-jobs':()=>{clearAgenda();agenda()},
 reschedule:(id,el,job)=>{if(job?.status==='scheduled')showDialog('time',{job})},
 examples:addExamples,'clear-examples':()=>showDialog('discard-examples'),
 'discard-samples':()=>{
  if(db.jobs.some(j=>j.example&&j.id===draft.savedId))delete draft.savedId;
  db.jobs=db.jobs.filter(j=>!j.example);save(false);clearAgenda();showTab('agenda',false);note('Exemplos removidos.');
 }
});
proDialogs['discard-examples']=()=>confirmDialog('Remover os exemplos?','O Pulso vai retirar da agenda apenas os exemplos carregados. Suas publicações continuam salvas.','discard-samples','Remover');

/* O resultado varia com o número de cortes, permissões e premissas do estúdio. */
let forecastMonth=12;
function drawProjection(p,m){
 const host=$('#projection');if(!host)return;
 const forecast=i=>m.monthly*i-p.setup;
 const series=Array.from({length:13},(_,i)=>forecast(i));
 const min=Math.min(0,...series),max=Math.max(0,...series),delta=max-min||1;
 const points=series.map((v,i)=>[i*50,112-100*(v-min)/delta]);
 const zero=112-100*(0-min)/delta,edge=series[12]>=0?'good':m.monthly>0?'violet':'bad';
 const cross=m.payback>0&&m.payback<=12?m.payback*50:null;
 host.innerHTML=`<div class="forecast-info">
 <span class="eyebrow">${icon('chart-no-axes-combined',17)} Projeção anual</span>
 <h2 id="proj-title"></h2><strong id="proj-value"></strong><p id="proj-detail"></p></div>
 <div class="forecast-graph ${edge}"><div class="forecast-stage">
 <svg viewBox="0 0 600 124" preserveAspectRatio="none" role="img" aria-label="Saldo estimado, de ${esc(money(series[0]))} a ${esc(money(series[12]))} em 12 meses.">
 <defs><linearGradient id="forecast-fill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="currentColor" stop-opacity=".24"/><stop offset="1" stop-color="currentColor" stop-opacity=".025"/></linearGradient></defs>
 ${[0,1,2,3,4].map(i=>`<line x1="${i*150}" y1="0" x2="${i*150}" y2="124" stroke="#8883a2" stroke-opacity=".18" stroke-dasharray="4 5"/>`).join('')}
 <path d="M0,${zero} L${points.join(' L')} L600,${zero}Z" fill="url(#forecast-fill)"/>
 <line x1="0" x2="600" y1="${zero}" y2="${zero}" stroke="#9290a5" stroke-opacity=".55" stroke-dasharray="4 5"/>
 <path d="M${points.join(' L')}" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linecap="round"/>
 </svg>
 ${cross===null?'':`<i class="pay-point" style="left:${cross/6}%;top:${zero*100/124}%" title="Equilíbrio"></i>`}
 <i class="proj-marker"></i>
 <input id="proj-month" type="range" aria-label="Mês da projeção" min="0" max="12" step="1" value="${forecastMonth}">
 </div>
 <div class="forecast-labels">${[0,3,6,9,12].map(i=>`<button data-action="choose-month" data-id="${i}">${i===0?'Início':i+' meses'}</button>`).join('')}</div></div>`;
 const pick=()=>{
  const i=forecastMonth=+$('#proj-month').value;
  $('#proj-title').textContent=i===0?'Saldo inicial':'Saldo em '+i+(i===1?' mês':' meses');
  $('#proj-value').textContent=money(series[i]);
  $('#proj-value').className=series[i]<0?'bad':'good';
  $('#proj-detail').textContent=i?num(i*m.hours)+' h poupadas · '+money(p.setup+i*p.expense)+' de custo total.':'Desembolso inicial antes da primeira publicação.';
  $('#proj-month').setAttribute('aria-valuetext',$('#proj-title').textContent+', '+money(series[i]));
  $('.proj-marker').style.left=i/12*100+'%';$('.proj-marker').style.top=points[i][1]/124*100+'%';
  $$('.forecast-labels button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.id===i)));
 };
 $('#proj-month').oninput=pick;pick();
}
proActions['choose-month']=id=>{const input=$('#proj-month');input.value=id;input.oninput()};

