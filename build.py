"""Gera a versão independente, usando apenas a biblioteca padrão do Python."""
from base64 import b64encode
from pathlib import Path
import json
root=Path(__file__).resolve().parent
src=root/'src';assets=root/'assets';dest=root/'dist';dest.mkdir(exist_ok=True)
def read(p):return p.read_text(encoding='utf-8')
def pack(p):return b64encode(p.read_bytes()).decode('ascii')
def media():
 return [f for f in sorted(assets.glob('*')) if f.suffix in ('.mp3','.mp4','.jpg','.webp') and (not f.stem.startswith('p') or f.stem[1:] in '215 221 224 244'.split())]
def write():
 resources={f.name:pack(f) for f in media()}
 styles='\n'.join(read(p) for p in sorted(src.glob('*.css'),key=lambda p:({'responsive.css':1,'experience.css':2,'tools.css':3,'library.css':4,'planner.css':5,'delivery.css':6,'artwork.css':7,'finish.css':8,'flow.css':9}.get(p.name,0),p.name))).replace('@@INTER',pack(assets/'inter.woff2')).replace('@@MANROPE',pack(assets/'manrope.woff2'))
 js='\n'.join(read(src/(n+'.js')) for n in 'core artwork studio player sheets pages compose timeline sounds planner delivery sync reference picker publish actions'.split())
 licenses='\n\n'.join(read(f) for f in sorted(assets.glob('*.txt')))
 html=read(src/'index.html').replace('/*STYLES*/',styles).replace('/*MEDIA*/',json.dumps(resources,separators=(',',':'))).replace('/*PROGRAM*/',js).replace('/*ICONS*/',read(src/'icons.json')).replace('/*WAVES*/',read(src/'waves.json')).replace('<!--LICENSES-->','<!--\n'+licenses.replace('--','—')+'\n-->')
 (dest/'Pulso.html').write_text(html,encoding='utf-8')
 print('Pulso.html',len(html)//1024,'KiB')
if __name__=='__main__':write()
