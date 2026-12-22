# Continue Pulso on a Mac

The app runs entirely in a browser. You need Git and Python 3.10 or newer for development. The core build has no package installs, account requirements or environment variables. Use the Terminal from the root of your development clone. The separate [public demo](https://github.com/thomasreichmann/pulso-demo) contains compiled files only.

## First run

If you received a Git bundle, download `Pulso.bundle` to Downloads, then run the following from the directory where you keep projects. If you already cloned the source repository, skip this block.

```sh
git clone -b main "$HOME/Downloads/Pulso.bundle" pulso
cd pulso
```

The bundle is a complete, local Git backup. The initial `origin` will be the bundle path. It cannot accept pushes. Connect the clone to your private Git hosting before pushing. Keep the bundle private as it includes internal research and the imported Git history.

```sh
python3 --version
python3 build_pages.py
open dist/Pulso.html
```

For the site as served by Pages, start a local HTTP server in a separate terminal. The command only serves the compiled directory, so the source and research stay out of the web root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist/site
```

Visit [localhost](http://127.0.0.1:8000/) and use Ctrl+C in that terminal when done. Rebuild after editing the source. The app keeps draft metadata and simulated jobs in browser storage. The hosted site, offline file and localhost have separate storage. Imported media needs to be selected again after reload. This handoff contains no personal browser state, account sessions or API keys.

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

## Check the imported release

On a fresh clone, `python3 tools/verify_release.py` rebuilds both targets and compares their SHA-256 digests with [the baseline](baseline.json). This is a migration check. After an intentional change to the app the digests will differ. The command does not contact GitHub or deploy anything.

The [public history](https://github.com/thomasreichmann/pulso-demo/commits/main/) records the actual deployments. The first four development commits were imported at migration time from saved source snapshots. Each reproduced its corresponding Pages tree exactly. These are checkpoints, with no intermediate edit history between them.

| Local Git tag | Pages version | What changed |
| --- | --- | --- |
| `snapshot/81ac5a5` | [81ac5a5](https://github.com/thomasreichmann/pulso-demo/commit/81ac5a5) | Single hypothetical access model |
| `snapshot/c40a797` | [c40a797](https://github.com/thomasreichmann/pulso-demo/commit/c40a797) | Editing, catalog and simulated posts |
| `snapshot/81a2a96` | [81a2a96](https://github.com/thomasreichmann/pulso-demo/commit/81a2a96) | Artwork and gallery |
| `snapshot/57ac549` | [57ac549](https://github.com/thomasreichmann/pulso-demo/commit/57ac549) | Five-action publishing flow |

The very first public build, `9ac7cb1`, survives in the public deployment history. No separate editable snapshot was available for that build. Use `main` for development. In particular, the oldest checkpoint's legacy builder targets a sibling `pulso-demo` directory. To inspect an old revision use `git show snapshot/81ac5a5:src/core.js` or an isolated clone.

## Publication boundary

Only `dist/site/index.html`, `dist/site/.nojekyll` and files under `dist/site/media/` are deployment artifacts. Build into a fresh directory with `python3 build_pages.py --dest dist/release` before a release so retired media files do not carry over. Review the compiled output and the diff in a separate checkout of the public demo. The development repository, its history and the research directory contain internal material. There is no automatic publication step.
