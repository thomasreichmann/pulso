# Reprodução do ensaio de paridade

O parecer está em [paridade.md](paridade.md). O ensaio não precisa de conta, aplicativo ou credenciais.

Use `thomasreichmann/mcpvp-remastered` na revisão `d8e339684d1879a4ae3157bcc79a023a3fd79a19`, com as dependências das suítes (entre elas NumPy e Pillow). A verificação original também usou FFmpeg e FFprobe. Nesta pasta, rode:

```sh
export PYTHONPATH=/caminho/mcpvp-remastered/tools
python3 -B testar_identidade.py
python3 -B executar_testes.py android_sound android_tiktok android_instagram android_youtube android_shorts_labels android_ui android_playback android_tiktok_continue android_youtube_draft
```

## Resultados

- `identidade.csv`: 15 casos fictícios. “Prossegue” indica que a função isolada não impediu a seleção, não que o vídeo seria enviado. “Esperado” é o previsto pela leitura do código, não um critério de aprovação.
- `testes.txt`: as 151 verificações existentes do projeto.
- `oembed-auditoria.csv`: três respostas públicas do TikTok em 21/12/2026. Abra os IDs como texto para manter os 19 dígitos. O destino do botão de som no app não foi examinado.

## Código a revisar no mcpvp-remastered

Em `tools/publishkit/`:

- `android_run.py` (`_job`) e `licensed.py` (`_recipe`): o fluxo normal não define o ID esperado por rede.
- `android_youtube.py` (`_music_row`, `_check_id`, `_select_song`): só compara IDs quando estão presentes.
- `android_instagram.py` (`_result_row`, `_review_id`): só valida URLs de áudio visíveis no texto e na descrição.
- `android_tiktok.py` (`_select`, `_saved`, `_search`): a forma do link leva a Favoritos e o crédito define a linha.
- `native_run.py` (`_route`) e `native_catalog.py` (`validate`): rota separada, que trata IDs.

O relato do caso Sopa está em `sprint/MEDIA.md`, seção M27.

## Condição para um produto

Aprove a entrada exata do catálogo em cada destino. Verifique o ID separadamente da semelhança de áudio e da confirmação do post. Se um ID obrigatório faltar antes do envio, suspenda o destino. Se o post já saiu, trate a falta de confirmação como inconclusiva e não reenvie.
