# Pulso

Browser-only prototype: approve a short video once and publish it with the same native recording on TikTok, Reels and Shorts. Editing and playback really work. Integrations, catalogs, accounts, post IDs and receipts are simulated. UI and sample content are in Brazilian Portuguese.

## Commands

```sh
python3 build_pages.py             # dist/Pulso.html (offline) and dist/site/ (static), stdlib only
python3 tests/run.py               # rebuild, then 3 quick suites
python3 tests/run.py --full        # all 11 suites, needs FFmpeg with libx264
python3 tests/publishing.py        # one suite, against the existing build
python3 build_pages.py --dest .    # release: regenerate root index.html and media/
python3 tools/verify_release.py    # release: root must match a clean build
```

Test setup is in the [README](README.md#testes).

## Product rules

- Single hypothetical access model with visible demo labels. The user removed the scenario switch, so don't bring it back. No backend, authentication or real uploads.
- New posts default to all three networks and **Agora**. Visibility must be chosen explicitly for every post.
- The default skate example publishes in five actions: **Escolher música → Última Luz (Slowed) → Usar e revisar → Público → Publicar em 3 redes**.
- Auditioning a song keeps the video position and leaves the draft untouched. Each version remembers its excerpt while the picker is open. Returning to the review keeps its timing and visibility.
- Success means the exact platform sound ID for each approved version. Matching audio alone does not prove the native link. A missing or divergent receipt must never cause a duplicate post.
- No paid plan or billing until TikTok authorizes commercial use in writing ([terms](research/termos.md)).
- Scheduling uses Brasília time and a simulated clock.
- Imported files stay in the tab and must be picked again after reload.

## Code

| Area | `src/` |
| --- | --- |
| Shell, data, simulation rules, navigation | `index.html`, `core.js`, `studio.js`, `actions.js`, `sheets.js` |
| Playback, cutting, beat alignment, captions | `player.js`, `timeline.js`, `sync.js`, `compose.js` |
| Music picker, discovery, references, art | `picker.js`, `sounds.js`, `reference.js`, `artwork.js` |
| Review, agenda, receipts, savings projection | `publish.js`, `planner.js`, `delivery.js`, `pages.js` |

- All JS shares one script scope. JS load order and CSS layering are listed in both `build.py` and `build_pages.py`, so update both when adding a file. `flow.css` is the last layer.
- `build_pages.py` patches `core.js` by matching text: the `KEY` string and everything from `const blobURL=k=>{` to `const cover=t=>`. Keep them in sync.
- `build_pages.py` generates the CSP script hash. Keep the policy intact.
- `assets/*.txt` is embedded in the build, so editing credits or licenses changes the release.

## Repository

- Public repo. GitHub Pages serves the root of `main`, so pushing there deploys. Never commit credentials, real account data or personal media.
- Edit `src/` and `assets/`, never the generated root `index.html` and `media/`. Builds don't delete outdated hashed files in `media/`; `verify_release.py` lists them as `extra`.
- [research/](research/README.md) is a dated feasibility archive that the app doesn't depend on. [tools/](tools/README.md) regenerates media and demo material.
