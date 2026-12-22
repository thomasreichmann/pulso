# Dá para fazer nas três redes?

**Pelos termos de desenvolvedor, sim, nas três.** Todos permitem publicar com o consentimento do criador e usar interfaces que a documentação não descreve. Como já sabemos quais campos de som cada app envia, a falta de documentação não impede o projeto. **O que falta é provar que essas rotas funcionam fora do app.** No TikTok, cobrar também exige autorização escrita.

**Decisão de 22/12/2026: o Pulso fica sem cobrança até o TikTok autorizar por escrito.** Thomas vai fazer o pedido em paralelo. Não cobrar reduz o problema, mas a III.3(c) fala em finalidade comercial, não só em preço. Vale descrever no pedido também o uso gratuito e o uso para promover um negócio.

Leitura de 22/12/2026. É interpretação nossa, não parecer jurídico. Notas por rede: [YouTube](termos-youtube.md) · [Instagram](termos-instagram.md) · [TikTok](termos-tiktok.md).

## Termos

| | YouTube | Instagram | TikTok |
| --- | --- | --- | --- |
| Publicar com consentimento | Sim | Sim | Sim |
| Interfaces não documentadas, com sessão e consentimento do usuário | Sim (III.D.7) | Sim (2.a) | Sim (II.1) |
| Cobrar pelo app | **Permitido** expressamente (III.G.2) | Sem proibição expressa. Não se pode vender a plataforma nem os dados | **Exige autorização escrita** (III.3(c)) |
| Revisão | Auditoria para ampliar a cota | App Review, a critério da Meta | Revisão do app, e auditoria para publicar em modo público |

## Som nativo

| | YouTube | Instagram | TikTok |
| --- | --- | --- | --- |
| API documentada | Sem campo de som | ID do som e volumes, sem início do trecho, com catálogo reduzido | Só trechos da biblioteca comercial |
| Rota do app | [`upload/createvideo`](apps/youtube.md) | [`configure_to_clips`](apps/instagram.md) | [`create/aweme`](apps/tiktok.md) |
| O que a rota leva | ID do som, início, duração e volume | IDs do som, início, posição, duração e volumes | ID do som, início, fim e volumes |
| O que pode barrar | Atestado do aparelho, com padrão desligado no app e controle remoto | Atestado de integridade | Assinatura de requisições e módulo de segurança |

As rotas vêm de análise estática. **Nenhuma chamada foi feita.** Dados sobre as APIs documentadas e auditorias vêm da pesquisa de 21/12: [YouTube](youtube.md), [Instagram](instagram.md) e [paridade](paridade/paridade.md).

## Limites da permissão

- **Proteções técnicas.** Permitir uma interface não documentada não é permitir burlar atestado ou assinatura. Os Termos de Uso do Instagram (4.2) proíbem contornar medidas técnicas e fazer engenharia reversa. Se uma rota só responder ao app oficial, o caminho é pedir acesso ou um parceiro.
- **Senha, nunca.** YouTube (III.D.2) e Meta (6.a.iii) proíbem coletar as credenciais de login. O Pulso precisa obter a sessão sem ver a senha.
- **Definição dos serviços.** A permissão vale para os serviços que cada contrato define. O texto é amplo, mas nenhuma empresa confirmou que as rotas do app entram.
- **Estabilidade.** As três podem mudar ou cortar o acesso, e rotas internas mudam sem aviso.

## Ordem sugerida

1. **Provar uma rota por rede**, em conta própria de teste e com post privado: a chamada é aceita sem burlar proteção, o som certo fica vinculado e o trecho é respeitado.
2. **Começar pelo Instagram.** A Audio API documentada já vincula o som por ID e serve de plano B se a rota do app falhar.
3. **YouTube em seguida.** Os termos são os mais favoráveis, e a [versão atual do app](apps/youtube.md) mantém os mesmos campos de som. Falta saber se o servidor aceita a criação sem atestado.
4. **Pedir em paralelo a autorização comercial do TikTok.** Até ela chegar, o Pulso não cobra.

## O que o Pulso precisa respeitar nas três

- Consentimento a cada publicação e visibilidade escolhida pelo usuário.
- Política de privacidade pública e um jeito fácil de apagar os dados.
- Dados de cada rede separados, para poder apagá-los quando o acesso acabar.
- Nenhuma marca do Pulso no vídeo enviado ao TikTok.
- Nenhuma sugestão de parceria com as plataformas.

## O que não foi lido

- Termos comerciais do TikTok, que não carregaram sem login, e os da Meta.
- Termos gerais atuais do TikTok, que não abriram nesta rodada.
