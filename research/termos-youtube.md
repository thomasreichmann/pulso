# Termos de desenvolvedor do YouTube

**São os mais favoráveis ao Pulso: permitem vender o app e publicar pelo usuário sem autorização comercial prévia. Também permitem interfaces não documentadas com o consentimento do usuário. A API pública não tem campo para o som do Shorts, mas a rota do app tem, e falta testar se ela funciona fora dele.**

Comparação com as outras redes: [termos.md](termos.md).

| Documento | Data na página | Texto integral, só na máquina do Thomas |
| --- | --- | --- |
| [Termos de Serviço da API](https://developers.google.com/youtube/terms/api-services-terms-of-service) | 06/11/2026 | [local/youtube-api-terms.md](local/youtube-api-terms.md) |
| [Políticas para desenvolvedores](https://developers.google.com/youtube/terms/developer-policies) | 06/11/2026 | [local/youtube-developer-policies.md](local/youtube-developer-policies.md) |
| [Funcionalidade mínima](https://developers.google.com/youtube/terms/required-minimum-functionality) | 03/12/2026 | [local/youtube-minimum-functionality.md](local/youtube-minimum-functionality.md) |

Os dois primeiros foram lidos na íntegra em 22/12/2026. Do terceiro, só a parte de envio de vídeos. A pasta `research/local/` fica fora do Git, então esses links não abrem para mais ninguém. Esta nota é um resumo, não um parecer jurídico.

## O que permitem

| Cláusula | O que diz |
| --- | --- |
| Políticas III.G.2 | Vender o app, usar marca própria nele e promover o próprio negócio com vídeos originais. |
| Políticas III.D.7 | Usar os serviços da API **descritos ou não na documentação**, inclusive por sessão, cookies ou token do usuário que consentiu. |
| Políticas III.C.3 | Sugerir título e descrição, desde que o usuário tenha a decisão final. |
| Políticas III.E.4 | Guardar tokens enquanto necessário e a maior parte dos outros dados por até 30 dias, renovando ou apagando depois. |

## O que limitam

| Cláusula | Restrição | Consequência para o Pulso |
| --- | --- | --- |
| Políticas III.I.15 | Oferecer uma API que dê acesso às funções do YouTube | Vender o painel, não uma API ou MCP de publicação. |
| Políticas III.G.1 | Vender os serviços da API ou o acesso a eles sem aprovação | Cobrar pela edição e pelo fluxo de revisão. |
| Políticas III.I.1 | Substituir ou imitar o YouTube sem valor próprio relevante | A edição única para três redes é o valor próprio. |
| Políticas III.E.1, III.I.7 e III.I.8 | Baixar conteúdo do YouTube e separar ou promover à parte o áudio dele | Pode atingir a prévia de músicas do catálogo no seletor. Confirmar antes. |
| Políticas III.E.6 e III.I.14 | Raspar os apps ou obter dados da API por outra tecnologia | Não montar catálogo por raspagem. |
| Políticas III.D.2 | Obter ou guardar as credenciais de login | O Pulso nunca pode pedir a senha. |
| Políticas III.C.6 e III.C.8 | Limitar funções do YouTube ou apresentá-lo pior que as outras redes | Oferecer no YouTube o que for oferecido nas demais. |
| Termos 24 | Encerramento a qualquer momento, com exclusão dos dados | Manter o projeto do usuário separado dos dados do YouTube. |
| Termos 25.11 | Lei e foro da Califórnia | Considerar antes de assinar. |

## O que a tela de envio precisa ter

- Aviso obrigatório ao lado do botão de envio, com link para os Termos do YouTube (Termos 9.1).
- Título editável e escolha entre público, privado e **não listado**.
- Opção de tirar o YouTube da lista de destinos.
- Declaração de conteúdo infantil ou aviso para fazê-la no YouTube (Termos 9.1).
- Canal de destino visível (Políticas III.E.3).

Conferir esses itens no Pulso antes de uma integração real.

## Em aberto

- Se `upload/createvideo`, a rota do app que recebe ID do som, início, duração e volume ([detalhes](apps/youtube.md)), aceita chamadas de fora do app. A leitura literal da III.D.7 é favorável: a definição de serviços da API não se limita aos do site de desenvolvedores. O YouTube não confirmou.
- Se os Termos gerais do YouTube, que também integram o contrato, limitam essa permissão. Eles vedam acesso automatizado sem autorização escrita prévia.
- Se o servidor exige o atestado do aparelho. A versão 21.49.127 pode anexá-lo, com padrão desligado.
