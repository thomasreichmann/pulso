"""Confronta elegibilidade, tempo estimado e resultado de cada destino com todas as permissões das versões antigas salvas."""
from view import Session
with Session() as demo:
    report=demo.pg.evaluate('''() => {
      const select=mask=>ALL.filter((_,i)=>mask&(1<<i));
      const ensure=(ok,msg)=>{if(!ok)throw new Error(msg)};
      let scenarios=0,blocked=0,receipts=0,incidents=0;
      for(const track of TRACKS)for(const usage of ['personal','promo'])for(const start of [0,11.5]){
       for(let selection=1;selection<8;selection++)for(let grant=0;grant<8;grant++){
        scenarios++;
        const nets=select(selection),partners=select(grant);
        const d={...fresh(),now:true,nets,track,start,usage,partners,tier:grant===7?'full':grant?'custom':'api'};
        const p={...defaults,extra:partners,setup:1200,price:32,expense:83};
        const stats=planMath(d,p),actual=counts(d);
        for(const k of Object.keys(actual))ensure(actual[k]===stats.after[k],'Inconsistent estimate '+k);
        if(usage==='promo'&&!track.commercial){
         blocked++;
         ensure(!!valid(d)&&actual.blocked===nets.length&&stats.hours===0&&stats.actions===0&&stats.payback===Infinity,'Rights');
         continue;
        }
        ensure(!valid(d),'Unexpected validation');
        let worked=0;
        const job={id:'matrix',status:'scheduled',data:d,event:'ok'};simulateJob(job);
        for(const n of nets){
         const result=job.results[n];
         const app=n==='yt'||n==='tk'&&track.cml!=='chart'||n==='ig'&&(!track.ig||start!==0);
         ensure(result.kind==='ok','Wrong outcome '+n);
         ensure(result.actual===result.expected && !!result.receipt,'Unverified association');
         receipts++;
         worked+=app?p.manual:p.verify;
         for(const event of ['expired','wrong','missing']){
          const fail={id:'test',status:'scheduled',data:d,event,eventNet:n};simulateJob(fail);
          const r=fail.results[n];
          ensure(r.kind===event&&r.actual!==r.expected,'False success after '+event);
          ensure(!r.receipt===(event==='expired'),'Wrong publication state');
          ensure(event==='wrong'?!!r.actual:!r.actual,'Wrong recording');
          const snapshot=JSON.stringify(fail);simulateJob(fail);
          ensure(JSON.stringify(fail)===snapshot,'Duplicate processing');
          incidents++;
         }
        }
        ensure(Math.abs(stats.hours-worked*p.perWeek*52/12/60)<1e-8,'Time saved');
        ensure(Math.abs(stats.hours-stats.rows.reduce((sum,r)=>sum+r.hours,0))<1e-8,'Breakdown');
        ensure(stats.monthly>0?Math.abs(stats.payback*stats.monthly-p.setup)<1e-7:stats.payback===Infinity,'Payback');
       }
      }
      return {scenarios,blocked,receipts,incidents};
    }''')
    print(report,flush=True)
    assert report['scenarios']==1344

