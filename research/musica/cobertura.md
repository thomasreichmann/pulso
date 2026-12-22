# Medir o repertório do TikTok sem publicar

**Brasil · 21/12/2026 · leitura apenas.** O ensaio mede quanto das músicas que interessam ao MCPVP aparece nas listas oficiais de tendências. Verifica o que o sistema consegue **encontrar**. Para cada candidata ainda é preciso confirmar no trecho escolhido a versão, o ponto de entrada, a licença, a disponibilidade e o resultado final.

## Resultado disponível hoje

O histórico da equipe no Brasil em 15/12 registra as dez faixas distintas das onze receitas na Commercial Music Library (CML). Feast tem duas edições. Em uma busca pelo nome da faixa de Thor, a equipe viu 45 versões. Na busca por “montagem”, registrou 170 resultados. O histórico demonstra que a amostra foi escolhida dentro da CML. Seria enviesado extrapolar 10/10 para as próximas músicas virais que a equipe pedir.

O [painel local](painel.html) abre sem servidor e sem conta. Mostra a referência por corte, três controles ausentes na busca antiga, links históricos do projeto e campos ainda sem medição. Não cole credenciais. Ele só abre o arquivo de relatório que a ferramenta abaixo produz. Há duas formas de começar.

## Opção A · consultar por agente autorizado

O [TikTok Social MCP Server](https://business-api.tiktok.com/portal/docs/tiktok-social-mcp-server/v1.3) oferece, dependendo da conta e da região, a [ferramenta de descoberta](https://business-api.tiktok.com/portal/docs/available-tools-in-tiktok-social-mcp-server/v1.3) `discovery_cml_list_get`. Ela corresponde ao endpoint empresarial de paradas. Se a conexão padrão estiver disponível e autorizada, um agente já integrado pode consultá-la sem desenvolver uma aplicação própria. O limite publicado é de seis consultas por segundo por ferramenta e usuário. A autorização padrão não inclui a publicação de vídeos e fotos. A [conexão oficial](https://business-api.tiktok.com/portal/docs/how-to-connect-a-ready-made-agent-to-tiktok-social-mcp-server-as-an-advertiser/v1.3) é uma oportunidade de testar a descoberta cedo. Aqui não houve conexão ou autorização.

Instrução sugerida para uma consulta pontual em agente que já tenha esse acesso, sem incluir tokens, documentos ou mídias.

> Use apenas discovery_cml_list_get no Brasil. Comece por ALL em 7DAY. Depois compare ALL, BRAZILIAN_FUNK_STYLE, ELECTRONIC, HIP_HOP/RAP, EDM_TRAP e TRAP_RAP para 1DAY, 7DAY, 30DAY e 90DAY, sem repetir a primeira consulta. Procure PASSO BEM SOLTO de ATLXS, ECLIPSER (Super Slowed) de PINKY SMASH e SAHARA de Nølaps e lenuci. Separe versão, artista, commercial_music_id, song_clip_id integral e popular, duração de cada trecho, gênero e janela. Ignore ID de trecho -1. Registre as falhas por filtro. Não baixe prévias, publique vídeos, configure anúncios ou altere a conta. Marque os casos sem resultado como fora da amostra.

Um resumo em texto do agente não equivale à resposta estruturada da API. Se o agente puder exportar o objeto original de cada chamada no formato empresarial, ele pode ser analisado localmente conforme a opção B.

## Opção B · comparar paradas pelo programa

Requer Python 3.10 ou posterior, sem bibliotecas extras. Extraia o pacote e abra um terminal na pasta de `cobertura.py`. Comandos sem rede para examinar o plano e repetir os 21 testes com respostas simuladas.

```sh
python3 cobertura.py
python3 -B -m unittest -v test_cobertura test_comparar
```

A primeira consulta da rodada é a parada geral de sete dias. As 23 seguintes completam o conjunto de seis filtros por quatro períodos. A ferramenta mantém Brasil, conta e integração constantes. O conjunto foi escolhido para editar phonk e funk. [Business](https://business-api.tiktok.com/portal/docs/get-popular-tracks-from-the-commercial-music-library/v1.3) e [Developers](https://developers.tiktok.com/docs/en/content-posting-api-reference-get-popular-tracks) listam os mesmos 110 valores de gênero, incluindo `ALL`. A transcrição das duas tabelas está em [filtros.csv](filtros.csv). Phonk aparece no histórico como **playlist**, sem valor `PHONK` nas tabelas de API. Usar o gênero na lista de parâmetros, não enviar o nome de uma playlist.

| Rota | Acesso a providenciar no ambiente de quem executa o teste | Forma de identificar o trecho |
|---|---|---|
| `business` | Token de usuário autorizado na integração empresarial em `TT_BUSINESS_TOKEN` e o open_id da mesma conta em `TT_BUSINESS_ID`. [Limite de 10 consultas por segundo por endpoint por aplicativo](https://business-api.tiktok.com/portal/docs/rate-limits-for-discovery-api/v1.3). | `song_clip_id` dentro de `full_duration_song_clip` ou `trending_song_clip`. |
| `developers` | Token do aplicativo em `TT_CLIENT_TOKEN`, com o produto Content Posting API aprovado, Direct Post habilitado e permissão `discovery.cml.read`. [Guia de música](https://developers.tiktok.com/docs/en/content-posting-api-add-music). Até 50 consultas/minuto por chave de cliente. | Os mesmos nomes de campos. A autenticação da publicação é outra. |
| `uploadpost` | Chave em `UPLOAD_POST_API_KEY` e perfil do provedor em `UPLOAD_POST_USER`, com capacidade de música habilitada. [Paradas no Upload-Post](https://docs.upload-post.com/api/get-tiktok-music). | O `id` da resposta do provedor, reservado àquela integração. |

O programa não emite tokens e não os solicita no terminal. Use o gerenciamento de segredos da integração autorizada. Não passe chaves na linha de comando nem as inclua em arquivos, chats ou capturas. **Escolha uma** destas linhas por rodada e use um nome de saída novo.

```sh
python3 cobertura.py --fonte business --saida resultado-business.json
python3 cobertura.py --fonte developers --saida resultado-developers.json
python3 cobertura.py --fonte uploadpost --saida resultado-uploadpost.json
```

Somente a opção `--fonte` faz chamadas de rede, exclusivamente por GET a um dos três endpoints fixos de consulta de paradas. Sem redirecionamentos, sem entrar em páginas, sem baixar música e sem código de upload. A cadência conservadora não considera outras aplicações usando a mesma cota. Consultar o provedor pode carregar novas paradas no cache dele e consumir a cota contratada. A medição não busca o áudio e não recebe autorização editorial.

**Se já houver respostas obtidas legalmente**, guarde somente o JSON de resposta de cada parada em uma pasta privada, sem cabeçalhos, cookies ou tokens. Use nomes como `7DAY__ALL.json` e `1DAY__HIP_HOP-RAP.json`. O comando sem argumentos lista os 24 nomes. Os filtros oficiais não vêm necessariamente repetidos na resposta. O responsável pelos arquivos deve conferir a origem, o território BR e o nome do arquivo. Não misture rotas. O formato do Upload-Post é o de `music/trending`, sem consulta por título.

```sh
python3 cobertura.py --pasta dados --saida resultado-offline.json
```

Abra o [painel](painel.html) e escolha o arquivo de resultado. A data é a da análise. Para conjuntos offline, anote também a data da coleta. O relatório mantém metadados das candidatas e dos casos próximos, sem URLs de prévias, perfis nem credenciais. O código de saída 2 sinaliza rodada incompleta ou uso incorreto do comando. Confira a mensagem e a lista de chamadas. Corrija o motivo antes de repetir.

## O que as métricas significam

- **Base** conta as músicas do repertório com uma candidata em `ALL` e `7DAY`. Uma falha na base mostra “A medir”. **Ampliada** é a união das paradas válidas, incluindo a base quando disponível. O denominador é dez gravações, mesmo que a lista mostre várias versões da mesma faixa.
- **Candidata** exige título e artista normalizados iguais, um ID de trecho positivo e duração declarada suficiente para a entrada mais a duração do vídeo **se a origem for a mesma**. Compara acentos, pontuação e maiúsculas de forma tolerante, conservando sufixos de versão. A ordem e a grafia de participantes podem esconder correspondências. Títulos próximos e números de referência iguais são pistas para revisão. Duração zero, ausência de trecho e o ID integral `-1` não habilitam o uso. A medida de duração da API pode ser inteira ou imprecisa.
- **Fora da amostra** só significa que as paradas consultadas não entregaram sinal suficiente. Pode haver até 2.400 posições em 24 listas, com sobreposição, cobertura variável e falhas. Uma resposta de erro, inclusive `invalid_params`, jamais equivale a uma parada vazia confirmada.
- **Controles** são “Aura” de Ogryzek, “Doot Doot (6 7)” de Skrilla e “Murder In My Mind” de Kordhell. A equipe não os encontrou na busca de 15/12. “Montagem Aura (Super Slowed)” de Flame Runner e RVNGE é outra gravação. Os controles são mais informativos sobre a ambição de sair do repertório já selecionado.
- **Contraprova manual** na [CML](https://ads.tiktok.com/business/creativecenter/music/pc/en) com [região, posição e busca por nome](https://ads.tiktok.com/resources/help/article/how-to-use-the-commercial-music-library?lang=pt-BR). A ajuda cita um milhão de músicas globais e até dez mil exibidas por vez. Esses números não são uma contagem para o Brasil. Marque os casos “só no app”, “duração insuficiente”, “outra versão” e “direitos a confirmar” separadamente.

## Onde se perde cobertura hoje

Na revisão `d8e33968`, em `tools/publishkit/uploadpost.py`, as funções `search` e `match_music` solicitam título, Brasil e limite de 100. O provedor documenta que [a busca textual opera sobre as paradas em cache](https://docs.upload-post.com/api/search-tiktok-music), para o país e o período escolhidos. O mesmo termo pode mudar de cobertura após uma consulta de outro gênero. Conferir `catalog.tracks_indexed`, `catalog.genres_indexed`, `catalog.cached`, `total` e os filtros devolvidos. Um valor não aceito pode fazer o serviço usar os padrões US, ALL ou 7DAY. Confirmar a resposta antes de contar.

Para medir o **ganho sobre o código de hoje**, primeiro registrar a busca por título antes de carregar os gêneros, repetir depois para cada período e comparar o mesmo repertório na mesma conta. O programa mede listas com um controle reproduzível. A primeira lista isolada pode ser menor que o conjunto já carregado pelo serviço. Não atribuir ao programa um ganho sobre a busca por título sem a comparação emparelhada. O provedor pode servir uma parada anterior quando a rede está indisponível.

### Comparação opcional com a busca por título

Para uma conta Upload-Post já autorizada, `comparar.py` permite medir as diferenças em uma rodada. O primeiro comando abaixo é apenas explicativo. O segundo executa até **74 consultas GET** que podem consumir cota e preencher o cache. Use-o no lugar da primeira medição se a intenção for registrar o estado inicial do catálogo do provedor. Não execute as consultas de paradas antes da comparação inicial.

```sh
python3 comparar.py
python3 comparar.py --consultar --saida comparacao.json
```

A sequência é de dez buscas por título antes de carregar gêneros, 24 listas de paradas e mais dez buscas por título em cada uma das quatro janelas. Abra o resultado no mesmo painel. A comparação de sete dias mantém a janela fixa. A união das quatro janelas mede o alcance adicional de mudar também o período. O serviço pode ter carregado títulos em consultas anteriores ou de outros usuários e pode atualizar suas paradas durante o teste. O resultado compara observações, sem isolar uma causa.

O programa rejeita uma busca truncada ou com filtro incompatível. Se houver uma falha de parada, registra uma comparação incompleta. Se a consulta de título for inválida, não calcula uma diferença. A triagem normaliza títulos e artistas. A função de aprovação no projeto também compara o identificador histórico e exige um único resultado, a grafia exata sem diferença de caixa e a precisão da entrada. Portanto, o número de candidatas é para descoberta e não prevê quantos vídeos seriam liberados.

### Controle direto no código do projeto

Em 21/12, `ensaio_local.py` executou a função real `match_music` na revisão `d8e33968`, com as 11 receitas históricas, a pesquisa substituída por uma resposta fictícia e acesso a credenciais e rede bloqueado. A função recusou dez entradas fracionárias em milissegundos antes de chamar a busca. Só Sopa chegou à função de busca simulada. Como controle, as onze versões sintéticas com o milissegundo inteiro mais próximo passaram até a candidata fictícia. O [CSV por corte](ensaio-local.csv) detalha os dois grupos. Os arquivos originais ficaram intactos. Não foi testada a publicação.

Para reproduzir em uma cópia do projeto, aponte a variável abaixo para a pasta `tools` local da revisão analisada. A saída vai ao terminal.

```sh
PYTHONPATH=/caminho/mcpvp-remastered/tools python3 -B ensaio_local.py
```

**Decisão de produto.** Separar a descoberta de música das regras de liberação para postagem. Mostrar resultados mesmo antes de o corte ter uma entrada aprovada. Para novos trabalhos, escolher a gravação primeiro e criar a prévia com a precisão do destino. Se um trabalho antigo precisar de ajuste, ouvir e aprovar novamente. Nunca arredondar silenciosamente uma aprovação já registrada.

## O que ainda não está resolvido por uma candidata

A [API empresarial de vídeo](https://business-api.tiktok.com/portal/docs/publish-a-public-video-post-to-an-owned-account/v1.3) documenta `music_sound_id`, `music_sound_start`, `music_sound_end`, `music_sound_volume` e `video_original_sound_volume`. Use limites inteiros em milissegundos e dois volumes explícitos de 0 a 100. A tabela de publicação descreve o tipo do ID como objeto, enquanto o retorno de descoberta o chama de string. Validar a serialização na versão aceita pelo parceiro. Conservar todos os identificadores como texto para evitar perda de precisão. Conferir também os dois clipes individualmente, pois o exemplo empresarial omite campos descritos na tabela.

A [rota comum](https://developers.tiktok.com/docs/en/content-posting-api-add-music) explica como usar o `song_clip_id` escolhido após prévia, sem parâmetros equivalentes documentados para entrada e dois volumes no vídeo. Não substituir por `commercial_music_id`, parâmetro de anúncio, número de link histórico ou ISRC. Na rota empresarial, `upload_to_draft` ignora outros campos de `post_info`. Se faltar a versão correspondente, encaminhar o vídeo-base para conclusão pelo criador no editor, ou preparar uma mixagem a partir de uma fonte independente com licença adequada.

O [buscador da API de publicidade](https://business-api.tiktok.com/portal/docs/get-the-music-list/v1.3) exige anunciante e reserva pesquisa por palavra-chave, por música e por favoritos aos cenários de carrossel. A rota de [autorização musical para publicidade](https://business-api.tiktok.com/portal/docs/get-music-authorization-info-of-a-video/v1.3) trata de um vídeo já existente. Nenhuma documenta a conversão geral de uma música em ID de trecho para conteúdo orgânico.

**Fontes históricas do projeto** em `docs/social.md`, `docs/sons-2026-12-15.md`, `docs/primeira-publicacao.md`, `docs/licenca-master.md` e `sprint/MEDIA.md`. Borda, Feast 030534, Efeitos, Eco e Sopa têm registro de publicação. Nenhum é candidato a reenvio neste estudo.
