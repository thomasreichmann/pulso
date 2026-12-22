"""Compare the committed GitHub Pages files with a clean build."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory


def file_hash(path):
    return sha256(path.read_bytes()).hexdigest()


def site_hashes(base):
    files = [base / 'index.html', base / '.nojekyll', *(base / 'media').rglob('*')]
    return {p.relative_to(base).as_posix(): file_hash(p) for p in files if p.is_file()}


def check(expected, actual, label):
    mismatches = [name for name in sorted(expected.keys() | actual.keys())
                  if expected.get(name) != actual.get(name)]
    if mismatches:
        print(label)
        for name in mismatches:
            state = 'missing' if name not in actual else 'extra' if name not in expected else 'changed'
            print(state, name)
        raise SystemExit(1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--baseline', action='store_true',
                        help='Also compare against the archived 57ac549 release')
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    (root / 'work').mkdir(exist_ok=True)
    with TemporaryDirectory(dir=root / 'work') as tmp:
        subprocess.run([sys.executable, 'build_pages.py', '--dest', tmp], cwd=root, check=True)
        clean = site_hashes(Path(tmp))
        check(clean, site_hashes(root),
              'Pages differs from the source. Rebuild with python3 build_pages.py --dest . and check media/.')
        print(f'All {len(clean)} published files match the clean build.')
    if args.baseline:
        archived = json.loads((root / 'docs/baseline.json').read_text(encoding='utf-8'))
        current = {'dist/site/' + path: digest for path, digest in clean.items()}
        current['dist/Pulso.html'] = file_hash(root / 'dist/Pulso.html')
        check(archived, current, 'Differences from the original 57ac549 release')
        print('Both the Pages build and the standalone HTML match the 57ac549 snapshot.')


if __name__ == '__main__':
    main()
