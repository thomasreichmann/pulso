# Paridade entre o editor manual e a integração

Em 21/12/2026, o critério foi aplicar, sem nova intervenção, exatamente a música que o editor permite escolher para a conta e o arquivo em questão. O relatório `paridade.pdf` traz o parecer e as referências. O mesmo texto está em `paridade.md`.

## Como reproduzir a parte local

Use uma cópia do repositório `thomasreichmann/mcpvp-remastered` na revisão `d8e339684d1879a4ae3157bcc79a023a3fd79a19`. Na pasta extraída, aponte `PYTHONPATH` para `tools` nessa cópia. O primeiro comando mostra os 15 casos fictícios. O segundo executa os nove módulos existentes do projeto. O Python precisa das dependências das suítes, entre elas NumPy e Pillow. A verificação original usou também FFmpeg e FFprobe. O ensaio não precisa de conta, aplicativo instalado ou credenciais.

```sh
export PYTHONPATH=/caminho/mcpvp-remastered/tools
python3 -B testar_identidade.py
python3 -B executar_testes.py android_sound android_tiktok android_instagram android_youtube android_shorts_labels android_ui android_playback android_tiktok_continue android_youtube_draft
```

O arquivo `identidade.csv` registra o comportamento das funções isoladas. “Prossegue” quer dizer que aquela função não impediu a seleção. Não significa que o restante do programa teria enviado o vídeo. “Esperado” é o resultado previsto pela leitura da implementação atual, não um critério de aprovação do produto. A construção da tarefa é isolada, sem simular uma autorização real. Não há modificação do projeto original.

`testes.txt` contém o resultado das 151 verificações existentes. `oembed-auditoria.csv` resume as três respostas públicas do TikTok em 21/12. Abra identificadores como texto para manter os 19 dígitos. A análise compara os metadados devolvidos pela interface de incorporação. Não se examinou o destino do botão no app de um espectador autenticado.

## Pontos em que vale revisar o código

- `tools/publishkit/android_run.py`, função `_job`, e `licensed.py`, função `_recipe`. O fluxo normal analisado carrega a receita e não define identificador por rede.
- `tools/publishkit/android_youtube.py`, funções `_music_row`, `_check_id` e `_select_song`. A comparação é condicional à presença dos IDs.
- `tools/publishkit/android_instagram.py`, funções `_result_row` e `_review_id`. A validação olha URLs de áudio no texto e na descrição disponíveis.
- `tools/publishkit/android_tiktok.py`, funções `_select`, `_saved` e `_search`. Na simulação, a forma do link conduz à tentativa em Favoritos. A linha é encontrada pelo crédito.
- `tools/publishkit/native_run.py`, função `_route`, e `native_catalog.py`, função `validate`. Essa outra rota trata identificadores e não deve ser confundida com o montador de tarefas Android testado.
- `sprint/MEDIA.md`, seção M27. Relato de Sopa com música escolhida nos editores, retomadas e ajustes pela equipe.

## Condição para um produto

Aprovar por destino a entrada específica do catálogo. Verificar o ID, quando resolvido pela integração autorizada, separadamente da correlação de áudio e da confirmação da publicação. Tratar a ausência de confirmação como inconclusiva. Se o ID esperado for um pré-requisito e faltar antes de enviar, suspender esse destino. Se a publicação já ocorreu, não repetir o envio por falta de confirmação musical.
