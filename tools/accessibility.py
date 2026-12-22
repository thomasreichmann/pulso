import sys,json
from pathlib import Path
sys.path.insert(0,'tests')
from view import Session
with Session(1366,820) as s:
 p=s.pg; c=s.action
 p.add_script_tag(path='work/a11y/node_modules/axe-core/axe.min.js')
 checks={}
 def run(name):
  result=p.evaluate("""async()=>{
   await document.fonts.ready;
   await new Promise(requestAnimationFrame);
   const transitions=document.getAnimations().filter(a=>a.playState==='running' &&
    Number.isFinite(a.effect?.getComputedTiming().endTime));
   await Promise.allSettled(transitions.map(a=>a.finished));
   await new Promise(requestAnimationFrame);
   const data=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},resultTypes:['violations']});
   return data.violations.map(v=>[v.id,v.nodes.map(a=>[a.target,a.failureSummary])]);
  }""")
  checks[name]=result;print(name,[(item[0],len(item[1]),item[1][0][0]) for item in result],flush=True)
 for w,h in [(1366,820),(390,844),(320,650)]:
  s.width(w,h)
  run(str(w)+'-studio');c('choose-song');run(str(w)+'-picker')
  c('listen','lenta');c('pick-review');run(str(w)+'-review')
  c('audience','private');c('review-mode','later');run(str(w)+'-later')
  c('review-mode','now');c('commit');run(str(w)+'-done');c('view-post','ig');run(str(w)+'-post');c('back-receipt');c('close');c('nav','agenda')
  c('new');c('nav','sounds');run(str(w)+'-sounds')
  c('nav','studio')
 Path('work/ux-a11y.json').write_text(json.dumps(checks,indent=2))
 if any(checks.values()):raise SystemExit("See work/ux-a11y.json")
