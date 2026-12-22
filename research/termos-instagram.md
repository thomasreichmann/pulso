# Termos de desenvolvedor do Instagram

**Os termos da Meta permitem o Pulso, e o Instagram é a única das três redes com busca de música e vínculo por ID numa API documentada para Reels. Os limites são o catálogo reduzido, a falta do início do trecho e a exigência de conta profissional. A rota do app não tem os dois primeiros, mas não foi testada.**

Comparação com as outras redes: [termos.md](termos.md).

| Documento | Data na página | Texto integral, só na máquina do Thomas |
| --- | --- | --- |
| [Termos da Plataforma Meta](https://developers.facebook.com/terms/) | 03/02/2026 | [local/meta-platform-terms.md](local/meta-platform-terms.md) |
| [Políticas para desenvolvedores](https://developers.facebook.com/devpolicy/) | 01/12/2026 | [local/meta-developer-policies.md](local/meta-developer-policies.md) |

Lidos em 22/12/2026: os Termos, exceto a seção 10A (transferências da Europa), e as seções das Políticas que tratam de regras gerais, Instagram, Páginas e pagamentos. Também foram consultados os [Termos de Uso do Instagram](https://help.instagram.com/581066165581870), em vigor desde 01/01/2025. A pasta `research/local/` fica fora do Git, então os links locais não abrem para mais ninguém. Esta nota é um resumo, não um parecer jurídico.

## O que permitem

| Cláusula | O que diz |
| --- | --- |
| Termos 2.a | Integrar com a plataforma, inclusive por sessão, cookies ou token do usuário que consentiu, **esteja ou não na documentação**, nos limites dos demais termos. |
| Políticas 1.7 | Publicar em nome de alguém com o consentimento dessa pessoa. |
| Termos de Uso 7.1 | Se houver conflito sobre o uso da API, valem os Termos da Plataforma e as Políticas. |

Não encontrei proibição de cobrar pelo app nem exigência de autorização comercial como a do TikTok.

## O que limitam

| Cláusula | Restrição | Consequência para o Pulso |
| --- | --- | --- |
| Termos 2.a e 3.a.iv | Vender ou sublicenciar a plataforma, ou vender os dados | Cobrar pela edição e pelo fluxo, não pelo acesso à Meta. |
| Termos 7.a e 3.a.vii | Revisão a critério da Meta, e nova revisão se a função central mudar | Prever App Review para atender terceiros. |
| Termos 6.a | Coletar senha ou repassar tokens | O Pulso nunca pode pedir a senha do Instagram. |
| Termos 3.d e 4 | Apagar dados a pedido e manter política de privacidade pública | Precisa existir antes do lançamento. |
| Termos 5.b | Apps que dão acesso à plataforma são "Tech Providers", com dados separados por cliente | Provável enquadramento do Pulso. |
| Políticas 2.2 | Respeitar os limites funcionais dos produtos | Não prometer o que a API não entrega. |
| Políticas 2.6 | Marca ou chamada comercial em Stories | Não é regra expressa para Reels, mas convém não inserir marca. |
| Termos de Uso 4.2 | Engenharia reversa e contorno de medidas técnicas | A permissão da 2.a não autoriza burlar o atestado de integridade do app. |
| Termos 7.e | Suspensão a qualquer momento, com ou sem aviso. Acesso sem uso por 28 dias pode ser cortado | Manter o projeto do usuário independente da Meta. |

## Música: o que a API entrega

Pela [Audio API](https://developers.facebook.com/documentation/instagram-platform/content-publishing/audio-api), atualizada em 16/06/2026:

- Busca músicas e sons originais, e publica o Reel com um `audio_id` e dois volumes, de 1 a 100.
- O catálogo é o autorizado para terceiros e **pode diferir do app**.
- Não documenta início do trecho nem posição no vídeo. O app usa os dois ([detalhes](apps/instagram.md)).
- Não oferece prévia do Reel com o som aplicado.
- Exige conta Business ou Creator e login pelo Facebook ou Unified. Não funciona com Instagram Login.

Sozinha, essa API **não mantém o trecho escolhido**, a menos que ele comece no início da faixa. A rota do app recebe início, posição e duração, e a 2.a permite interfaces não documentadas.

## Em aberto

- Se a rota do app aceita chamadas de fora dele sem burlar o atestado de integridade, e se a Meta a considera coberta pela 2.a.
- Se `Última Luz (Slowed)` e outras versões aparecem no catálogo de terceiros.
- Se o ID da API é o mesmo que o app mostra na página do som.
- Termos Comerciais da Meta, citados pelos Termos da Plataforma e não lidos.
