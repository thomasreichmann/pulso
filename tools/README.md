# Optional tools

The working app includes all its media in [assets](../assets). Original art is in [design](../design) and media credits are in [assets/creditos.txt](../assets/creditos.txt). These commands support editing and reproducing the accompanying material. Run them from the project root. The regular application build needs only Python.

## Verification

- `python3 tools/verify_release.py` builds both versions and compares a fresh static build with the Pages files committed at the repository root. Add `--baseline` to compare both versions against the imported 57ac549 snapshot. Use `python3 tests/run.py` to check behavior after making changes.
- `python3 tools/compare.py` rebuilds the interactive comparison from the saved captures in `docs/` and checks touch input, keyboard input and layout with Playwright.
- For the optional accessibility check install the [browser test dependencies](../docs/MAC.md#testing), build the app, and run the following with npm available.

```sh
npm install --prefix work/a11y --no-save --ignore-scripts axe-core@4.10.3
python3 tools/accessibility.py
```

The scan covers seven states at three viewport sizes. It runs on the compiled local page, waits for finite transitions, writes `work/ux-a11y.json` and exits with an error on reported violations. Manual accessibility review is still useful.

## Music, video and the walkthrough

Use the same virtual environment as the tests. Install NumPy and SciPy with `python3 -m pip install numpy scipy` and install FFmpeg with libx264. The media generators write to ignored directories. They leave the checked-in assets in place.

| Command | Result |
| --- | --- |
| `python3 tools/music.py` | The ten original compositions, WAV and MP3 exports and `waves.json` in `work/audio/` |
| `python3 tools/ambience.py` | Three synthetic environment tracks in `work/audio/` |
| `sh tools/clips.sh` | Recreates the three processed video clips and their posters in `work/clips/` if you supply the original stock video files |
| `python3 tools/showcase.py` | Records the current offline app using Playwright, mixes audio and exports a 30-second presentation with captions in `dist/Pulso-demo.mp4` |

For clip regeneration, use the source links in [the credits](../assets/creditos.txt) and place the originals under `work/originals/` as `skate.mp4`, `rio.mp4` and `road.mp4`. The finished clips are already tracked. Stock originals, temporary renders, local dependencies, browser profiles, caches and scratch scripts are excluded.

Regenerating the audio with different codecs or library versions can change the file hashes. The migration check reproduced all ten MP3s and the waveforms using Python 3.12, NumPy 2.3.5 and SciPy 1.17.0. When intentionally updating audio, review the generated tracks and waveforms together before copying them into `assets/` and `src/waves.json`. The JS data model in `src/core.js` also records each song's duration, BPM and defaults.
