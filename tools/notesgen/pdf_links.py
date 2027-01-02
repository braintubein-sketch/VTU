"""Put the links of VTU Star into finished PDFs: a block "Follow VTU Star" at the start, on the navy part of the first page,
and a small clickable line at the foot of every page.

The links come from site/src/config.ts. The new parts are appended to the file (incremental save), so the notes themselves are
not touched, the creation date stays, and running this again first cuts the old links off: change a link in config.ts, run it, done.
Usage: python pdf_links.py [pdf ...]   (no names = every PDF on the website)
"""
import glob
import io
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor

import pymupdf
from reportlab.lib import colors
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas

import make_notes as mn

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, '..', '..', 'site')
W, H, LM, RM = mn.PAGE_W, mn.PAGE_H, mn.LM, mn.RM
TITLE = 'Follow VTU Star'
CONF = dict(re.findall(r"^  (url|whatsapp|telegram|youtube|instagram|email): '([^']+)'", open(os.path.join(SITE, 'src', 'config.ts'), encoding='utf-8').read(), re.M))
FOOT = [('vtustar.com', CONF['url']), ('WhatsApp', CONF['whatsapp']), ('YouTube', CONF['youtube']), ('Telegram', CONF['telegram']), ('Instagram', CONF['instagram'])]
ROWS = [  # icon, colour, text, link
    ('globe', '#3730c8', 'vtustar.com', CONF['url']),
    ('whatsapp', '#168f48', 'WhatsApp channel', CONF['whatsapp']),
    ('users', '#168f48', 'WhatsApp student groups', CONF['url'] + '/community/'),
    ('youtube', '#c4161c', 'YouTube', CONF['youtube']),
    ('send', '#1b76a8', 'Telegram', CONF['telegram']),
    ('instagram', '#b32d78', 'Instagram: ' + CONF['instagram'].strip('/').split('/')[-1], CONF['instagram']),
]


def icon(name):
    """An icon of the website as a one-page PDF."""
    if name == 'whatsapp':
        svg = re.search(r'<path d="[^"]+"/>', open(os.path.join(SITE, 'src', 'components', 'WaIcon.astro'), encoding='utf-8').read()).group(0)
        style = 'fill="#ffffff"'
    else:
        svg = '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>' if name == 'globe' else \
            re.search(r"^  %s: '(.+)',?$" % name, open(os.path.join(SITE, 'src', 'components', 'Icon.astro'), encoding='utf-8').read(), re.M).group(1)
        style = 'fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
    return svg_pdf('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" %s>%s</svg>' % (style, svg))


def svg_pdf(svg):
    return pymupdf.open('pdf', pymupdf.open(stream=svg.encode(), filetype='svg').convert_to_pdf())


def parts():
    """(PDF with three pages that are laid over the notes: block on the cover, foot of the cover with its rule, foot of the other pages; links of the block; links of the foot)"""
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(W, H)); block, feet, icons = [], [], []
    x, w, h, y = W - RM - 168, 168, 18.4, H - 91
    c.setFillColor(mn.GOLD); c.setFont('Sans-Bold', 7.6); c.drawString(x, y, TITLE.upper()); y -= 6
    for name, col, text, url in ROWS:
        y -= h
        c.setFillColor(mn.H('#33527d')); c.roundRect(x, y, w, h, 4.5, fill=1, stroke=0)
        c.setFillColor(mn.H(col)); c.roundRect(x + 2.2, y + 2.2, 14, 14, 3.5, fill=1, stroke=0); icons.append((name, x + 4.7, y + 4.7))
        c.setFillColor(colors.white); c.setFont('Sans-Bold', 7.8); c.drawString(x + 22, y + 6.3, text)
        block.append((pymupdf.Rect(x, H - y - h, x + w, H - y), url)); y -= 2.8
    c.showPage()
    z, gap = 7.2, 15
    wide = [stringWidth(t, 'Sans-Bold', z) for t, _ in FOOT]
    for rule in (1, 0):                         # the cover has no rule above its foot yet
        if rule:
            c.setStrokeColor(mn.H('#d5dbe3')); c.setLineWidth(.6); c.line(LM, 46, W - RM, 46)
        x, feet = (W - sum(wide) - gap * (len(wide) - 1)) / 2, []
        for k, (t, url) in enumerate(FOOT):
            c.setFillColor(mn.H('#1d4fa8')); c.setFont('Sans-Bold', z); c.drawString(x, 34, t)
            feet.append((pymupdf.Rect(x - 5, H - 45, x + wide[k] + 5, H - 27), url))
            if k < len(FOOT) - 1:
                c.setFillColor(mn.GREY); c.drawCentredString(x + wide[k] + gap / 2, 34, '·')
            x += wide[k] + gap
        c.showPage()
    c.save()
    d = pymupdf.open('pdf', buf.getvalue())
    for name, x, y in icons:
        d[0].show_pdf_page(pymupdf.Rect(x, H - y - 9, x + 9, H - y), icon(name), 0)
    return pymupdf.open('pdf', d.tobytes(garbage=4, deflate=True)), block, feet


PARTS = None
TOP, LOW = 52.0, 809.4    # where "VTU STAR" ends on the cover and at the foot of the newer PDFs


def add(path):
    global PARTS
    PARTS = PARTS or parts()
    src, block, feet = PARTS
    data = open(path, 'rb').read()
    end = data.index(b'%%EOF') + 5
    if data[end:].strip():                      # links of an earlier run: back to the notes alone
        open(path, 'wb').write(data[:end] + b'\n')
    d = pymupdf.open(path); n = len(d)

    def put(p, page, links, dy):                # a few older PDFs have their text some points lower
        move = pymupdf.Rect(0, dy, 0, dy) if abs(dy) > 1.5 else pymupdf.Rect(0, 0, 0, 0)
        p.show_pdf_page(p.rect + move, src, page)
        for r, url in links:
            p.insert_link({'kind': pymupdf.LINK_URI, 'from': r + move, 'uri': url})
    star = lambda p, a, b: [w[3] for w in p.get_text('words') if w[4] == 'STAR' and a < w[3] < b]
    low = star(d[min(1, n - 1)], H - 50, H); top = star(d[0], 0, 120)
    put(d[0], 0, block, top[0] - TOP)
    for p in d:
        put(p, 1 if p.number == 0 else 2, feet, low[0] - LOW if low else 0)
    d.saveIncr(); d.close()
    d = pymupdf.open(path)                      # read it again: a broken file must never reach the website
    ok = len(d) == n and TITLE.upper() in d[0].get_text() and all(len(p.get_links()) == len(feet) + (len(block) if p.number == 0 else 0) for p in d)
    return path, ok, end, os.path.getsize(path), round(top[0] - TOP, 1), round(low[0] - LOW, 1) if low else None


if __name__ == '__main__':
    files = [f for a in sys.argv[1:] for f in glob.glob(a)] or sorted(glob.glob(os.path.join(SITE, 'public', 'assets', 'notes', '*', '*.pdf')))
    if len(files) > 12:
        with ProcessPoolExecutor(4) as ex:
            res = list(ex.map(add, files, chunksize=6))
    else:
        res = [add(f) for f in files]
    bad = [r[0] for r in res if not r[1]]
    print('%d PDFs have the links, %.1f MB before, %.1f MB now, not right: %d' % (len(res) - len(bad), sum(r[2] for r in res) / 1e6, sum(r[3] for r in res) / 1e6, len(bad)), *bad, sep='\n  ' if bad else ' ')
    sys.exit(1 if bad else 0)
