# Vale criar uma plataforma pública?

**Eu começaria pelo uso próprio.** Para publicar um corte por dia nas três redes, vale testar as APIs oficiais e um integrador com uma nova produção. O investimento em uma plataforma pública se justifica se outros criadores quiserem pagar pelo fluxo de edição, aprovação e controle de qualidade.

## Onde o acesso realmente trava

| Destino | O que é possível sem lançar um SaaS | O que muda para clientes |
|---|---|---|
| [YouTube Shorts](https://developers.google.com/youtube/data/guides/quota_and_compliance_audits) | Publicar no canal próprio e agendar a liberação. O YouTube eliminou a restrição de privacidade para projetos sem auditoria em 02/11/2026. | OAuth para usuários externos, verificações aplicáveis e auditoria quando necessária para ampliar a cota. |
| [Instagram Reels](https://developers.facebook.com/documentation/instagram-platform/app-review) | Conta profissional própria ou administrada, papéis válidos e acesso padrão nas rotas clássicas. | Verificação empresarial, revisão e acesso avançado para as permissões necessárias. |
| [TikTok Direct Post](https://developers.tiktok.com/docs/en/content-sharing-guidelines) | O TikTok exclui utilitários de uso exclusivamente interno. O teste restrito não habilita uma operação pública. | Produto útil a público amplo, revisão, auditoria e controles por publicação. |
| [TikTok Accounts API](https://business-api.tiktok.com/portal/docs/accounts-api-overview/v1.3) | Uma empresa pode se candidatar para gerir sua própria presença orgânica. O desenvolvedor individual não é elegível nessa rota. | Explicar quem será atendido e obter permissões adequadas ao produto e às contas. |

## O que o cliente pode esperar

**Uma revisão, três decisões.** O criador confere arquivo, texto, áudio, capa, conta, visibilidade e horário por destino. O sistema executa os envios autorizados e pede intervenção só onde houver uma limitação ou mudança nas condições. Um login isolado não autoriza publicações futuras arbitrárias.

**O limite comum é musical.** Para distribuir a mesma mixagem, escolher áudio próprio ou licenciado para os três destinos. Para associar o corte ao som nativo exato de cada rede, o editor do celular continua necessário em vários cenários.

> Pesquisa documental e simulações locais em 21/12/2026. Sem autenticar perfis, pedir acesso, publicar ou comprar serviços. Aprovação, disponibilidade regional e resultado após processamento continuam em aberto.

# YouTube é o primeiro piloto

**Uma pessoa pode conectar o próprio canal e agendar um Short público.** A visibilidade do vídeo, a verificação do aplicativo OAuth e a auditoria de cota são decisões separadas.

## A mudança que importa

O [histórico oficial de novembro](https://developers.google.com/youtube/data/revision_history#november_2_2026) e o [guia de auditoria](https://developers.google.com/youtube/data/guides/quota_and_compliance_audits) confirmam a revogação da política de 2020. A cota padrão comporta uploads públicos e não listados. **Informar a privacidade explicitamente** em toda chamada, inclusive no teste, pois omiti-la pode resultar em vídeo público.

| Decisão | Implementação proposta |
|---|---|
| Conta | [OAuth Personal](https://support.google.com/cloud/answer/15544987?hl=en) só aceita a Conta Google que criou o projeto. A escolha é irreversível. Um produto para clientes precisa de configuração External própria. Confirmar o canal correto, inclusive se for Brand Account. |
| Envio | [Upload retomável](https://developers.google.com/youtube/v3/guides/using_resumable_upload_protocol). Para canal comum, vídeo quadrado ou vertical de até três minutos pode ser classificado como [Short](https://support.google.com/youtube/answer/15424877?hl=en). Não há botão de API para forçar a classificação. |
| Horário | Usar [status.publishAt](https://developers.google.com/youtube/data/reference/rest/v3/videos) num vídeo privado nunca publicado. Uma vez confirmado pelo YouTube, o agendamento independe de o nosso computador estar ligado. |
| Acabamento | [Capa própria](https://developers.google.com/youtube/data/reference/rest/v3/thumbnails/set) após processamento em canal habilitado, títulos e descrições localizados, legendas temporizadas, playlists, sinalização infantil, comercial e de mídia sintética. |
| Medição | [Analytics](https://developers.google.com/youtube/analytics/channel_reports) permite acompanhar tempo de exibição, duração média e retenção. Distinguir início ou replay de uma visualização engajada. Links na descrição de Shorts não são clicáveis. |

## Quanto cabe na cota

São [100 uploads, 100 pesquisas e 10 mil unidades para outros métodos](https://developers.google.com/youtube/data/determine_quota_cost) por projeto e dia, antes dos limites de cada canal. Cinco leituras e uma capa consomem 55 unidades comuns. Com mais uma atualização de status e uma legenda, o exemplo sobe para 505, ou **19 vídeos completos por dia** antes de outros usos.

> A Data API não documenta seleção da trilha do catálogo de Shorts. Se o vínculo for indispensável, preparar o material para o editor. Não subir uma cópia pública na expectativa de completar o som depois.

# Instagram depende da conta e do login

**Primeiro, confirmar se o perfil é Creator ou Business.** O projeto registrava uma preferência por conta pessoal. As publicações posteriores pelo aplicativo confirmam que houve acesso ao perfil, mas não comprovam elegibilidade atual para a API.

## Escolha do caminho de conexão

| Rota | O que exige | Quando escolher |
|---|---|---|
| [Instagram Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login) | Conta profissional. Dispensa Página do Facebook. | Reel finalizado, inclusive com som embutido. Sem a Audio API nessa rota. |
| [Facebook Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login) | Conta profissional ligada a uma Página. | Primeiro teste de busca de áudio, capa e detecção de direitos. |
| [Unified Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login) | Portfólio empresarial. No fluxo geral dispensa Página. | Operações com vários ativos. O guia específico de áudio ainda cita Página. Testar antes de prometer acesso sem ela. |

## Produto possível

- **Publicação e acabamento.** [Reels](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media) com JPEG de capa ou quadro, legenda, feed, colaboradores e sinalização de IA. O projeto já precisou corrigir três capas pretas. Conferir a miniatura pública após processar.
- **Outros formatos.** Fotos, carrosséis de até 20 itens, Stories para Business nas condições compatíveis e [Trial Reels](https://developers.facebook.com/documentation/instagram-platform/content-publishing) para não seguidores. Um Trial Reel é uma publicação real.
- **Áudio e direitos.** A [Audio API](https://developers.facebook.com/documentation/instagram-platform/content-publishing/audio-api) oferece busca, tendências e volumes de 1 a 100. Não documenta ponto de entrada nem prévia da mistura final. [Detecção de direitos](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/copyright-detection) pode apontar bloqueio ou silenciamento antes do envio público em rotas compatíveis.
- **Dados.** [Insights](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media/insights) de alcance, visualizações, tempo médio, pulos nos primeiros três segundos, salvamentos e compartilhamentos. Dados podem atrasar.

> A fila precisa criar o contêiner perto do horário, aguardar o processamento e publicar. Ele expira em 24 h. A Meta cita 50 e 100 publicações por 24 h em referências diferentes. Usar [a cota da própria conta](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/content_publishing_limit).

# TikTok tem duas vias de publicação

**O tipo de público exigido varia conforme o produto do TikTok.** Para o MCPVP, priorizaria a investigação empresarial ou um parceiro. Para um editor voltado a criadores independentes, avaliaria também o Direct Post.

## Direct Post para criadores

As [diretrizes oficiais](https://developers.tiktok.com/docs/en/content-sharing-guidelines) rejeitam uma ferramenta destinada só a publicar nas contas da própria equipe. A [revisão do app](https://developers.tiktok.com/docs/en/app-review-guidelines) pede um produto funcional, domínio, termos, privacidade, escopos justificados e demonstração. Depois, a auditoria permite pedir publicação pública. Antes dela, há limite de cinco usuários por 24 horas, contas privadas e visibilidade SELF_ONLY.

O criador vê a conta e a prévia, edita o texto e escolhe a privacidade sem valor padrão. Comentários, Duet e Stitch começam desmarcados. Há divulgação comercial, aceite musical e consentimento antes da transferência. O agendamento na nossa fila precisa preservar essas escolhas e ser apresentado na revisão.

## Accounts API para empresas

O [cadastro](https://business-api.tiktok.com/portal/docs/register-as-a-developer/v1.3) exige empresa, site em domínio próprio e e-mail corporativo. O [formulário indicado no guia](https://business-api.tiktok.com/portal/docs/accounts-api-overview/v1.3) aceita protótipos e lista a faixa de menos de dez contas. Solicita comprovação da empresa ou Business Center verificado. A central [lista o CNPJ para o Brasil](https://ads.tiktok.com/resources/help/article/acceptable-documents-for-business-verification?lang=en). A elegibilidade real continua sujeita à análise.

| Função | [Direct Post](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post) | [Accounts API](https://business-api.tiktok.com/portal/docs/publish-a-public-video-post-to-an-owned-account/v1.3) |
|---|---|---|
| Música em vídeo | Trecho comercial escolhido pelo usuário com escopo de descoberta. | Trecho comercial, início e fim em ms inteiros, dois volumes de 0 a 100. |
| Capa | Quadro do vídeo. | Quadro ou imagem própria. |
| Rascunho | Envio separado à caixa do app. | Modo de rascunho ignora os demais campos de composição em post_info. |
| Medição | Display API para contadores públicos. | [Retenção, conclusão, tempo médio e origem](https://business-api.tiktok.com/portal/docs/get-post-data-of-a-tiktok-account/v1.3), conforme acesso. |

> Nenhuma via garante a faixa brasileira escolhida. O [MCP oficial](https://business-api.tiktok.com/portal/docs/tiktok-social-mcp-server/v1.3) ajuda a pesquisar e analisar. Para publicar, ainda exige acesso à Organic API e token adequado.

# A música determina o que pode sair sozinho

**Se o critério é ouvir a mesma mixagem, existe um caminho comum. Se também é obrigatório que a publicação apareça vinculada à música oficial da rede, o resultado muda de acordo com cada editor.**

## O teste que já existe no MCPVP

O histórico de Sopa em `sprint/MEDIA.md`, M27, registra a publicação nas três redes em 16/12. Foi preciso recuperar sessões e conferir os editores. O mesmo título musical apareceu em gravações com durações e origens distintas.

| Fonte | Posição ou referência usada | Desvio registrado na prévia |
|---|---|---|
| Receita local | 2,4220 s em recorte de 59,118 s | Referência |
| TikTok | Versão de cerca de 59 s | 5,23 ms |
| Instagram | 32,382 s na versão longa | Cerca de 6,9 ms |
| YouTube | 32,408 s na versão longa | 0,17 ms |

Os números vêm dos registros do projeto. Não medimos de novo as reproduções públicas. Uma primeira estimativa no Reels adiantou a faixa em 39,5 ms. Título e artista corretos não garantem o sincronismo.

**Onze versões examinadas.** Todas têm entrada positiva. Dez exigiriam mudar de 0,1 a 0,4 ms para caber na escala inteira da API empresarial do TikTok. Só Sopa já cabe, se a origem do áudio coincidir. Não republicar Sopa. Para novos cortes, escolher uma faixa disponível e o início representável antes da montagem. Para versões já aprovadas, pedir nova revisão antes de mudar a edição.

## Duas ofertas para o usuário

1. **Arquivo finalizado.** O produtor fornece som próprio ou licença adequada à composição, à gravação e à sincronização para cada rede, território e uso promocional. O sistema exporta a mistura, publica e confere. Não prometer vínculo ao catálogo.
2. **Som da plataforma.** Conferir faixa, versão, trecho, níveis e licença por destino. Se o resultado não for demonstrável na API, entregar o vídeo com efeitos, a receita e as instruções para concluir no aplicativo.

> Referências de uso musical para [Shorts](https://support.google.com/youtube/answer/16215842?hl=en), [Instagram](https://www.facebook.com/legal/music_guidelines) e [TikTok](https://ads.tiktok.com/resources/help/article/how-to-use-the-commercial-music-library?lang=pt-BR). A escolha de conta pessoal não transforma a divulgação de um servidor em uso pessoal.

# Onde os agentes podem atuar

**Eu mudaria a proposta original de uma API universal de publicação.** O produto vendável é a preparação dos vídeos, a revisão colaborativa, o agendamento autorizado e a verificação do resultado.

## O limite contratual mais importante

As [políticas do YouTube, III.I.15](https://developers.google.com/youtube/terms/developer-policies#i.-additional-prohibitions), proíbem oferecer um serviço de API que dê a usuários acesso direto ou indireto a funcionalidades ou dados da API do YouTube. O texto não cita MCP pelo nome. Eu excluiria do produto padrão qualquer chamada externa que publique ou retorne estatísticas do YouTube, mesmo que se chame “publicar em todas”.

| Componente | Limite recomendado |
|---|---|
| API do produto e agentes | Importar originais enviados pelo criador, editar, transcrever, gerar legendas e capas, criar rascunhos locais e abrir uma tela de revisão. Sem transferência automática para a rede nesse estágio. |
| Painel do criador | Cada destino tem conta, mídia final, texto, horário, declaração e consentimento identificáveis. Oferecer retirada independente de cada destino e avisos exigidos pela rede. |
| Serviço de publicação | Guardar versão e autorização. Interromper se mudarem a faixa, perfil, visibilidade ou escopo. Registrar uma tentativa por destino e consultar o estado antes de repetir. |
| Aprendizado | Mostrar dados identificados por rede e conta. Usar feedback do criador e conteúdo próprio para sugerir novos cortes. Adiar treinamento com dados das plataformas e pontuação unificada. |

## O que precisa de validação comercial

O [YouTube](https://developers.google.com/youtube/terms/derived-metrics-policy) oferece condições específicas para métricas derivadas mediante aprovação. A [Meta](https://developers.facebook.com/terms/) exige separar dados entre clientes. Os [termos do TikTok for Developers](https://www.tiktok.com/legal/page/global/tik-tok-developer-terms-of-service/en) pedem consentimento expresso por escrito para finalidade comercial. O contrato de TikTok for Business é separado e sua íntegra ficou pendente de confirmação.

> Proteger tokens, registrar finalidade e retenção por origem, testar revogação e exclusão. Avaliar a LGPD para voz, apelidos e chat de jogadores, especialmente quando houver crianças ou adolescentes. A aprovação técnica não substitui a avaliação contratual e dos direitos sobre o vídeo.

# Comprar uma integração ou construir?

**Para testar a hipótese, escolheria um integrador durante o piloto.** Os cinco fornecedores examinados ajudam a publicar. Nenhum documentou o controle de trecho musical nativo simultaneamente nas três redes.

| Produto | Uso interessante para o piloto | Limite decisivo |
|---|---|---|
| [Zernio](https://docs.zernio.com/pricing/social) | Duas conexões grátis na tabela consultada. Três contas dedicadas custariam US$ 6/mês. [Controles de música no TikTok](https://docs.zernio.com/platforms/tiktok/locations-music). | Confirmar se o login necessário ao catálogo do Instagram está disponível e se uma Página adicional consome conexão. |
| [Upload-Post](https://docs.upload-post.com/resources/pricing-and-limits) | Basic a US$ 24/mês. Já há código para esse fornecedor no projeto. [TikTok com trecho](https://docs.upload-post.com/api/upload-video) e [Reels com música](https://docs.upload-post.com/api/instagram-audio). | O plano grátis exclui TikTok. Os [termos](https://www.upload-post.com/terms-of-use/) vedam criar uma API social concorrente. |
| [Metricool](https://metricool.com/pricing/) | [Testar o catálogo e a seleção do trecho](https://help.metricool.com/how-to-add-music-to-your-tiktok-posts-from-metricool-kap4e) sem programar. | API HTTP a partir do Advanced, US$ 67/mês na cobrança mensal consultada. Marca própria sob consulta. |
| [Buffer](https://buffer.com/pricing) | Calendário, lembretes e publicação com arquivo pronto. | Para o som nativo no TikTok, planejar conclusão no app. |
| [Ayrshare](https://www.ayrshare.com/pricing/) | Alternativa com interface para desenvolvedores e perfis de clientes. | Não demonstrou vantagem para o trecho de música em vídeo no TikTok. |

Preços em dólares antes de impostos em 21/12/2026. Resultados baseados em documentação e esquemas dos fornecedores. Não houve assinatura nem validação com perfis reais. Verificar contrato, escopos, excedentes e contas adicionais antes da compra.

## O que vale construir desde o começo

Uma ficha única por corte com a gravação correta em cada rede, estado dos direitos, prévia, aprovação da versão, horário, controle de falha, capa conferida e recibo. Manter o conector substituível. Isso aproveita a experiência do MCPVP mesmo que o fornecedor mude.

> Um preço baixo por canal ajuda a testar a operação. Revenda, acesso por outros desenvolvedores e direito de usar dados dos clientes são decisões contratuais separadas.

# Piloto e critérios de decisão

**Usar um vídeo novo com material e trilha próprios, sem dados de terceiros.** Nenhum dos clipes já publicados serve como teste de reenvio. A meta é um corte por dia, com uma sessão de revisão e sem abrir o editor quando a rota permitir.

| Etapa | Prova que libera o próximo passo |
|---|---|
| 1 · Contas | Confirmar canal e proprietário no YouTube, categoria atual do Instagram e, no TikTok, empresa elegível ou fornecedor com acesso à conta e à região brasileira. |
| 2 · Sem publicar | Renderizar vertical 1080 × 1920, testar as prévias e os textos, trocar a conta de teste, simular perda de resposta, autorização revogada e faixa removida. Bloquear envio sem aprovação específica. |
| 3 · Publicação autorizada | No YouTube, comprovar privacidade e agendamento em ensaios separados. No Instagram, enviar capa JPEG e comparar com a grade. No TikTok, distinguir rascunho, transferência e distribuição pública. Só usar exposição pública quando autorizada. |
| 4 · Reconciliação | Obter um ID e link por destino e checar vídeo, capa, visibilidade, rótulos e som. Simular timeout sem duplicar. Após 48 horas, validar métricas disponíveis e diferenciar ausência de zero. |
| 5 · Música | Testar disponibilidade de dez referências históricas sem publicá-las. Em edição inédita e liberada, verificar o trecho audível, os dois volumes e a atribuição. Medir erro de sincronismo conforme a tolerância aprovada. |
| 6 · Decisão comercial | Convidar criadores externos só depois de validar acesso e termos. Medir tempo humano por corte, intervenções, falhas, duplicatas, custo e intenção de pagar. Comparar com a operação atual. |

## Correções antes de ligar a fila

O simulador de Instagram em `tools/publishkit/adapters.py` converteu 0% em 100% em teste local. A API aceita 1–100. A proposta segura é rejeitar o valor incompatível antes de publicar. No Direct Post, revisar os controles de interação para começar desmarcados. No YouTube, preservar os campos de status ao reagendar.

> **Avançar** se a operação reduzir trabalho sem perder a versão autorizada. **Manter conclusão assistida** se a música nativa exata for indispensável e não houver prova de equivalência. **Investir no SaaS** depois de comprovar demanda independente e autorização para o modelo comercial.
