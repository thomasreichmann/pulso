/* Editor de publicações. Preferências do protótipo ficam apenas neste navegador. */
const proActions=Object.create(null),proDialogs=Object.create(null);
let releaseCurrent=()=>{};
function releaseDialog(){
 const dispose=releaseCurrent;releaseCurrent=()=>{};
 dispose();
}
function pauseExtraMedia(){
 pauseDiscovery();modalData.a?.pause();document.querySelectorAll('#sheet video,#sheet audio').forEach(m=>m.pause());
 if(typeof postPlayer!=='undefined'&&postPlayer)postPlayer.pause();
}
const framing=clip=>`${clamp(clip.x??50,0,100)}% ${clamp(clip.y??50,0,100)}%`;
const captionFor=(d,n)=>d.captions?.[n]??d.caption;
const overrideLabel=d=>{const count=d.nets.filter(n=>d.captions?.[n]!=null).length;return count?'Personalizada · '+count:'Por rede'};
const connected=(d,n)=>db.connections?.[d.profile.id]?.[n]!==false;
const networkLabel=n=>({tk:'TikTok',ig:'Reels',yt:'Shorts'})[n];
const byId=id=>db.jobs.find(j=>j.id===id);
const iconButton=(action,ic,label,id='',cl='',px=17)=>`<button class="square ${cl}" data-action="${action}" data-id="${esc(id)}" ${attr(label)}>${icon(ic,px)}</button>`;
const asTime=(s,dp=1)=>stamp(Math.round(s*10**dp)/10**dp,true);
function syncNavHash(){
 if(window.readingRoute)return;
 const part=tab==='studio'?'':'#'+({agenda:'agenda',sounds:'sons',impact:'potencial'}[tab]||'');
 if(location.hash===part)return;
 try{history.pushState(null,'',location.pathname+location.search+part)}catch{}
}
function readNavHash(){
 window.readingRoute=true;
 try{
  const [id,network,song]=location.hash.slice(1).split('/');
  const t=TRACKS.find(t=>t.id===song);
  if(id==='som'&&ALL.includes(network)&&t){
   showTab('sounds');showDialog('sound-page',{track:t,net:network,fromList:true});
  }else showTab(new Map([['agenda','agenda'],['sons','sounds'],['potencial','impact']]).get(id)||'studio');
 }finally{window.readingRoute=false}
}
window.addEventListener('popstate',readNavHash);

let edits=[],editCursor=-1,editLastTime=0,editField='',canPersist=true,saveTimer;
const editingKeys=['clip','track','caption','captions','nets','start','anchor','org','music','usage','profile','date','time','now'];
function editState(){return Object.fromEntries(editingKeys.map(k=>[k,draft[k]]))}
function resetEdits(){edits=[clone(editState())];editCursor=0;editLastTime=0;editField=''}
function rememberEdit(){
 if(editCursor<0)return;
 const latest=editState(),previous=edits[editCursor];
 const diff=editingKeys.filter(k=>JSON.stringify(previous[k])!==JSON.stringify(latest[k]));
 if(!diff.length)return;
 if($('.undo-note'))$('#message').classList.remove('show');
 const field=diff.join(' '),stampNow=performance.now();
 edits.length=editCursor+1;
 if(editCursor&&field===editField&&stampNow-editLastTime<610&&['caption','music','org','start'].includes(field)){
  edits[editCursor]=clone(latest);
 }else{
  edits.push(clone(latest));if(edits.length>45)edits.shift();editCursor=edits.length-1;
 }
 editLastTime=stampNow;editField=field;updateHistory();
}
function updateHistory(){
 const back=$('[data-action=undo]'),next=$('[data-action=redo]');
 if(back)back.disabled=editCursor<=0;
 if(next)next.disabled=editCursor>=edits.length-1;
}
function changeEdit(delta){
 const target=editCursor+delta;if(target<0||target>=edits.length)return;
 const entry=clone(edits[target]);
 for(const k of editingKeys)draft[k]=entry[k];
 if(!draft.nets.includes(draft.active)&&draft.nets.length)draft.active=draft.nets[0];
 editCursor=target;editField='';dirty=true;save();showTab('studio',false);
}
function savedStatus(saved,instant=false){
 const n=$('#save-state');canPersist=saved;if(!n)return;
 clearTimeout(saveTimer);
 const done=()=>{n.innerHTML=icon(saved?'cloud-check':'hard-drive',15)+(saved?'Salvo no dispositivo':'Apenas nesta sessão')};
 if(saved&&!instant){n.innerHTML=icon('loader-circle',14,'rotating')+'Salvando';saveTimer=setTimeout(done,360)}else done();
}
function initComposer(){
 updateHistory();
 if(!db.lastSave){try{localStorage.getItem(KEY)}catch{canPersist=false}}
 savedStatus(canPersist,true);
 mountStrip(draft.clip);
 const el=$('#caption');
 el.addEventListener('input',()=>{const lbl=$('.mock-caption');if(lbl)lbl.textContent=captionFor(draft,draft.active)});
}
function tintStudio(){
 const sound=$('.panel.sound');if(!sound)return;
 sound.style.setProperty('--tint',toneFor(draft.track));
 const k=$('[data-action="snap"]');
 if(k){
  k.disabled=!draft.track.bpm;
  k.setAttribute('aria-pressed',String(Boolean(db.snap&&draft.track.bpm)));
  k.title=k.disabled?'Disponível em faixas com BPM conhecido':'Alinhar o início com a batida';
 }
}
function composerKeys(e){
 if(sheet.open||tab!=='studio'||e.target.closest('input,textarea,select,[contenteditable]'))return false;
 if((e.metaKey||e.ctrlKey)&&!e.altKey){
  const key=e.key.toLowerCase();
  if(key==='z'||key==='y'){e.preventDefault();changeEdit(key==='y'||e.shiftKey?1:-1);return true}
  if(key==='s'){e.preventDefault();commitDraft();return true}
 }
 return false;
}
function showOverrides(data){
 const d=draft;
 const selected=d.nets.length?sortedNets(d):ALL;
 const current=selected.includes(data.pick)?data.pick:selected[0];
 data.copy??={...d.captions};data.pick=current;
 const n=current,has=data.copy[n]!=null,text=data.copy[n]??d.caption;
 const html=`<p class="lead">A legenda geral vale para todas as redes. Edite apenas onde quiser um texto diferente.</p>
 <div class="network-tabs">${selected.map(k=>`<button data-action="caption-tab" data-id="${k}" aria-pressed="${n===k}">${social(k,17)}${networkLabel(k)}${data.copy[k]!=null?'<i></i>':''}</button>`).join('')}</div>
 <div class="spread subtitle"><b>${NETWORKS[n].name}</b><button class="text-action" data-action="restore-caption" ${has?'':'disabled'}>${icon('rotate-ccw',14)} Usar geral</button></div>
 <div class="note-field"><textarea id="override-value" maxlength="${MAX_TEXT}" aria-label="Legenda de ${NETWORKS[n].name}" placeholder="Escreva uma legenda específica…">${esc(text)}</textarea>
 <div class="spread"><small id="caption-source">${has?'Texto exclusivo':'Legenda geral'}</small><small id="override-count">${text.length} / ${MAX_TEXT}</small></div></div>
 <div class="caption-sample"><span>${portrait(d.profile)}</span><div><b>${esc(d.profile.handle)}</b><p id="caption-preview">${esc(text)}</p><small>${icon('music-2',13)} ${esc(d.track.title)} · ${esc(d.track.artist)}</small></div></div>`;
 dialogUI('Legenda por rede',html,closeButton()+button('apply-captions','Aplicar legendas','check'));
 $('#override-value').oninput=e=>{
  const value=e.target.value;
  data.copy[n]=value;
  $('#caption-preview').textContent=value;$('#override-count').textContent=value.length+' / '+MAX_TEXT;
  $('#caption-source').textContent='Texto exclusivo';
  $('[data-action=restore-caption]').disabled=false;
  const active=$('.network-tabs button[aria-pressed=true]');if(!$('i',active))active.insertAdjacentHTML('beforeend','<i></i>');
 };
}
function openConnections(net=''){
 showDialog('connections',{net});
}
function accountList(data){
 const d=draft,p=d.profile;
 const rows=ALL.map(n=>{
 const on=connected(d,n);
 return `<div class="connected-item ${data.net===n?'highlight':''}"><span class="platform-icon">${social(n,23)}</span>
 <div><b>${NETWORKS[n].name}</b><span>${esc(p.handle)} · <em class="${on?'good':'warn'}">${on?'Conectada':'Desconectada'}</em></span></div>
 <button data-action="account-connection" class="${on?'secondary':'soft'} compact" data-id="${n}">${on?'Desconectar':'Conectar'}</button></div>`
 }).join('');
 dialogUI('Contas conectadas',`<div class="profile-banner">${portrait(p)}<div><strong>${esc(p.name)}</strong><span>${ALL.filter(n=>connected(d,n)).length} de 3 contas conectadas</span></div>${button('profile','Trocar','','secondary compact')}</div>
 <div class="connection-list">${rows}</div>${hint('flask-conical','Todas as contas e permissões são simuladas. Desconectar remove o destino do editor. Agendamentos já criados são preservados e verificam a conexão ao simular o envio.') }`,closeButton('Concluir'));
}
function connectionConfirm(n){
 const d=draft,on=connected(d,n);
 dialogUI((on?'Desconectar ':'Conectar ')+NETWORKS[n].name+'?',`<div class="mock-request">${social(n,27)}<b>${esc(d.profile.handle)}</b>${badge('Simulação','violet')}</div>
 <p class="lead">${on?'Você poderá reconectar essa conta a qualquer momento. Nenhuma publicação ou mídia será excluída.':'Neste teste, o Pulso poderá consultar os sons disponíveis, simular a publicação do seu vídeo e conferir o vínculo da gravação.'}</p>
 ${hint('lock-keyhole','Este é um perfil de exemplo. Nenhuma senha ou autorização real será solicitada.') }`,
 button('connections','Voltar','','secondary')+button('account-ok',on?'Desconectar':'Simular conexão',on?'link-2-off':'link-2','primary',n),'small');
}
function smartTags(type){
 const t=draft.track,c=draft.clip,d=draft;
 const cls=type==='hash'?'#':'@';
 const tags=type==='hash'?[...[...(c.caption||'').matchAll(/#([\p{L}0-9_]+)/gu)].map(a=>a[1]),'criadores','brasil',normalize(t.style).replace(/\s+/g,''),'musica','paravoce','bastidores','reels','shorts','edit']:['studio.mov','cena.br','lumaecael','viga.som','roleurbano','estudio.sol','brunofilma','leo.mov'];
 const clean=[...new Set(tags)].filter(Boolean).map(x=>cls+x);
 showDialog('tag-tools',{items:clean,type,selected:new Set()});
}
function tagDialog(data){
 const isTag=data.type==='hash',sign=isTag?'#':'@';
 dialogUI(isTag?'Hashtags':'Menções',`<label class="search-field">${icon(isTag?'hash':'at-sign',18)}<input id="tag-input" maxlength="48" placeholder="${isTag?'Adicionar hashtag':'Digitar usuário'}" aria-label="${isTag?'Hashtag':'Usuário'}"></label><div class="subhead">${isTag?'Sugestões para este corte':'Perfis de exemplo'}</div><div class="tag-list">${data.items.map(t=>`<button data-action="tag-select" data-id="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('')}</div><p class="error" role="status" id="modal-error"></p>`,closeButton()+button('tags-ok','Inserir','check'),'small');
 $('#tag-input').onkeydown=e=>{if(e.key==='Enter')applyTags()};
}
function applyTags(){
 const data=modalData,raw=$('#tag-input').value.trim(),tags=new Set(data.selected);
 const sign=data.type==='hash'?'#':'@';
 for(const part of raw.split(/[\s,]+/)){
  const value=part.replace(/[^\p{L}\p{N}_.]/gu,'');
  if(value)tags.add(sign+value);
 }
 if(!tags.size){$('#modal-error').textContent='Selecione uma sugestão ou digite um termo.';return}
 const cap=$('#caption'),before=cap.value.slice(0,cap.selectionStart);
 const add=(before&&!/\s$/.test(before)?' ':'')+[...tags].join(' ')+' ';
 if(cap.value.length+add.length-(cap.selectionEnd-cap.selectionStart)>MAX_TEXT){$('#modal-error').textContent='O texto ultrapassa o limite da legenda.';return}
 dismiss();insertText(add);
}
Object.assign(proDialogs,{overrides:showOverrides,connections:accountList,'tag-tools':tagDialog});
Object.assign(proActions,{
 undo:()=>changeEdit(-1),redo:()=>changeEdit(1),
 'edit-cut':()=>openCut(),
 snap:(id,b)=>{
  if(!draft.track.bpm)return;
  db.snap=!db.snap;b.setAttribute('aria-pressed',String(db.snap));if(db.snap)setStart(beatPoint(draft.start),3);
  save();note(db.snap?'Ajuste à batida ativado. Arraste a seleção.':'Ajuste livre ativado.');
 },
 loop:(id,b)=>{db.loop=!db.loop;save(false);b.setAttribute('aria-pressed',String(db.loop));note(db.loop?'Repetição ativada.':'Repetição desativada.')},
 overrides:()=>showDialog('overrides',{pick:draft.active}),
 'caption-tab':n=>{modalData.pick=n;showOverrides(modalData)},
 'restore-caption':()=>{delete modalData.copy[modalData.pick];showOverrides(modalData)},
 'apply-captions':()=>{
  draft.captions=modalData.copy;draft.active=modalData.pick;dirty=true;save();dismiss();refreshStudio();note('Legendas atualizadas.');
 },
 connections:()=>openConnections(),
 'account-connection':n=>connectionConfirm(n),
 'account-ok':n=>{
   const d=draft,on=connected(d,n);db.connections??={};(db.connections[d.profile.id]??={})[n]=!on;
   if(on)d.nets=d.nets.filter(k=>k!==n);else d.nets=ALL.filter(k=>k===n||d.nets.includes(k));
   if(!d.nets.includes(d.active))d.active=d.nets[0]||n;
   resetEdits();dirty=true;save();showTab(tab,false);openConnections(n);
 },
 hash:()=>smartTags('hash'),at:()=>smartTags('at'),
 'tag-select':(t,el)=>{const s=modalData.selected;if(s.has(t))s.delete(t);else s.add(t);el.setAttribute('aria-pressed',String(s.has(t)))},
 'tags-ok':applyTags
});

