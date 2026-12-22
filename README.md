# Pulso

Protótipo interativo que publica um vídeo curto no TikTok, no Instagram Reels e no YouTube Shorts com a mesma música nativa, em uma única aprovação.

**[Abrir a demo](https://thomasreichmann.github.io/pulso/)** · [Sons](https://thomasreichmann.github.io/pulso/#sons) · [Agenda](https://thomasreichmann.github.io/pulso/#agenda) · [Potencial](https://thomasreichmann.github.io/pulso/#potencial) · [Vídeo de 30 s](docs/Pulso-demo.mp4)

[![Escolha de música com prévia e trecho ajustável no Pulso](docs/Pulso-escolha.png)](https://thomasreichmann.github.io/pulso/)

A edição, a reprodução e os cálculos funcionam no navegador. Catálogos, permissões, perfis, publicações e recibos são fictícios, e nenhuma conta real é conectada. O protótipo não comprova que as plataformas ofereçam esse acesso. Veja a [pesquisa de viabilidade](research/README.md).

## Publique em cinco toques

Crie uma publicação com o exemplo de skate. As três redes e o horário **Agora** já vêm selecionados.

1. Abra **Escolher música**.
2. Toque em **Última Luz (Slowed)** para ouvi-la no vídeo. Arraste o trecho colorido para testar outra parte.
3. Toque em **Usar e revisar**.
4. Escolha **Público** ou **Somente eu**.
5. Toque em **Publicar em 3 redes**. Em **Ver post**, o título da música abre a página da gravação.

## O que mais testar

| Onde | O que fazer |
| --- | --- |
| **Sons** | Compare **Original** e **Slowed** no mesmo ponto do vídeo. |
| **Escolher música → Pelo link** | Use a referência do Instagram e veja os três IDs mudarem para a versão lenta. |
| **Editar vídeo** (tesoura) | Corte, escolha a capa e enquadre vídeos horizontais. |
| **Sincronizar** | Alinhe a virada de 16 s de **Última Luz** ao salto em 4,3 s. |
| **Legenda → Por rede** | Personalize a legenda de cada destino. |
| **Revisar publicação → Agendar** | Agende e avance o relógio com **Simular horário**. |
| **Testar um imprevisto** | Simule versão divergente, faixa retirada do catálogo ou recibo incompleto. Nenhum caso reenvia o post ou troca a música sozinho. |
| **Perfil → Gerenciar contas** | Desconecte uma rede após agendar e veja o erro de conexão. |
| **Uso pessoal → Promocional** | Faixas com autorização apenas pessoal impedem a confirmação. |
| **Potencial** | Estime horas e custos poupados. Alcance, receita e aprovação das plataformas ficam fora do cálculo. |

**Avatar → Limpar demonstração** apaga a agenda e as preferências salvas.

## Arquivos e privacidade

- **Vídeo:** até 300 MB, de preferência MP4 com H.264. O corte tem de 1 a 30 s.
- **Áudio:** MP3, WAV ou outro formato aceito pelo navegador. São usados até 120 s. Acima de 25 MB, o desenho da onda é ilustrativo.
- Os arquivos importados ficam na aba e precisam ser escolhidos de novo após recarregar. Textos, ajustes e agenda ficam no armazenamento do navegador.
- Links externos colados na busca não são consultados nem gravados.

## Atalhos

| Tecla | Ação |
| --- | --- |
| Espaço | Reproduzir ou pausar |
| Setas / Shift + setas na onda | Mover o início em 0,1 s / 1 s |
| Ctrl ou Cmd + Z / Shift + Z | Desfazer / refazer |
| Ctrl ou Cmd + S | Guardar rascunho |
| Enter na busca | Ouvir o primeiro resultado |
| Esc | Voltar ou fechar |

## Desenvolvimento

Requer Python 3.10 ou mais recente, sem dependências para compilar.

```sh
git clone https://github.com/thomasreichmann/pulso.git
cd pulso
python3 build_pages.py
open dist/Pulso.html
```

A compilação gera `dist/Pulso.html`, que funciona offline, e `dist/site/`, a versão estática. Para servir a segunda:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist/site
```

Cada origem (site, arquivo local, localhost) guarda seus próprios rascunhos. A estrutura do código e as regras do produto estão em [CLAUDE.md](CLAUDE.md).

### Testes

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements-test.txt
python3 tests/run.py
```

`--full` roda os 11 conjuntos e exige FFmpeg com libx264 (`brew install ffmpeg`). As capturas ficam em `work/qa/`.

Os testes usam o Chrome instalado, por causa de H.264 e AAC. Para outro navegador, defina `PULSO_BROWSER` com o caminho do executável. Sem Chrome ou Chromium, rode `python3 -m playwright install chromium`.

### Publicação

O GitHub Pages serve a raiz da `main`. Atualize os arquivos gerados e confira antes do push:

```sh
python3 build_pages.py --dest .
python3 tools/verify_release.py
```

## Mais

- [Comparativo interativo](docs/Pulso-comparativo.html) com o design anterior (baixe e abra no navegador)
- [Ferramentas](tools/README.md) para recriar músicas, clipes e a demonstração
- [Créditos de mídia](assets/creditos.txt). Capas criadas com ChatGPT Images, originais em [design/](design)
- As tags `snapshot/*` guardam as versões anteriores à migração para este repositório
