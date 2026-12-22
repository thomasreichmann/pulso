"""Diagnóstico local dos seletores Android do MCPVP, revisão d8e33968.

Execute com PYTHONPATH apontando para tools daquela revisão e Python 3.10+.
Todas as telas, músicas e identificadores são fictícios. Não aciona aparelho,
credenciais, serviços, conta ou publicação. Não mede o catálogo real.
"""
import sys
def sem_rede(event,args):
    if event in {'socket.connect','socket.getaddrinfo','socket.sendto','subprocess.Popen','os.system'}:
        raise RuntimeError('Este ensaio é local e não usa subprocessos.')
sys.addaudithook(sem_rede)

from collections import Counter
from dataclasses import replace
import csv
from publishkit import android_run as runner
from publishkit import android_youtube as yt, android_instagram as ig, android_tiktok as tt
from publishkit import test_android_youtube as fy, test_android_instagram as fi, test_android_tiktok as ft
out=csv.writer(sys.stdout)
out.writerow(['rede','etapa isolada','caso fictício','observado','esperado pela leitura do código'])
count=Counter()

def check(network,step,case,observed,expected):
    out.writerow([network,step,case,observed,expected])
    if observed!=expected:
        raise AssertionError((network,step,case,observed,expected))
    count[network]+=1

def accepts(callback):
    try:
        callback()
    except ValueError:
        return 'interrompe'
    return 'prossegue'

def simulated(platform):
    # Montagem isolada da tarefa. Não passa pela fila nem pretende representar uma aprovação válida.
    sound=dict(title='Exemplo (Super Slowed)',artist='Banda',link='https://www.tiktok.com/music/demonstracao-10001',
               start=3.05,original_pct=100,added_pct=55)
    dec=dict(sound=sound,handle='@teste',caption='Teste',asset=dict(file='demo.mp4',sha256='a'*64,game_sha256='b'*64))
    row=dict(clip='teste',platform=platform,slot='teste',native_approval='c'*64,editorial=dec,pinned={'file':'base.mp4'})
    return runner._job(row,dict(targets={platform:dict(request_id='e'*32)}))

def main():
    for p in ('youtube','instagram','tiktok'):
        job=simulated(p)
        check(p,'android_run._job','campo native_id na tarefa usual',
              'presente' if job.get('native_id') else 'ausente','ausente')
    # O ID esperado abaixo é inserido SOMENTE na memória para testar uma verificação opcional.
    for supplied,visible,expect in [(True,'123','prossegue'),(True,'456','interrompe'),
                                    (True,None,'prossegue'),(False,'456','prossegue')]:
        case=('esperado 123' if supplied else 'sem ID esperado')+' · '+('visível '+visible if visible else 'sem ID visível')
        yjob=simulated('youtube')
        ijob=simulated('instagram')
        if supplied:
            yjob['native_id']=ijob['native_id']='123'
        label=fy.node('Exemplo (Super Slowed), Banda, 30 seconds, 10 Shorts, Play a preview',clickable=True,path=(1,))
        yscreen=fy.page(label,*([fy.node('Song ID: '+visible,path=(2,))] if visible else []))
        match=yt._music_row(yscreen,yjob['sound'])
        if match is None:raise AssertionError('Amostra sem linha')
        check('youtube','_music_row e _check_id',case,accepts(lambda:yt._check_id(yscreen,(match,match),yjob)),expect)
        inode=fi.node('Select track Exemplo (Super Slowed) by Banda, 0:30',path=(4,),clickable=True,
                      description=('https://www.instagram.com/reels/audio/'+visible+'/') if visible else '')
        check('instagram','_result_row',case,accepts(lambda:ig._result_row(fi.page(inode),ijob)),expect)
    # Duas referências com números distintos para uma única linha fictícia em Favoritos.
    def select_from_favorites(n):
        sound=dict(simulated('tiktok')['sound'],link='https://www.tiktok.com/music/demonstracao-'+n)
        header=('Original','Sound',ft.node('Volume',bounds=(556,1458,643,1488)),'Search',
                ft.node('For You',bounds=(90,760,230,850)))
        tab=ft.node('Favorites',path=(6,),bounds=(291,785,424,823),selected=True)
        row=ft.node('',(7,0),(0,861,720,981),clickable=True)
        song=(ft.node(sound['title'],(7,0,1,0),(152,884,485,924)),
              ft.node('Banda',(7,0,1,1),(152,928,492,958)))
        before=ft.view('Add sound','Next')
        saved=ft.view(*header,tab,row,*song)
        ui=ft.UI([before,saved,ft.SHEET])
        result=tt._select(ui,sound)
        if result is not ft.SHEET:raise AssertionError('Referência de retorno inesperada')
        return tuple(ui.actions)
    first=select_from_favorites('10001')
    second=select_from_favorites('20002')
    check('tiktok','_select em Favoritos','links distintos para título e artista iguais',
          'mesmos gestos simulados' if first==second else 'gestos diferentes','mesmos gestos simulados')
    # Candidatas duplicadas. Nenhum dos seletores deve escolher uma das duas arbitrariamente.
    row=fy.node('Exemplo (Super Slowed), Banda, 30 seconds, 10 Shorts, Play a preview',clickable=True,path=(1,))
    duplicate=replace(row,path=(2,),bounds=(20,220,600,280))
    check('youtube','_music_row','dois resultados iguais',accepts(lambda:yt._music_row(fy.page(row,duplicate),
          simulated('youtube')['sound'])),'interrompe')
    row=fi.node('Select track Exemplo (Super Slowed) by Banda, 0:30',path=(4,),clickable=True)
    duplicate=replace(row,path=(5,),bounds=(20,220,600,280))
    check('instagram','_result_row','dois resultados iguais',accepts(lambda:ig._result_row(fi.page(row,duplicate),
          simulated('instagram'))),'interrompe')
    screen=ft.view(*ft.pair(ft.TITLE,'Select'),*ft.pair(ft.TITLE,'Select',index=1))
    check('tiktok','_pair','dois resultados iguais',accepts(lambda:tt._pair(screen,
          simulated('tiktok')['sound'])),'interrompe')
    print('Casos reproduzidos',sum(count.values()),dict(count),file=sys.stderr)

if __name__=='__main__':
    main()
