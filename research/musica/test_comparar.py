"""Testes de duas rodadas artificiais do Upload-Post. Sem rede ou credenciais."""
import io
import os
from unittest.mock import patch
import unittest
import comparar as m
from test_cobertura import T,ID,CID,vendor

def fake(q,w):
    return dict(vendor(window=w or '7DAY'),query=q,total=0,catalog={'tracks_indexed':14,'cached':True})

def populated(q,w):
    d=fake(q,w)
    if (q==T[0]['title'] or (w is not None and q==T[1]['title']) or (w=='90DAY' and q==T[2]['title'])):
        d.update(total=1,tracks=[dict(title=q,artist=next(x['artist'] for x in T if x['title']==q),
            duration=200,commercial_music_id=CID,id=ID)])
    return d

class TestCompare(unittest.TestCase):
    @patch('time.sleep')
    def test_full(self,pause):
        seen=[]
        def title(q,w):
            seen.append((q,w))
            return populated(q,w)
        def chart(g,w):
            seen.append((g,w))
            return vendor(genre=g,window=w)
        comp=m.paired(title,chart,T)['comparacao']
        self.assertEqual((comp['inicial'],comp['apos7'],comp['apos4janelas']),(1,2,3))
        self.assertEqual(len(seen),74)
        self.assertIsNone(seen[0][1])
        self.assertEqual(seen[10],('ALL','7DAY'))
        self.assertEqual(seen[34][1],'7DAY')
        self.assertEqual(comp['novas7'],[T[1]['title']])
    @patch('time.sleep')
    def test_stop(self,pause):
        comp=m.paired(fake,lambda *_:{},T)['comparacao']
        self.assertTrue(comp['incompleta'])
        self.assertNotIn('apos7',comp)
    def test_truncated(self):
        with self.assertRaises(ValueError):
            m.lookup(lambda q,w:dict(fake(q,w),total=4),T[0],None)
    def test_fallback(self):
        with self.assertRaises(ValueError):
            m.lookup(lambda q,w:fake(q,'7DAY'),T[0],'90DAY')
    def test_url(self):
        with patch.dict(os.environ,{'UPLOAD_POST_API_KEY':'ficticio','UPLOAD_POST_USER':'demo'}),patch('cobertura.build_opener') as mock:
            mock.return_value.open.return_value=io.BytesIO(b'{}')
            m.c.loader('uploadpost',True)('PASSO BEM SOLTO',None)
            req=mock.return_value.open.call_args.args[0]
            self.assertEqual(req.full_url,'https://api.upload-post.com/api/uploadposts/tiktok/music/search?q=PASSO+BEM+SOLTO&country_code=BR&limit=100&user=demo')
            self.assertEqual(req.get_method(),'GET')

if __name__=='__main__':
    unittest.main()
