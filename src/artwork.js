/* Cada gravação tem uma capa, inclusive nos rascunhos de versões anteriores. */
const printSeries={
 // arquivo, coluna, linha, cor da superfície, destaques da forma de onda
 luz:['horizonte',0,0,'#8461d3','#af91ff','#e2a1ff','#ffac8e'],
 lenta:['cenarios',0,0,'#596dca','#96a8ff','#9ee7ff','#cdb3ff'],
 noite:['cenarios',0,1,'#da536b','#c494ff','#ff8dae','#ff927e'],
 sinal:['cenarios',0,2,'#e57847','#ffbb78','#ffe499','#75e7d7'],
 neon:['discos',0,0,'#676fff','#749bff','#a89aff','#ff98df'],
 orla:['discos',1,0,'#30988b','#66dfdc','#82ebce','#ffd489'],
 nuvem:['discos',2,0,'#cf7790','#a2baff','#ffabcf','#ffbd98'],
 vento:['discos',0,1,'#3cb692','#69dec4','#bdedb9','#ffe57a'],
 vinil:['discos',1,1,'#db8742','#f69172','#ffc17c','#fedb85'],
 tarde:['discos',2,1,'#d14072','#e494ff','#ff80b4','#ff9477']
};
const genericPrint=['local',0,0,'#9272e2','#b195ff','#d9b2ff','#d7a8ec'];
const seriesFor=t=>t.local||t.unknown||!Object.hasOwn(printSeries,t.id)?genericPrint:printSeries[t.id];
const toneFor=t=>seriesFor(t)[3];
function printStyle(t){
 const [file,col,row,tone,start,middle,end]=seriesFor(t);
 const url=file==='local'?cover(t):blobURL(file+'.webp');
 // As posições preservam a margem entre ilustrações ao reduzir as pranchas.
 const y=file==='cenarios'?[0,50,100][row]:file==='discos'?100*row:50;
 const x=file==='discos'?[0,50,100][col]:50;
 return `--print:url('${url}');--print-x:${x}%;--print-y:${y}%;--tint:${tone};--start:${start};--middle:${middle};--end:${end}`;
}
function edition(t,classes=''){
 const file=seriesFor(t)[0];
 return `<span aria-hidden="true" class="edition ${classes}" data-print="${file}" style="${printStyle(t)}"></span>`;
}
function scene(t,extra=''){
 const [file]=seriesFor(t);
 return `<span class="landscape ${extra} ${file==='horizonte'||file==='cenarios'?'panorama':'painting'}" aria-hidden="true">${edition(t,'landscape-print')}</span>`;
}
function jacket(t){
 return `<span class="jacket">${edition(t,'art')}<span class="equalizer" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="jacket-disc" aria-hidden="true"><i></i></span></span>`;
}


/* Traços de fundo. Somente as barras e a projeção representam valores. */
function audioRibbon(){
 const strokes=Array.from({length:17},(_,i)=>{
  const y=145-i*5;
  return `<path d="M-32 ${y} C154 ${-20+i*11} 252 ${230-i*12} 421 ${92+i*3} S656 ${110-i*2} 795 ${102-i*3} S999 ${220-i*10} 1150 ${53+i*9}" opacity="${.3+i*.035}"/>`;
 }).join('');
 return `<svg class="ribbon" aria-hidden="true" viewBox="0 0 1120 210" preserveAspectRatio="none" fill="none">
  <defs><linearGradient id="ribbon-color"><stop stop-color="var(--start)"/><stop offset=".46" stop-color="var(--middle)"/><stop offset="1" stop-color="var(--end)"/></linearGradient></defs>
  <g stroke="url(#ribbon-color)" stroke-width="1">${strokes}</g></svg>`;
}
function motif(name){
 const orbit=`<g transform="translate(94 54)">
  <circle r="41" stroke-dasharray="1.1 4.27" stroke-width="4"/>
  <circle r="34" stroke-width="1.3" opacity=".35"/>
  <circle r="34" stroke-dasharray="76 250" transform="rotate(-90)" stroke-width="2.2"/>
  <path d="M0 -22 V0 L17 9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle r="3" fill="currentColor"/>
 </g>`;
 const stack=[0,1,2].map(i=>`<g transform="translate(${i*10} ${-i*9})"><rect x="56" y="33" width="40" height="62" rx="8" fill="#1e1e2b" stroke-width="1.6"/><path d="M70 40h12" stroke-linecap="round"/><path d="M66 64l7 7 13-14" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('');
 const waves=Array.from({length:10},(_,i)=>`<path d="M0 ${86+i*4} C45 ${22+i*8} 75 ${113+i*2} 112 ${34+i*4} Q125 ${13+i*4} 159 ${13+i*4}"/>`).join('');
 return `<svg class="metric-sketch" viewBox="0 0 145 110" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">${name==='clock-3'?orbit:name==='smartphone'?stack:waves}</svg>`;
}

function sleeveType(t){
 return `<span aria-hidden="true" class="sleeve-type ${t.id}">
 <svg viewBox="0 0 39 39" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="5.45"><path d="M3.9 23.2 7 14.2 M9.9 30.6l8-23.1 M19 33.6 29.1 4.5 M30.6 25.6l3.9-11.1"/></svg>
 <small>${t.code}</small><b>${esc(t.title)}</b><span>${esc(t.artist)}</span></span>`;
}
