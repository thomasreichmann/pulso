"""Auditoria de alcance das paradas da CML brasileira, somente leitura.

Python 3.10+. Sem argumentos mostra o plano local. --fonte é necessário
para consultar uma API. Use --pasta para dados já obtidos, sem rede.
Veja o guia de cobertura para interpretação e configuração.
"""
import argparse
from datetime import datetime, timezone
from decimal import Decimal, InvalidOperation
import json
import os
from pathlib import Path
import re
import time
import unicodedata
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import build_opener, HTTPRedirectHandler, Request

BASE = Path(__file__).resolve().parent
GENRES = ('ALL','BRAZILIAN_FUNK_STYLE','ELECTRONIC','HIP_HOP/RAP','EDM_TRAP','TRAP_RAP')
WINDOWS = ('7DAY','1DAY','30DAY','90DAY')
PLAN = [(g,w) for w in WINDOWS for g in GENRES]
APIS = {
    'business': ('https://business-api.tiktok.com/open_api/v1.3/discovery/cml/trending_list/',
                 'Access-Token','TT_BUSINESS_TOKEN','','business_id','TT_BUSINESS_ID'),
    'developers': ('https://open.tiktokapis.com/v2/discovery/cml/trending_list/',
                   'Authorization','TT_CLIENT_TOKEN','Bearer ','',''),
    'uploadpost': ('https://api.upload-post.com/api/uploadposts/tiktok/music/trending',
                   'Authorization','UPLOAD_POST_API_KEY','Apikey ','user','UPLOAD_POST_USER'),
}
MAX_SIZE = 8_000_000

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def label(text):
    text = unicodedata.normalize('NFKD', str(text or '').casefold().replace('ø','o'))
    return ' '.join(re.findall(r'[a-z0-9]+',''.join(x for x in text if not unicodedata.combining(x))))

def valid_id(obj):
    v = str(obj)
    return v if re.fullmatch(r'[1-9][0-9]{0,29}', v) else ''

def duration(v):
    try:
        t = Decimal(str(v))
        return t if t.is_finite() and 0 < t <= 86_400 else None
    except InvalidOperation:
        return None

def unpack(data, genre, window):
    if not isinstance(data,dict):
        raise ValueError
    if 'success' in data:
        if data.get('success') is not True or data.get('query'):
            raise ValueError
        if (data.get('country_code'), data.get('genre'), data.get('date_range')) != ('BR', genre, window):
            raise ValueError
        provider, rows = 'uploadpost', data.get('tracks')
    else:
        if 'code' in data:
            if type(data['code']) is not int or data['code'] != 0:
                raise ValueError
            provider = 'business'
        elif isinstance(data.get('error'),dict) and data['error'].get('code')=='ok':
            provider = 'developers'
        else:
            raise ValueError
        items = data.get('data')
        rows = items.get('list') if isinstance(items,dict) else None
    if not isinstance(rows,list) or len(rows)>100 or any(not isinstance(row,dict) for row in rows):
        raise ValueError
    for row in rows:
        if not all(isinstance(row.get(k),str) and row[k].strip() for k in
                   ('artist','title' if provider=='uploadpost' else 'commercial_music_name')):
            raise ValueError
    return provider,rows

def candidates(row, provider, targets):
    title = row['title' if provider=='uploadpost' else 'commercial_music_name']
    artist = row['artist']
    cid = valid_id(row.get('commercial_music_id'))
    if provider == 'uploadpost':
        clips = [('provedor',valid_id(row.get('id')),duration(row.get('duration')))]
    else:
        clips = []
        for name,key in (('integral','full_duration_song_clip'),('popular','trending_song_clip')):
            c = row.get(key)
            if isinstance(c,dict) and valid_id(c.get('song_clip_id')):
                clips.append((name,valid_id(c['song_clip_id']),duration(c.get('duration'))))
        if not clips:
            clips = [('sem trecho','',None)]
    for index, target in enumerate(targets):
        same_title = label(title)==label(target['title'])
        same_artist = label(artist)==label(target['artist'])
        root = label(target['title'].split(' (')[0])
        if not (same_title or (same_artist and (label(title)+' ').startswith(root+' '))
                or (target['reference'] and target['reference'] in [cid]+[x[1] for x in clips])):
            continue
        for kind,clip,seconds in clips:
            state = 'revisar nome ou versão'
            if same_title and same_artist:
                if not clip:
                    state = 'sem ID de trecho'
                elif seconds is None:
                    state = 'duração desconhecida'
                elif not target['cuts']:
                    state = 'controle localizado'
                elif all(seconds >= Decimal(c['end'].replace(',','.')) for c in target['cuts']):
                    state = 'candidata'
                else:
                    state = 'curta para a referência'
            yield (index,state,kind,clip,str(seconds or ''),cid,title,artist)

def parse(raw):
    if len(raw)>MAX_SIZE:
        raise ValueError
    return json.loads(raw)

def loader(api,by_title=False):
    url,header,secret,prefix,extra,env = APIS[api]
    if by_title:
        if api!='uploadpost':
            raise ValueError
        url='https://api.upload-post.com/api/uploadposts/tiktok/music/search'
    for key in (secret,env):
        if key and not os.environ.get(key,'').strip():
            raise SystemExit('Falta variável de ambiente local '+key+'. Nenhuma solicitação enviada.')
    opener=build_opener(NoRedirect())
    def get(genre,window):
        args=dict(genre=genre,country_code='BR',date_range=window)
        if by_title:
            # Omitir a janela reproduz a consulta original do projeto.
            args=dict(q=genre,country_code='BR',limit=100)
            if window is not None:
                args['date_range']=window
        if extra:
            args[extra]=os.environ[env]
        req=Request(url+'?'+urlencode(args),headers={header:prefix+os.environ[secret],
                                                   'Accept':'application/json'},method='GET')
        with opener.open(req,timeout=20) as response:
            return parse(response.read(MAX_SIZE+1))
    return get

def offline(folder):
    def read(genre,window):
        path=folder/(window+'__'+genre.replace('/','-')+'.json')
        with path.open('rb') as f:
            return parse(f.read(MAX_SIZE+1))
    return read

def measure(get,targets,live=None,plan=PLAN):
    found,charts={},[]
    api=live
    for count,(g,w) in enumerate(plan):
        if live and count:
            time.sleep(1.55)
        name=g+' · '+w
        rec={'filtro':name}
        charts.append(rec)
        try:
            raw=get(g,w)
            provider,rows=unpack(raw,g,w)
            if api and provider!=api:
                raise SystemExit('Rotas misturadas. Separe as medições por integração.')
            api=provider
            for row in rows:
                for key in candidates(row,api,targets):
                    if name not in found.setdefault(key,[]):
                        found[key].append(name)
            rec.update(estado='ok',linhas=len(rows))
        except HTTPError as e:
            rec['estado']='HTTP '+str(e.code)
            # Parar em falha de permissão, redirecionamento, limitação ou indisponibilidade.
            if e.code!=400:
                break
        except FileNotFoundError:
            rec['estado']='sem arquivo'
        except (URLError,TimeoutError,OSError):
            rec['estado']='falha de acesso'
            if live:
                break
        except (ValueError,TypeError,KeyError,OverflowError,RecursionError):
            rec['estado']='resposta inválida ou filtro não confirmado'
            if live:
                break
    results=[]
    for i,t in enumerate(targets):
        hits=[dict(estado=k[1],tipo=k[2],trecho=k[3],segundos=k[4],catalogo=k[5],titulo=k[6],
                   artista=k[7],filtros=f) for k,f in found.items() if k[0]==i]
        usable=[x for x in hits if x['estado']=='candidata']
        results.append(dict(titulo=t['title'],artista=t['artist'],cortes=[c['id'] for c in t['cuts']],
                       base=any('ALL · 7DAY' in x['filtros'] for x in usable),
                       ampliada=bool(usable),resultados=hits))
    ok={x['filtro'] for x in charts if x['estado']=='ok'}
    return dict(versao=1,gerado=datetime.now(timezone.utc).isoformat(timespec='seconds'),
        origem='consulta' if live else 'arquivos',rota=api,pais='BR',paradas=charts,
        validas=len(ok),planejadas=len(plan),
        base=sum(r['base'] for r in results) if 'ALL · 7DAY' in ok else None,
        ampliada=sum(r['ampliada'] for r in results) if ok else None,
        faixas=results,nota='Triagem por metadados. Sem prova de licença, sincronismo ou disponibilidade para publicação.')

def main():
    a=argparse.ArgumentParser(description=__doc__)
    s=a.add_mutually_exclusive_group()
    s.add_argument('--fonte',choices=APIS,help='ativa apenas requisições GET a uma fonte')
    s.add_argument('--pasta',type=Path,help='respostas locais, uma por combinação')
    a.add_argument('--saida',type=Path,help='novo arquivo JSON, nunca sobrescrito')
    opts=a.parse_args()
    if not opts.fonte and not opts.pasta:
        print('Plano local. Sem rede. BR, 24 consultas, controle ALL · 7DAY.')
        for g,w in PLAN:
            print(w+'__'+g.replace('/','-')+'.json',urlencode(dict(country_code='BR',genre=g,date_range=w)))
        return
    if not opts.saida or opts.saida.exists():
        a.error('--saida requer caminho novo')
    if opts.pasta and not opts.pasta.is_dir():
        a.error('--pasta precisa ser uma pasta existente')
    targets=json.loads((BASE/'repertorio.json').read_text(encoding='utf-8'))
    get=loader(opts.fonte) if opts.fonte else offline(opts.pasta)
    report=measure(get,targets,opts.fonte)
    with opts.saida.open('x',encoding='utf-8') as f:
        json.dump(report,f,ensure_ascii=False,indent=2)
    print('Paradas válidas',report['validas'],'de',report['planejadas'])
    for k in ['base','ampliada']:
        print(k, str(report[k])+'/10' if report[k] is not None else 'sem medição')
    print(report['nota'])
    if report['validas']!=report['planejadas']:
        raise SystemExit(2)

if __name__=='__main__':
    main()
