function impact(){
 const d=draft;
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
 <section id="projection" class="panel projection"></section>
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
 const m=planMath(d,p),maxHours=Math.max(0,...m.rows.map(r=>r.hours));
 drawProjection(p,m);
 $('#metrics').innerHTML=`
 ${metric('clock-3','Tempo poupado',num(m.hours)+' h','Estimativa mensal','violet')}
 ${metric('smartphone','Ações manuais evitadas',num(m.actions,0),'Finalizações ou conferências por mês','')}
 ${metric('trending-up','Saldo mensal',money(m.monthly),money(m.moneySaved)+' em tempo, antes dos custos',m.monthly<0?'warn':'good')}`;
 $('#by-network').innerHTML=m.rows.length?`<div class="plan-labels savings-row"><span>Rede</span><span>Etapa poupada</span><span>Horas / mês</span></div>
  ${m.rows.map(r=>`<div class="savings-row"><span>${social(r.net,18)} ${NETWORKS[r.net].name}</span>
   ${badge(r.step,m.after.blocked?'bad':'dim')}<small class="hours">${num(r.hours)} h</small>
   <span class="hours-bar ${r.net}" aria-hidden="true"><i style="width:${maxHours?100*r.hours/maxHours:0}%"></i></span></div>`).join('')}`:
   `<div class="empty small-empty"><p>Selecione uma rede no estúdio para calcular a economia.</p>${button('go-studio','Abrir estúdio','','secondary') }</div>`;
 const txt=m.after.blocked?'A música não está liberada para esta finalidade. Selecione outra faixa no estúdio.':
 `<b>${m.after.auto===1?'1 vínculo automático por corte':m.after.auto+' vínculos automáticos por corte'}.</b> Após a aprovação, o Pulso simula a publicação e a conferência da gravação em cada rede.`;
 $('#impact-message').innerHTML=m.rows.length?hint('info',txt,m.after.blocked?'bad':''):'';
 const payback=p.setup===0?'Informe o investimento inicial':m.payback===Infinity?'Sem retorno estimado':m.payback<.1?'Menos de 0,1 mês':num(m.payback)+' '+(num(m.payback)==='1'?'mês':'meses');
 $('#limit').innerHTML=`<div class="budget"><span>Custo mensal de equilíbrio</span><strong>${money(m.moneySaved)}</strong></div><div class="budget payback"><span>Retorno estimado</span><strong>${payback}</strong></div><p class="small-note">O prazo considera só o valor do tempo poupado.</p>`;
}
const metric=(ic,label,value,sub,tone)=>`<div class="panel metric">${motif(ic)}<span class="row">${icon(ic,17)}${label}</span><h2 class="${tone}">${value}</h2><small>${sub}</small></div>`;
