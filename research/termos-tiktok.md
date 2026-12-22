# Termos de desenvolvedor do TikTok

Comparação com as outras redes: [termos.md](termos.md).

**Os termos permitem conectar um app às APIs que o TikTok oferece, mas uso comercial depende de autorização escrita (III.3(c)), e o TikTok pode encerrar o acesso a qualquer momento, sem aviso (VI).**

- Fonte: [TikTok Developer Terms of Service](https://www.tiktok.com/legal/page/global/tik-tok-developer-terms-of-service/en), versão global em inglês.
- Texto integral: [local/tiktok-developer-terms.md](local/tiktok-developer-terms.md), só na máquina do Thomas. A pasta `research/local/` fica fora do Git, então o link não abre para mais ninguém.
- Última modificação indicada na página: 26/12/2025. Lida na íntegra em 22/12/2026.
- Esta nota é um resumo em palavras próprias, não um parecer jurídico. O texto oficial prevalece.

## O que não foi lido

Os termos incorporam os [Commercial Terms do TikTok for Business](https://ads.tiktok.com/i18n/official/policy/commercial-terms-of-service), que também valem para o desenvolvedor. **O texto deles não carregou sem login**, então ficam em aberto:

- entidade contratante, lei aplicável e foro para o Brasil;
- limite de responsabilidade e exceções à confidencialidade;
- alcance da licença de tecnologia e eventual proibição de engenharia reversa. Os termos de desenvolvedor não a mencionam expressamente, o que não significa que seja permitida.

Também não foram lidos aqui os termos de dados entre controladores (III.5) nem o guia de uso da marca (II.2).

## Resumo por seção

| Seção | O que estabelece |
| --- | --- |
| I. Definições | "Application" inclui sites, canais e serviços, não só apps. "TikTok Information" inclui tudo o que chega pela API, com cópias e derivados. |
| II.1 Licença | Permite conectar o app, automatizar o acesso aos serviços de desenvolvedor, mostrar os dados aos usuários e incluir o SDK. Vale para o que está **ou não na documentação**, inclusive por sessão, cookies ou token do usuário que consentiu. Os dados servem só para desenvolver, manter e dar suporte ao app. |
| II.2 Logo | Licença limitada e revogável, conforme o guia de marca. |
| II.3 Serviços | Usuários e conteúdo continuam sujeitos aos termos e políticas do TikTok. O app não pode facilitar violações. |
| II.4 e III.4 Auditoria | O TikTok pode monitorar o uso, auditar o app e pedir provas de conformidade. |
| II.5 Biblioteca comercial | Regras próprias para a API de transparência de anúncios da UE. Não se aplica ao Pulso. |
| III.1 Revisão | O TikTok pode exigir aprovação antes da distribuição. Mudanças feitas depois da aprovação exigem novo envio. |
| III.2 Deveres | Cumprir a lei, informar as práticas de privacidade, manter o app estável e seguro, dar suporte. Em caso de falha de segurança, desconectar e avisar o TikTok imediatamente. |
| III.3 Restrições | Lista de (a) a (t). As que afetam o Pulso estão abaixo. |
| IV. Confidencialidade | Procedimentos e dados de autenticação são confidenciais. O TikTok pode criar produtos concorrentes ao app. |
| V. Tarifas | Hoje não há cobrança. O TikTok pode passar a cobrar, com aviso antes de a tarifa valer. |
| VI. Encerramento | Suspensão ou término a qualquer momento, por qualquer motivo, com ou sem aviso, nos limites da lei. Depois do término, é preciso parar o uso e apagar os dados obtidos. |
| VII. Isenções | O uso é por conta e risco do desenvolvedor. O TikTok não garante exatidão nem disponibilidade dos dados. |
| VIII. Indenização | O desenvolvedor cobre reclamações de terceiros ligadas a descumprimento, uso, conteúdo ou distribuição do app. |
| IX. Exportação | Cumprimento das regras de controle de exportação, inclusive as dos EUA. |
| X. Publicidade | O TikTok pode citar o app como exemplo. O desenvolvedor só pode falar publicamente da relação ou do acesso com autorização prévia por escrito. |

## O que afeta o Pulso

A coluna da direita é interpretação nossa.

| Cláusula | Restrição | Consequência |
| --- | --- | --- |
| III.3(c) | Uso comercial sem autorização escrita | Obter resposta escrita antes de cobrar pela publicação ou usá-la para promoção. |
| III.3(t) | Marca, logo ou marca-d'água do app no conteúdo enviado pelo usuário | O vídeo exportado para o TikTok não pode levar a marca do Pulso. |
| III.3(p) | Competir com serviços do TikTok ou replicá-los | Perguntar se o seletor de músicas e o editor podem ser vistos como réplica. |
| III.3(h) | Montar perfis ou bases de registros sobre pessoas e conteúdos | Esclarecer o que pode ser guardado de catálogo de sons, histórico e recibos. |
| III.3(g) | Volume excessivo, a critério do TikTok | Consultar recibos com intervalo e limite, sem repetição agressiva. |
| III.3(o) e X | Sugerir afiliação ou anunciar o acesso sem autorização | Manter os rótulos de demonstração e não divulgar parceria ou acesso. |
| II.1 e III.3(r) | Usos não autorizados expressamente são vedados, mas a II.1 autoriza interfaces fora da documentação com o consentimento do usuário | As rotas internas descritas em [apps/tiktok.md](apps/tiktok.md) **não estão excluídas** por estes termos. A dúvida é se contam como API que o TikTok fornece ao desenvolvedor (I.7). |
| III.1 | Novo envio após mudanças | Prever tempo de revisão a cada mudança do app aprovado. |
| IV | Dados de autenticação confidenciais | Nunca colocar chaves, tokens ou material restrito neste repositório público. |
| VI | Encerramento e exclusão dos dados | Separar os dados vindos do TikTok para poder apagá-los sem perder o projeto do usuário. |

**Nada nestes termos trata de escolher uma gravação do catálogo geral ou de garantir o ID do som no post publicado.** Isso depende da documentação de cada API e de resposta do TikTok.

## Perguntas para o TikTok

1. Um serviço pago de edição e publicação para criadores recebe a autorização escrita da III.3(c)? Em que formato?
2. Um editor com seletor de músicas próprio conflita com a III.3(p)?
3. Guardar o ID do post e o ID do som como comprovante para o próprio usuário é permitido pela III.3(h)? Por quanto tempo?
4. Quais mudanças do app exigem novo envio para revisão?
5. A permissão da II.1 para interfaces não documentadas inclui as rotas que o app usa para escolher e publicar um som?

## Como atualizar

Abrir a fonte, comparar a data de última modificação com a registrada acima e revisar as seções II, III e VI primeiro.
