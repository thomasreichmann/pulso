/* Corte não destrutivo e reprodução relativa ao instante inicial do corte. */
const clipStart=c=>c.offset||0;
const sourceSeconds=c=>c.rawDuration??c.duration;
const elapsed=(v,c)=>clamp(v.currentTime-clipStart(c),0,c.duration);
function beatPoint(n){
 const beat=60/(draft.track.bpm||120);
 return clamp(Math.round(n/beat)*beat,0,maxStart(draft));
}
function endOfCut(p){
 if(player!==p||!p.running)return;
 const again=!!db.loop;stopPlay(p,true);
 if(again){p.v.currentTime=clipStart(draft.clip);p.finished=false;togglePlay()}
}
function scrubVideo(seconds){
 const p=player;if(!p||!clipURL(draft.clip))return;
 p.finished=false;p.v.currentTime=clipStart(draft.clip)+clamp(seconds,0,draft.clip.duration);
 syncToVideo(p,true);position(p);
}
const filmPending=new Map();
function eventOnce(media,event,timeout=5000){
 return new Promise((ok,no)=>{
  const done=e=>{clearTimeout(timer);media.removeEventListener(event,done);media.removeEventListener('error',done);if(e?.type===event)ok();else no(Error('Mídia indisponível'))};
  const timer=setTimeout(done,timeout);
  media.addEventListener(event,done);media.addEventListener('error',done);
 });
}
function frameImage(video,c,ctx,x,y,w,h){
 const vw=video.videoWidth,vh=video.videoHeight;
 if(!vw||!vh)return;
 const factor=Math.max(w/vw,h/vh),sw=w/factor,sh=h/factor;
 ctx.drawImage(video,(vw-sw)*(c.x??50)/100,(vh-sh)*(c.y??50)/100,sw,sh,x,y,w,h);
}
async function localStrip(c){
 const url=clipURL(c),key=c.id+'-film';
 if(tempData.has(key))return tempData.get(key);
 if(!url)return '';
 if(filmPending.has(key))return filmPending.get(key);
 const work=(async()=>{
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';
  const art=document.createElement('canvas'),n=16;art.width=n*80;art.height=82;const ctx=art.getContext('2d');
  try{
   v.src=url;await eventOnce(v,'loadedmetadata');
   for(let i=0;i<n;i++){
    if(!tempData.has(c.id))return '';
    v.currentTime=(i+.5)*sourceSeconds(c)/n;
    await eventOnce(v,'seeked');frameImage(v,{},ctx,i*80,0,80,82);
   }
   const strip=art.toDataURL('image/jpeg',.75);
   if(tempData.has(c.id))tempData.set(key,strip);
   return strip
  }catch{return poster(c)}finally{v.removeAttribute('src');v.load();filmPending.delete(key)}
 })();
 filmPending.set(key,work);return work;
}
async function fillStrip(el,clip,full=false){
 if(!el)return;
 const url=clip.local?await localStrip(clip):blobURL('frames-'+clip.id+'.jpg');
 if(!el.isConnected||!url)return;
 const total=sourceSeconds(clip);
 el.style.backgroundImage=`url("${url}")`;
 if(!full&&clip.duration<total){
  el.style.backgroundSize=`${100*total/clip.duration}% 100%`;
  el.style.backgroundPosition=`${100*clipStart(clip)/(total-clip.duration)}% center`;
 }
}
function mountStrip(clip){
 const bar=$('#film-band');if(!bar)return;
 fillStrip($('.film-art',bar),clip);
 const move=e=>{
  if(!bar.hasPointerCapture(e.pointerId))return;
  const rect=bar.getBoundingClientRect();
  scrubVideo((e.clientX-rect.left)/rect.width*clip.duration);
 };
 bar.onpointerdown=e=>{if(e.target.closest('button')||e.button!==0||!e.isPrimary)return;bar.setPointerCapture(e.pointerId);move(e)};
 bar.onpointermove=move;
}
function openCut(){
 if(!clipURL(draft.clip))return showDialog('choose-video');
 const c=draft.clip,total=sourceSeconds(c),lo=clipStart(c),hi=round1(lo+c.duration);
 const t=clamp(c.coverAt??(c.id==='skate'?4.3:lo),lo,hi);
 showDialog('cut',{clip:c,total,lo,hi,x:c.x??50,y:c.y??50,cover:t,at:t,max:Math.min(30,draft.track.duration,total),changed:false});
}
function cutDialog(s){
 const c=s.clip;
 dialogUI('Editar vídeo',`<div class="cut-workspace">
 <div class="cut-monitor"><video id="cut-video" muted playsinline preload="auto" style="object-position:${framing(c)}" src="${clipURL(c)}" poster="${poster(c)}"></video>
  <span class="cut-ratio">9:16</span><button data-action="cut-play" aria-label="Reproduzir corte sem áudio">${icon('play',21,'solid')}</button>
 </div>
 <div class="cut-fields">
  <div class="cut-filename">${icon('film',15)} <b>${esc(c.file)}</b></div>
  <div class="spread"><strong>Trecho do vídeo</strong><span id="cut-time"></span></div>
  <div class="two"><label class="field">Início (s)<input type="number" class="input" id="crop-in" min="0" step=".1" value="${s.lo}"></label>
  <label class="field">Fim (s)<input type="number" class="input" id="crop-out" min="1" step=".1" value="${s.hi}"></label></div>
  <div class="spread cut-mini"><small>Até ${num(s.max)} s com esta música</small><button data-action="cut-reset" class="text-action">${icon('rotate-ccw',13)} Restaurar</button></div>
  <div class="cover-choice"><img id="cut-cover" src="${poster(c)}" alt="Capa atual"><div><strong>Capa do vídeo</strong><small id="cut-cover-time">${stamp(s.cover,true)}</small></div>
  ${button('choose-frame','Usar quadro','image','secondary compact')}</div>
 </div>
 </div>
 <div class="cut-nav"><button data-action="cut-step" data-id="-1" ${attr('Voltar 0,1 s')}>${icon('chevron-left',16)}</button>
 <span id="cut-at"></span><button data-action="cut-step" data-id="1" ${attr('Avançar 0,1 s')}>${icon('chevron-right',16)}</button>
 <span class="spacer"></span><small>${icon('volume-x',13)} Sem áudio</small></div>
 <div class="crop-scrub"><div class="film-art"></div>
  <div id="crop-region"><button data-edge="lo" ${attr('Início do corte')} role="slider">${icon('grip-vertical',16)}</button><button data-edge="hi" ${attr('Fim do corte')} role="slider">${icon('grip-vertical',16)}</button></div>
  <span id="crop-line" tabindex="0" role="slider" aria-label="Quadro atual"></span>
 </div>
 <div class="cut-units">${Array.from({length:5},(_,i)=>`<span>${stamp(s.total*i/4)}</span>`).join('')}</div>
 ${s.total>s.max?`<label class="span-field"><span>Posição do corte</span><input type="range" aria-label="Posição do corte inteiro" step=".1" min="0" max="${s.total-(s.hi-s.lo)}" id="span-position" value="${s.lo}" class="range"></label>`:''}
 <label class="framing-field" hidden>Enquadramento <input id="cut-position" class="range" type="range" min="0" max="100"></label>
 <p class="small-note">Arraste as extremidades para cortar. Toque em um quadro para escolher a capa.</p><p id="modal-error" class="error" role="status"></p>`,button('close','Cancelar','','secondary')+button('apply-cut','Aplicar corte','check'),'wide cut-sheet');
 const v=s.v=$('#cut-video'),bar=$('.crop-scrub'),line=$('#crop-line');
 previewPoster(v);
 fillStrip($('.film-art',bar),c,true);
 const loaded=()=>{
  if(modalData!==s)return;
  const ratio=v.videoWidth/v.videoHeight;
  if(Math.abs(ratio-9/16)>.01){
   const axis=ratio>9/16?'x':'y';s.axis=axis;
   $('.framing-field').hidden=false;
   const input=$('#cut-position');input.value=s[axis];input.style.setProperty('--pc',input.value+'%');
   input.oninput=()=>{s[axis]=+input.value;input.style.setProperty('--pc',input.value+'%');v.style.objectPosition=framing(s);s.changed=true};
  }
  v.currentTime=s.at;
 };
 v.onloadedmetadata=loaded;if(v.readyState>=1)loaded();
 v.onerror=()=>{if(modalData===s)$('#modal-error').textContent='Vídeo indisponível. Escolha outro arquivo.'};
 s.playButton=$('[data-action="cut-play"]');
 v.onplay=()=>{s.playButton.innerHTML=icon('pause',18,'solid');s.playButton.setAttribute('aria-label','Pausar');$('.cut-monitor').classList.add('moving');tick()};
 v.onpause=()=>{s.playButton.innerHTML=icon('play',21,'solid');s.playButton.setAttribute('aria-label','Reproduzir corte sem áudio');$('.cut-monitor')?.classList.remove('moving');cancelAnimationFrame(s.raf)};
 function tick(){
  if(modalData!==s||v.paused)return;
  if(v.currentTime>=s.hi-.016){v.pause();s.at=s.hi;paintCut(s);return}
  s.at=v.currentTime;paintCut(s);s.raf=requestAnimationFrame(tick);
 }
 v.onended=()=>{s.at=s.hi;paintCut(s)};
 for(const [field,k] of [['#crop-in','lo'],['#crop-out','hi']]){
  const input=$(field);
  input.onchange=()=>{
   if(!Number.isFinite(input.valueAsNumber)){input.value=s[k];return}
   const next=input.valueAsNumber;
   if(s.total>s.max&&((k==='lo'&&(next>=s.hi||next<s.hi-s.max))||(k==='hi'&&(next<=s.lo||next>s.lo+s.max)))){
    moveCut(s,k==='lo'?next:next-(s.hi-s.lo));
   }else adjustCut(k,next);
   input.value=s[k];
  };
  input.onkeydown=e=>{if(e.key==='Enter')input.blur()};
 }
 const span=$('#span-position');
 if(span)span.oninput=()=>moveCut(s,+span.value);
 let bound='',grabOffset=0;
 const move=e=>{
  if(!bar.hasPointerCapture(e.pointerId))return;
  const r=bar.getBoundingClientRect();
  adjustCut(bound,(e.clientX-r.left)/r.width*s.total-grabOffset);
 };
 bar.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  e.preventDefault();document.activeElement?.blur();
  const r=bar.getBoundingClientRect(),region=$('#crop-region').getBoundingClientRect();
  // O navegador pode direcionar um toque no meio da seleção para a alça mais próxima.
  const grip=Math.min(16,region.width*.3),x=e.clientX;
  bound=x>=region.left-1&&x<region.left+grip?'lo':x<=region.right+1&&x>region.right-grip?'hi':'at';
  grabOffset=bound==='at'?0:(x-r.left)/r.width*s.total-s[bound];
  bar.setPointerCapture(e.pointerId);
  if(bound==='at')move(e);else adjustCut('at',s[bound]);
 };
 bar.onpointermove=move;
 bar.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();const edge=e.target.dataset.edge||'at';
  adjustCut(edge,e.key==='Home'?0:e.key==='End'?s.total:s[edge]+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?1:.1));
 };
 releaseCurrent=()=>{
  cancelAnimationFrame(s.raf);v.onplay=v.onpause=v.onended=v.onerror=v.onloadedmetadata=null;v.pause();v.removeAttribute('src');v.load()
 };
 paintCut(s);
}
function moveCut(s,value){
 const length=round1(s.hi-s.lo),next=round1(clamp(value,0,s.total-length)),diff=next-s.lo;
 if(!diff)return;
 s.v.pause();s.lo=next;s.hi=round1(s.lo+length);s.cover=round1(clamp(s.cover+diff,s.lo,s.hi));s.at=s.lo;
 s.changed=true;s.chosen=false;$('#cut-cover').classList.add('update');
 s.v.currentTime=s.lo;paintCut(s);
}
function adjustCut(edge,next){
 const s=modalData;s.v.pause();
 if(edge==='lo')s.lo=round1(clamp(next,Math.max(0,s.hi-s.max),s.hi-1));
 if(edge==='hi')s.hi=round1(clamp(next,s.lo+1,Math.min(s.total,s.lo+s.max)));
 if(edge==='at')s.at=round1(clamp(next,s.lo,s.hi));else{s.at=s[edge];s.changed=true}
 if(s.cover<s.lo||s.cover>s.hi){s.cover=clamp(s.cover,s.lo,s.hi);s.chosen=false;s.changed=true;$('#cut-cover').classList.add('update')}
 s.v.currentTime=Math.min(s.at,s.total-.015);
 paintCut(s);
}
function paintCut(s){
 const r=$('#crop-region');
 const span=$('#span-position');if(span){
  const max=round1(s.total-s.hi+s.lo);
  span.max=max;span.value=s.lo;span.style.setProperty('--pc',s.lo/max*100+'%');
  span.setAttribute('aria-valuetext',stamp(s.lo,true)+' – '+stamp(s.hi,true));
 }
 r.style.left=100*s.lo/s.total+'%';r.style.width=100*(s.hi-s.lo)/s.total+'%';
 $('#crop-line').style.left=100*s.at/s.total+'%';
 $('#cut-at').textContent=asTime(s.at)+' / '+asTime(s.total);
 $('#cut-time').textContent=num(round1(s.hi-s.lo))+' s';
 $('#cut-cover-time').textContent=stamp(s.cover,true);
 const input=$('#crop-in'),output=$('#crop-out');
 for(const [el,key,min,max] of [[input,'lo',Math.max(0,s.hi-s.max),s.hi-1],[output,'hi',s.lo+1,Math.min(s.total,s.lo+s.max)]]){
  if(document.activeElement!==el||!s.v.paused)el.value=s[key];el.min=span?(key==='lo'?0:1):round1(min);el.max=span?(key==='hi'?s.total:s.total-1):round1(max);
  const grip=$('[data-edge='+key+']');setSliderMeta(grip,s[key],min,max)
 }
 setSliderMeta($('#crop-line'),s.at,s.lo,s.hi);
}
function setSliderMeta(el,value,min,max){
 for(const [k,v] of Object.entries({min,max,now:value}))el.setAttribute('aria-value'+k,round1(v));
 el.setAttribute('aria-valuetext',stamp(value,true));
}
async function still(s){
 const v=s.v;v.pause();
 if(v.readyState<1)await eventOnce(v,'loadedmetadata');
 if(Math.abs(v.currentTime-s.cover)>.012)v.currentTime=Math.min(s.cover,s.total-.015);
 if(v.seeking)await eventOnce(v,'seeked');
 if(v.readyState<2)await eventOnce(v,'loadeddata');
 if(modalData!==s)throw Error('Cancelado');
 const c=document.createElement('canvas');c.width=360;c.height=640;
 frameImage(v,s,c.getContext('2d'),0,0,360,640);
 return c.toDataURL('image/jpeg',.84);
}
async function applyCut(selectOnly=false){
 const s=modalData;if(s.busy)return;
 const c=s.clip;s.busy=true;s.v.pause();$('#modal-error').textContent='';
 const btn=$('[data-action=apply-cut]');btn.disabled=true;
 try{
  if(selectOnly){
   s.cover=round1(clamp(s.at,s.lo,s.hi));s.changed=true;s.chosen=true;
   const frame=await still(s);
   $('#cut-cover').src=frame;$('#cut-cover').classList.remove('update');
   paintCut(s);note('Quadro escolhido como capa.');return;
  }
  const updated={...c,rawDuration:s.total,offset:s.lo,duration:round1(s.hi-s.lo),x:s.x,y:s.y};
  if(s.changed){
   const art=await still(s),key=[c.id,s.cover,s.x,s.y].join('-')+'-cover';updated.coverAt=s.cover;updated.coverKey=key;
   if(c.local)tempData.set(key,art);else (db.covers??={})[key]=art;
  }
  draft.clip=updated;draft.start=Math.min(draft.start,maxStart(draft));dirty=true;save();showTab('studio',false);note('Corte salvo · '+num(updated.duration)+' s');
 }catch{if(modalData===s)$('#modal-error').textContent='Espere o vídeo carregar e tente novamente.'}
 finally{s.busy=false;btn.disabled=false}
}
Object.assign(proDialogs,{cut:cutDialog});
Object.assign(proActions,{
 'cut-play':()=>{const s=modalData;if(s.v.paused){if(s.at>=s.hi-.05||s.at<s.lo){s.at=s.lo;s.v.currentTime=s.lo}s.v.play().catch(()=>note('Aguardando o vídeo.'))}else s.v.pause()},
 'cut-reset':()=>{const s=modalData;s.lo=0;s.hi=s.max;s.x=s.y=50;s.cover=clamp(s.clip.id==='skate'?4.3:0,0,s.max);s.changed=true;s.v.style.objectPosition=framing(s);if(s.axis){$('#cut-position').value=50;$('#cut-position').style.setProperty('--pc','50%')}adjustCut('at',s.lo)},
 'cut-step':id=>adjustCut('at',modalData.at+.1*(+id)),
 'choose-frame':()=>applyCut(true),'apply-cut':()=>applyCut(false)
});

