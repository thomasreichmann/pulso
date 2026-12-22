"""Confere a ordem de validação de publishkit.uploadpost, sem credenciais ou rede.

Execute com PYTHONPATH apontando para tools no repositório mcpvp-remastered
da revisão d8e33968. A saída CSV vai para stdout. Os IDs devolvidos pela
busca são fictícios. Nenhum dado da fila ou MP4 é lido.
"""
import csv
import json
import sys
from decimal import Decimal,ROUND_HALF_UP
from pathlib import Path
from unittest.mock import patch
from publishkit import uploadpost as up

def verify():
    scenarios=json.loads(Path(__file__).with_name('repertorio.json').read_text(encoding='utf-8'))
    w=csv.writer(sys.stdout)
    w.writerow(['corte','título','início histórico em ms','erro do inteiro mais próximo em ms',
                'consulta simulada alcançada','resultado histórico','controle com nova entrada inteira sintética'])
    queried=0
    total=0
    with patch.object(up,'_request',side_effect=AssertionError('rede proibida')),patch.object(up,'_key',side_effect=AssertionError('sem segredo')):
        for t in scenarios:
            for clip in t['cuts']:
                total+=1
                t0=Decimal(clip['start'].replace(',','.'))*1000
                rounded=t0.quantize(Decimal(1),rounding=ROUND_HALF_UP)
                delta=rounded-t0
                dur=float(clip['length'].replace(',','.'))
                sound=dict(title=t['title'],artist=t['artist'],link='https://www.tiktok.com/music/referencia-'+t['reference'],cml=True,start=float(t0/1000))
                fake=dict(title=t['title'],artist=t['artist'],commercial_music_id=t['reference'],
                          id='9999999999999999997',duration=180)
                with patch.object(up,'search',return_value=[fake]) as lookup:
                    try:
                        assert up.match_music('ensaio',sound,dur)==fake['id']
                        outcome='encontrou candidato fictício'
                    except ValueError as err:
                        if 'milissegundos inteiros' not in str(err):
                            raise
                        outcome='parou na precisão'
                    queried+=lookup.call_count
                    assert lookup.call_count==int(t0==rounded)
                    was_called=lookup.called
                    lookup.reset_mock()
                    control=dict(sound,start=float(rounded/1000))
                    assert up.match_music('ensaio',control,dur)==fake['id']
                    lookup.assert_called_once_with('ensaio',sound['title'],complete=True)
                w.writerow([clip['id'],t['title'],str(t0).replace('.',','),str(delta).replace('.',','),
                            'sim' if was_called else 'não',outcome,'encontrou candidato fictício'])
    assert total==11 and queried==1
    print('11 receitas. 10 pararam antes da consulta. 11 controles sintéticos passaram.',file=sys.stderr)

if __name__=='__main__':
    if not __debug__:
        raise SystemExit('Execute sem desativar os testes de asserção.')
    verify()
