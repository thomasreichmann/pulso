"""Build Pulso, run its offline and publishing tests, or run the full suite."""
import argparse
from importlib.util import find_spec
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
QUICK = ('offline', 'publishing', 'publish_touch')
OTHER = ('matrix', 'flows', 'high_fidelity', 'sync_links', 'artwork',
         'mobile', 'layout', 'responsive')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--full', action='store_true', help='Run all 11 suites, including FFmpeg tests')
    args = parser.parse_args()
    if find_spec('playwright') is None:
        parser.error('Install the test dependencies with python3 -m pip install -r requirements-test.txt')
    if args.full and not shutil.which('ffmpeg'):
        parser.error('The full suite needs FFmpeg on PATH. On macOS run brew install ffmpeg.')
    if not __debug__:
        parser.error('Run Python with assertions enabled.')
    subprocess.run([sys.executable, 'build_pages.py'], cwd=ROOT, check=True)
    checks = QUICK + OTHER if args.full else QUICK
    for index, name in enumerate(checks, 1):
        print(f'\n[{index}/{len(checks)}] {name}', flush=True)
        result = subprocess.run([sys.executable, f'tests/{name}.py'], cwd=ROOT)
        if result.returncode:
            raise SystemExit(f'{name} failed. Run python3 tests/{name}.py to reproduce.')
    print(f'{len(checks)} suites passed.')


if __name__ == '__main__':
    main()
