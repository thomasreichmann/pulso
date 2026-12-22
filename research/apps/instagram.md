# Como o app do Instagram publica um Reel com som

**O app envia o vídeo primeiro e depois cria o Reel com `music_params`: dois IDs do som, início no som, posição no vídeo e duração.** Isso vai em `media/configure_to_clips/`. A Audio API pública não documenta nem início nem duração.

Análise estática em 22/12/2026 do Instagram para Android 459.0.0.47.68 (`versionCode` 386513489), instalado pela Play Store no emulador `Pulso_Social`. **O app não foi aberto, nenhuma chamada foi feita aos servidores e nenhuma conta foi usada.**

SHA-256 do `base.apk`: `d12d15e633ce9d76ccf903eec5f950e99404c2ca28d62d8ac2c99b89e58c79d3`

## Endpoints relevantes

Os caminhos aparecem no código sem prefixo. `/api/v1/` em `i.instagram.com` é inferido de outras rotas do app. Os verbos não foram confirmados.

| Etapa | Endpoint | Base |
| --- | --- | --- |
| Buscar som | `music/search_v2/` | Parâmetros lidos: `q`, `cursor`, `product`, `filter_by`, `sort_by` e IDs de sessão |
| Página inicial do seletor de Reels | `music/clips_audio_browser/` | Escolha da rota lida |
| Em alta | `music/trending/`, `music/top_trends/` | Escolha da rota lida |
| Categorias e playlists | `music/category/`, `music/playlist/` | Escolha da rota lida |
| Sons salvos | `feed/saved/audio/` | Separa `licensed_music` e `original_audio` |
| Dados do som | `music/audio_assets/` | Recebe `audio_asset_ids` e `audio_cluster_ids` |
| Página do som | `clips/music/` | Parâmetros lidos |
| Batidas e letra | `music/track/%s/beats/`, `music/track/%s/lyrics/` | Inferido pelo nome |
| Enviar o arquivo | `/rupload_igvideo/` | Host `i.instagram.com` ou `rupload.instagram.com`, com `X-Instagram-Rupload-Params` |
| Concluir o envio | `media/upload_finish/` | Lista de rotas de publicação |
| **Criar o Reel** | `media/configure_to_clips/` | Montagem da requisição lida |
| Trocar a capa | `media/configure_to_clips_cover_image/` | Inferido pelo nome |

## Campos de som em `configure_to_clips`

`upload_id` liga a criação ao arquivo enviado. Uma música do catálogo vai em `music_params`:

| Campo | Conteúdo |
| --- | --- |
| `audio_asset_id` | Gravação escolhida |
| `audio_cluster_id` | Grupo a que a gravação pertence (inferido pelo nome) |
| `audio_asset_start_time_in_ms` | Início do trecho no som |
| `derived_content_start_time_in_ms` | Quando o som entra no vídeo |
| `overlap_duration_in_ms` | Duração do som no vídeo |
| `song_name`, `artist_name` | Texto de exibição |
| `product`, `browse_session_id`, `alacorn_session_id`, `audio_apply_source` | Origem da escolha |

Outros casos usam campos próprios:

- **Volumes:** `volume_data` leva os valores codificados. `clips_audio_metadata` repete `volume_level` para o som original e para a música, com padrão `1.0`.
- **Som original de outro Reel:** `remixed_original_sound_params`, com `original_media_id`, `audio_asset_id`, `start_time_in_audio_ms`, `start_time_in_media_ms` e `duration_ms`.
- **Mais de um som:** `original_audio_creation_params`, com uma lista `original_audio_parts`.

## Visibilidade e agendamento

- `audience` só é enviado quando há um público específico. Não encontrei um campo equivalente a "público" nesta chamada.
- Agendamento usa `publish_mode=scheduled` e `content_scheduling_metadata.scheduled_publish_time`.

## Um som pode ter mais de um ID

Ao abrir a página de um som, o app escolhe nesta ordem:

1. `music_canonical_id`, se existir.
2. Para música licenciada, o mesmo valor em `audio_asset_id` e `audio_cluster_id`.
3. Para som original, `original_sound_audio_asset_id`.

O link público tem o formato `instagram.com/reels/audio/{audio_id}`. Falta confirmar qual desses IDs aparece nele em cada caso.

## O que isso muda para o Pulso

- O recibo do Instagram deve guardar `audio_asset_id`, `audio_cluster_id` e `music_canonical_id` separados. Comparar só o ID do link pode acusar divergência em um som correto.
- Para a regra de sucesso do Pulso, o melhor candidato é o `audio_asset_id`, que parece identificar a gravação. O grupo sozinho pode não distinguir versões, por exemplo uma *slowed*.
- A pergunta a um parceiro fica concreta: a integração aceita início do som, posição no vídeo e duração? A [Audio API](../instagram.md) documenta apenas `audio_id` e dois volumes.
- Esta análise não autoriza integração por si só. São rotas internas, sem documentação pública. Os [termos](../termos-instagram.md) (2.a) permitem interfaces não documentadas com o consentimento do usuário, mas falta confirmar se isso alcança estas rotas. O app também inclui atestado de integridade (Play Integrity e Keystore), que não foi analisado.

## O que falta saber

- Se o arquivo enviado já leva a música mixada ou se o servidor faz a mistura.
- Se `audio_id` da API pública é o mesmo `audio_asset_id` do app.
- Se versões diferentes da mesma música compartilham `audio_cluster_id`.
- Quais IDs voltam preenchidos logo após a publicação.

## Como repetir

1. Iniciar `Pulso_Social`, listar os pacotes com `adb shell pm path com.instagram.android` e copiar todos com `adb pull`.
2. Conferir o SHA-256 e extrair os `classes*.dex` do `base.apk`.
3. Localizar os caminhos com `dexdump -d` e ler as classes com `jadx --single-class`.
4. Rotas de publicação: `X.0SEy`. Montagem do Reel: `X.030Y`. `music_params`: `X.01EY`. Seletor de música: `X.0He7`. Página do som: `X.0XKm`. Esses nomes valem só para esta versão.
5. Muitos nomes de campo ficam em tabelas numeradas (`X.0000`, `X.0005`, `X.0017`, `X.0063`). Trocar cada chamada `A00(n)` pelo texto do `case n`.

Os APKs e o código descompilado ficam fora do repositório.
