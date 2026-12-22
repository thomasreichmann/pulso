/* Catálogo e regras de simulação. Não há cliente de API nem credenciais. */
const NETWORKS = {
  tk:{name:'TikTok',format:'TikTok',id:'TK',color:'#fe476f',handle:'@leo.mov'},
  ig:{name:'Instagram',format:'Reels',id:'IG',color:'#f06aab',handle:'@leo.mov'},
  yt:{name:'YouTube',format:'Shorts',id:'YT',color:'#ff4855',handle:'@leo.mov'}
};
const ALL=Object.keys(NETWORKS);
const TRACKS=[
 {id:'luz',code:'144',title:'Última Luz',artist:'Luma & Cael',style:'House',art:206,bpm:120,cml:'chart',ig:true,commercial:true,start:12,tag:'Em alta'},
 {id:'noite',code:'516',title:'Noite Zero',artist:'VIGA',style:'Phonk',art:202,bpm:144,cml:'app',ig:false,commercial:false,start:8,tag:'Em alta'},
 {id:'lenta',code:'149',title:'Última Luz (Slowed)',artist:'Luma & Cael',style:'House',art:250,bpm:100,cml:'app',ig:true,commercial:false,start:10,tag:'Versão lenta'},
 {id:'neon',code:'372',title:'Neon Drive',artist:'Ayan',style:'Eletrônica',art:238,bpm:132,cml:'outside',ig:true,commercial:true,start:14,tag:'Fora do ranking'},
 {id:'orla',code:'720',title:'Orla',artist:'Bia Sol',style:'Tropical',art:231,bpm:108,cml:'chart',ig:true,commercial:true,start:0,tag:'Comercial'},
 {id:'nuvem',code:'812',title:'A essa hora',artist:'Nilo',style:'Lo-fi',art:219,bpm:94,cml:'outside',ig:false,commercial:true,start:6,tag:'Fora do ranking'},
 {id:'sinal',code:'268',title:'Sinal Aberto',artist:'Cora Luz',style:'Dance',art:254,bpm:126,cml:'chart',ig:true,commercial:true,start:7.6,tag:'Em alta'},
 {id:'vento',code:'635',title:'Vento Sul',artist:'Leo Paz',style:'Tropical',art:253,bpm:114,cml:'outside',ig:true,commercial:true,start:8.4,tag:'Em alta'},
 {id:'vinil',code:'913',title:'Lado B',artist:'Duo Sete',style:'Lo-fi',art:269,bpm:86,cml:'app',ig:true,commercial:false,start:11.2,tag:'Indie'},
 {id:'tarde',code:'401',title:'Tarde Demais',artist:'Zaya',style:'Phonk',art:200,bpm:150,cml:'app',ig:true,commercial:false,start:6.4,tag:'Em alta'}
].map(t=>({...t,duration:36}));
const CLIPS=[
 {id:'skate',file:'skate-golden-hour.mp4',title:'Na pista',duration:12,caption:'Só mais uma antes do sol se pôr. 🛹\n#skate #goldenhour #street'},
 {id:'rio',file:'rio-de-cima.mp4',title:'Rio do alto',duration:10,caption:'O Rio visto de outro ângulo. 🌊\n#riodejaneiro #viagem #brasil'},
 {id:'road',file:'rolê-de-moto.mp4',title:'Fim de tarde',duration:10,caption:'O melhor caminho é o mais longo. 🏍️\n#dusk #motorcycle #cidade'}
];
const PROFILES=[
 {id:'leo',name:'Leo Alves',handle:'@leo.mov',artist:'leo.mov',avatar:244},
 {id:'studio',name:'Estúdio Sol',handle:'@estudio.sol',artist:'estudio.sol',avatar:215}
];
const EVENTS={ok:'Tudo certo',expired:'Faixa retirada do catálogo',wrong:'Versão divergente',missing:'Recibo incompleto'};
const MAX_TEXT=500, KEY='pulso.studio.2026.v1', DEFAULT='studio';
const defaults={perWeek:7, manual:5, verify:1, price:60, expense:0, setup:0};
const $=(sel,root=document)=>root.querySelector(sel);
const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const main=$('#main'),sheet=$('#sheet');
const tempData=new Map(), urls={};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const round1=x=>Math.round(x*10)/10;
const pad=x=>String(x).padStart(2,'0');
const icon=(name,size=18,cl='')=>`<svg class="icon ${cl}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||''}</svg>`;
const attr=(txt)=>`aria-label="${esc(txt)}" title="${esc(txt)}"`;
const stamp=(n,precise=false)=>{const k=Math.round(Math.max(0,n||0)*10);return pad(Math.floor(k/600))+':'+pad(Math.floor((k%600)/10))+(precise&&k%10?','+k%10:'')};
const num=(v,p=1)=>v.toLocaleString('pt-BR',{maximumFractionDigits:p});
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').trim();
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
const clone=o=>JSON.parse(JSON.stringify(o));
const blobURL=k=>{
 if(!k)return '';
 if(tempData.has(k))return tempData.get(k);
 if(urls[k])return urls[k];
 const content=FILES[k];if(!content)return '';
 const bin=atob(content),bytes=new Uint8Array(bin.length);
 for(let j=0;j<bin.length;j++)bytes[j]=bin.charCodeAt(j);
 const type={webp:'image/webp',jpg:'image/jpeg',mp3:'audio/mpeg',mp4:'video/mp4'}[k.split('.').pop()];
 return urls[k]=URL.createObjectURL(new Blob([bytes],{type}));
};
const cover=t=>blobURL('p'+t.art+'.jpg');
const avatar=p=>blobURL('p'+p.avatar+'.jpg');
function clipURL(c){return c.local?tempData.get(c.id)||'':blobURL(c.id+'.mp4')}
function trackURL(t){return t.local?tempData.get(t.id)||'':blobURL(t.id+'.mp3')}
function poster(c){return (c.coverKey&&(tempData.get(c.coverKey)||db.covers?.[c.coverKey]))||(c.local?tempData.get(c.id+'-poster')||'':blobURL(c.id+'.jpg'))}
function zoned(d=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d).map(p=>[p.type,p.value]));
 return {date:parts.year+'-'+parts.month+'-'+parts.day,time:parts.hour+':'+parts.minute};
}
function plusDate(off){return zoned(new Date(Date.now()+off*86400000)).date}
function when(date,time){return new Date(date+'T'+time+':00-03:00').getTime()}
function suggest(){
 const x=zoned();if(x.time<'18:50')return {date:x.date,time:'19:00'};
 if(x.time<'20:50')return {date:x.date,time:'21:00'};
 return {date:plusDate(1),time:'12:00'};
}
function pretty(d,long=false){
 if(d===plusDate(0))return 'Hoje';
 if(d===plusDate(1))return 'Amanhã';
 if(d===plusDate(-1))return 'Ontem';
 return new Date(d+'T12:00:00-03:00').toLocaleDateString('pt-BR',{day:'2-digit',month:long?'long':'short',timeZone:'America/Sao_Paulo'}).replace(/\.$/,'');
}
const timeLabel=j=>j.now?'Agora':pretty(j.date)+', '+j.time;
const fresh=(profile=PROFILES[0])=>({
 clip:CLIPS[0],track:TRACKS[0],profile,caption:CLIPS[0].caption,
 nets:[...ALL],active:'tk',start:12,org:30,music:75,usage:'personal',
 ...suggest(),now:true
});
const apiID=(s,n)=>NETWORKS[n].id+'-DEMO-'+s.track.code;
const maxStart=s=>Math.max(0,Math.floor((s.track.duration-s.clip.duration)*10)/10);
const rangeLabel=s=>stamp(s.start,true)+' – '+stamp(s.start+s.clip.duration,true);
const elig=s=>s.usage!=='promo'||s.track.commercial;
function verdict(s,n){
 if(!elig(s))return {kind:'blocked',title:'Sem permissão',reason:'Esta música só está liberada para uso pessoal. Escolha uma faixa comercial para promover uma marca ou um serviço.'};
 const reason={
  tk:'Ao tocar no nome da música no TikTok publicado, o público abre a página desta gravação.',
  ig:'O Reel usa a versão e o trecho selecionados no estúdio.',
  yt:'O Short aponta para a página da gravação selecionada.'
 };
 return {kind:'auto',title:'Vínculo nativo',reason:reason[n]};
}
function counts(s){
 const blocked=elig(s)?0:s.nets.length;
 return {blocked,auto:s.nets.length-blocked};
}
const stateTone=kind=>({auto:'good',check:'warn',manual:'warn',blocked:'bad',ok:'good',wrong:'bad',expired:'bad',missing:'warn',disconnected:'bad',queued:'violet',done:'good'}[kind]||'');
function getModel(){
 try{
  const data=JSON.parse(localStorage.getItem(KEY));
  if(data?.v===1&&data.draft?.track?.id&&data.draft?.clip?.id&&Array.isArray(data.jobs)&&Array.isArray(data.draft.nets)&&data.draft.nets.every(n=>ALL.includes(n))){
   // As versões anteriores gravavam o horário sugerido até numa visita sem edições.
   if(!data.lastSave&&!data.draft.savedId&&!data.jobs.length)data.draft.now=true;
   data.plan={...defaults,...data.plan};data.stars??=[];delete data.plan.extra;
   // Mantém edições e recibos antigos. Permissões técnicas não são mais uma preferência.
   for(const edit of [data.draft,...data.jobs.map(j=>j.data)]){
    if(edit){delete edit.tier;delete edit.partners}
   }
   return data;
  }
 }catch{}
 return {v:1,draft:fresh(),jobs:[],plan:clone(defaults),stars:['luz','orla'],lastSave:0};
}
let db=getModel(),draft=db.draft,tab=DEFAULT,modal='',dirty=false,modeFilter='all',modalData={},currentJobId=null;
const customSongs=[];
function save(updateDraft=true){
 db.draft=draft;
 if(updateDraft)rememberEdit();
 if(updateDraft)db.lastSave=Date.now();
 try{localStorage.setItem(KEY,JSON.stringify(db));if(updateDraft)savedStatus(true);return true}
 catch{if(updateDraft)savedStatus(false);return false}
}
const sortedNets=s=>ALL.filter(n=>s.nets.includes(n));
function missingFile(s){return !!((s.clip.local&&!tempData.has(s.clip.id))||(s.track.local&&!tempData.has(s.track.id)))}
function valid(d){
 if(!d.nets.length)return 'Escolha pelo menos uma rede.';
 if(d.nets.some(n=>!connected(d,n)))return 'Reconecte a conta ou desmarque a rede.';
 if(!elig(d))return 'Escolha uma música liberada para este uso.';
 if(missingFile(d))return 'Volte a escolher os arquivos locais para continuar.';
 if(!d.now&&(!d.time||!d.date||!Number.isFinite(when(d.date,d.time))||when(d.date,d.time)<=Date.now()))return 'Escolha um horário futuro em Brasília.';
 return '';
}
function jobStage(job){
 if(job.status==='draft')return ['Rascunho','dim'];
 if(job.status==='scheduled')return ['Agendada','violet'];
 if(job.status==='cancelled')return ['Cancelada','dim'];
 let kinds=Object.values(job.results||{}).map(r=>r.kind);
 if(kinds.includes('disconnected'))return ['Sem conexão','bad'];
 if(kinds.includes('wrong'))return ['Divergência','bad'];
 if(kinds.includes('expired'))return ['Interrompida','bad'];
 if(kinds.some(k=>['manual','check','missing'].includes(k)))return ['Pendente','warn'];
 return ['Concluída','good'];
}
function simulateJob(job){
 if(job.status!=='scheduled')return;
 const d=job.data;
 job.results={};
 for(const n of d.nets){
  const expect=apiID(d,n),selected=job.event!=='ok'&&n===job.eventNet;
  let kind=verdict(d,n).kind;
  if(selected)kind=job.event;
  if(kind==='blocked')kind='expired';
  if(!connected(d,n))kind='disconnected';
  if(kind==='auto')kind='ok';
  const posted=!['manual','expired','disconnected'].includes(kind);
  job.results[n]={kind,expected:expect,receipt:posted?'POST-'+NETWORKS[n].id+'-'+job.id.slice(0,5).toUpperCase():null,
   actual:kind==='ok'?expect:kind==='wrong'?NETWORKS[n].id+'-DEMO-'+(d.track.id==='luz'?'149':d.track.id==='lenta'?'144':'ALT'):null};
 }
 job.status='processed';job.finished=Date.now();
}
function planMath(s,plan){
 const volume=plan.perWeek*52/12;
 const after=counts(s);
 const rows=sortedNets(s).map(net=>{
  // A estimativa considera apenas o trabalho evitado. Toda faixa elegível tem vínculo nativo.
  const verifyOnly=(net==='tk'&&s.track.cml==='chart')||(net==='ig'&&s.track.ig&&s.start===0);
  const minutes=after.blocked?0:verifyOnly?plan.verify:plan.manual;
  return {net,step:after.blocked?'Uso restrito':verifyOnly?'Conferência':'Finalização',hours:minutes*volume/60};
 });
 const hours=rows.reduce((total,r)=>total+r.hours,0);
 const moneySaved=hours*plan.price;
 const monthly=moneySaved-plan.expense;
 const payback=plan.setup<=0?null:monthly>0?plan.setup/monthly:Infinity;
 return {after,rows,volume,hours,moneySaved,actions:volume*after.auto,monthly,payback};
}
