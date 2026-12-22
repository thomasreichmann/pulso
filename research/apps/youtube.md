# Como o app do YouTube envia um Short com som

**A versão atual mantém o formato: o app envia o som como o ID de um vídeo do YouTube, com início, duração e volume.** Isso vai em `upload/createvideo`, separado do arquivo. A Data API pública não documenta um campo equivalente. **A novidade é um atestado do aparelho que o app pode anexar a essa chamada**, ligado por um interruptor remoto.

Análise estática em 22/12/2026 do YouTube para Android 21.49.127 (`versionCode` 1561319606), instalado pela Play Store em 17/12/2026 no emulador `Pulso_Social`. **O app não foi aberto, nenhuma chamada foi feita aos servidores e nenhuma conta foi usada nesta análise.** Ela substitui a da versão 19.17.42.

SHA-256 do `base.apk`: `4c8393b75ad0d893524a52a0870cfdf3b95431c3ba1cec6014107165657a6a9a`

## O que mudou desde a 19.17.42

| Ponto | 19.17.42 | 21.49.127 |
| --- | --- | --- |
| Rota e campos do som | `upload/createvideo`, campo `11` | Iguais |
| Música no arquivo | Não sabíamos | Há um caminho que junta a música ao vídeo no aparelho |
| Atestado no envio | Suspeita pelo nome das rotas | Código lido: existe, com padrão desligado no app |
| ID do post | Não lido | Volta na resposta da criação |

## Como o envio acontece

1. **Render.** `ClientSideRenderingService` gera o MP4 no aparelho.
2. **Arquivo.** Vai para `https://upload.youtube.com/upload/youtubei`. A resposta traz o `scottyResourceId`, que identifica o arquivo.
3. **Atestado, se o interruptor estiver ligado.** O app pede um dado de segurança calculado sobre esse `scottyResourceId`.
4. **Criação.** `upload/createvideo` recebe o ID do arquivo, os metadados e a composição.
5. **Resposta.** Traz o `videoId` do novo Short e o acompanhamento do processamento.

Outras rotas presentes, todas junto de `youtubei/v1`: `sfv/search`, `shorts/get_shorts_creation`, `shorts/get_shorts_source_video`, `upload/feedback`, `upload/get_upload_video_form`, `video_manager/metadata_update`, `att/get` e `att/log`.

## Onde o som entra em `upload/createvideo`

Os nomes das mensagens foram ofuscados. Os números vêm dos descritores protobuf, e o conteúdo, do código que preenche cada campo.

| Campo | Conteúdo |
| --- | --- |
| `2.1` | ID do arquivo enviado |
| `11` | Composição do Short |
| `11.4.1[]` | Sons do catálogo |
| `11.4.1[].1.1` | `videoId` do som |
| `11.4.1[].1.2` | Trecho usado do som: início em ms e duração |
| `11.4.1[].1.3` | Posição no Short: início em ms e duração |
| `11.4.1[].1.4` | Texto opcional ligado à atribuição do som, sem função confirmada |
| `11.4.1[].2` | Volume do som |
| `11.4.1[].4` | Falso quando som e início são os mesmos do remix de origem. Verdadeiro nos demais casos |
| `11.4.4[]` | Som criado dinamicamente |
| `11.5.1[]` | Partes do vídeo, cada uma com volume próprio no campo `13` |
| `11.5.2` | Volume do áudio original |

O caminho lido envia **um** som do catálogo, e o app tem uma mensagem de erro que diz não aceitar vários.

## A música já vai no arquivo?

**Em pelo menos um caminho, sim.** O render recebe a URL do som e o ponto de início, corta os dois na mesma duração e junta áudio e vídeo. O `createvideo` leva o vínculo à parte. Projetos com composição mais complexa passam por outro motor, que não foi lido por completo.

Para o Pulso, isso indica que arquivo mixado e vínculo com o som são duas entregas, e as duas precisam usar o mesmo trecho.

## O atestado

- O app usa o serviço que ele chama de `RealTimeAttestation` e anexa o resultado à criação do vídeo. O pedido inclui o `scottyResourceId`, o que indica que cada atestado vale só para aquele arquivo.
- O interruptor é o `45408301`, com padrão **desligado** no código. O YouTube pode ligá-lo remotamente, por conta ou para todos.
- Se o app não consegue gerar o atestado, ele **envia sem**. A análise não mostra se o servidor aceita.
- O Pulso não deve forjar nem contornar esse atestado. Se o servidor exigir, o caminho é pedir acesso ou um parceiro.

## O que isso muda para o Pulso

- **A rota é estável.** Os campos do som não mudaram entre as duas versões.
- **O recibo fica simples.** O `videoId` do Short volta na criação, e o som também é um `videoId`. O par dos dois é o alvo da conferência.
- **O teste decisivo é curto.** Criar um Short privado, sem atestado e em conta própria, mostra se o servidor aceita e se o vínculo aparece.
- **Os termos ajudam.** As [políticas do YouTube](../termos-youtube.md) (III.D.7) permitem serviços não documentados com o consentimento do usuário. O YouTube não confirmou que isso cobre esta rota.

## O que falta saber

- Se o servidor aceita `upload/createvideo` de fora do app e sem atestado.
- Se o interruptor está ligado para contas brasileiras.
- Se o campo `11.4.1` sozinho cria o vínculo público com a página do som.
- Quais credenciais a rota aceita. Isso não foi analisado.

## Como repetir

1. Iniciar `Pulso_Social` com `ADB_VENDOR_KEYS=~/.android/pulso_social_adbkey`. O disco é compartilhado com o `MCPVP_Social`, então conferir antes se não há publicação agendada lá.
2. Listar os pacotes com `adb shell pm path com.google.android.youtube`, copiar todos com `adb pull`, desligar com `adb emu kill` e conferir o SHA-256.
3. Extrair `classes*.dex` do `base.apk` e desmontar com `dexdump -d`.
4. Ler com `jadx --single-class`. Nomes válidos só para esta versão:
   - Criação do vídeo: `ayck` (rota) e `ayfl` (montagem e atestado). Requisição: `bjbu`. Resposta: `bjbv`.
   - Composição: `ajxs`. Mensagens: `bqno`, `bqnn`, `bqni`, `bqnh` e `bqji`.
   - Som escolhido: `ajps`. Atestado: `antf` e `alql`. União de áudio e vídeo: `acwv`.

O APK e o código descompilado ficam fora do repositório.
