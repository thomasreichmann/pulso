# Continue Pulso on a Mac

The application runs in a browser. Git and Python 3.10 or newer are enough to build both versions. The full project and the [live demo](https://thomasreichmann.github.io/pulso/) share one public GitHub repository.

## First run

Run these commands from the directory where you keep your projects. If you already cloned the repository, start in that checkout at `python3 --version`.

```sh
git clone https://github.com/thomasreichmann/pulso.git pulso
cd pulso
python3 --version
python3 build_pages.py
open dist/Pulso.html
```

For the site as served by Pages, start a local HTTP server in a separate terminal. The command only serves the compiled directory, so the source and research stay out of the web root.

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist/site
```

Visit [localhost](http://127.0.0.1:4173/) and use Ctrl+C in that terminal when done. Rebuild after editing the source. The app keeps draft metadata and simulated jobs in browser storage. The hosted site, offline file and localhost have separate storage. Imported media needs to be selected again after reload. This handoff contains no personal browser state, account sessions or API keys.

## Start Claude Code

Run `claude` in this directory once Claude Code is installed. [CLAUDE.md](../CLAUDE.md) gives it the project context, code map, decisions and verification commands. It does not need the previous chat to build the app. A useful first prompt is “Read CLAUDE.md, build Pulso, run the publishing smoke tests and explain which parts of the three-network flow are simulated.”

## Testing

Use a recent Chrome for H.264 and AAC playback. The harness looks in both the system and user Applications folders for Google Chrome, then on PATH for Chrome or Chromium. If neither is available it tries the browser managed by Playwright.

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements-test.txt
python3 tests/run.py
```

The three quick suites cover offline playback, music selection, scheduling and touch interaction. To use another compatible browser binary, set `PULSO_BROWSER` to its executable. For example, use `export PULSO_BROWSER="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`. For the Playwright fallback run `python3 -m playwright install chromium`. Codec support varies by browser build.

The full suite needs FFmpeg with libx264. Install it with `brew install ffmpeg` if needed. Test captures go to `work/qa/`.

```sh
python3 tests/run.py --full
python3 -m unittest discover -s research/musica -p 'test_*.py'
```

The second command runs offline research checks with synthetic responses. The [research index](../research/README.md) describes the optional historical experiments and the scope of the reports.

## Building and publishing

Local development uses `dist/Pulso.html` for offline playback and `dist/site/` for a static server. The version served on GitHub Pages is the generated `index.html`, `.nojekyll` and `media/` at the root of `main`. Keep edits in the source files. The following commands update the release files locally and compare them with a fresh build.

```sh
python3 build_pages.py --dest .
python3 tools/verify_release.py
git status --short
```

Review new or retired hashed files under `media/` before committing. GitHub Pages publishes the root when changes land on `main`. All tracked files in this repository are public. Keep account credentials, browser data and local experiments outside Git.

## Source history

The [Git history](https://github.com/thomasreichmann/pulso/commits/main/) combines the original deployments and four editable snapshots imported during migration. Each checkpoint reproduced its corresponding Pages files byte for byte. `python3 tools/verify_release.py --baseline` additionally checks both builds against [the original 57ac549 hashes](baseline.json). Run that check only when comparing with the imported version. It will report differences after intentional edits.

| Git tag | Pages version | What changed |
| --- | --- | --- |
| `snapshot/81ac5a5` | [81ac5a5](https://github.com/thomasreichmann/pulso/commit/81ac5a5) | Single hypothetical access model |
| `snapshot/c40a797` | [c40a797](https://github.com/thomasreichmann/pulso/commit/c40a797) | Editing, catalog and simulated posts |
| `snapshot/81a2a96` | [81a2a96](https://github.com/thomasreichmann/pulso/commit/81a2a96) | Artwork and gallery |
| `snapshot/57ac549` | [57ac549](https://github.com/thomasreichmann/pulso/commit/57ac549) | Five-action publishing flow |

The very first public build, `9ac7cb1`, survives in the public deployment history. No separate editable snapshot was available for that build. Use `main` for development. In particular, the oldest checkpoint's legacy builder targets a sibling `pulso-demo` directory. To inspect an old revision use `git show snapshot/81ac5a5:src/core.js` or an isolated clone.
