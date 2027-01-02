"""Text pages for the website: the same Markdown that makes the PDFs, as HTML.

  content/<CODE>/module-N.md, lab.md, simp.md, mcq.md -> site/src/data/text/<CODE>/<page name>.html (the text under the PDF)
  content/<CODE>/simp.md     -> site/src/data/text/<CODE>/simp.json (the questions, with their page in the PDF)
  content/<CODE>/module-N.md -> site/src/data/text/<CODE>/revision.json (quick revision points and common mistakes, for the subject page)

Only files whose PDF is already in site/public/assets/notes/<CODE>/ are used. Figures are drawn by the
same code as in the PDF, on a small canvas that writes SVG.   Usage: python web.py [--revision] [CODE ...]
"""
import glob
import html
import json
import math
import os
import re
import sys

import pymupdf

import make_notes as mn
import mcq
import simp

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, '..', '..', 'site')
OUT = os.path.join(SITE, 'src', 'data', 'text')


def f(v):
    return ('%.1f' % v).rstrip('0').rstrip('.') if abs(v) >= .05 else '0'


class Path:
    def __init__(self, h):
        self.h, self.d = h, []

    def moveTo(self, x, y):
        self.d.append('M%s %s' % (f(x), f(self.h - y)))

    def lineTo(self, x, y):
        self.d.append('L%s %s' % (f(x), f(self.h - y)))

    def close(self):
        self.d.append('Z')


class Svg:
    """the part of the ReportLab canvas that make_notes.Figure uses"""
    count = 0

    def __init__(self, w, h):
        self.w, self.h, self.o = w, h, []
        self.s = dict(stroke='#000', fill='#000', lw=1, dash='', font='Sans', size=7, tx=0, ty=0, rot=0, clip='')
        self.stack = []

    def saveState(self): self.stack.append(dict(self.s))
    def restoreState(self): self.s = self.stack.pop()
    def _hex(self, c): return '#%02x%02x%02x' % tuple(round(v * 255) for v in (c.red, c.green, c.blue))
    def setStrokeColor(self, c): self.s['stroke'] = self._hex(c)
    def setFillColor(self, c): self.s['fill'] = self._hex(c)
    def setLineWidth(self, w): self.s['lw'] = w
    def setLineCap(self, *_): pass
    def setLineJoin(self, *_): pass
    def setFont(self, n, z): self.s['font'], self.s['size'] = n, z
    def translate(self, x, y): self.s['tx'] += x; self.s['ty'] += y
    def rotate(self, a): self.s['rot'] += a

    def setDash(self, *a):
        v = a[0] if a and isinstance(a[0], (list, tuple)) else a
        self.s['dash'] = ' '.join(f(x) for x in v) if v else ''

    def _st(self, stroke, fill):
        s = self.s
        t = ' fill="%s"' % (s['fill'] if fill else 'none')
        if stroke:
            t += ' stroke="%s" stroke-width="%s"' % (s['stroke'], ('%.2f' % s['lw']).rstrip('0').rstrip('.'))
            if s['dash']:
                t += ' stroke-dasharray="%s"' % s['dash']
        return t + (' clip-path="url(#%s)"' % s['clip'] if s['clip'] else '')

    def rect(self, x, y, w, h, stroke=1, fill=0):
        self.o.append('<rect x="%s" y="%s" width="%s" height="%s"%s/>' % (f(x), f(self.h - y - h), f(w), f(h), self._st(stroke, fill)))

    def roundRect(self, x, y, w, h, r, stroke=1, fill=0):
        self.o.append('<rect x="%s" y="%s" width="%s" height="%s" rx="%s"%s/>' % (f(x), f(self.h - y - h), f(w), f(h), f(r), self._st(stroke, fill)))

    def line(self, a, b, c, d):
        self.o.append('<path d="M%s %sL%s %s"%s/>' % (f(a), f(self.h - b), f(c), f(self.h - d), self._st(1, 0)))

    def beginPath(self): return Path(self.h)
    def drawPath(self, p, stroke=1, fill=0): self.o.append('<path d="%s"%s/>' % (''.join(p.d), self._st(stroke, fill)))

    def clipPath(self, p, stroke=1, fill=0):
        Svg.count += 1
        self.s['clip'] = 'c%d' % Svg.count
        self.o.append('<clipPath id="c%d"><path d="%s"/></clipPath>' % (Svg.count, ''.join(p.d)))

    def circle(self, x, y, r, stroke=1, fill=0):
        self.o.append('<circle cx="%s" cy="%s" r="%s"%s/>' % (f(x), f(self.h - y), f(r), self._st(stroke, fill)))

    def ellipse(self, a, b, c, d, stroke=1, fill=0):
        self.o.append('<ellipse cx="%s" cy="%s" rx="%s" ry="%s"%s/>' % (f((a + c) / 2), f(self.h - (b + d) / 2), f((c - a) / 2), f((d - b) / 2), self._st(stroke, fill)))

    def arc(self, a, b, c, d, start=0, extent=90):
        cx, cy, rx, ry = (a + c) / 2, (b + d) / 2, (c - a) / 2, (d - b) / 2
        k = max(2, int(abs(extent) / 12) + 1)
        p = Path(self.h)
        for i in range(k + 1):
            t = math.radians(start + extent * i / k)
            (p.moveTo if i == 0 else p.lineTo)(cx + rx * math.cos(t), cy + ry * math.sin(t))
        self.drawPath(p, 1, 0)

    def _text(self, x, y, t, anchor):
        s = self.s
        x, y = x + s['tx'], self.h - (y + s['ty'])
        if s['rot'] % 360:   # the text point turns about the moved origin
            r = math.radians(s['rot']); ox, oy = s['tx'], self.h - s['ty']; dx, dy = x - ox, y - oy
            x, y = ox + dx * math.cos(r) + dy * math.sin(r), oy - dx * math.sin(r) + dy * math.cos(r)
        a = ' font-weight="700"' if 'Bold' in s['font'] else ''
        a += ' font-style="italic"' if 'Italic' in s['font'] else ''
        a += ' text-anchor="%s"' % anchor if anchor else ''
        a += ' transform="rotate(%s %s %s)"' % (f(-s['rot']), f(x), f(y)) if s['rot'] % 360 else ''
        self.o.append('<text x="%s" y="%s" font-size="%s" fill="%s"%s>%s</text>' % (f(x), f(y), f(s['size']), s['fill'], a, html.escape(str(t), quote=False)))

    def drawString(self, x, y, t): self._text(x, y, t, '')
    def drawCentredString(self, x, y, t): self._text(x, y, t, 'middle')
    def drawRightString(self, x, y, t): self._text(x, y, t, 'end')


def figure(spec, cap, no=''):
    fig = mn.Figure(spec)
    c = Svg(fig.width, fig.height)
    fig.canv = c
    fig.draw()
    alt = html.escape(re.sub(r'<[^>]+>', '', html.unescape(inline(cap))), quote=True)
    svg = '<svg viewBox="0 0 %s %s" role="img" aria-label="%s" font-family="Verdana,DejaVu Sans,sans-serif">%s</svg>' % (f(fig.width), f(fig.height), alt, ''.join(c.o[1:]))
    return '<figure>%s<figcaption>%s%s</figcaption></figure>' % (svg, no, inline(cap))


def inline(t):
    """as make_notes.inline, with HTML tags"""
    t = t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    t = re.sub(r'\\([\\*_`|])', lambda m: '\x00%d\x00' % ord(m.group(1)), t)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'(?<![^\s(])\*(?=\S)(.+?)(?<=\S)\*(?![^\s.,;:)])', r'<i>\1</i>', t)
    t = re.sub(r'_\{([^{}]+?)\}', r'<sub>\1</sub>', t)
    t = re.sub(r'\^\{([^{}]+?)\}', r'<sup>\1</sup>', t)
    t = re.sub('([A-Za-z])̄', r'<span class="ov">\1</span>', t.replace('ȳ', 'ȳ').replace('ā', 'ā'))
    return re.sub('\x00(\\d+)\x00', lambda m: chr(int(m.group(1))), t)


def formula(t):
    """A line that starts with $$: text with matrices, determinants and fractions in ⟦ ⟧ (see make_notes.MathRow)."""
    parts = []

    def block(m):
        body, up = m.groups()
        if body.startswith('frac '):
            h = '<span class="fr"><span>%s</span><span>%s</span></span>' % tuple(inline(x.strip()) for x in body[5:].split('//'))
        else:
            det, rows = body.startswith('det '), ''
            for row in body[4 * det:].split(';'):
                rows += '<tr>'
                for k, cell in enumerate(re.split(r'(&&?)', row)):
                    if k % 2 == 0:
                        rows += '<td%s>%s</td>' % (' class="l"' if k and bar else '', inline(cell.strip()))
                    bar = cell == '&&'
                rows += '</tr>'
            h = '<table class="mt%s"><tbody>%s</tbody></table>' % (' det' if det else '', rows)
        parts.append(h + ('<sup>%s</sup>' % inline(up) if up else ''))
        return '\x01%d\x01' % (len(parts) - 1)
    t = inline(re.sub(r'⟦(.*?)⟧(?:\^\{([^}]*)\})?', block, t.strip()))
    return '<div class="fx">%s</div>' % re.sub('\x01(\\d+)\x01', lambda m: parts[int(m.group(1))], t)


def table(rows):
    data = [mn.split_cells(re.sub(r'^\||(?<!\\)\|$', '', r.strip())) for r in rows if not re.match(r'^\|?\s*:?-{2,}', r.strip())]
    n = max(map(len, data))
    data = [r + [''] * (n - len(r)) for r in data]
    row = lambda r, t: '<tr>' + ''.join('<%s>%s</%s>' % (t, inline(c), t) for c in r) + '</tr>'
    return '<div class="tw"><table><thead>%s</thead><tbody>%s</tbody></table></div>' % (row(data[0], 'th'), ''.join(row(r, 'td') for r in data[1:]))


def pre(lines):
    return '<pre>%s</pre>' % html.escape('\n'.join(l.rstrip() for l in lines), quote=False)


def listing(lines):
    out, cur = [], None
    for kind, t in mn.gather_list(lines):
        tag = {'b': 'ul', 'n': 'ol', 't': None}[kind]
        if tag != cur:
            if cur:
                out.append('</%s>' % cur)
            if tag:
                out.append('<%s>' % tag)
            cur = tag
        out.append(('<li>%s</li>' if tag else '<p>%s</p>') % inline(t))
    return ''.join(out) + ('</%s>' % cur if cur else '')


def box(block):
    out, text, i = [], [], 0
    while i < len(block):
        s = block[i].strip()
        if s.startswith('|') and i + 1 < len(block) and re.match(r'^\|?\s*:?-{2,}', block[i + 1].strip()):
            out.append(listing(text)); text = []; rows = []
            while i < len(block) and block[i].strip().startswith('|'):
                rows.append(block[i]); i += 1
            out.append(table(rows)); continue
        if s.startswith('```'):
            out.append(listing(text)); text = []; code = []; i += 1
            while i < len(block) and not block[i].strip().startswith('```'):
                code.append(block[i]); i += 1
            i += 1
            out.append(pre(code)); continue
        if s.startswith('$$'):
            out += [listing(text), formula(s[2:])]; text = []; i += 1; continue
        text.append(block[i]); i += 1
    return ''.join(out) + listing(text)


def convert(text):
    """returns (html, sections); sections of a SIMP book: [{title, questions: [{id, topic, q}]}], of notes: [{id, title}]"""
    m = re.match(r'^---\n(.*?)\n---\n', text, re.S)
    meta = dict((k.strip(), v.strip()) for k, v in (l.split(':', 1) for l in m.group(1).splitlines() if ':' in l))
    lines = text[m.end():].splitlines()
    is_simp = meta.get('kind') == 'simp'
    out, secs, para, i, figs = [], [], [], 0, 0
    chapter = '' if is_simp or meta.get('kind') == 'lab' else meta['module'] + '.'

    def flush():
        if not para:
            return
        if is_simp and len(para) == 1 and re.match(r'^\*\*[^*=]{3,80}[^*=.]\*\*(?: \([^()=]+\))?:?$', para[0]):
            out.append('<h4>%s</h4>' % inline(para[0].replace('**', '').rstrip(':')))
        else:
            out.append('<p>%s</p>' % inline(' '.join(para)))
        para.clear()

    while i < len(lines):
        line = lines[i]
        st = line.strip()
        if is_simp and st.startswith('# '):
            flush(); secs.append({'title': st[2:], 'questions': []})
            out.append('<h2 id="module-%d">%s</h2>' % (len(secs), inline(st[2:])))
        elif is_simp and st.startswith('## '):
            flush(); topic, q = re.match(r'^## (.+?) :: (.+?)\s*\[\d+ marks\]$', st).groups()
            qs = secs[-1]['questions']; qid = 'm%d-q%d' % (len(secs), len(qs) + 1)
            qs.append({'id': qid, 'topic': inline(topic), 'q': inline(q)})
            out.append('<h3 id="%s" class="sq"><span class="no">Q%d</span><span><span class="topic">%s</span> %s</span></h3>' % (qid, len(qs), inline(topic), inline(q)))
            given = []
            while i + 1 < len(lines) and lines[i + 1].startswith('|'):
                given.append(lines[i + 1]); i += 1
            out += ([table(given)] if given else []) + ['<p class="ans">Answer</p>']
        elif st.startswith('# '):
            flush(); sid = 's%d' % (len(secs) + 1); secs.append({'id': sid, 'title': inline(st[2:])})
            out.append('<h2 id="%s">%s</h2>' % (sid, inline(st[2:])))
        elif st.startswith('## '):
            flush(); out.append('<h3>%s</h3>' % inline(st[3:]))
        elif st.startswith('### '):
            flush(); out.append('<h4>%s</h4>' % inline(st[4:]))
        elif st.startswith('```'):
            flush(); block = []; i += 1
            while i < len(lines) and not lines[i].strip().startswith('```'):
                block.append(lines[i]); i += 1
            out.append(pre(block))
        elif st.startswith('$$'):
            flush(); out.append(formula(st[2:]))
        elif st.startswith(':::'):
            flush(); head = st[3:].strip(); block = []; i += 1
            while i < len(lines) and lines[i].strip() != ':::':
                block.append(lines[i]); i += 1
            kind, _, title = head.partition(' ')
            if kind == 'fig':
                figs += 1
                out.append(figure(block, title, 'Figure %s%d ' % (chapter, figs)))
            else:
                out.append('<div class="bx %s">%s%s</div>' % ('tip' if kind == 'note' else kind, '<p class="bt">%s</p>' % inline(title) if title else '', box(block)))
        elif st.startswith('|'):
            flush(); rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                rows.append(lines[i]); i += 1
            out.append(table(rows)); continue
        elif st.startswith('- ') or re.match(r'^\d+\.\s', st):
            flush(); block = []
            while i < len(lines) and lines[i].strip() and (lines[i].strip().startswith('- ') or re.match(r'^\d+\.\s', lines[i].strip()) or lines[i].startswith('  ')):
                block.append(lines[i]); i += 1
            out.append(listing(block)); continue
        elif not st:
            flush()
        else:
            para.append(st)
        i += 1
    flush()
    return '\n'.join(out) + '\n', secs


def objective(code):
    """An MCQ book: every question with its options in the order of the PDF, the answer and the reason."""
    out = []
    for n, m in enumerate(mcq.load(code)[1], 1):
        out.append('<h2 id="module-%d">%s</h2>' % (n, inline(m['title']))); no = 0
        for it in m['items']:
            if 'topic' in it:
                out.append('<h3>%s</h3>' % inline(it['topic'])); continue
            no += 1
            out.append('<div class="mq"><p><b>%d.</b> %s%s</p><ol type="a">%s</ol><p class="an"><b>Answer: %s) %s.</b> %s</p></div>' % (
                no, inline(it['q']), ' <span class="rp">Repeated</span>' if len(it['asked']) > 1 else '', ''.join('<li>%s</li>' % inline(o) for o in it['options']),
                'abcd'[it['right']], inline(it['options'][it['right']].rstrip('.')), inline(it['why'])))
    return '\n'.join(out) + '\n'


def write(path, t):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(t)
    return len(t.encode())


def pages(pdf, secs):
    """Add to every question the page of the PDF where it starts: its "Qn" box with the topic next to it, after the list at the front."""
    plain = lambda t: re.sub(r'\W+', '', html.unescape(re.sub(r'<[^>]+>', '', t))).lower()
    texts = [p.get_text() for p in pymupdf.open(pdf)]
    first = next(i for i, t in enumerate(texts) if '\nAnswer\n' in t)
    found = iter([(m.group(1), plain(t[m.end():m.end() + 200]), i + 1) for i, t in enumerate(texts) if i >= first for m in re.finditer(r'^Q(\d+)$', t, re.M)])
    for q in (q for m in secs for q in m['questions']):
        n, topic = q['id'].split('-q')[1], plain(q['topic'])[:14]
        q['page'] = next((page for no, after, page in found if no == n and after.startswith(topic)), None)
        if not q['page']:
            raise SystemExit('%s: %s "%s" not found' % (os.path.basename(pdf), q['id'], q['topic']))


def points(block):
    """The list items of a block as HTML; text lines that follow an item belong to it, tables and code are left out."""
    out, skip = [], False
    for l in block.splitlines():
        t = l.strip()
        if t.startswith('```'):
            skip = not skip
        elif skip or not t or t[0] in '|:#' or t.startswith('$$'):
            continue
        elif re.match(r'^(- |\d+\.\s)', t):
            out.append(re.sub(r'^(- |\d+\.\s+)', '', t))
        elif out and l.startswith('  '):
            out[-1] += ' ' + t
        else:
            out.append(t)
    return [inline(t) for t in out]


def revision(code):
    """The "Quick Revision" section and the "Common mistakes" box of every module that is on the website."""
    mods = []
    for p in sorted(glob.glob(os.path.join(HERE, 'content', code, 'module-*.md'))):
        n = int(re.search(r'module-(\d+)', p).group(1))
        if not os.path.exists(os.path.join(SITE, 'public', 'assets', 'notes', code, '%s_Module_%d_Notes.pdf' % (code, n))):
            continue
        t = open(p, encoding='utf-8').read()
        a = re.search(r'(?ms)^# *(?:\d+\.\d+ )?Quick Revision[^\n]*\n(.*?)(?=^# |\Z)', t)
        b = re.search(r'(?ms)^:::\w+ Common [Mm]istakes[^\n]*\n(.*?)^:::\s*$', t)
        if a:
            mods.append({'num': n, 'points': points(a.group(1)), 'mistakes': points(b.group(1)) if b else []})
    if mods:
        write(os.path.join(OUT, code, 'revision.json'), json.dumps(mods, ensure_ascii=False, indent=1) + '\n')
        print(code, 'revision', [(len(m['points']), len(m['mistakes'])) for m in mods])


def main(codes, only_revision=False):
    for code in codes or sorted(os.listdir(os.path.join(HERE, 'content'))):
        revision(code)
        if only_revision:
            continue
        for p in sorted(glob.glob(os.path.join(SITE, 'public', 'assets', 'notes', code, '*.pdf'))):
            m = re.search(r'_(?:Module_(\d+)_Notes|(Lab)_Manual|(MCQ)_Questions|(SIMP)_Questions)\.pdf$', os.path.basename(p))
            if not m:
                continue
            name, page = ('module-%s' % m.group(1),) * 2 if m.group(1) else ('lab', 'lab-manual') if m.group(2) else ('mcq', 'mcq-questions') if m.group(3) else ('simp', 'simp-questions')
            src = os.path.join(HERE, 'content', code, name + '.md')
            if not os.path.exists(src):
                continue
            Svg.count = 0
            body, secs = (objective(code), None) if name == 'mcq' else convert(simp.expand(code) if name == 'simp' else open(src, encoding='utf-8').read())
            write(os.path.join(OUT, code, page + '.html'), body)
            if name == 'simp':
                pages(p, secs)
                write(os.path.join(OUT, code, 'simp.json'), json.dumps(secs, ensure_ascii=False, indent=1) + '\n')
                print(code, sum(len(x['questions']) for x in secs), 'questions')


if __name__ == '__main__':
    main([a for a in sys.argv[1:] if not a.startswith('--')], '--revision' in sys.argv)
