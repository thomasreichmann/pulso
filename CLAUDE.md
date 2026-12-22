# Pulso

Pulso is a standalone, browser-only prototype for publishing a short video with the same native recording on TikTok, Instagram Reels and YouTube Shorts. The product UI and examples are in Brazilian Portuguese. Match the user's language in conversation. All three integrations, catalog permissions, account identities, post IDs and delivery receipts are simulated. The video editor and audio playback work locally.

## Start here

- From the repo root, `python3 build_pages.py` builds both `dist/Pulso.html` and `dist/site/` with the standard library. On macOS, `open dist/Pulso.html` opens the offline demo.
- Serve the static release with `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist/site`. Open `http://127.0.0.1:8000/`. Rebuild and refresh after source changes.
- For browser tests see [Mac setup](docs/MAC.md). Run `python3 tests/run.py` for the core flow or `python3 tests/run.py --full` for all 11 suites. The latter needs FFmpeg with libx264. Use Chrome with H.264 and AAC support.
- [README.md](README.md) describes the prototype. [docs/Pulso-demo.mp4](docs/Pulso-demo.mp4) shows the 30-second walkthrough. [docs/Pulso-comparativo.html](docs/Pulso-comparativo.html) compares the latest UX pass with the previous design.

## Product decisions

- Preserve the single hypothetical access model and visible demo labeling. The user removed the scenario switch. No backend, authentication or real uploads are involved.
- New posts default to the three connected destinations and **Agora**. Require explicit visibility for each post. The five actions from the default skate example are **Escolher música → Última Luz (Slowed) → Usar e revisar → Público → Publicar em 3 redes**. The test also covers private and scheduled posts.
- Auditioning a song keeps the video position and leaves the draft untouched. Each version remembers its excerpt while the picker is open. Returning from the picker preserves the review's timing and visibility. Scheduling uses Brasília time and a simulated clock.
- The success criterion is the exact platform sound ID for each approved version. Hearing the same audio in a rendered video alone does not establish the native link. Handle missing or divergent receipts without duplicate posting. Real API access and music rights require independent validation.
- Keep local imports local. Files must be picked again after reload. Browser state is specific to the origin and path. It is outside Git.

## Code map

| Area | Files under `src/` |
| --- | --- |
| Application shell, data and navigation | `index.html`, `core.js`, `studio.js`, `actions.js`, `sheets.js` |
| Playback, cutting, beat alignment and caption editing | `player.js`, `timeline.js`, `sync.js`, `compose.js` |
| Music picker, discovery, reference matching and art | `picker.js`, `sounds.js`, `reference.js`, `artwork.js` |
| Review, agenda, receipts and projected savings | `publish.js`, `planner.js`, `delivery.js`, `pages.js` |

JavaScript files share one script scope. Both Python builders specify load order and CSS layering. Keep them in sync when adding files. `flow.css` is the last layer. The Pages builder adapts asset URLs and storage keys and generates the inline script hash. Keep the content security policy intact. Edit the source files and rebuild. Generated HTML, temporary captures and local environments are ignored.

## Project boundaries

This is a standalone public repository. The [GitHub Pages demo](https://thomasreichmann.github.io/pulso/) is served from the root of `main` in the same repository. The checked-in `index.html`, `media/` and `.nojekyll` are the release artifacts. Work in `src/` and `assets/`, build locally with `python3 build_pages.py` and run tests. For a release, regenerate the root with `python3 build_pages.py --dest .` and compare it with a clean build using `python3 tools/verify_release.py`. Review the diff before pushing. Never commit credentials, real account data or personal media.

The [research](research/README.md) documents the feasibility study and partnership drafts. It includes historical examples from a separate Minecraft project. The app and browser tests have no dependency on that project. See [Mac setup](docs/MAC.md) for details.
