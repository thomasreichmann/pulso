# O que as integrações já lançadas permitem afirmar

*Consulta pública em 21/12/2026. Os recursos abaixo foram conferidos em documentação e anúncios. Não testamos contas de outros parceiros. Lançamentos históricos comprovam o anúncio na data indicada. Não demonstram que as condições comerciais continuem as mesmas.*

A pergunta útil para uma parceria é se uma **empresa independente** consegue obter a gravação escolhida pela conta, o trecho autorizado e o vínculo com a página do áudio, em uma publicação orgânica sem retorno ao celular. Verifiquei casos de editores, agendadores, serviços de streaming e ferramentas de cortes.

## O caso mais parecido com o produto é o da Twitch

No [lançamento do Direct Post](https://newsroom.tiktok.com/en-us/direct-post), em 10/10/2023, o TikTok apresentou Adobe Premiere Pro, Adobe Express, CapCut, DaVinci Resolve, SocialPilot e Twitch como integrações da Content Posting API. O exemplo da Twitch já traz o fluxo que nos interessa. O streamer transforma um corte em vídeo vertical e pode publicá-lo diretamente ou enviá-lo como rascunho.

A [Twitch detalhou o editor](https://blog.twitch.tv/en/2024/08/28/creating-and-sharing-clips-for-mobile-just-got-easier/) e o reaproveitamento do enquadramento nos próximos clipes. Isso sustenta a proposta de um serviço público voltado a criadores de jogos. Nem o TikTok nem a Twitch prometem no anúncio que o operador do editor recebe todas as músicas disponíveis para a conta do streamer.

**Consequência para o produto.** É possível apresentar um caso legítimo de preparação, enquadramento, prévia e aprovação de cortes de cada criador. O resultado técnico incomum que justifica o contato é a seleção precisa de áudio para o corte aprovado.

## Três níveis diferentes de acesso musical no TikTok

| Evidência | Alcance comprovado | O que falta pedir |
|---|---|---|
| [Adobe Express e Symphony Assistant](https://blog.adobe.com/en/publish/2024/06/17/creating-video-content-just-got-easier-latest-adobe-tiktok-integration-bring-tiktoks-commercial-music-library-adobe-express) | Em junho de 2024, a Adobe anunciou busca e aplicação de música da Commercial Music Library (CML) no complemento para computador. Divulgou mais de um milhão de sons no acervo. O [TikTok confirmou outra expansão da parceria](https://newsroom.tiktok.com/en-us/tiktok-symphony-updates) em 2025 para geração de vídeo. | Uma interface autorizada para o nosso produto receber o identificador publicável de uma faixa da CML fora das tendências. O anúncio não especifica se a aplicação feita pelo editor preserva o ID no post. |
| [CapCut para celular](https://www.capcut.com/help/how-to-link-tiktok-with-capcut) | A ajuda associa a conexão da conta à publicação em um toque e ao acesso a sons em alta. O [guia de áudio](https://www.capcut.com/help/published-video-no-sound) distingue o acesso móvel do oferecido no computador e na web. | Há um SDK concedido a outros editores? As opções incluem todas as faixas elegíveis para aquele post, inclusive fora da CML? O mesmo fluxo permite agendar e publicar por servidor? |
| [Content Posting API](https://developers.tiktok.com/docs/en/content-posting-api-add-music) | A fonte documentada é Get Popular Tracks. O token de descoberta identifica o aplicativo. O usuário pode ouvir uma prévia e escolher um trecho. Na publicação o sistema fornece o `song_clip_id` como `music_sound_id`. | Resolver a partir da escolha que o usuário já fez pelo link do som, sem obrigá-lo a escolher entre tendências. Revalidar na hora de publicar e retornar a identidade final. |

O [guia da biblioteca comercial](https://ads.tiktok.com/help/article/how-to-use-the-commercial-music-library) descreve busca por texto e exibição de até 10 mil sons por vez. A [consulta de tendências](https://developers.tiktok.com/docs/en/content-posting-api-reference-get-popular-tracks) oferece até 100 faixas **por combinação de filtros**. Não se pode dividir os dois números para obter a cobertura. A lista varia por país, gênero e período. O acervo, a interface de pesquisa e o catálogo aceito no envio são três conjuntos que precisam ser conferidos.

### O experimento que tira a dúvida mais cedo

1. Escolher no Brasil uma gravação que a conta possa usar em um post orgânico autorizado e que apareça na busca da CML. Documentar título, versão, página, trecho e o arquivo do vídeo.
2. Verificar os filtros relevantes nas listas oficiais, sem tomar ausência na primeira página por ausência do catálogo. Se a gravação só aparecer em outro filtro, registrar exatamente em qual.
3. Para uma faixa que continuar fora das consultas realizadas, pedir que o parceiro resolva o link ou nome para um **trecho aceito no envio**. Rejeitar como evidência isolada uma prévia de áudio ou um ID usado em anúncio.
4. Repetir com uma faixa elegível para a conta e a finalidade que só esteja na biblioteca geral, se tal caso existir. Para um uso pessoal, conduzir esse segundo teste com criador e conteúdo pessoais. Para divulgar um serviço, pedir uma confirmação específica da autorização comercial. O [guia do TikTok para negócios](https://ads.tiktok.com/help/article/commercial-music-library) inclui publicações orgânicas nas regras de uso comercial.
5. Verificar o resultado depois do processamento. O [endpoint de autorização de áudio](https://business-api.tiktok.com/portal/docs/get-music-authorization-info-of-a-video/v1.3) exige contexto de anunciante e identidade. Um `music_id` nessa resposta é uma pista útil para contas habilitadas. Pedir a correspondência documentada com o trecho enviado e com a página que o público abre. O mesmo cuidado vale para a [lista de música para criação e anúncios](https://business-api.tiktok.com/portal/docs/get-the-music-list/v1.3).

**A distinção muda o investimento.** Se apenas o primeiro caso funcionar, a parceria pode ampliar a cobertura comercial. A equivalência com o editor pessoal segue em aberto. Se o parceiro aceitar somente uma transferência para o app, a publicação continua assistida.

## Empresas que já publicam em escala

- [Buffer](https://buffer.com/tiktok) diz que o acesso pela sua integração não abrange a biblioteca completa. Para certos sons em alta, orienta concluir o post por notificação no TikTok. Essa é a limitação declarada do produto, sem generalização para todas as rotas do TikTok.
- A SocialPilot foi nomeada pelo TikTok no lançamento do Direct Post. Seu [guia de vídeo](https://help.socialpilot.co/hc/en-us/articles/49894998140049-Does-SocialPilot-Provide-TikTok-Direct-Publishing-in-the-New-Create-Post) ensina a publicação, enquanto o [guia de carrossel](https://help.socialpilot.co/hc/en-us/articles/49894956577169-How-to-Create-a-TikTok-Carousel-on-SocialPilot-in-the-New-Create-Post-Experience) explica a escolha automática pelo TikTok. No [guia do Instagram](https://help.socialpilot.co/hc/en-us/articles/49894957210257-How-to-Customize-Posts-for-Instagram-in-the-New-Create-Post), o produto documenta seleção de música pelo usuário e envio junto com o Reel. A diferença entre as três descrições ajuda a avaliar uma demonstração comercial.
- A [Later se identifica como parceira da Meta](https://later.com/partners/). O [guia de áudio da empresa](https://help.later.com/en/articles/14717953) reconhece que há músicas visíveis no Instagram e ausentes da integração. É um contraexemplo concreto à tese de que obter o selo basta.

## Uma parceria musical também pode fazer outra coisa

O [acordo com Apple Music e Spotify](https://newsroom.tiktok.com/en-us/tiktok-launches-share-to-tiktok) permite compartilhar uma obra no feed por tela verde ou foto e por mensagem, com link para o serviço de origem. O [Spotify descreve o mesmo fluxo](https://newsroom.spotify.com/2024-11-07/spotify-rolls-out-new-tiktok-and-instagram-integrations-that-make-sharing-and-saving-easier-than-ever/). O [YouTube Music](https://support.google.com/youtubemusic/answer/16112512?hl=pt-BR) permite guardar uma faixa encontrada no TikTok. Esses casos confirmam cooperação entre empresas para transferir uma referência musical. Não demonstram que o servidor de um editor externo consegue aplicá-la a um vídeo pré-existente e publicar o Short.

## O que solicitar à Adobe

O [formulário do programa de vídeo](https://www.adobevideopartner.com/join-now/) oferece a opção *Technology Partner-Software*, pergunta se a integração já existe e permite explicar uma proposta. O próprio FAQ admite uma conversa antes de existir uma integração. Para uma dúvida prévia, indica **vidprtnr@adobe.com**. A [página de requisitos](https://www.adobevideopartner.com/become-a-partner/) prevê desenvolver uma extensão ou otimização de software, testar, promover informações corretas e dar suporte conjunto.

O [anúncio original do Premiere e YouTube](https://news.adobe.com/news/2025/10/adobe-max-2025-youtube) registra a participação da engenharia do YouTube. Perguntaria se existe um componente do próprio YouTube disponível para outros editores e se a Adobe pode indicar a equipe de integrações. O [FAQ do Adobe Express Embed SDK](https://developer.adobe.com/express/embed-sdk/docs/guides/troubleshooting/faq/) informa que compartilhamento e agendamento são desativados na experiência incorporada. A aposta de embutir o Express e receber automaticamente as mesmas integrações tem uma objeção documental direta.

## Aplicação interna ao MCPVP · referência musical para uma conversa privada

**Não reenviar Sopa.** O histórico do projeto registra a publicação nas três redes em 16/12. Use apenas a referência musical para demonstrar a precisão que a integração precisaria atingir em um novo corte autorizado. Essa referência interna não deve ir para o rastreador público do Google.

| Item | Dado histórico | Pergunta para o parceiro |
|---|---|---|
| Gravação | SAHARA, de Nølaps & lenuci. | Qual é a entrada equivalente na conta brasileira hoje? Mostrar a versão e a página do som. |
| TikTok | O link de referência termina em `7639080715473422337`. | Se o som continuar elegível, a integração aceita essa referência e devolve um trecho publicável? Mostrar a correspondência documentada entre os dois. |
| Corte | Do instante 2,422 s a 14,422 s, total de 12 s. O projeto registrou os níveis 100/55 no TikTok. | Quais controles existem em cada rede? Separar seleção da música, ponto de entrada e mixagem. A mesma escala numérica pode produzir volumes diferentes. |
| Confirmação | O histórico contém um recibo de vídeo em cada rede. | Há resposta legível pelo sistema que identifique a gravação efetivamente associada depois de processar o vídeo? |

As fontes são a seção M27 de `sprint/MEDIA.md`, a referência em `tools/publishkit/android_tiktok.py` e a ficha interna de repertório da investigação anterior. Os dados retratam o fluxo executado à época. Não confirmam disponibilidade atual, licença comercial, ID do trecho de API ou associação uniforme nas três redes. Se a música tiver saído do catálogo aplicável, use uma opção que continue elegível e registre a mudança.
