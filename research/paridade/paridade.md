# A mesma escolha de música que o aplicativo oferece

O usuário escolhe uma faixa uma vez e aprova o corte. O sistema precisa aplicar **aquela entrada do catálogo**, publicar sem intervenção e comprovar que o botão de som abre a página certa. O universo é o da mesma conta, país, finalidade, arquivo e formato de post, enquanto a faixa continuar disponível.

**Conclusão em 21/12/2026.** A seleção programática existe para parte do catálogo. Não encontrei uma integração pública que garanta o mesmo repertório do aplicativo nas três redes, mesmo quando o usuário já fornece o link da música.

| Rede | O que conseguimos programar | Onde a equivalência termina |
|---|---|---|
| YouTube Shorts | A [Data API](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) faz upload e agendamento. No [editor nativo](https://support.google.com/youtube/answer/10623810?hl=pt-BR), o criador pode escolher “Usar este áudio”. | O [esquema público](https://youtube.googleapis.com/$discovery/rest?version=v3) de 18/12 não expõe um parâmetro para anexar um som de Shorts nem um campo para ler sua página após o envio. |
| TikTok | O [Direct Post](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post) aceita o ID de um trecho comercial. A [API empresarial](https://business-api.tiktok.com/portal/docs/publish-a-public-video-post-to-an-owned-account/v1.3) acrescenta início, fim e volumes. | Falta um caminho documentado que transforme qualquer URL de som ou favorito do app em trecho aceito no post orgânico. |
| Instagram Reels | A [Audio API](https://developers.facebook.com/documentation/instagram-platform/content-publishing/audio-api) aceita pesquisa ou consulta direta por identificador de áudio. O Reel pode sair sem nova escolha no editor. | A Meta avisa que a seleção dos integradores pode diferir da seleção nativa. [O campo pós-publicação](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media) indica o tipo de áudio e não identifica a gravação exata. |

## O que uma plataforma pública mudaria

O acesso para publicar em contas de terceiros depende da integração e de sua aprovação. Tornar o produto público, por si só, não cria um seletor musical nem dá acesso à biblioteca inteira de cada aplicativo.

> Se o usuário precisa abrir o aplicativo para escolher a música outra vez, a automação integral falhou. Se o vídeo toca corretamente, mas abre outra página de som, o vínculo nativo também falhou.

# Onde um link ou um ID já resolve parte do problema

**Instagram é o melhor ponto de partida para testar uma música conhecida.** O sistema pode procurar diretamente um ativo de áudio autorizado por meio de `GET /{ig-audio-id}?user_id={conta}`. Se obtiver os metadados, pode usar o ID retornado em `audio_configuration.audio_id`.

Esse caminho evita depender exclusivamente da busca pelo título. A documentação exige o identificador de áudio da Meta, chamado FBID. Não encontrei uma conversão garantida a partir de qualquer link de áudio ou Reel. Também não há parâmetro documentado para o início do trecho. [Referência da Meta](https://developers.facebook.com/documentation/instagram-platform/content-publishing/audio-api).

## TikTok distingue a faixa dos seus trechos

Para “Sunset in Girona”, a [resposta oficial de exemplo](https://developers.tiktok.com/docs/en/content-posting-api-reference-get-popular-tracks) contém três números diferentes. O [guia de postagem](https://developers.tiktok.com/docs/en/content-posting-api-add-music) utiliza o terceiro.

| Identificador | Exemplo do TikTok | Significado |
|---|---|---|
| Catálogo | `7584036660708460560` | Identifica a faixa comercial. |
| Trecho integral | `7584037896080902145` | Opção de reprodução integral quando disponível. |
| Trecho popular | `7584037896080918529` | Recorte selecionado no exemplo de publicação. |

O Direct Post pede um `song_clip_id` devolvido por Get Popular Tracks. A documentação empresarial aponta a mesma origem. Não presumo que todos os outros IDs sejam rejeitados. Falta confirmação de que sejam válidos. A [Zernio](https://docs.zernio.com/platforms/tiktok/locations-music.md) relata que dois IDs publicaram a mesma música, mas apenas um abriu uma página de som disponível no país testado. É uma observação do fornecedor, não um teste nosso no Brasil.

## YouTube e o precedente da Adobe

O [Premiere permite publicar diretamente em Shorts](https://www.adobe.com/br/products/premiere/app/youtube.html) e [iniciar um projeto com a música de um modelo](https://helpx.adobe.com/br/premiere/mobile/use-premiere-with-other-apps/youtube-integration.html). A documentação não mostra uma chamada para enviar um ID externo arbitrário do seletor do Shorts e obter o vínculo por servidor. Um modelo com música predeterminada resolve um caso mais estreito.

# O que o Android do MCPVP já faz

O projeto já usa os aplicativos no Android para escolher músicas. Em 16/12, a equipe registrou na seção M27 de `sprint/MEDIA.md` o uso de SAHARA nos três editores. **Houve recuperação do emulador e retomadas por um operador.** O resultado comprova a possibilidade técnica em um caso acompanhado.

## Ensaio sem conta ou aparelho

Na revisão `d8e33968`, passaram 151 testes existentes relacionados aos editores, à interface e à reprodução. Acrescentei 15 cenários de diagnóstico fora do repositório. Usei telas e identificadores fictícios. O resultado mostra a decisão dos seletores isolados e não implica que um post incorreto tenha saído.

| Onde | O que consegui reproduzir |
|---|---|
| Tarefa Android | A função `android_run._job` da rota examinada não inclui `native_id` esperado por destino. Uma rota separada, em `native_run.py`, pode validar IDs quando fornecidos. |
| Shorts e Reels | Com ID esperado fornecido no teste e ID divergente visível, o seletor para. Quando a tela omite o ID, pode avançar com os demais dados. Sem o ID esperado, essa comparação não protege a escolha. |
| TikTok | Com uma linha fictícia em Favoritos, mudar apenas o número do link de referência de 10001 para 20002 produziu os mesmos gestos. O link ajuda a escolher o caminho de busca. O número não validou a identidade nessa etapa. |
| Três redes | Diante de dois resultados iguais na mesma tela, os três seletores recusaram uma escolha arbitrária nos casos testados. |

## Depois de publicar

Consultamos o oEmbed público de [Borda](https://www.tiktok.com/@mcpvpremastered/video/7719913540525526280), [Feast](https://www.tiktok.com/@mcpvpremastered/video/7719978739177704722) e [Sopa](https://www.tiktok.com/@mcpvpremastered/video/7720058730661842194). As três respostas HTTP 200 trouxeram o ID do vídeo e um player com `music_info=1`. Segundo o [guia do player](https://developers.tiktok.com/docs/en/embed-player), isso exibe a informação musical. As respostas não trouxeram o ID da faixa.

> O áudio ouvido na prévia, o recibo de publicação e a página do botão de som são três evidências diferentes. A última é a que decide se o requisito foi cumprido.

# A prova que eu pediria antes de investir

Para demonstrar equivalência, o fornecedor precisa aceitar **uma faixa escolhida por nós no app da conta de destino**, inclusive uma que não apareça na primeira lista de sugestões. Deixar o próprio fornecedor selecionar uma música conveniente mede apenas o caminho mais fácil.

## Ensaio de aceitação por plataforma

1. Usar o mesmo arquivo na comparação. O [TikTok](https://support.tiktok.com/pt_BR/using-tiktok/creating-videos/sounds) informa que a duração do vídeo pode mudar os sons visíveis nos Favoritos. Na mesma conta e tipo de post, documentar a página de som de uma faixa popular, de uma faixa elegível fora das tendências e de uma versão com homônimos. Confirmar manualmente que a opção está de fato disponível. A conferência manual estabelece a referência do ensaio.
2. Entregar ao programa a escolha feita uma única vez por corte. Conferir o ID resolvido, artista, versão, trecho e volumes. Uma integração que só aceita os títulos encontrados em uma lista menor não cumpre a equivalência geral.
3. Em corte inédito e com autorização para o teste, exigir envio sem retorno ao editor, segundo toque ou intervenção operacional. Registrar conta e ID do post. Se a música se tornar indisponível, registrar o motivo e interromper. Não substituir a faixa.
4. Abrir o botão de som após a publicação e comparar sua página com a referência. Para operação integralmente automática, exigir evidência também legível pelo sistema. Se o resultado for inconclusivo, não reenviar o post.

## Limite da alternativa por controle de tela

Os [termos gerais do TikTok aplicáveis ao Brasil na data da consulta](https://www.tiktok.com/legal/page/global/terms-of-service-row-archive/pt-BR) restringem scripts para interagir com o serviço. A [versão anunciada para 14/01/2027](https://www.tiktok.com/legal/page/row/terms-of-service/pt-BR) deve ser reavaliada quando entrar em vigor. Verificar também o acordo comercial específico. As [políticas de desenvolvedores do YouTube](https://developers.google.com/youtube/terms/developer-policies) permitem serviços não documentados com o consentimento do usuário (III.D.7, [corrigido em 22/12](../termos-youtube.md)), restringem coleta automatizada dos aplicativos e exigem consentimento específico para ações automatizadas. Autorizar um post não equivale a autorizar qualquer método técnico.

> Um piloto bem-sucedido valida as faixas ensaiadas. Para prometer todas as opções do editor, exigir suporte explícito da plataforma ao catálogo, à seleção e à confirmação da associação. Sem login ou publicação. A página geral de termos do YouTube retornou 403. A análise desse serviço usa as políticas para desenvolvedores.
