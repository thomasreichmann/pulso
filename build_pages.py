"""Publica só o conteúdo do estúdio em uma pasta estática, sem credenciais ou artefatos de trabalho."""
from base64 import b64encode
from hashlib import sha256
from pathlib import Path
import json, re
from build import root, src, assets, read, pack, media, write

import argparse
arguments=argparse.ArgumentParser(description="Empacota o Pulso para hospedagem estática.")
arguments.add_argument('--dest',type=Path,default=root/'dist'/'site')
site=arguments.parse_args().dest.expanduser().resolve()
app=site/'index.html'
if app.exists() and 'name="application-name" content="Pulso"' not in read(app):
    raise SystemExit('A pasta de destino contém outro projeto.')
site.mkdir(exist_ok=True,parents=True)
(site/'media').mkdir(exist_ok=True)
(site/'.nojekyll').touch()

files={}
for f in media():
    if f.suffix in {'.mp3','.mp4','.webp'}:
        filename=f'{f.stem}-{sha256(f.read_bytes()).hexdigest()[:10]}{f.suffix}'
        files[f.name]='media/'+filename
        (site/files[f.name]).write_bytes(f.read_bytes())
    else:
        files[f.name]='data:image/jpeg;base64,'+pack(f)

css='\n'.join(read(f) for f in sorted(src.glob('*.css'),key=lambda p:({'responsive.css':1,'experience.css':2,'tools.css':3,'library.css':4,'planner.css':5,'delivery.css':6,'artwork.css':7,'finish.css':8,'flow.css':9}.get(p.name,0),p.name)))
css=css.replace('@@INTER',pack(assets/'inter.woff2')).replace('@@MANROPE',pack(assets/'manrope.woff2'))
js='\n'.join(read(src/(n+'.js')) for n in 'core artwork studio player sheets pages compose timeline sounds planner delivery sync reference picker publish actions'.split())
start=js.index('const blobURL=k=>{')
stop=js.index('const cover=t=>',start)
js=js[:start]+"""const blobURL=k=>{
 if(!k)return '';
 if(tempData.has(k))return tempData.get(k);
 if(!Object.hasOwn(FILES,k))return '';
 const path=FILES[k];
 return path.startsWith('data:')?path:new URL(path,document.baseURI).href;
};
"""+js[stop:]
js=js.replace("KEY='pulso.studio.2026.v1'", "KEY='pulso.studio.2026.v1:'+new URL('.',document.baseURI).pathname")
html=read(src/'index.html').replace('<meta charset="UTF-8">','''<meta charset="UTF-8">
<meta name="application-name" content="Pulso">
<meta name="description" content="Experimente a escolha de música, a prévia e o agendamento simulado de um vídeo para TikTok, Reels e Shorts.">
<meta name="robots" content="noindex,nofollow">
<meta name="referrer" content="no-referrer">''')
html=html.replace(' A demonstração funciona sem internet.', '').replace("img-src blob: data:", "img-src 'self' blob: data:").replace("media-src blob: data:", "media-src 'self' blob: data:")
licenses='\n\n'.join(read(f) for f in sorted(assets.glob('*.txt')))
html=html.replace('/*STYLES*/',css).replace('/*MEDIA*/',json.dumps(files,separators=(',',':'))).replace('/*PROGRAM*/',js).replace('/*ICONS*/',read(src/'icons.json')).replace('/*WAVES*/',read(src/'waves.json')).replace('<!--LICENSES-->','<!--\n'+licenses.replace('--','—')+'\n-->')
inline=re.findall(r'<script>(.*?)</script>',html,flags=re.S)
assert len(inline)==1
sig=b64encode(sha256(inline[0].encode()).digest()).decode('ascii')
html=html.replace("script-src 'unsafe-inline'",f"script-src 'sha256-{sig}'")
assert '/workspace/' not in html and 'GH_TOKEN' not in html and 'file:///' not in html
app.write_text(html,encoding='utf-8')
# Um único arquivo como alternativa para o envio manual pelo navegador.
write()
single=read(root/'dist'/'Pulso.html').replace('<meta charset="UTF-8">','<meta charset="UTF-8">\n<meta name="robots" content="noindex,nofollow">')
(root/'dist'/'index.html').write_text(single,encoding='utf-8')
print(app,app.stat().st_size,'bytes')
