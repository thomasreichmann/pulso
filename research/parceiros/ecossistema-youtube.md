# Quem consegue publicar Shorts com a música oficial escolhida pelo usuário?

Pesquisa de 21/12/2026. Brasil e EUA. Análise de documentação pública, fluxos de produto e anúncios oficiais, sem login, uploads ou testes em conta. A [integração da Adobe](adobe.md) tem análise separada.

**Não encontrei outro parceiro que demonstre o fluxo completo.** A alternativa mais próxima entre as analisadas aqui vem do próprio Google. O YouTube Create oferece a Biblioteca de áudio dos Shorts e envio direto. O YouTube Music recebe músicas salvas do TikTok e permite iniciar Shorts com músicas elegíveis. Ambos exigem ações posteriores no celular. Permanece em aberto a existência de contratos privados que concedam mais acesso a um editor.

## O resultado que precisa ser comprovado

No [guia do YouTube para Artistas](https://artists.youtube/intl/pt-BR_ALL/resources/shorts-for-artists/), a orientação é “sempre use a versão oficial dela no seletor de áudio da ferramenta de criação”. O guia pede que o artista faça isso **mesmo quando o vídeo já contém a música**. Ao tocar no ícone, o espectador chega à página temática da música, com outros Shorts, lançamento oficial, canal do artista e botão de criação. A [versão em inglês](https://artists.youtube/resources/shorts-for-artists/) chama esse destino de *audio pivot page*.

Para aprovar um parceiro, o usuário deve poder escolher a gravação no parceiro, autorizar a postagem e encerrar sua participação. O Short publicado precisa levar à mesma página da gravação escolhida pelo seletor oficial naquele território. Som audível, título e capa parecidos, detecção automática, crédito de remix ou [vídeo relacionado abaixo do identificador do canal](https://support.google.com/youtube/answer/14075157?hl=pt-BR) são evidências insuficientes.

## O que as integrações do Google realmente permitem

| Candidato | Função documentada | Onde ainda é preciso agir |
|---|---|---|
| **YouTube Create** | O [seletor](https://support.google.com/youtube/answer/13521394?hl=pt-BR) separa a biblioteca dos Shorts das músicas livres de royalties, arquivos locais e efeitos. Permite buscar, ouvir e adicionar a faixa. O app está [disponível no Brasil e EUA](https://support.google.com/youtube/answer/13952912?hl=pt-BR) em smartphones Android com 4 GB de RAM ou mais e em iPhone XR ou posterior com iOS 17 ou superior. | O [envio direto](https://support.google.com/youtube/answer/13521602?hl=pt-BR) pede exportação, qualidade, envio ao YouTube, detalhes, privacidade, público e confirmação do upload. A documentação não demonstra o destino do ícone num Short real nem acesso de terceiros ao seletor. |
| **Modelos do YouTube Create** | [Importam mídia de outros apps](https://support.google.com/youtube/answer/16399142?hl=pt-BR) pela galeria. | O usuário abre o modelo no Create, escolhe arquivos, importa, revisa e depois exporta e envia. O guia não descreve a transferência de uma escolha de música feita no parceiro. |
| **Modelos de Shorts no YouTube** | [Podem incluir música, efeitos, texto e duração dos cortes](https://support.google.com/youtube/answer/16738000?hl=pt-BR). Para uma campanha com um modelo elegível, isso pode poupar a busca da faixa. | O usuário abre o Short, toca em Remix e Usar este modelo, acrescenta clipes e cria o Short. A [atribuição automática anunciada](https://blog.youtube/news-and-events/new-creation-tools-youtube-shorts-2025/) é ao criador do modelo. A página da gravação continua a exigir verificação. |
| **Canal oficial do artista ou Short de referência** | No [fluxo de remix](https://support.google.com/youtube/answer/10623810?hl=pt-BR) é possível abrir um Short, tocar em Áudio, ver outros vídeos que usam aquele som e tocar em Usar este áudio. É uma forma de evitar redigitar o título. | A seleção abre a criação no app. Um áudio remixado pode creditar o vídeo de origem. É preciso conferir se o destino já é o da música oficial. |
| **Converter um upload em Short** | A [ferramenta Editar e criar um Short](https://support.google.com/youtube/answer/12836917?hl=pt-BR) reaproveita vídeo longo do próprio canal e mantém um link para a origem. | O YouTube exclui vídeos privados, não listados ou com reivindicações de terceiros e diz expressamente que a ferramenta não permite músicas ou outros sons da Biblioteca de áudio. Subir o gameplay antes para adicionar a trilha por essa via não resolve. |

O YouTube Create [remove a música da biblioteca dos Shorts ao salvar no aparelho um vídeo com mais de 15 segundos](https://support.google.com/youtube/answer/13521602?hl=pt-BR). Pelo envio direto do Create, informa até 60 segundos de música licenciada. Esse limite é específico do produto. A [ajuda sobre qualificação musical](https://support.google.com/youtube/answer/13486873?hl=pt-BR) admite até 90 segundos em certos Shorts de três minutos criados com ferramentas do YouTube, dependendo da faixa. A mesma página aborda direitos por território. Uma demonstração nos EUA, por si só, deixa o Brasil sem validação.

Não identifiquei no [catálogo público de ferramentas para desenvolvedores](https://developers.google.com/youtube) um SDK de incorporação do YouTube Create. O [IFrame Player](https://developers.google.com/youtube/iframe_api_reference) controla reprodução, posição e volume de um vídeo incorporado. Esses controles não documentam a transferência de uma faixa, um trecho ou uma mixagem para o editor de Shorts.

## Uma integração musical real entre o TikTok e o YouTube

Há duas etapas documentadas separadamente que merecem um teste de conveniência.

1. No TikTok, entrar nos detalhes do som e usar [Adicionar ao app de música → YouTube Music](https://support.google.com/youtubemusic/answer/16112512?hl=pt-BR). A autorização da biblioteca ocorre uma vez. A faixa escolhida vai para a playlist **Músicas do TikTok**.
2. No YouTube Music, a [guia Descobertas](https://support.google.com/youtubemusic/answer/13468882?hl=pt-BR) pode ser aberta a partir de uma playlist. Quando a prévia da faixa está disponível, o botão Shorts leva ao app YouTube, onde **Usar este áudio** inicia a criação. O botão pode faltar em músicas não elegíveis.

O Google não garante nessas páginas que toda faixa importada tenha prévia, que o remix ou a velocidade sejam idênticos, nem que o trecho escolhido no TikTok seja preservado. A combinação das duas etapas é uma hipótese de uso manual. A playlist **Áudios dos Shorts**, descrita no guia de artistas, é outra coleção. Salvar música na biblioteca não agenda uma publicação.

[Links com tempo inicial no YouTube Music](https://support.google.com/youtubemusic/answer/9198182?hl=en) marcam a posição de reprodução ao compartilhar a faixa. O [Spotify](https://support.spotify.com/us/article/share-from-spotify/) descreve compartilhamento de links e códigos. A [Linkfire](https://help.linkfire.com/hc/en-us/articles/21891453904412-Connect-the-fan-experience-after-a-pre-save) permite incorporar um Short existente após o fã salvar um lançamento. Nenhuma dessas ações documenta abrir o compositor com vídeo, identificador de música e instante inicial já configurados.

## Editores, jogos e campanhas

| Produto ou programa | O que a fonte permite afirmar | O que faltaria comprovar |
|---|---|---|
| **StreamLadder** | [Publicação automática e agendada em Shorts](https://www.streamladder.com/content-publisher/schedule-to-youtube), inclusive de clipes de jogos. A [música royalty-free](https://www.streamladder.com/clip-editor/music-sound-effects) entra na linha do tempo do próprio editor, com corte e volume. | Que o agendamento preserve uma seleção da biblioteca oficial do Shorts. |
| **Eklipse** | [Escolher música](https://eklipse.gg/help/how-to-add-music-to-a-clip/) altera a linha do tempo. O [passo a passo de publicação](https://eklipse.gg/help/how-do-i-directly-export-and-share-my-video-to-tiktok-reels-or-youtube-shorts-from-eklipse-studio/) manda aguardar a renderização antes de selecionar YouTube Shorts. | Um vínculo da música no servidor do YouTube. A existência de um botão de áudio no produto deixa essa questão em aberto. |
| **OpusClip** | [Biblioteca própria ou arquivo do usuário](https://help.opus.pro/docs/article/add-music-to-your-clips), edição de faixa e [tarefa de publicação por API](https://help.opus.pro/api-reference/endpoints/social-posting/publish-post). | O exemplo público da tarefa identifica projeto, clipe e conta. Não demonstra escolher uma gravação do catálogo dos Shorts. |
| **CapCut Web e Microsoft Clipchamp** | O [CapCut em português](https://www.capcut.com/pt-br/create/youtube-shorts-maker) anuncia exportação em um clique e adição de áudio durante a criação. O Clipchamp mostra [música na edição](https://clipchamp.com/en/blog/how-to-make-youtube-shorts/) e [upload depois da renderização](https://clipchamp.com/en/blog/youtube-integration/). | Documentação ou demonstração da escolha nativa e do destino musical do Short. “Publicar instantaneamente” descreve o envio. |
| **Streamlabs Cross Clip** | O [tutorial Twitch → Shorts](https://streamlabs.com/content-hub/post/how-to-upload-twitch-clips-to-youtube-shorts) descreve compartilhar o clipe com o aplicativo YouTube. | Conclusão em segundo plano. O próprio tutorial continua dentro do YouTube. |
| **Campanha brasileira #JogaNoShorts** | O [YouTube Brasil](https://blog.youtube/intl/pt-br/news-and-events/youtube-shorts-para-gamers/) detalha a parceria com Druid e LOUD, inclusive uma ativação dentro do Minecraft. | O anúncio trata de campanha, criadores e ativações nos jogos. Não indica acesso de software ao seletor de sons. |
| **Campanha de Tyla nos EUA** | Na [ação oficial para ART](https://blog.youtube/news-and-events/tyla-art-shorts-challenge/), o convite “create a Short of your own” aponta para [um Short](https://www.youtube.com/shorts/cWSwSOEYAFs). A rede retornou 403 ao abrir o destino, então a análise se limita ao link e ao texto da campanha. O texto manda abrir o YouTube, criar um Short, tocar em Adicionar som e pesquisar ART. | O procedimento publicado exige buscar a música. Não há instrução de envio por um parceiro. |

## Quando vale reabrir a hipótese

Se um parceiro alegar que faz isso, vale pedir uma demonstração contínua em conta autorizada, com um conteúdo de teste inédito e direitos adequados ao uso. A prova deve incluir três pontos.

1. **Seleção.** Mostrar a gravação de referência no seletor oficial e sua página de música. Usar uma faixa com mais de uma versão identificável. Registrar o território do teste e o identificador ou link compartilhável que o app exibir.
2. **Execução.** Escolher a mesma gravação no parceiro e autorizar uma vez. Registrar se alguém precisa abrir o YouTube, usar um modelo, escolher o som novamente ou confirmar o envio em outro app. Uma dessas intervenções já afasta o caso de publicação autônoma.
3. **Resultado.** Do Short publicado, tocar no ícone do áudio e comparar o destino com a referência oficial. Conferir a mesma versão, artista e lançamento. Se o link não for observável e a página for ambígua, registrar como inconclusivo. Separar essa verificação da precisão do trecho, da mixagem e das permissões comerciais.

Para o MCPVP, a opção assistida de menor esforço a testar primeiro seria um link para um Short de referência com a versão oficial conferida, ou um modelo elegível que já use a música. Ainda exige atuação no celular. A conclusão sobre parceiros muda se surgir evidência conjunta de seleção, envio sem nova intervenção e página oficial idêntica.
