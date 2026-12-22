# A música que queremos e o que dá para automatizar

**Eu testaria duas rotas antes de construir a plataforma pública.** A primeira preserva a gravação e a batida com uma mixagem licenciada. A segunda preserva a escolha da música dentro da rede e deixa o agendamento para o serviço quando a integração permite.

| Prioridade | YouTube Shorts | TikTok |
|---|---|---|
| Mesma gravação no instante exato | Enviar o vídeo finalizado com direitos suficientes. A Data API permite agendar. | Preparar o mesmo arquivo com autorização para esse uso. Publicar pela integração habilitada, com as declarações aplicáveis. |
| Botão de som abrindo a faixa oficial | Selecionar no editor. Testar envio privado e agendamento posterior pelo mesmo ID. | Procurar o trecho comercial aceito pela API empresarial. Se só aparecer no editor, concluir no aplicativo. |
| Música viral fora do que a API encontra | Confirmar disponibilidade no editor e licença para a finalidade da peça. | Pesquisar o catálogo comercial no app com o perfil e região corretos. Se a faixa ficar de fora, avaliar autorização independente e áudio incorporado. |

## O que muda a decisão

**No YouTube**, a [ajuda oficial de Shorts](https://support.google.com/youtube/answer/16215842?hl=en) limita o uso gratuito da biblioteca a fins pessoais e não comerciais, salvo licença adequada. Se o vídeo promove o servidor, conferir a autorização mesmo ao selecionar a música no aplicativo.

**No TikTok**, o projeto encontrou na biblioteca comercial brasileira as dez músicas distintas das onze versões de cortes em 15 de dezembro. É uma seleção feita dentro desse catálogo. A API mostra paradas menores, e a cobertura de novos pedidos ainda precisa ser medida.

> Um único OK no painel é uma meta realista para um arquivo já autorizado, com integração aprovada e opções da publicação confirmadas. Para escolher qualquer hit e garantir seu vínculo oficial nas duas redes, ainda há trabalho no editor ou negociação com os titulares.

# YouTube · tirar o celular do horário da postagem

**O criador pode preparar o Short com antecedência.** O teste que falta é confirmar se o som escolhido continua ligado à página correta quando um vídeo privado se torna público por agendamento.

## Como testar em um corte novo

1. Com direitos adequados, abrir a página da gravação em um Short elegível e tocar em [Usar este som](https://support.google.com/youtube/answer/10623810?hl=en). Outra opção é o [YouTube Create no Brasil](https://support.google.com/youtube/answer/13952912), com [recorte, volumes e marcações de batida](https://support.google.com/youtube/answer/13521394?hl=es). Verificar artista e versão.
2. Fazer o [envio direto como privado](https://support.google.com/youtube/answer/13521602?hl=pt-BR). Um rascunho local ainda não possui o ID de um vídeo enviado. O Create remove músicas de Shorts ao salvar localmente um vídeo com mais de 15 s e orienta envio direto para clipes licenciados de até 60 s.
3. No painel, identificar o vídeo do canal autorizado e pedir confirmação do ID e do horário. Conferir processamento e restrições. Para o mesmo vídeo privado, nunca publicado, usar [videos.update](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) com `privacyStatus=private` e [publishAt futuro](https://developers.google.com/youtube/data/reference/rest/v3/videos). Preservar as configurações de status graváveis. O escopo de upload sozinho é insuficiente.
4. Depois da publicação, conferir o mesmo ID, a batida, os efeitos do jogo e o destino do botão de som. Comparar a página da faixa com a do catálogo. Um nome na descrição e um aviso do Content ID são evidências diferentes.

## Até onde chega a integração

O [envio pela Data API](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) não documenta seleção, corte ou identificação da página da música de Shorts. O [Creator Music](https://support.google.com/youtube/answer/11611019?hl=en) oferece licenças para vídeos longos e exclui Shorts. A [atribuição automática por ISRC](https://support.google.com/youtube/answer/16904461?hl=en-US) existe sob condições específicas para parceiros musicais com contrato de Shorts e canal vinculado. Essa possibilidade não se estende automaticamente a um canal de gameplay que usa um serviço público.

> Se o vínculo não for obrigatório e os direitos estiverem cobertos, a API pode receber a mixagem final e o horário desde o início. O Content ID pode reconhecer a gravação, sem garantir uma página oficial ou uma licença.

# TikTok · encontrar mais músicas com a mesma conta

**Uma busca sem resultado pode dizer mais sobre a lista consultada do que sobre o direito de usar a música.** A conta Business vê a Commercial Music Library, conhecida como CML. A interface de integração entrega uma seleção de músicas em alta.

## Três lugares para procurar

| Onde | O que realmente se pesquisa |
|---|---|
| [App e CML](https://ads.tiktok.com/resources/help/article/how-to-use-the-commercial-music-library?lang=pt-BR) | A ajuda cita um milhão de músicas no mundo e até dez mil exibidas por vez. Permite região, busca por nome, playlist, duração e posicionamento. Confira o Brasil e o uso pretendido. |
| [Business](https://business-api.tiktok.com/portal/docs/get-popular-tracks-from-the-commercial-music-library/v1.3) e [Developers](https://developers.tiktok.com/docs/en/content-posting-api-reference-get-popular-tracks) | Até 100 posições por país, gênero e período. As duas listas oficiais têm os mesmos 110 valores de gênero, incluindo “todos”. Há quatro janelas de tempo. |
| [Upload-Post](https://docs.upload-post.com/api/search-tiktok-music) | A pesquisa por título percorre as paradas já carregadas para o país e período. O código do projeto envia título, Brasil e limite de 100. O conjunto pesquisável pode aumentar depois de consultar outros gêneros. |

## A experiência que vale fazer primeiro

Comparar a lista geral brasileira de sete dias com seis filtros, incluindo funk brasileiro, eletrônico, hip-hop e trap, nas janelas de 1, 7, 30 e 90 dias. São **24 combinações**, com repetições possíveis. O painel verifica dez músicas e três pedidos que a busca antiga não encontrou. “Aura” de Ogryzek e “Montagem Aura (Super Slowed)” de Flame Runner e RVNGE contam separadamente.

A [consulta por agente autorizado](https://business-api.tiktok.com/portal/docs/tiktok-social-mcp-server/v1.3) pode permitir esse primeiro diagnóstico sem construir um aplicativo, conforme conta e região. A ferramenta `discovery_cml_list_get` consulta paradas. A autorização padrão do agente não permite publicar vídeos.

> Se a faixa aparecer só na interface, concluir no editor. Se estiver fora da CML, a [confirmação musical do TikTok](https://www.tiktok.com/legal/page/global/music-usage-confirmation/en) prevê o uso de música com as licenças necessárias. Uma conta pessoal não libera o catálogo geral para publicidade do servidor.

# TikTok · acertar a versão e o instante da batida

**De 11 receitas históricas, 10 pararam antes da busca de músicas.** Em ensaio local, a função `match_music` do projeto recusa entradas fracionárias em milissegundos. Com tempos inteiros fictícios, as 11 chegaram à busca simulada. Nenhuma consulta real foi feita nesse ensaio.

## Da pesquisa ao post

- Na [descoberta de músicas](https://developers.tiktok.com/docs/en/content-posting-api-add-music), distinguir a faixa comercial, a versão integral e o trecho popular. Ouvir a prévia e confirmar o `song_clip_id` da opção escolhida. O valor integral `-1` indica que essa opção não está disponível.
- Na [publicação empresarial](https://business-api.tiktok.com/portal/docs/publish-a-public-video-post-to-an-owned-account/v1.3), especificar o ID do trecho, início e fim em milissegundos inteiros e os dois volumes de 0 a 100. Na rota comum de Direct Post encontrei o ID, sem os controles equivalentes de corte e volumes. A busca de anúncios por palavra-chave tem outra finalidade.
- Quando houver promoção própria, identificar a [divulgação da marca](https://www.tiktok.com/safety/en/policies-and-engagement/regulated-commercial-activities). Na integração comum, usar `brand_organic_toggle`. Na empresarial, `is_brand_organic`. Avaliar separadamente uma parceria paga.

## O que os registros do projeto já ensinam

| Corte publicado | Como a prévia foi corrigida |
|---|---|
| [Sopa no Shorts](https://www.youtube.com/shorts/gh1EMGopvvI) | SAHARA começa em 2,4220 s na referência curta e em 32,408 s no editor do YouTube com a versão longa. A diferença de origem explica quase 30 segundos. |
| [Borda no Shorts](https://www.youtube.com/shorts/jmnQIzWcRYs) | Ajustar de 24,003 s para 23,989 s reduziu o erro de 650 para 22 amostras a 48 kHz, ou 0,46 ms na prévia. |
| [Feast no TikTok](https://www.tiktok.com/@mcpvpremastered/video/7719978739177704722) | A gravação Super Slowed exigiu correção de cerca de 815 ms para 2,58 ms na prévia. Houve intervenção no editor. |

> Nos novos cortes, escolher primeiro uma gravação reproduzível e só então aprovar a entrada na precisão disponível. Dez das onze entradas históricas exigiriam arredondamento de 0,1 a 0,4 ms. Preservar as versões já aprovadas.

# Para usar os hits que estão fora da biblioteca

**Começaria verificando o alcance das autorizações existentes.** O projeto registra uma confirmação específica para nove arquivos em português, com conclusão nos aplicativos. O registro não estabelece cobertura de promoção, publicação por API, novas versões ou uso pelos clientes do produto.

## Dois casos para conferir com os titulares

| Referência | O que já se sabe | O que falta confirmar |
|---|---|---|
| [PASSO BEM SOLTO](https://music.apple.com/us/song/passo-bem-solto/1794436423) · ATLXS | Faixa de 1 min 43,404 s. O [catálogo da broke](https://broke.nyc/riaa) cita a música. A [divisão editorial](https://broke.nyc/publishing) informa `licensing@broke.nyc`. | Confirmar ISRC, versão, gravação, autores, eventuais samples e quem pode autorizar cada participação. |
| [SAHARA](https://music.apple.com/us/album/sahara-ep/6771857928) · Nølaps e lenuci. | Gravação candidata de 2 min 41,650 s, crédito fonográfico da NISMO RECORDS. O EP inclui outras velocidades. | Confirmar o representante, o ISRC e a origem do trecho curto em relação ao arquivo autorizado. Sopa já foi publicada. |

A licença precisa cobrir a utilização pretendida da composição e da gravação, a edição sincronizada com o jogo, a promoção orgânica, os perfis, territórios e prazos. Verificar se a permissão comporta o processamento por serviço externo e a permanência online. Negociar impulsionamento e uso por clientes quando necessários. Combinar o procedimento para resolver reivindicações.

## Quando comprar acesso a um catálogo

A [Lickd for Brands](https://lickd.co/business-music-licensing/) anuncia pacotes a partir de **£ 2.740 por cinco usos**, em geral por 12 meses. Confirmar disponibilidade e contagem entre redes. As duas gravações acima não têm cotação confirmada.

A [API da Epidemic Sound](https://developers.epidemicsound.com/) anuncia US$ 99 por mês para aplicativos elegíveis e [busca por referência](https://developers.epidemicsound.com/docs/search-by-reference/). Ajuda a escolher faixas semelhantes. A [proteção de perfis no TikTok](https://developers.epidemicsound.com/docs/safelisting/) exige negociação própria. Não contar com a licença de uma ferramenta interna para servir clientes externos.

# O piloto que decide o investimento

**Escolher um corte inédito antes de abrir o desenvolvimento do produto público.** Definir se o requisito é a gravação exata incorporada ao vídeo ou também a página oficial da música. O segundo requisito muda o custo de operação.

| Pergunta | Evidência suficiente para decidir |
|---|---|
| O repertório desejado está ao alcance da integração? | Medir o catálogo brasileiro no aplicativo, a busca que usamos hoje e as 24 paradas. Separar as músicas já escolhidas na CML de uma nova lista de pedidos, feita antes da pesquisa. |
| A publicação fica no ritmo? | Escolher o trecho e ouvir o jogo e a música juntos. Conferir início, batida e final contra a prévia aprovada. Avaliar o post depois da recodificação. Separar o desvio da versão musical do desvio do editor. |
| O botão abre a música correta? | Comparar o destino a partir do post com a página da gravação de referência. Nome na descrição, sucesso de upload e identificação por direitos autorais não bastam. |
| Quanto trabalho ainda é manual? | Registrar ações de preparação, correções e intervenções na hora de publicar. Repetir com outra faixa para evitar que um acerto isolado vire promessa comercial. |

## Decisão recomendada

Se a licença já cobrir a gravação, o processamento e a distribuição, priorizar o envio do arquivo mixado. Quando a associação nativa for essencial, reservar a escolha no YouTube para o criador e integrar a API empresarial do TikTok onde o trecho estiver disponível. Em caso de incompatibilidade, pedir nova decisão antes de trocar a música ou a versão.

**Limites desta pesquisa.** Documentação e registros do projeto na revisão `d8e33968`, consultados em 21/12/2026. O painel e o analisador foram testados localmente com dados simulados. Sem conta autorizada, a cobertura atual e a atribuição após o envio permanecem abertas. Algumas consultas adicionais a catálogos e termos retornaram HTTP 403 ou 503. Nenhuma mensagem a titulares, compra ou publicação foi feita.

> O primeiro recurso que eu construiria é uma consulta antes da edição. Ela mostraria qual gravação está disponível em cada rede, com qual licença e em que ponto o criador precisará intervir.
