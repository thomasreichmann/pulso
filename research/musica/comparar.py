"""Teste opcional de título no Upload-Post. Até 74 GETs. Nunca publica.

Usa --consultar e --saida com um nome de arquivo novo. Sem --consultar,
apenas mostra o plano. A janela de 7 dias é o controle antes e depois.
"""
import argparse
import json
from pathlib import Path
import time
from urllib.error import HTTPError
import cobertura as c

def lookup(get,t,window):
    doc=get(t['title'],window)
    if not isinstance(doc,dict) or c.label(doc.get('query'))!=c.label(t['title']):
        raise ValueError
    _,items=c.unpack(dict(doc,query=''),'ALL',window or '7DAY')
    if type(doc.get('total')) is not int or doc['total']!=len(items):
        raise ValueError
    cat=doc.get('catalog',{})
    if not isinstance(cat,dict):
        raise ValueError
    relevant=[k for x in items for k in c.candidates(x,'uploadpost',[t]) if k[1]=='candidata']
    # Triagem de descoberta por texto. A etapa editorial e a precisão do
    # corte são analisadas à parte e não impedem que a música seja encontrada.
    return dict(titulo=t['title'],janela=window or '7DAY',total=doc['total'],
                candidata=bool(relevant),trechos=sorted(set(k[3] for k in relevant)),
                catalogo={k:cat[k] for k in ['genres_indexed','tracks_indexed','cached'] if k in cat})

def group(get,targets,window):
    answers=[]
    for t in targets:
        if not t['cuts']:
            continue
        try:
            answers.append(lookup(get,t,window))
        except HTTPError as e:
            raise SystemExit('Busca por título interrompida. HTTP '+str(e.code)+'. Sem comparação válida.') from None
        except (OSError,ValueError,TypeError,OverflowError,RecursionError):
            raise SystemExit('Consulta de título incompleta, inválida ou indisponível. Sem comparação válida.') from None
        time.sleep(1.55)
    return answers

def paired(search,charts,targets):
    initial=group(search,targets,None)
    report=c.measure(charts,targets,'uploadpost')
    if report['validas']!=len(c.PLAN):
        report['comparacao']={'incompleta':True,'antes':initial}
        return report
    time.sleep(1.55)
    after={w:group(search,targets,w) for w in c.WINDOWS}
    def titles(seq):
        return {x['titulo'] for x in seq if x['candidata']}
    first=titles(initial)
    seven=titles(after['7DAY'])
    combined=set.union(*(titles(seq) for seq in after.values()))
    report['comparacao']=dict(incompleta=False,antes=initial,depois=after,
        inicial=len(first),apos7=len(seven),apos4janelas=len(combined),
        novas7=sorted(seven-first),perdidas7=sorted(first-seven),novas4janelas=sorted(combined-first))
    return report

def main():
    a=argparse.ArgumentParser(description=__doc__)
    a.add_argument('--consultar',action='store_true',help='habilitar até 74 GETs via Upload-Post')
    a.add_argument('--saida',type=Path)
    args=a.parse_args()
    if not args.consultar:
        print('Sem rede. Plano de 10 buscas de título, 24 paradas e 40 novas buscas. Veja --help.')
        return
    if not args.saida or args.saida.exists():
        a.error('--saida requer um arquivo novo')
    ts=json.loads((c.BASE/'repertorio.json').read_text(encoding='utf-8'))
    doc=paired(c.loader('uploadpost',True),c.loader('uploadpost'),ts)
    with args.saida.open('x',encoding='utf-8') as f:
        json.dump(doc,f,indent=2,ensure_ascii=False)
    outcome=doc['comparacao']
    if outcome['incompleta']:
        print('Paradas incompletas. Comparação interrompida.')
        raise SystemExit(2)
    print('Candidatas por título antes, depois em 7 dias e na união das quatro janelas',
          outcome['inicial'],outcome['apos7'],outcome['apos4janelas'])
    print(doc['nota'])
if __name__=='__main__':
    main()
