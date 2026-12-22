function agenda(){
 const totals={all:db.jobs.length,scheduled:db.jobs.filter(j=>j.status==='scheduled').length,draft:db.jobs.filter(j=>j.status==='draft').length,processed:db.jobs.filter(j=>j.status==='processed').length};
 const list=db.jobs.filter(j=>modeFilter==='all'||j.status===modeFilter);
 main.innerHTML=`<div class="title-row"><h1>Agenda</h1>${button('new','Nova publicação','plus')}</div>
 <div class="agenda-line"><div class="filters">${Object.entries({all:'Tudo',scheduled:'Agendadas',draft:'Rascunhos',processed:'Resultados'}).map(([id,label])=>`<button data-action="filter-job" data-id="${id}" aria-pressed="${modeFilter===id}">${label}<small>${totals[id]}</small></button>`).join('')}</div>
 <small class="row">${icon('clock-3',15)} Horário de Brasília</small></div>
 ${list.length?`<section class="panel queue">
  ${list.map(j=>{
   const d=j.data,[status,tone]=jobStage(j);
   const scheduled=j.status==='scheduled',draftMode=j.status==='draft',btnId=scheduled?'simulate':draftMode?'load-job':'details';
   const btnLabel=scheduled?'Simular horário':draftMode?'Continuar':'Ver detalhes';
   const remaining=Object.values(j.results||{}).filter(r=>['ok','done'].includes(r.kind)).length;
   return `<div class="queue-item">
    <button class="queue-main" data-action="details" data-id="${j.id}">
    <span class="queue-image">${poster(d.clip)?`<img alt="" src="${poster(d.clip)}">`:icon('film',21)}</span>
    <span class="job-name"><b>${esc(d.caption.trim().split('\n')[0]||d.clip.file)}</b><small>${icon('music-2',13)} ${esc(d.track.title)} <i>·</i> ${esc(d.profile.handle)}</small>${netList(d)}</span></button>
    <div class="job-when"><strong>${draftMode?'Sem agendamento':d.now?'Imediata':pretty(d.date)+', '+esc(d.time)}</strong><small>${d.usage==='promo'?'Promocional':'Uso pessoal'}</small></div>
    <div class="job-status">${badge(status,tone)}${j.status==='processed'?`<small>${remaining}/${d.nets.length} vínculos confirmados</small>`:''}</div>
    <div class="job-buttons">${button(btnId,btnLabel,scheduled?'fast-forward':'',scheduled?'soft compact':'secondary compact',j.id)}
    ${button('details','', 'ellipsis','square',j.id).replace('<button','<button aria-label="Detalhes do item"')}</div>
   </div>`;
  }).join('')}</section>`:
  `<section class="panel empty"><div class="empty-icon">${icon(modeFilter==='draft'?'bookmark':'calendar-days',34)}</div>
  <h2>${modeFilter==='all'?'Sua agenda começa no estúdio':'Nenhum item nesta lista'}</h2>
  <p>${modeFilter==='all'?'Salve um rascunho ou agende o vídeo de exemplo. Depois, avance até o horário para conferir os vínculos nas três redes.':'Os registros de outros tipos continuam na aba Tudo.'}</p>
  ${modeFilter==='all'?primaryEnd('go-studio','Abrir estúdio'):button('filter-job','Mostrar tudo','','secondary','all')}</section>`}
  <p class="disclaimer row">${icon('flask-conical',16)} Apenas simulações locais. O relógio não dispara publicações.</p>`;
}
function impact(){
 const p=db.plan;const d=draft;
 main.innerHTML=`<div class="title-row"><h1>Potencial de automação</h1>${button('nav','Voltar ao estúdio','arrow-left','secondary','studio')}</div>
 <div class="impact-intro"><div class="row">${trackInfo(d.track)}<div class="impact-example"><b>${num(d.clip.duration)} s de vídeo</b><small>${rangeLabel(d)}</small></div></div>
 <span class="spacer"></span>${netList(d)}${badge(d.usage==='promo'?'Promoção':'Uso pessoal','dim')}</div>
 <div id="metrics" class="metrics"></div>
 <div class="impact-grid">
 <section class="panel license-view">
 <h2>Economia por rede</h2>
 <p class="description">Estimativa mensal para o vídeo e as redes selecionadas no estúdio.</p>
 <div id="by-network"></div><div id="impact-message"></div>
 <details class="logic"><summary>${icon('calculator',16)} Como calculamos ${icon('chevron-down',15)}</summary>
 <p>Multiplicamos os cortes semanais por 52 e dividimos por 12. Para cada rede, o tempo poupado é o de finalizar o corte no aplicativo ou conferir a gravação vinculada. A tabela indica qual etapa consideramos em cada caso.</p>
 <p>O saldo mensal é o valor das horas poupadas menos o custo mensal extra. O prazo de retorno é o investimento inicial dividido pelo saldo mensal positivo.</p>
 <p>O cálculo presume que os próximos cortes seguem o mesmo fluxo. A criação e a aprovação inicial ficam fora dessa conta. Um uso bloqueado não gera economia.</p></details>
 </section>
 <section class="panel assumptions"><div class="spread"><h2>Suas premissas</h2><button data-action="reset-plan" class="muted-link">${icon('rotate-ccw',14)} Restaurar</button></div>
 <p class="description">Valores ilustrativos. Edite para o seu caso.</p>
 ${planField('perWeek','Cortes por semana',0,5000,'cortes')}
 ${planField('manual','Finalização no app',0,120,'min / rede')}
 ${planField('verify','Conferência de vínculo',0,120,'min / rede')}
 ${planField('price','Valor da sua hora',0,100000,'R$ / h')}
 ${planField('expense','Custo mensal extra',0,10000000,'R$ / mês')}
 ${planField('setup','Investimento inicial',0,100000000,'R$')}
 <div id="limit"></div></section></div>
 <p class="disclaimer row">${icon('info',16)} Estimativa de tempo e custo. Não prevê alcance, receita ou aprovação pelas redes.</p>`;
 paintImpact();
 for(const field of $$('.assumptions input')){
  field.oninput=()=>{
   if(!Number.isFinite(field.valueAsNumber))return;
   const clean=clamp(field.valueAsNumber,+field.min,+field.max);
   db.plan[field.name]=field.name==='perWeek'?Math.round(clean):+clean.toFixed(2);
   paintImpact();save(false);
  };
  field.onchange=()=>{field.value=db.plan[field.name]};
  field.onblur=field.onchange;
 }
}
function planField(name,title,min,max,unit){return `<label class="param"><span>${title}</span><span class="number-field"><input type="number" aria-label="${title}" min="${min}" max="${max}" name="${name}" value="${db.plan[name]}" step="${name==='perWeek'?'1':'any'}" inputmode="${name==='perWeek'?'numeric':'decimal'}"><small>${unit}</small></span></label>`}
function paintImpact(){
 const d=draft,p=db.plan;
 const m=planMath(d,p);
 $('#metrics').innerHTML=`
 ${metric('clock-3','Tempo poupado',num(m.hours)+' h','Estimativa mensal','violet')}
 ${metric('smartphone','Ações manuais evitadas',num(m.actions,0),'Finalizações ou conferências por mês','')}
 ${metric('trending-up','Saldo mensal',money(m.monthly),money(m.moneySaved)+' em tempo, antes dos custos',m.monthly<0?'warn':'good')}`;
 $('#by-network').innerHTML=m.rows.length?`<div class="plan-labels savings-row"><span>Rede</span><span>Etapa poupada</span><span>Horas / mês</span></div>
  ${m.rows.map(r=>`<div class="savings-row"><span>${social(r.net,18)} ${NETWORKS[r.net].name}</span>
   ${badge(r.step,m.after.blocked?'bad':'dim')}<small class="hours">${num(r.hours)} h</small></div>`).join('')}`:
   `<div class="empty small-empty"><p>Selecione uma rede no estúdio para calcular a economia.</p>${button('go-studio','Abrir estúdio','','secondary') }</div>`;
 const txt=m.after.blocked?'A música não está liberada para esta finalidade. Selecione outra faixa no estúdio.':
 `<b>${m.after.auto===1?'1 vínculo automático por corte':m.after.auto+' vínculos automáticos por corte'}.</b> Após a aprovação, o Pulso simula a publicação e a conferência da gravação em cada rede.`;
 $('#impact-message').innerHTML=m.rows.length?hint('info',txt,m.after.blocked?'bad':''):'';
 const payback=p.setup===0?'Informe o investimento inicial':m.payback===Infinity?'Sem retorno estimado':m.payback<.1?'Menos de 0,1 mês':num(m.payback)+' '+(num(m.payback)==='1'?'mês':'meses');
 $('#limit').innerHTML=`<div class="budget"><span>Custo mensal de equilíbrio</span><strong>${money(m.moneySaved)}</strong></div><div class="budget payback"><span>Retorno estimado</span><strong>${payback}</strong></div><p class="small-note">O prazo considera só o valor do tempo poupado.</p>`;
}
const metric=(ic,label,value,sub,tone)=>`<div class="panel metric"><span class="row">${icon(ic,17)}${label}</span><h2 class="${tone}">${value}</h2><small>${sub}</small></div>`;
