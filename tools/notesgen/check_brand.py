"""Stop a publish when a website PDF still shows the old site name.  python check_brand.py [pdf...]  (no names = every PDF on the site)"""
import glob, os, re, sys
from concurrent.futures import ProcessPoolExecutor
import pymupdf

OLD = re.compile(r'(?i)brain\s*tube')


def old_name(f):
    d = pymupdf.open(f)
    return f if any(OLD.search(p.get_text()) for p in d) or OLD.search(' '.join(map(str, d.metadata.values()))) else None


if __name__ == '__main__':
    site = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'public')
    files = sys.argv[1:] or glob.glob(site + '/**/*.pdf', recursive=True)
    with ProcessPoolExecutor(6) as ex:
        bad = [f for f in ex.map(old_name, files, chunksize=8) if f]
    print(len(files), 'PDFs checked, with the old name:', len(bad), *bad, sep='\n  ' if bad else ' ')
    sys.exit(1 if bad else 0)
