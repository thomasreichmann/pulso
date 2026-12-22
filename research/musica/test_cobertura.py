"""Somente exemplos sintéticos. A suíte não consulta serviços nem representa o catálogo."""
import io, json, os, unittest
from urllib.parse import parse_qs, urlsplit
from unittest.mock import patch
import cobertura as c

T=json.loads((c.BASE/'repertorio.json').read_text(encoding='utf-8'))
ID='9999999999999999997'
CID='9999999999999999998'
def track(i=0):
    return dict(commercial_music_name=T[i]['title'],artist=T[i]['artist'],commercial_music_id=CID,
      duration=60,full_duration_song_clip={'song_clip_id':ID,'duration':40},
      trending_song_clip={'song_clip_id':'-1','duration':60})
def raw(*rows):
    return dict(error={'code':'ok'},data={'list':list(rows)})
def vendor(*rows,genre='ALL',window='7DAY'):
    return dict(success=True,country_code='BR',genre=genre,date_range=window,tracks=list(rows))
def case(row):
    return c.measure(lambda *_: raw(row),T,plan=c.PLAN[:1])

class Audit(unittest.TestCase):
    def test_reference(self):
        self.assertEqual((len(T),len([t for t in T if t['cuts']]),sum(len(t['cuts']) for t in T)),(13,10,11))
        self.assertEqual(len(set(c.PLAN)),24)
        self.assertEqual(T[0]['cuts'][0]['end'],'15,6902')
    def test_gain(self):
        def read(g,w):
            return raw(track(0),track(3)) if g!='ALL' else raw(track(0))
        report=c.measure(read,T)
        self.assertEqual((report['base'],report['ampliada'],report['validas']),(1,2,24))
        result=report['faixas'][0]['resultados']
        self.assertEqual((len(result),result[0]['trecho'],len(result[0]['filtros'])),(1,ID,24))
    def test_control(self):
        r=case(track(10))
        self.assertEqual(r['ampliada'],0)
        self.assertEqual(r['faixas'][10]['resultados'][0]['estado'],'controle localizado')
        self.assertEqual(r['faixas'][5]['resultados'],[])
    def test_no_id(self):
        row=track()
        del row['full_duration_song_clip']
        v=case(row)
        self.assertFalse(v['ampliada'])
        self.assertEqual(v['faixas'][0]['resultados'][0]['estado'],'sem ID de trecho')
    def test_short_seconds(self):
        for value in [15.69,0,None,'NaN',-10,'1E99999']:
            row=track()
            row['full_duration_song_clip']['duration']=value
            self.assertEqual(case(row)['ampliada'],0)
    def test_trending_clip(self):
        row=track()
        row['trending_song_clip']={'song_clip_id':'9999','duration':12}
        self.assertEqual([x['estado'] for x in case(row)['faixas'][0]['resultados']],
                         ['candidata','curta para a referência'])
    def test_wrong_mix(self):
        row=track()
        row['commercial_music_name']+=' (Sped Up)'
        r=case(row)
        self.assertEqual(r['ampliada'],0)
        self.assertEqual(r['faixas'][0]['resultados'][0]['estado'],'revisar nome ou versão')
    def test_homonym(self):
        row=track(9)
        row['artist']='outro artista'
        row['commercial_music_id']=T[9]['reference']
        self.assertEqual(case(row)['ampliada'],0)
    def test_authorized_shape(self):
        row=track(9)
        row['artist']='Nolaps, lenuci'
        obj=dict(code=0,data={'list':[row]})
        r=c.measure(lambda *_:obj,T,plan=c.PLAN[:1])
        self.assertEqual((r['rota'],r['base']),('business',1))
    def test_uploadpost(self):
        obj=vendor(dict(title=T[0]['title'],artist=T[0]['artist'],id=ID,duration=30,commercial_music_id=CID))
        r=c.measure(lambda *_:obj,T,plan=c.PLAN[:1])
        self.assertEqual(r['faixas'][0]['resultados'][0]['trecho'],ID)
        self.assertEqual((r['rota'],r['base']),('uploadpost',1))
    def test_errors(self):
        for data in [dict(vendor(),country_code='US'),vendor(genre='EDM'),dict(vendor(),query='title'),
                     dict(error={'code':'invalid_params'}),dict(code=13),raw({}),None,raw(*([track()]*101))]:
            m=c.measure(lambda *_:data,T,plan=c.PLAN[:1])
            self.assertEqual((m['base'],m['ampliada'],m['validas']),(None,None,0))
    def test_mixed_providers_refused(self):
        with self.assertRaises(SystemExit):
            c.measure(lambda g,w:raw() if g=='ALL' else vendor(genre=g,window=w),T)
    def test_query(self):
        for api,(url,head,key,prefix,k,env) in c.APIS.items():
            with patch.dict(os.environ,{key:'ficticio',env or 'NA':'demo'}),patch('cobertura.build_opener') as mock:
                mock.return_value.open.return_value=io.BytesIO(b'{}')
                self.assertEqual(c.loader(api)('HIP_HOP/RAP','1DAY'),{})
                req=mock.return_value.open.call_args.args[0]
                self.assertTrue(req.full_url.startswith(url+'?'))
                self.assertIn('HIP_HOP%2FRAP',req.full_url)
                self.assertNotIn('ficticio',req.full_url)
                self.assertEqual(req.get_method(),'GET')
                self.assertEqual(req.get_header(head.capitalize()),prefix+'ficticio')
                if k:
                    self.assertEqual(parse_qs(urlsplit(req.full_url).query)[k],['demo'])
    def test_refuse_redirect(self):
        self.assertIsNone(c.NoRedirect().redirect_request('request','other'))
    def test_invalid_rate(self):
        def deny(g,w):
            raise c.HTTPError('url',429,'limit',{},None)
        r=c.measure(deny,T,'developers')
        self.assertEqual(len(r['paradas']),1)
        self.assertEqual(r['paradas'][0]['estado'],'HTTP 429')
    def test_no_network_partial(self):
        def one(g,w):
            if (g,w)==c.PLAN[1]:
                return raw(track())
            raise FileNotFoundError()
        r=c.measure(one,T)
        self.assertEqual((r['validas'],r['base'],r['ampliada']),(1,None,1))
if __name__=='__main__':
    unittest.main()
