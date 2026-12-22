# Consultas prontas para as equipes de produto

**Nada foi enviado.** Estes textos são rascunhos. O documento em inglês `partner-brief.pdf` serve para conversas privadas e pode ser ajustado pelo arquivo `partner-brief.md`. O objetivo é conseguir uma resposta técnica por escrito antes de decidir o investimento.

Primeiro eu enviaria o pedido técnico ao YouTube e a pergunta de interoperabilidade à Adobe. O Google decide se a função existe para outros editores. A Adobe pode esclarecer o que seu produto faz e a quem solicitar uma integração. Em paralelo, abriria as duas consultas do TikTok e a da Meta, separando os recursos de cada plataforma.

## 1. YouTube · confirmar se existe o acesso fundamental

**Canal.** [Pesquisar pedidos existentes](https://issuetracker.google.com/issues?q=componentid:186600) e [solicitar o recurso](https://issuetracker.google.com/issues/new?component=186600&template=874803) pelo rodapé da [Data API](https://developers.google.com/youtube/data). Se já houver um pedido equivalente, agregar o caso de uso sem duplicá-lo. Esse é um canal técnico, sem garantia de resposta comercial. Tratar o envio como público. Omitir dados de canal, credenciais, nomes de pessoas, links dos cortes e identificadores de projetos.

**Título sugerido** · Official Shorts sound selection and attribution for third-party editors

> We are evaluating an editor for creators in Brazil. Does YouTube offer an approved integration or partner pilot for selecting an eligible sound from the creator’s own Shorts catalog and retaining its native audio pivot page on a scheduled upload?
>
> The creator would review a specific video, choose the recording, segment and mix, set the audience and timing, and approve that post. A YouTube-hosted picker returning an opaque selection reference would work. No audio download is needed.
>
> Can a server complete this upload without a second action in the YouTube app? Can the integration retrieve the linked sound identity after processing? If these capabilities require restricted access, please point us to the product team or application process for external editors. If only an in-app handoff is available, please confirm that boundary.

**Canal privado se houver relacionamento.** [Gerente de parcerias](https://support.google.com/youtube/answer/6361049?hl=pt-BR) ou representante do Google. Anexar a página técnica e pedir encaminhamento. O programa de gerentes de canal é por convite. A auditoria de quota da Data API não é o formulário para essa solicitação.

> Could you introduce us to the team responsible for external Shorts creation tools? We would like to evaluate an approved test project for Brazil. Our intended product would serve independent creators. One proposed use is publishing our own gameplay clips to promote MCPVP, a gaming service. Please distinguish the permissions for that use from personal creator content. We would also like to understand production eligibility, minimum usage thresholds, costs and review requirements.

## 2. Adobe · descobrir se o Premiere é um precedente transferível

**Canal.** A [equipe de vídeo](https://www.adobevideopartner.com/join-now/) fornece **vidprtnr@adobe.com** para dúvidas. O formulário de parceria pede site, empresa, e-mail de trabalho, localidade e proposta. Usar *Technology Partner-Software* apenas se houver intenção real de desenvolver uma integração com a Adobe.

**Assunto** · Premiere mobile and YouTube Shorts sound attribution

> We are assessing an independent short-form editor in Brazil. When a creator publishes a Short from Premiere mobile with a Popular Music track, does the published Short link to the same YouTube audio pivot page as the equivalent track selected in the native Shorts editor? Can you point us to a documented example or an approved way to confirm the association?
>
> Is there a supported SDK or partner program through which another editor can invoke a YouTube-hosted sound picker and schedule the approved upload? If YouTube grants this access directly, could you refer us to the relevant team?
>
> We understand that the current Adobe Popular Music terms exclude promotional use. We are asking about the publishing mechanism and its availability to independent tools. We would handle any promotional use as a separate permissions question.

**Evidência a pedir.** Um exemplo autorizado de um Short, a faixa no seletor do YouTube e o destino do botão de áudio do Short. Comparar com a página de reutilização de modelo do Premiere para evitar confusão. Separar o que o aplicativo da Adobe consegue fazer daquilo que a nossa empresa poderia contratar.

## 3. TikTok for Developers · catálogo da conta pessoal

**Canal.** [Suporte de desenvolvedores](https://developers.tiktok.com/portal/support), com login. Para um aplicativo ainda em avaliação, solicitar orientação sobre o processo citado na [FAQ](https://developers.tiktok.com/docs/en/getting-started-faq). Usar a [auditoria](https://developers.tiktok.com/application/content-posting-api) depois de demonstrar o fluxo do Direct Post.

**Assunto** · Account-eligible native sound selection for Direct Post in Brazil

> We are evaluating a public editor for original creator videos. A creator in Brazil may be eligible to use a sound in TikTok’s native editor for a personal post even when it is outside the Commercial Music Library. Can an approved third-party app resolve the creator’s selected sound link or favorite to an authorized clip and publish the approved video via Direct Post without requiring another action in TikTok?
>
> We understand the documented Get Popular Tracks flow. Is there a separate partner SDK or hosted selector for the account-specific catalog? Which account types are eligible, and would linking the account change its sound library? How can we verify the final sound page and distinguish multiple versions of the same song?
>
> Please also confirm whether approval per video, with creator-selected privacy, interactions and disclosure settings, can cover later scheduled publishing. If an integration assessment is available before public launch, where should we apply?

## 4. TikTok for Business · busca comercial e uso próprio

**Canal.** Acessar [Need support](https://business-api.tiktok.com/portal/docs/need-support/v1.3) e escolher *Developer Ticket Platform*. Para a aplicação, confirmar os requisitos vigentes na [Accounts API](https://business-api.tiktok.com/portal/docs/accounts-api-overview/v1.3). A candidatura ao [programa de parceiros](https://partners.tiktok.com/sign-up) é separada.

**Assunto** · Exact CML track resolution for scheduled organic posts

> We are evaluating two use cases in Brazil. One is managing organic clips promoting our own gaming service. The other is a creator-facing product for independently authorized accounts. How should each use be classified in the Accounts API application if no ad campaign management is involved?
>
> Adobe Express previously announced search and application of TikTok Commercial Music Library tracks through the Symphony Assistant add-on. Does TikTok offer approved organic publishing partners an equivalent way to resolve a known CML track outside the ranked Discovery results to a publishable song_clip_id?
>
> Can the publishing integration set the segment and both volumes, revalidate eligibility at the scheduled time, and confirm the published sound page? Does any supported ID mapping exist between the public sound, the selected clip and the post? Please identify the product, permissions, restrictions and test access needed for each use case.

## 5. Instagram · resolver o ID e comprovar o resultado

**Canal.** [Suporte da plataforma do Instagram](https://developers.facebook.com/documentation/instagram-platform/support). Se houver uma dúvida comercial real, verificar a [candidatura a Meta Business Partner](https://www.facebook.com/business/marketing-partners/become-a-partner). Usar um chamado técnico para uma limitação reproduzível e uma conversa de parceria para acesso especial.

**Assunto** · Account-scoped Reel audio selection and post-publish identity

> We are evaluating scheduled organic Reels for professional accounts in Brazil. If an eligible recording is selectable in the Instagram app but absent from Audio API search, is there a supported way to resolve its public audio link or a saved sound to the correct audio FBID for that account?
>
> Can an approved partner set the start offset and verify the actual audio FBID or sound page after publishing? We need to distinguish the exact recording from another version credited to the same artist. The media type alone is insufficient.
>
> Please clarify which login flow, token, connected Page and permissions apply, whether any additional catalog access is available to partners, and how the answer changes for an organic post promoting a service.

## Como registrar cada resposta

| Resposta recebida | Próximo passo |
|---|---|
| “Somos parceiros oficiais” | Pedir o nome do produto, o escopo e a prova no projeto que poderá ir a produção. |
| “Temos milhões de faixas” | Entregar uma faixa elegível escolhida por nós e ausente das recomendações. |
| “Publicamos em um clique” | Pedir programação futura. Verificar se há notificação, segundo toque ou reabertura do editor no horário. |
| “O nome do artista aparece” | Pedir a página do áudio e o comprovante legível pelo sistema. Comparar com a gravação de referência. |
| “Podemos testar sob contrato” | Pedir duração do teste, critérios de produção, obrigações de dados, autorização de clientes e uso próprio, custo mínimo e aviso de descontinuação. |
| “Há limitações por licença” | Pedir a regra para a conta e o uso específicos. Se a opção já não estiver disponível no app para o mesmo post, ela deixou de servir como controle positivo. |
| “Só temos transferência ao celular” | Registrar como publicação assistida e encerrar a hipótese de operação sem intervenção para aquela rota. |

**Para qualquer conversa privada**, incluir o estágio real do produto, o fluxo visual, os tipos de conta, países atendidos, volume medido ou estimativa identificada e exemplos autorizados. Não prometer usuários inexistentes. Não inserir tokens, senhas, arquivos musicais ou dados de clientes na ficha de avaliação.
