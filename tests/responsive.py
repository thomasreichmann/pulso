"""Inspeciona as larguras do estúdio e das ferramentas sem depender de capturas manuais."""
from view import Session
import sys
sizes=[(320,640),(350,740),(360,778),(375,820),(390,844),(412,915),(478,900),(535,768),(621,725),(680,812),(681,912),(710,900),(768,1024),(800,1140),(820,1068),(860,1040),(900,985),(901,731),(960,780),(980,1020),(1024,768),(1080,832),(1140,901),(1240,720),(1280,810),(1366,768),(1440,900),(1600,1050),(1920,1080)]
def run():
 issues=[]
 with Session() as s:
  p=s.pg
  p.emulate_media(reduced_motion='reduce')
  p.add_style_tag(content='*,*::before,*::after{animation:none!important;transition:none!important}')
  def check(name,subset=None):
   for w,h in (sizes if subset is None else subset):
    s.width(w,h)
    errors=p.evaluate('''()=>{
     const target=sheet.open?sheet:document.body;
     const wide=[target,...target.querySelectorAll('button:not(.track-home,.hero-title,.queue-main,.song-select,.track-name,.dock-track,.viewer-track,.mock-song),header,main,.panel,.chart-row,.chart-buttons,.chart-top,.hero-controls,.hero-inside,.sound-choices,.bar-area,.song-select,.queue-item,.nav-inner,.title-row,.title-start,.platform-tabs,.soft-select,.filters,.player-controls,.submit-row,.identity-row,.trim-foot,.caption .title-small,.net-select,.job-buttons,.job-status,.viewer-wrap,.cut-fields,.sync-fields,.crop-scrub,.song-row,.sheet-body,.sheet-layout,.sheet-foot,.connected-item,.profile-banner,.proof-list,.impact-grid,.agenda-line,.calendar-bar,.calendar-grid,.metric,.viewer-transport,.music-dock .shell,.forecast-stage,.forecast-labels,.edit-tools,.snap-tools,.detail-actions,.chart-actions,.hero-title,.hero-artist,.ref-map')].filter(n=>n.clientWidth>0&&n.scrollWidth-n.clientWidth>3&&!n.closest('dialog:not([open])')).map(n=>[n.tagName,n.className||n.id,n.scrollWidth-n.clientWidth]);
     const clipped=[...target.querySelectorAll("button:not(:disabled),input[type=range], textarea")].filter(n=>n.clientWidth>0&&!n.closest('dialog:not([open])')).filter(el=>{const box=el.getBoundingClientRect();return box.left<-2||box.right>window.innerWidth+2}).map(el=>['side',el.dataset.action||el.id]);
     const blank=[...target.querySelectorAll('svg.icon')].filter(el=>el.getBoundingClientRect().width>0&&!el.innerHTML.trim()).map(el=>["svg",el.parentElement?.dataset.action||el.parentElement.className]);
     if(sheet.open){
       const f=sheet.querySelector('.sheet-foot');
       if(f&&f.getBoundingClientRect().bottom>innerHeight+1)wide.push(['footer',f.getBoundingClientRect().bottom-innerHeight]);
     }else if(tab==='studio'&&innerWidth>=901&&innerHeight>=720){
       const f=document.querySelector('.submit-row').getBoundingClientRect();
       if(f.bottom>innerHeight+3)wide.push(['cta',Math.round(f.bottom-innerHeight)]);
     }
     return [...wide,...clipped,...blank];
    }''')
    if errors:issues.append([name,w,errors])
   print(name,len(issues),flush=True)
  small=[sizes[i] for i in [0,1,3,4,9,10,12,18,24,26]]
  check('Estúdio')
  def screen(name,action,subset=small):
   p.evaluate(action)
   check(name,subset)
  screen('corte','openCut()');screen('sincronia','alignStart()')
  screen('legenda',"showDialog('overrides',{pick:'ig'})")
  screen('conexões',"openConnections()")
  screen('perfil',"showDialog('profile')")
  screen('escolher',"showDialog('choose-song')",sizes)
  screen('trocar e ouvir',"sampleSong('lenta')",sizes)
  screen('referência',"showDialog('reference')")
  screen('ID',"proActions['sample-link']('ig')")
  screen('ajuda',"showDialog('help')")
  screen('revisão',"showDialog('review')",sizes)
  screen('programar',"proActions['review-mode']('later')",sizes)
  screen('música',"showTab('sounds')",sizes)
  screen('lista de músicas','document.querySelector("[data-action=art-view]").click()',sizes)
  p.evaluate('document.querySelector("[data-action=art-view]").click()')
  p.evaluate("discoverPlay(getSong('lenta'))")
  screen('dock',"0",sizes)
  screen('detalhe',"showDialog('sound-page',{track:getSong('lenta'),net:'ig',fromList:true})")
  screen('comparar',"showDialog('viewer',{trial:true,track:getSong('luz'),net:'tk',play:false,fromList:true})")
  screen('agenda vazia',"showTab('agenda')",sizes)
  screen('semana',"addExamples()",sizes)
  screen('detalhe agendado',"showDialog('details',{job:db.jobs[1]})")
  screen('resultado',"showDialog('details',{job:db.jobs[3]})")
  screen('exceção',"showDialog('details',{job:db.jobs[4]})")
  screen('post',"showDialog('viewer',{job:db.jobs[3],net:'ig',play:false})")
  screen('potencial',"showTab('impact')",sizes)
  print('ISSUES',len(issues),flush=True)
  for issue in issues:print(*issue,flush=True)
 assert not issues
if __name__=='__main__':run()

