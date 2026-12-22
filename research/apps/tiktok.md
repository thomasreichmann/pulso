# Como o app do TikTok publica um vídeo com som

**O app envia o vídeo primeiro e depois cria o post com `music_id`, início e fim do trecho e dois volumes separados.** Tudo vai em um único formulário, `POST /aweme/v1/create/aweme/`.

Análise estática em 22/12/2026 do TikTok para Android 48.1.4 (`versionCode` 2024801040), instalado pela Play Store no emulador `Pulso_Social`. **O app não foi aberto, nenhuma chamada foi feita aos servidores e nenhuma conta foi usada.**

SHA-256 do `base.apk`: `e1d2c827475380c6a1917652c8c6a3292e19523136925c269f788aa9c90e15ff`

SHA-256 do `split_df_a_dex.apk`: `b8085bcace2e17b23da3d1a0f584ea3d1ff94801f5a29720314c69efdc7a9a44`

## Endpoints relevantes

Caminhos, verbos e parâmetros foram lidos nas interfaces Retrofit do app, salvo onde indicado. O host varia por região (`api*.tiktokv.com`, `.us`, `.eu`).

| Etapa | Endpoint | Observação |
| --- | --- | --- |
| Buscar som | `POST /aweme/v1/music/search/` | `keyword`, `cursor`, `count`, `filter_by`, `sort_type` |
| Sons em alta | `GET /aweme/v1/hot/music/` | Aceita contexto do vídeo, como `video_duration` |
| Página inicial do seletor | `POST /aweme/v1/music/pick/` | Recomendações e coleções |
| Coleções e listas | `GET /aweme/v1/music/collection/`, `GET /aweme/v1/music/list/` | A lista usa `mc_id` |
| Sugestão pelo vídeo | `GET /aweme/v1/music/recommend/by/video/` | |
| Favoritos | `GET /aweme/v1/user/music/collect/` | |
| Catálogo comercial | `/aweme/v1/commerce/music/…` | Rotas paralelas: `pick`, `list`, `collection` |
| Detalhe do som | `GET /aweme/v1/music/detail/` | `music_id` |
| Sugerir trecho | `GET /tiktok/v1/smart/sound/trim/` | `music_id`, `video_duration`, `music_duration` |
| Checar direitos | `/aweme/v1/music/precheck/` | Parâmetros não lidos |
| Autorizar envio | `POST /aweme/v1/upload/authkey/` | Devolve hosts e credenciais temporárias |
| **Criar o post** | `POST /aweme/v1/create/aweme/` | Fotos usam `/aweme/v1/create/photo/` |
| Editar o post | `POST /tiktok/post/edit/v1/` | Campos não lidos |
| Trocar a música depois | `/tiktok/video/music/edit/v1/` | Função inferida pelo nome |

O destino do arquivo não é fixo no código. Vem em `video_config`, na resposta de `authkey`, com `videoHostName`, `fileHostName` e autorização.

## Campos de som em `create/aweme`

| Campo | Conteúdo |
| --- | --- |
| `video_id` | ID do arquivo já enviado |
| `music_id` | ID do som escolhido |
| `music_begin_time` | Início do trecho no som, em ms |
| `music_end_time` | Fim do trecho, limitado a início + duração do vídeo |
| `music_volume` | Volume da música, de 0 a 100 no app, **dividido por 2** no envio |
| `origin_volume` | Volume do som original, na mesma escala |
| `music_selected_from` | De qual tela o som veio |
| `used_full_song` | Se usou a música completa |
| `pre_check_music_copyright` | Indicador ligado à checagem de direitos |
| `music_fusion_creation_info` | Substitui `music_id` quando há várias músicas |

A unidade em ms é inferida: o modelo local dos mesmos valores se chama `music_begin_time_in_ms`.

Com várias músicas, cada item leva `id`, `index`, `start_time_in_ms`, `end_time_in_ms`, `play_start_time_in_ms`, `volume` e `is_main_song`.

**Música a 0% pode perder o vínculo.** Com o som original audível e a música em zero, há um caminho que envia `music_id` vazio. Ele depende de outras condições da conta e do app que não identifiquei por completo.

## Visibilidade, agendamento e resposta

- `is_private`: `0` público, `1` privado, `2` amigos. Amigos próximos usa `2` com `is_close_friends_only=1`.
- `schedule_time`: horário em segundos.
- A resposta traz um objeto `aweme`. O modelo prevê `aweme_id`, `music`, `music_begin_time_in_ms` e `music_end_time_in_ms`. Falta confirmar quais vêm preenchidos logo após a publicação.

## O que isso muda para o Pulso

- O recibo do TikTok pode ter como alvo o par `aweme_id` + `music.id`, com o trecho como conferência extra.
- O app guarda trecho e volumes como dados do post. O Pulso deve guardar os mesmos quatro valores por versão.
- A pergunta a um parceiro fica concreta: a integração aceita um `music_id` do catálogo geral ou só o `song_clip_id` comercial do [Direct Post](../tiktok.md)?
- Esta análise não autoriza integração por si só. São rotas internas, sem documentação pública. Os [termos](../termos-tiktok.md) (II.1) permitem interfaces não documentadas com o consentimento do usuário, mas falta confirmar se isso alcança estas rotas. O app também inclui assinatura de requisições (`X-Argus`, `X-Gorgon`, `X-Ladon`) e um módulo de segurança nativo, que não foram analisados.

## O que falta saber

- Se o arquivo enviado já leva a música mixada ou se o servidor faz a mistura.
- Se `music_id` sozinho cria o vínculo público com a página do som.
- Quais sons o precheck recusa no Brasil e para contas comerciais.

## Como repetir

1. Iniciar `Pulso_Social`, listar os pacotes com `adb shell pm path com.zhiliaoapp.musically` e copiar todos com `adb pull`.
2. Conferir o SHA-256. Quase todo o código útil está em `split_df_a_dex.apk`, não no `base.apk`.
3. Extrair os `classes*.dex` e localizar os caminhos com `dexdump -d`.
4. Ler com `jadx --single-class`: `ChooseMusicApi`, `SearchApi$RealApi`, `CreateAwemeApi$API` e `AuthKeyApi`. O formulário é montado em `X.0qtW` (geral) e `X.12y8` (som, volume e visibilidade). Os nomes `X.*` valem só para esta versão.

Os APKs e o código descompilado ficam fora do repositório.
