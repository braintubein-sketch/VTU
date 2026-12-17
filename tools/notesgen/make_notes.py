#!/usr/bin/env python3
"""Braintube study-notes PDF generator.

Turns a module written in a small Markdown-like format (see README.md) into an
A4 PDF in the Braintube notes style: navy cover band, gold rule, watermark,
syllabus and contents boxes, navy/gold headings, tables, boxed diagrams,
Quick Revision and Important Questions panels.

    python make_notes.py content/BCS701/module-1.md  out/BCS701_Module_1_Notes.pdf
"""
import math
import os
import re
import sys

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.fonts import addMapping
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, CondPageBreak, Flowable, Frame, KeepTogether,
                                NextPageTemplate, PageBreak, PageTemplate, Paragraph, Spacer, Table,
                                TableStyle)

# ---------- fonts ----------
# Windows: Verdana + Consolas. Linux/macOS: DejaVu (apt-get install fonts-dejavu-core).
WIN_FONTS = os.path.join(os.environ.get('WINDIR', r'C:\Windows'), 'Fonts')
DEJAVU_DIRS = ['/usr/share/fonts/truetype/dejavu', '/usr/share/fonts/dejavu', '/usr/share/fonts/TTF',
               '/Library/Fonts', os.path.expanduser('~/Library/Fonts')]
FONT_FILES = {
    'Sans': ('verdana.ttf', 'DejaVuSans.ttf'), 'Sans-Bold': ('verdanab.ttf', 'DejaVuSans-Bold.ttf'),
    'Sans-Italic': ('verdanai.ttf', 'DejaVuSans-Oblique.ttf'),
    'Sans-BoldItalic': ('verdanaz.ttf', 'DejaVuSans-BoldOblique.ttf'),
    'Mono': ('consola.ttf', 'DejaVuSansMono.ttf'), 'Mono-Bold': ('consolab.ttf', 'DejaVuSansMono-Bold.ttf'),
}
for name, (win, dejavu) in FONT_FILES.items():
    paths = [os.path.join(WIN_FONTS, win)] + [os.path.join(d, dejavu) for d in DEJAVU_DIRS]
    path = next((p for p in paths if os.path.exists(p)), None)
    if not path:
        sys.exit('Font for %s not found. On Linux run: sudo apt-get install fonts-dejavu-core' % name)
    pdfmetrics.registerFont(TTFont(name, path))

# Verdana/Consolas lack some symbols (→, ∇, ∈, ⊂ ...): draw those characters with a symbol font.
_sym = next((p for p in [os.path.join(WIN_FONTS, 'seguisym.ttf')] + [os.path.join(d, 'DejaVuSans.ttf') for d in DEJAVU_DIRS]
             if os.path.exists(p)), None)
if _sym:
    pdfmetrics.registerFont(TTFont('Sym', _sym))
GLYPHS = {n: set(pdfmetrics.getFont(n).face.charToGlyph) for n in ('Sans', 'Mono')}
SYM_GLYPHS = set(pdfmetrics.getFont('Sym').face.charToGlyph) if _sym else set()
FIG_SUBST = str.maketrans({'→': '->', '←': '<-', '⇒': '=>', '⇔': '<=>', '∈': 'in', '∇': 'grad ', '⟨': '<', '⟩': '>'})


def fix_glyphs(text, base='Sans'):
    have = GLYPHS[base]
    return ''.join('<font name="Sym">%s</font>' % ch if ord(ch) > 127 and ord(ch) not in have and ord(ch) in SYM_GLYPHS
                   else ch for ch in text)
addMapping('Sans', 0, 0, 'Sans'); addMapping('Sans', 1, 0, 'Sans-Bold')
addMapping('Sans', 0, 1, 'Sans-Italic'); addMapping('Sans', 1, 1, 'Sans-BoldItalic')
addMapping('Mono', 0, 0, 'Mono'); addMapping('Mono', 1, 0, 'Mono-Bold')
addMapping('Mono', 0, 1, 'Mono'); addMapping('Mono', 1, 1, 'Mono-Bold')

# ---------- palette ----------
H = colors.HexColor
NAVY, GOLD, GREY, LINE, WM = H('#1f3a5f'), H('#c8901a'), H('#555555'), H('#b8c3d1'), H('#eef0f3')
INK = H('#1d1d1f')
FILLS = {'blue': H('#dbe6f4'), 'cream': H('#f2e2b5'), 'pink': H('#f6d8db'), 'green': H('#ddeddd'),
         'lav': H('#e6ddf2'), 'grey': H('#ededed'), 'white': colors.white}
CYCLE = ['blue', 'cream', 'pink', 'green', 'lav', 'grey']
PANEL_BG, NOTE_BG, CODE_BG, CODE_BAR, ROW_ALT = H('#edf4fb'), H('#fff6df'), H('#f0f2f6'), H('#89a0b8'), H('#f2f6f9')

PAGE_W, PAGE_H = A4
LM = RM = 51
CW = PAGE_W - LM - RM
BAND_H = 236

# ---------- text styles ----------
S = {
    'body': ParagraphStyle('body', fontName='Sans', fontSize=9, leading=14, alignment=TA_JUSTIFY, spaceAfter=6, textColor=INK),
    'h1': ParagraphStyle('h1', fontName='Sans-Bold', fontSize=14.5, leading=19, textColor=NAVY, spaceBefore=10, spaceAfter=6, keepWithNext=1),
    'h2': ParagraphStyle('h2', fontName='Sans-Bold', fontSize=11, leading=15, textColor=GOLD, spaceBefore=7, spaceAfter=3, keepWithNext=1),
    'h3': ParagraphStyle('h3', fontName='Sans-Bold', fontSize=9.4, leading=13, textColor=NAVY, spaceBefore=4, spaceAfter=2, keepWithNext=1),
    'bullet': ParagraphStyle('bullet', fontName='Sans', fontSize=8.8, leading=13.2, leftIndent=15, bulletIndent=4,
                             bulletFontName='Sans', bulletFontSize=7, spaceAfter=2.5, textColor=INK),
    'num': ParagraphStyle('num', fontName='Sans', fontSize=8.8, leading=13.2, leftIndent=18, bulletIndent=2,
                          bulletFontName='Sans', bulletFontSize=8.4, spaceAfter=2.5, textColor=INK),
    'cell': ParagraphStyle('cell', fontName='Sans', fontSize=7.7, leading=10.4, textColor=INK),
    'cellb': ParagraphStyle('cellb', fontName='Sans-Bold', fontSize=7.7, leading=10.4, textColor=INK),
    'head': ParagraphStyle('head', fontName='Sans-Bold', fontSize=7.9, leading=10.4, textColor=colors.white),
    'caption': ParagraphStyle('caption', fontName='Sans-Italic', fontSize=7.6, leading=10, textColor=GREY, alignment=TA_CENTER, spaceBefore=3, spaceAfter=9),
    'code': ParagraphStyle('code', fontName='Mono', fontSize=8, leading=10.4, textColor=INK),
    'label': ParagraphStyle('label', fontName='Sans-Bold', fontSize=9.2, leading=13, textColor=GOLD, spaceBefore=10, spaceAfter=5),
    'small': ParagraphStyle('small', fontName='Sans', fontSize=8.3, leading=12.4, textColor=INK),
    'notetitle': ParagraphStyle('notetitle', fontName='Sans-Bold', fontSize=8.8, leading=12.5, textColor=NAVY),
}


def inline(text):
    """Escape and apply **bold**, *italic*, `code`, ^{sup}, _{sub}."""
    t = text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    t = re.sub(r'`([^`]+)`', r'<font name="Mono">\1</font>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    # *italic* only when the opening star starts a word (so m_{e}* and ψ* stay literal stars)
    t = re.sub(r'(?<![^\s(])\*(?=\S)(.+?)(?<=\S)\*(?![^\s.,;:)])', r'<i>\1</i>', t)
    t = re.sub(r'_\{([^{}]+?)\}', r'<sub>\1</sub>', t)        # subscripts first, so e^{(E − E_{F})/kT} nests
    t = re.sub(r'\^\{([^{}]+?)\}', r'<super>\1</super>', t)
    return fix_glyphs(t)


# ---------- drawing helpers ----------
def wrap(text, font, size, width):
    out = []
    for part in text.split('\\n'):
        out += simpleSplit(part.strip(), font, size, width) or ['']
    return out


def text_block_height(title, body, w, tsize=8, bsize=6.9):
    tl = wrap(title, 'Sans-Bold', tsize, w - 10) if title else []
    bl = []
    for b in body:
        bl += wrap(b, 'Sans', bsize, w - 10)
    return tl, bl, len(tl) * (tsize + 2.4) + (4 if tl and bl else 0) + len(bl) * (bsize + 2.3)


def draw_box(c, x, y, w, h, fill, title='', body=(), tsize=8, bsize=6.9, radius=4, stroke=NAVY, title_color=NAVY):
    c.setFillColor(FILLS.get(fill, fill) if isinstance(fill, str) else fill)
    c.setStrokeColor(stroke); c.setLineWidth(0.8)
    c.roundRect(x, y, w, h, radius, fill=1, stroke=1)
    tl, bl, th = text_block_height(title, body, w, tsize, bsize)
    cy = y + h / 2 + th / 2
    c.setFillColor(title_color)
    for line in tl:
        cy -= tsize + 0.4
        c.setFont('Sans-Bold', tsize); c.drawCentredString(x + w / 2, cy, line); cy -= 2
    if tl and bl:
        cy -= 4
    c.setFillColor(INK)
    for line in bl:
        cy -= bsize + 0.3
        c.setFont('Sans', bsize); c.drawCentredString(x + w / 2, cy, line); cy -= 2


def arrow(c, x1, y1, x2, y2, color=NAVY, width=0.9, head=5, both=False, dash=None):
    c.setStrokeColor(color); c.setFillColor(color); c.setLineWidth(width)
    if dash:
        c.setDash(*dash)
    c.line(x1, y1, x2, y2)
    c.setDash()
    ang = math.atan2(y2 - y1, x2 - x1)

    def tip(x, y, a):
        p = c.beginPath(); p.moveTo(x, y)
        p.lineTo(x - head * math.cos(a - 0.4), y - head * math.sin(a - 0.4))
        p.lineTo(x - head * math.cos(a + 0.4), y - head * math.sin(a + 0.4)); p.close()
        c.drawPath(p, fill=1, stroke=0)
    tip(x2, y2, ang)
    if both:
        tip(x1, y1, ang + math.pi)


def split_cells(line):
    """Split on '|' but keep '\\|' as a literal bar (for kets like \\|0⟩ in tables and figures)."""
    return [p.strip().replace('\\|', '|') for p in re.split(r'(?<!\\)\|', line)]


def parse_item(line):
    """'Title | body; body2 | color' -> (title, [body...], color)"""
    parts = split_cells(line)
    title = parts[0]
    body = [b.strip() for b in parts[1].split(';')] if len(parts) > 1 and parts[1] else []
    color = parts[2] if len(parts) > 2 and parts[2] else None
    return title, body, color


class Figure(Flowable):
    PAD = 14

    def __init__(self, spec):
        super().__init__()
        self.kind, self.opts, self.items = 'cards', {}, []
        for raw in spec:
            line = raw.rstrip().translate(FIG_SUBST)   # canvas text can't switch fonts per character
            if not line.strip():
                continue
            m = re.match(r'^(type|cols|note|left|right|center|lanes|lefttitle|righttitle|labelw)\s*:\s*(.*)$', line.strip())
            if m:
                k, v = m.group(1), m.group(2)
                if k == 'type':
                    self.kind = v.strip()
                elif k == 'center':
                    self.opts.setdefault('center', []).append(parse_item(v))
                else:
                    self.opts[k] = v.strip()
            else:
                self.items.append(line.strip())
        self.width = CW
        self.height = self.PAD * 2 + self.content_height() + (16 if self.opts.get('note') else 0)

    # --- sizes ---
    def inner(self):
        return CW - 2 * self.PAD

    def grid_dims(self, n, cols, gap):
        w = (self.inner() - (cols - 1) * gap) / cols
        return w

    def content_height(self):
        k = self.kind
        if k in ('cards', 'flow', 'steps'):
            items = [parse_item(i) for i in self.items]
            n = len(items)
            if k == 'cards':
                cols = int(self.opts.get('cols', min(n, 4))); gap = 12
            elif k == 'flow':
                cols = n; gap = 22
            else:
                cols = int(self.opts.get('cols', 4)); gap = 22
            rows = math.ceil(n / cols)
            w = self.grid_dims(n, cols, gap)
            self._cell = (cols, gap, w)
            bh = max(38, max(text_block_height(('%d. ' % (i + 1) if k == 'steps' else '') + t, b, w)[2] for i, (t, b, _) in enumerate(items)) + 16)
            self._bh = bh
            rgap = 24 if k == 'steps' else 12
            self._rgap = rgap
            return rows * bh + (rows - 1) * rgap
        if k == 'layers':
            self._rows = []
            labw = float(self.opts.get('labelw', 105))
            total = 0
            for i in self.items:
                title, body, color = parse_item(i)
                area = self.inner() - labw - 8 - 16
                lines, cur = [[]], 0
                for chip in body:
                    cwid = pdfmetrics.stringWidth(chip, 'Sans', 7) + 14
                    if cur + cwid > area and lines[-1]:
                        lines.append([]); cur = 0
                    lines[-1].append((chip, cwid)); cur += cwid + 6
                rh = max(28, len(lines) * 18 + 10)
                self._rows.append((title, lines, color, rh))
                total += rh
            self._labw = labw
            return total + 5 * (len(self._rows) - 1)
        if k == 'hub':
            self._left = [s.strip() for s in self.opts.get('left', '').split(',') if s.strip()]
            self._right = [s.strip() for s in self.opts.get('right', '').split(',') if s.strip()]
            centers = self.opts.get('center', [])
            self._cw = 150
            ch = [max(34, text_block_height(t, b, self._cw)[2] + 14) for t, b, _ in centers]
            self._ch = ch
            side = max(len(self._left), len(self._right)) * 28 - 6
            top = 14 if (self.opts.get('lefttitle') or self.opts.get('righttitle')) else 0
            self._top = top
            return max(side, sum(ch) + 10 * (len(ch) - 1)) + top
        if k == 'seq':
            self._lanes = [parse_item(l) for l in self.opts.get('lanes', '').split(',')]
            return 30 + 12 + len(self.items) * 24 + 4
        raise ValueError('unknown figure type ' + k)

    def wrap(self, aw, ah):
        return self.width, self.height

    def draw(self):
        c = self.canv
        c.setStrokeColor(LINE); c.setLineWidth(0.6); c.setFillColor(colors.white)
        c.rect(0, 0, self.width, self.height, fill=1, stroke=1)
        x0, top = self.PAD, self.height - self.PAD
        k = self.kind
        if k in ('cards', 'flow', 'steps'):
            items = [parse_item(i) for i in self.items]
            cols, gap, w = self._cell
            bh, rgap = self._bh, self._rgap
            pos = []
            for i, (t, b, col) in enumerate(items):
                r, ci = divmod(i, cols)
                if k == 'steps' and r % 2 == 1:
                    ci = cols - 1 - ci
                x = x0 + ci * (w + gap)
                y = top - (r + 1) * bh - r * rgap
                pos.append((x, y))
                title = ('%d. ' % (i + 1) + t) if k == 'steps' else t
                draw_box(c, x, y, w, bh, col or CYCLE[i % len(CYCLE)] if k == 'cards' else (col or 'blue'), title, b)
            if k in ('flow', 'steps'):
                for i in range(len(pos) - 1):
                    (xa, ya), (xb, yb) = pos[i], pos[i + 1]
                    if abs(ya - yb) < 1:
                        if xb > xa:
                            arrow(c, xa + w + 2, ya + bh / 2, xb - 2, yb + bh / 2)
                        else:
                            arrow(c, xa - 2, ya + bh / 2, xb + w + 2, yb + bh / 2)
                    else:
                        arrow(c, xa + w / 2, ya - 2, xb + w / 2, yb + bh + 2)
        elif k == 'layers':
            y = top
            labw = self._labw
            for i, (title, lines, color, rh) in enumerate(self._rows):
                y -= rh
                fill = FILLS.get(color or CYCLE[i % len(CYCLE)])
                c.setFillColor(fill); c.setStrokeColor(NAVY); c.setLineWidth(0.8)
                c.roundRect(x0, y, self.inner(), rh, 4, fill=1, stroke=1)
                c.setFillColor(NAVY); c.setFont('Sans-Bold', 8)
                tl = wrap(title, 'Sans-Bold', 8, labw - 8)
                ty = y + rh / 2 + (len(tl) * 10) / 2 - 8
                for line in tl:
                    c.drawString(x0 + 9, ty, line); ty -= 10
                c.setStrokeColor(NAVY); c.setLineWidth(0.5)
                c.line(x0 + labw, y + 4, x0 + labw, y + rh - 4)
                cy = y + rh / 2 + (len(lines) * 18) / 2 - 15
                for ln in lines:
                    cx = x0 + labw + 10
                    for chip, cwid in ln:
                        c.setFillColor(colors.white); c.setStrokeColor(LINE); c.setLineWidth(0.6)
                        c.roundRect(cx, cy, cwid, 13, 3, fill=1, stroke=1)
                        c.setFillColor(INK); c.setFont('Sans', 7); c.drawCentredString(cx + cwid / 2, cy + 4, chip)
                        cx += cwid + 6
                    cy -= 18
                y -= 5
        elif k == 'hub':
            sw, bh = 118, 22
            ytop = top - self._top
            if self.opts.get('lefttitle'):
                c.setFont('Sans-Bold', 7.4); c.setFillColor(NAVY); c.drawCentredString(x0 + sw / 2, top - 8, self.opts['lefttitle'])
            if self.opts.get('righttitle'):
                c.setFont('Sans-Bold', 7.4); c.setFillColor(NAVY); c.drawCentredString(x0 + self.inner() - sw / 2, top - 8, self.opts['righttitle'])
            avail = self.height - 2 * self.PAD - self._top
            centers = self.opts.get('center', [])
            cx = x0 + (self.inner() - self._cw) / 2
            total = sum(self._ch) + 10 * (len(self._ch) - 1)
            cy = ytop - (avail - total) / 2
            cboxes = []
            for (t, b, col), h in zip(centers, self._ch):
                cy -= h
                draw_box(c, cx, cy, self._cw, h, col or 'cream', t, b)
                cboxes.append((cy, h))
                cy -= 10
            for j in range(len(cboxes) - 1):
                arrow(c, cx + self._cw / 2, cboxes[j][0] - 1, cx + self._cw / 2, cboxes[j + 1][0] + cboxes[j + 1][1] + 1, both=True, head=4)
            in_y = cboxes[0][0] + cboxes[0][1] / 2      # arrows from the left go into the first centre box
            out_y = cboxes[-1][0] + cboxes[-1][1] / 2   # arrows to the right leave from the last centre box

            def column(items, x, color):
                n = len(items)
                h = n * 28 - 6
                y = ytop - (avail - h) / 2
                ys = []
                for it in items:
                    y -= bh
                    t, b, col = parse_item(it)
                    draw_box(c, x, y, sw, bh, col or color, '', [t], bsize=6.9)
                    ys.append(y + bh / 2)
                    y -= 6
                return ys
            for yy in column(self._left, x0, 'blue'):
                arrow(c, x0 + sw + 1, yy, cx - 2, in_y, head=4)
            for yy in column(self._right, x0 + self.inner() - sw, 'pink'):
                arrow(c, cx + self._cw + 2, out_y, x0 + self.inner() - sw - 2, yy, head=4)
        elif k == 'seq':
            n = len(self._lanes)
            lw = min(130, (self.inner() - (n - 1) * 30) / n)
            span = self.inner() - lw
            xs = [x0 + (span * i / (n - 1) if n > 1 else span / 2) + lw / 2 for i in range(n)]
            names = [t for t, _, _ in self._lanes]
            for (t, b, col), x in zip(self._lanes, xs):
                draw_box(c, x - lw / 2, top - 30, lw, 30, col or 'blue', t, b)
                c.setStrokeColor(LINE); c.setLineWidth(0.8); c.setDash(3, 2)
                c.line(x, top - 31, x, self.PAD - 2); c.setDash()
            y = top - 30 - 12
            for m in self.items:
                mm = re.match(r'^(.+?)\s*(->|<->|-->)\s*(.+?)\s*:\s*(.*)$', m)
                if not mm:
                    continue
                a, op, b, label = mm.groups()
                xa, xb = xs[names.index(a.strip())], xs[names.index(b.strip())]
                y -= 24
                arrow(c, xa + (3 if xb > xa else -3), y, xb - (3 if xb > xa else -3), y, both=(op == '<->'), dash=(3, 2) if op == '-->' else None)
                c.setFillColor(INK); c.setFont('Sans', 6.9)
                c.drawCentredString((xa + xb) / 2, y + 4, label)
        if self.opts.get('note'):
            c.setFillColor(GREY); c.setFont('Sans', 6.6)
            c.drawCentredString(self.width / 2, 7, self.opts['note'])


# ---------- page decoration ----------
class Doc(BaseDocTemplate):
    def __init__(self, path, meta):
        super().__init__(path, pagesize=A4, leftMargin=LM, rightMargin=RM, topMargin=58, bottomMargin=60,
                         title='%s · %s - Module %s' % (meta['code'], meta['subject'], meta['module']),
                         author='Braintube', subject='VTU %s notes' % meta['code'], creator='Braintube notes')
        self.meta = meta
        cover = Frame(LM, 60, CW, PAGE_H - BAND_H - 8 - 22 - 60, id='cover', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
        body = Frame(LM, 60, CW, PAGE_H - 58 - 60, id='body', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
        self.addPageTemplates([PageTemplate('cover', [cover], onPage=self.cover_page),
                               PageTemplate('body', [body], onPage=self.body_page)])

    def watermark(self, c):
        c.saveState(); c.setFillColor(WM); c.setFont('Sans-Bold', 88)
        c.translate(PAGE_W / 2, PAGE_H / 2 - 20); c.rotate(55); c.drawCentredString(0, -30, 'BRAINTUBE'); c.restoreState()

    def cover_page(self, c, doc):
        m = self.meta
        self.watermark(c)
        c.saveState()
        c.setFillColor(NAVY); c.rect(0, PAGE_H - BAND_H, PAGE_W, BAND_H, fill=1, stroke=0)
        c.setFillColor(GOLD); c.rect(0, PAGE_H - BAND_H - 8, PAGE_W, 8, fill=1, stroke=0)
        c.setFillColor(colors.white); c.setFont('Sans-Bold', 9.5)
        c.drawString(LM, PAGE_H - 50, 'BRAINTUBE   ·   STUDY NOTES')
        c.setFillColor(H('#c9d4e3')); c.setFont('Sans', 7.8)
        c.drawString(LM, PAGE_H - 70, '%s · %s   ·   %s' % (m['code'], m['subject'], m.get('scheme', 'VTU 2022 Scheme')))
        c.setFillColor(colors.white); c.setFont('Sans-Bold', 30)
        c.drawString(LM, PAGE_H - 132, 'Module %s' % m['module'])
        c.setFont('Sans', 12.5)
        y = PAGE_H - 166
        for line in simpleSplit(m['title'], 'Sans', 12.5, 300):
            c.drawString(LM, y, line); y -= 19
        c.restoreState()

    def body_page(self, c, doc):
        m = self.meta
        self.watermark(c)
        c.saveState()
        c.setFont('Sans', 7.2); c.setFillColor(GREY)
        c.drawString(LM, PAGE_H - 34, '%s · %s' % (m['code'], m['subject']))
        c.drawRightString(PAGE_W - RM, PAGE_H - 34, 'Module %s' % m['module'])
        c.setStrokeColor(H('#d5dbe3')); c.setLineWidth(0.6)
        c.line(LM, PAGE_H - 42, PAGE_W - RM, PAGE_H - 42)
        c.line(LM, 46, PAGE_W - RM, 46)
        c.drawString(LM, 34, 'BRAINTUBE')
        c.drawRightString(PAGE_W - RM, 34, 'Page %d' % doc.page)
        c.restoreState()


# ---------- blocks ----------
def bar_table(rows, bg, bar, pad=(8, 8), left=12):
    t = Table([[r] for r in rows], colWidths=[CW])
    st = [('BACKGROUND', (0, 0), (-1, -1), bg), ('LINEBEFORE', (0, 0), (0, -1), 3, bar),
          ('LEFTPADDING', (0, 0), (-1, -1), left), ('RIGHTPADDING', (0, 0), (-1, -1), 10),
          ('TOPPADDING', (0, 0), (-1, -1), 1.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 1.5),
          ('TOPPADDING', (0, 0), (-1, 0), pad[0]), ('BOTTOMPADDING', (0, -1), (-1, -1), pad[1])]
    t.setStyle(TableStyle(st))
    return t


def make_table(rows):
    data = [split_cells(re.sub(r'^\||(?<!\\)\|$', '', r.strip())) for r in rows if not re.match(r'^\|?\s*:?-{2,}', r.strip())]
    ncol = max(len(r) for r in data)
    data = [r + [''] * (ncol - len(r)) for r in data]
    lens = [max(min(len(r[i]), 60) for r in data) + 6 for i in range(ncol)]
    tot = sum(lens)
    widths = [max(58, CW * l / tot) for l in lens]
    scale = CW / sum(widths)
    widths = [w * scale for w in widths]
    cells = []
    for ri, r in enumerate(data):
        row = []
        for ci, v in enumerate(r):
            if ri == 0:
                row.append(Paragraph(inline(v), S['head']))
            else:
                row.append(Paragraph(inline(v), S['cellb'] if (ci == 0 and v.startswith('**') is False and False) else S['cell']))
        cells.append(row)
    t = Table(cells, colWidths=widths, repeatRows=1, hAlign='LEFT')
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), NAVY), ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, ROW_ALT]),
        ('GRID', (0, 0), (-1, -1), 0.5, LINE), ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 5), ('RIGHTPADDING', (0, 0), (-1, -1), 5),
        ('TOPPADDING', (0, 0), (-1, -1), 3.4), ('BOTTOMPADDING', (0, 0), (-1, -1), 4)]))
    return t


def code_block(lines):
    rows = [Paragraph((inline_code(l) or '&nbsp;'), S['code']) for l in lines]
    return bar_table(rows, CODE_BG, CODE_BAR, pad=(7, 7), left=11)


def inline_code(l):
    t = l.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    # keep indentation and runs of spaces (aligned comments); single spaces stay breakable
    return fix_glyphs(re.sub(r'(^ +| {2,})', lambda m: '&nbsp;' * len(m.group()), t), 'Mono')


def list_items(lines):
    """Turn panel/list lines into Paragraphs (bullets, numbers, text)."""
    out, n = [], 0
    for kind, text in lines:
        if kind == 'b':
            out.append(Paragraph(inline(text), S['bullet'], bulletText='•'))
        elif kind == 'n':
            n += 1
            out.append(Paragraph(inline(text), S['num'], bulletText='%d.' % n))
        else:
            out.append(Paragraph(inline(text), S['small']))
    return out


def gather_list(lines):
    items = []
    for l in lines:
        s = l.rstrip()
        if not s.strip():
            continue
        if s.lstrip().startswith('- '):
            items.append(['b', s.lstrip()[2:].strip()])
        elif re.match(r'^\s*\d+\.\s', s):
            items.append(['n', re.sub(r'^\s*\d+\.\s+', '', s)])
        elif items and s.startswith('  '):
            items[-1][1] += ' ' + s.strip()
        else:
            items.append(['t', s.strip()])
    return items


def build(src, out):
    text = open(src, encoding='utf-8').read()
    meta = {}
    m = re.match(r'^---\n(.*?)\n---\n', text, re.S)
    if m:
        for line in m.group(1).splitlines():
            if ':' in line:
                k, v = line.split(':', 1); meta[k.strip()] = v.strip()
        text = text[m.end():]
    lines = text.splitlines()

    story, contents, fig_no, ex_no = [], [], 0, 0
    para, i = [], 0

    def flush():
        if para:
            story.append(Paragraph(inline(' '.join(para)), S['body'])); para.clear()

    while i < len(lines):
        line = lines[i]
        st = line.strip()
        if st.startswith('# '):
            flush(); contents.append(st[2:]); story.append(CondPageBreak(90)); story.append(Paragraph(inline(st[2:]), S['h1']))
        elif st.startswith('## '):
            flush(); story.append(CondPageBreak(60)); story.append(Paragraph(inline(st[3:]), S['h2']))
        elif st.startswith('### '):
            flush(); story.append(Paragraph(inline(st[4:]), S['h3']))
        elif st.startswith('```'):
            flush(); block = []; i += 1
            while i < len(lines) and not lines[i].strip().startswith('```'):
                block.append(lines[i].rstrip()); i += 1
            story.append(code_block(block)); story.append(Spacer(1, 8))
        elif st.startswith(':::'):
            flush(); head = st[3:].strip(); block = []; i += 1
            while i < len(lines) and lines[i].strip() != ':::':
                block.append(lines[i]); i += 1
            kind, _, title = head.partition(' ')
            if kind == 'fig':
                fig_no += 1
                cap = Paragraph('Figure %s.%d %s' % (meta['module'], fig_no, inline(title)), S['caption'])
                story.append(Spacer(1, 4)); story.append(KeepTogether([Figure(block), cap]))
            elif kind == 'panel':
                story.append(bar_table(list_items(gather_list(block)), PANEL_BG, NAVY)); story.append(Spacer(1, 8))
            elif kind == 'note':
                rows = ([Paragraph(inline(title), S['notetitle'])] if title else []) + list_items(gather_list(block))
                story.append(bar_table(rows, NOTE_BG, GOLD)); story.append(Spacer(1, 8))
        elif st.startswith('|'):
            flush(); rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                rows.append(lines[i]); i += 1
            story.append(make_table(rows)); story.append(Spacer(1, 9))
            continue
        elif st.startswith('- ') or re.match(r'^\d+\.\s', st):
            flush(); block = []
            while i < len(lines) and lines[i].strip() and (lines[i].strip().startswith('- ') or re.match(r'^\d+\.\s', lines[i].strip()) or lines[i].startswith('  ')):
                block.append(lines[i]); i += 1
            story += list_items(gather_list(block)); story.append(Spacer(1, 4))
            continue
        elif not st:
            flush()
        else:
            para.append(st)
        i += 1
    flush()

    cover = [Paragraph('Syllabus covered', S['label']),
             bar_table([Paragraph(inline(meta.get('syllabus', '')), S['small'])], NOTE_BG, GOLD, pad=(8, 8)),
             Paragraph('Contents', S['label']),
             bar_table([Paragraph(inline(c), S['bullet'], bulletText='•') for c in contents], PANEL_BG, NAVY, pad=(8, 8)),
             NextPageTemplate('body'), PageBreak()]
    doc = Doc(out, meta)
    doc.build(cover + story)
    return doc.page


if __name__ == '__main__':
    pages = build(sys.argv[1], sys.argv[2])
    print('%s -> %d pages' % (os.path.basename(sys.argv[2]), pages))
