# Como o app do YouTube envia um Short com som

**O app envia o som escolhido como o ID de um vídeo do YouTube, com início e duração em milissegundos.** Isso vai na chamada `upload/createvideo`, separado do título e do arquivo. A Data API pública não documenta um campo equivalente.

Análise estática em 22/12/2026 do YouTube para Android 19.17.42 (`versionCode` 1545868760), extraído da imagem oficial do emulador. É uma versão antiga. **Nenhuma chamada foi feita aos servidores e nenhuma conta foi usada.**

SHA-256 do APK: `e254b1bd81beff0b9ef16be935955e499e9854b2749bc66d2ca74da7945ef3ec`

## Endpoints relevantes

Os caminhos aparecem no código junto de `youtubei/v1`, a API interna do app. O envio também cita `https://upload.youtube.com/upload/youtubei`.

| Caminho | Função | Base |
| --- | --- | --- |
| `sfv/search` | Busca com texto e continuação, provavelmente a do seletor de sons | Campos lidos, uso inferido |
| `shorts/get_shorts_creation` | Configuração do editor de Shorts | Campos lidos |
| `shorts/get_shorts_source_video` | Dados do vídeo de origem do som | Inferido pelo nome |
| `upload/createvideo` | Cria o vídeo com metadados e composição | Montagem da requisição lida |
| `upload/feedback`, `upload/process`, `upload/register` | Etapas do envio | Inferido pelo nome |
| `video_manager/metadata_update` | Edição posterior de metadados | Inferido pelo nome |
| `att/get`, `att/log` | Provável atestado de integridade do app | Inferido pelo nome |

## Onde o som entra em `upload/createvideo`

Os nomes das mensagens foram ofuscados. Os números dos campos vêm dos descritores protobuf. `videoId` e `startTimeMs` são nomes originais, preservados no `toString` de `ShortsCreationSelectedTrack`.

| Campo | Conteúdo |
| --- | --- |
| `11` | Composição do Short |
| `11.4.1[]` | Lista de sons do catálogo |
| `11.4.1[].1.1` | `videoId` do som |
| `11.4.1[].1.2` | Trecho usado do som: início e duração |
| `11.4.1[].1.3` | Posição no Short: início e duração |
| `11.4.1[].1.4` | Texto opcional, sem função identificada |
| `11.4.1[].2` | Volume do som |
| `11.4.4[]` | Som criado dinamicamente, em lista separada |
| `11.5.2` | Volume do áudio original |

## O que isso muda para o Pulso

- O recibo do YouTube pode ter como alvo um `videoId`. É a identidade que o próprio app usa para o som.
- A pergunta a um parceiro fica concreta: a integração aceita `videoId`, início, duração e volume do som?
- Não autoriza integração. As [políticas do YouTube](https://developers.google.com/youtube/terms/developer-policies) proíbem APIs não documentadas sem permissão expressa, como registra a [análise de paridade](../paridade/paridade.md).

## O que falta saber

- Se a versão atual do app mantém esse formato.
- Se o arquivo enviado já leva a música mixada ou se o servidor faz a mistura.
- Se este campo, sozinho, cria o vínculo público com a página do som.
- Se `upload/createvideo` exige o atestado de integridade.

## Como repetir

1. Iniciar um emulador com a imagem `android-36/google_apis_playstore/arm64-v8a`.
2. Copiar o app com `adb pull /product/app/YouTube/YouTube.apk` e conferir o SHA-256.
3. Extrair `classes*.dex` e desmontar cada um com `dexdump -d`.
4. Localizar `upload/createvideo` (classe `aipv`) e quem a chama (`zbo`, `aisu`). A composição é montada em `iqp`, com mensagens `arhf`, `awli`, `awlh`, `awlc` e `awlb`. Esses nomes valem só para esta versão.
5. Ler as classes com `jadx --single-class`.

O APK e o código descompilado ficam fora do repositório.
