"""Compare a local build with the 2026-12-21 Pages and standalone release."""
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
subprocess.run([sys.executable, 'build_pages.py'], cwd=root, check=True)
expected = json.loads((root / 'docs/baseline.json').read_text(encoding='utf-8'))
paths = [root / 'dist/Pulso.html', *(root / 'dist/site').rglob('*')]
actual = {p.relative_to(root).as_posix(): sha256(p.read_bytes()).hexdigest()
          for p in paths if p.is_file()}
changes = [key for key in sorted(set(actual) | set(expected)) if actual.get(key) != expected.get(key)]
if changes:
    print('Differences from the imported Pages snapshot 57ac549 (expected after editing the app)')
    for key in changes:
        print('missing' if key not in actual else 'added' if key not in expected else 'changed', key)
    raise SystemExit(1)
print('Matched all 18 Pages files and the standalone HTML from snapshot 57ac549.')
