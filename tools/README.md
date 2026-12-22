# Tools

Optional scripts, run from the repo root. The app already ships with all its media. Use the [test environment](../README.md#testes) for anything that needs Playwright.

| Command | Result | Needs |
| --- | --- | --- |
| `python3 tools/verify_release.py` | Compares the root Pages files with a clean build | |
| `python3 tools/compare.py` | Rebuilds `dist/Pulso-comparativo.html` from the captures in `docs/` and checks it | Playwright |
| `python3 tools/accessibility.py` | axe scan of seven states at three sizes, saved to `work/ux-a11y.json`. Fails on violations | Playwright, axe, a build |
| `python3 tools/showcase.py` | Records the 30-second walkthrough to `dist/Pulso-demo.mp4` | Playwright, FFmpeg, a build |
| `python3 tools/music.py` | The ten songs and `waves.json` in `work/audio/` | NumPy, SciPy, FFmpeg |
| `python3 tools/ambience.py` | Three ambience tracks in `work/audio/` | NumPy, SciPy |
| `sh tools/clips.sh` | Clips and posters in `work/clips/` | NumPy, SciPy, FFmpeg, stock originals |

- **axe:** `npm install --prefix work/a11y --no-save --ignore-scripts axe-core@4.10.3`
- **Stock originals:** download them from the [credits](../assets/creditos.txt) links to `work/originals/` as `skate.mp4`, `rio.mp4` and `road.mp4`.
- **Audio hashes** depend on codec and library versions. The shipped MP3s were reproduced with Python 3.12, NumPy 2.3.5 and SciPy 1.17.0. When replacing audio, update `assets/`, `src/waves.json` and the song data in `src/core.js` together.
- **`verify_release.py --baseline`** also compares with the original 57ac549 release in `docs/baseline.json`. It fails after any intentional change to the app.
