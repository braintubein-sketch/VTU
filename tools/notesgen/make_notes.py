#!/usr/bin/env python3
"""VTU Star study-notes PDF generator.

Turns a module written in a small Markdown-like format (see README.md) into an
A4 PDF in the VTU Star notes style: navy cover band, gold rule, watermark,
syllabus and contents boxes, navy/gold headings, tables, boxed diagrams,
Quick Revision and Important Questions panels.

    python make_notes.py content/BCS701/module-1.md  out/BCS701_Module_1_Notes.pdf
"""
import math
import os
import re
import shlex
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


def fig_runs(label, font, size):
    """Parts of a figure label as (text, font, size, shift): _{..} and ^{..} are small, unknown symbols use the symbol font."""
    out = []
    for m in re.finditer(r'([_^])\{([^}]*)\}|(.[^_^]*)', label, re.S):
        s, z, dy = (m.group(3), size, 0) if m.group(3) else (m.group(2), size * .74, -size * .2 if m.group(1) == '_' else size * .36)
        for ch in s:
            f = 'Sym' if ord(ch) > 127 and ord(ch) not in GLYPHS['Sans'] and ord(ch) in SYM_GLYPHS else font
            if out and out[-1][1:] == (f, z, dy):
                out[-1] = (out[-1][0] + ch, f, z, dy)
            else:
                out.append((ch, f, z, dy))
    return out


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
    'q': ParagraphStyle('q', fontName='Sans-Bold', fontSize=9.6, leading=14, textColor=NAVY),
    'qhead': ParagraphStyle('qhead', fontName='Sans-Bold', fontSize=11.6, leading=16, textColor=H('#a8730c'), spaceAfter=1),
    'sub': ParagraphStyle('sub', fontName='Sans-Bold', fontSize=9.8, leading=13.5, textColor=NAVY, spaceBefore=5, spaceAfter=3, keepWithNext=1),
    'qside': ParagraphStyle('qside', fontName='Sans-Bold', fontSize=9.6, leading=14, textColor=colors.white, alignment=TA_CENTER),
    'ans': ParagraphStyle('ans', fontName='Sans-Bold', fontSize=9, leading=12, textColor=GOLD, spaceBefore=5, spaceAfter=3, keepWithNext=1),
    'notetitle': ParagraphStyle('notetitle', fontName='Sans-Bold', fontSize=8.8, leading=12.5, textColor=NAVY),
}


def inline(text):
    """Escape and apply **bold**, *italic*, `code`, ^{sup}, _{sub}."""
    t = text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    # backslash escapes \* \_ \\ \` \| print the literal character and keep it out of the markup below
    # (C operators such as * and identifiers such as INT_MAX would otherwise turn into italics/subscripts)
    t = re.sub(r'\\([\\*_`|])', lambda m: '\x00%d\x00' % ord(m.group(1)), t)
    t = re.sub(r'`([^`]+)`', r'<font name="Mono">\1</font>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    # *italic* only when the opening star starts a word (so m_{e}* and ψ* stay literal stars)
    t = re.sub(r'(?<![^\s(])\*(?=\S)(.+?)(?<=\S)\*(?![^\s.,;:)])', r'<i>\1</i>', t)
    t = re.sub(r'_\{([^{}]+?)\}', r'<sub>\1</sub>', t)        # subscripts first, so e^{(E − E_{F})/kT} nests
    t = re.sub(r'\^\{([^{}]+?)\}', r'<super>\1</super>', t)
    # x̄, ȳ (centroids, means): Verdana has no y-macron and a combining macron from the fallback font
    # lands off-centre, so draw the bar as an underline raised above the letter
    bar = r'<u offset="0.72*F" width="0.06*F">\1</u>'
    t = re.sub('([A-Za-z])̄', bar, t.replace('ȳ', 'ȳ').replace('ā', 'ā'))
    t = re.sub('\x00(\\d+)\x00', lambda m: chr(int(m.group(1))), t)   # restore backslash-escaped characters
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
            m = re.match(r'^(type|cols|note|left|right|center|lanes|lefttitle|righttitle|labelw|size|iso|maxh)\s*:\s*(.*)$', line.strip())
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
        if k == 'draw':
            w, h = (float(v) for v in self.opts.get('size', '100 50').split())
            s = self.inner() / w
            maxh = float(self.opts.get('maxh', 300))
            if h * s > maxh:
                s = maxh / h
            self._ds, self._dw = s, w * s
            return h * s
        raise ValueError('unknown figure type ' + k)

    # line styles for technical drawings (BIS-like): width, dash pattern, colour
    STY = {'thick': (1.3, None, INK), 'thin': (0.55, None, INK), 'hidden': (0.75, (3, 2), INK), 'dash': (0.75, (3, 2), INK),
           'center': (0.5, (8, 2, 1.5, 2), INK), 'cons': (0.4, None, H('#9aa3ad')), 'navy': (1.1, None, NAVY),
           'gold': (1.3, None, GOLD), 'red': (1.2, None, H('#c0392b')), 'blue': (1.1, None, H('#2f6db5'))}

    def draw_tech(self, c, x0):
        """Mini drawing language: coordinates in drawing units, y up. See README for commands."""
        s = self._ds
        ox = x0 + (self.inner() - self._dw) / 2
        oy = self.PAD + (16 if self.opts.get('note') else 0)
        iso = [float(v) for v in self.opts.get('iso', '0 0').split()]
        c30 = math.cos(math.pi / 6)

        def P(x, y):
            return ox + x * s, oy + y * s

        def I(x, y, z):   # isometric: x to the right-up, y to the left-up, z up
            return P(iso[0] + (x - y) * c30, iso[1] + (x + y) * 0.5 + z)

        for raw in self.items:
            toks = shlex.split(raw, posix=True)
            if not toks:
                continue
            cmd, args = toks[0], toks[1:]
            nums, words = [], []
            for a in args:
                try:
                    nums.append(float(a))
                except ValueError:
                    words.append(a)
            default = 'thin' if cmd in ('arrow', 'dim', 'hatch') else 'thick'
            style = next((w for w in words if w in self.STY), default)
            fill = next((w[5:] for w in words if w.startswith('fill=')), None)
            lw, dash, col = self.STY[style]
            c.saveState()
            c.setLineWidth(lw); c.setStrokeColor(col); c.setFillColor(col)
            c.setLineCap(1); c.setLineJoin(1)
            if dash:
                c.setDash(list(dash), 0)

            def path_of(pts, close):
                p = c.beginPath(); p.moveTo(*pts[0])
                for q in pts[1:]:
                    p.lineTo(*q)
                if close:
                    p.close()
                return p

            if cmd in ('line', 'pline', 'poly', 'iline', 'ipline', 'ipoly'):
                if cmd.startswith('i'):
                    pts = [I(*nums[i:i + 3]) for i in range(0, len(nums) - 2, 3)]
                else:
                    pts = [P(*nums[i:i + 2]) for i in range(0, len(nums) - 1, 2)]
                close = cmd in ('poly', 'ipoly')
                if fill:
                    c.setFillColor(FILLS.get(fill, colors.white))
                c.drawPath(path_of(pts, close), stroke=1, fill=1 if (fill and close) else 0)
            elif cmd == 'circle':
                cx, cy = P(nums[0], nums[1])
                if fill:
                    c.setFillColor(FILLS.get(fill, colors.white))
                c.circle(cx, cy, nums[2] * s, stroke=1, fill=1 if fill else 0)
            elif cmd == 'ellipse':
                cx, cy = P(nums[0], nums[1]); rx, ry = nums[2] * s, nums[3] * s
                c.ellipse(cx - rx, cy - ry, cx + rx, cy + ry, stroke=1, fill=0)
            elif cmd == 'arc':   # arc cx cy r start_deg end_deg (anticlockwise)
                cx, cy = P(nums[0], nums[1]); r = nums[2] * s
                c.arc(cx - r, cy - r, cx + r, cy + r, nums[3], nums[4] - nums[3])
            elif cmd == 'earc':   # earc cx cy rx ry start_deg end_deg: part of an ellipse
                cx, cy, rx, ry, a1, a2 = nums[:6]
                pts = [P(cx + rx * math.cos(math.radians(a1 + (a2 - a1) * i / 48)),
                         cy + ry * math.sin(math.radians(a1 + (a2 - a1) * i / 48))) for i in range(49)]
                c.drawPath(path_of(pts, False), stroke=1, fill=0)
            elif cmd == 'icircle':   # icircle cx cy cz r plane(xy|xz|yz) [start_deg end_deg]
                cx, cy, cz, r = nums[:4]
                a1, a2 = (nums[4], nums[5]) if len(nums) >= 6 else (0, 360)
                plane = next((w for w in words if w in ('xy', 'xz', 'yz')), 'xy')
                pts = []
                for i in range(73):
                    a = math.radians(a1 + (a2 - a1) * i / 72)
                    u, v = r * math.cos(a), r * math.sin(a)
                    pts.append(I(cx + u, cy + v, cz) if plane == 'xy' else I(cx + u, cy, cz + v) if plane == 'xz' else I(cx, cy + u, cz + v))
                c.drawPath(path_of(pts, (a2 - a1) >= 360), stroke=1, fill=0)
            elif cmd == 'dot':
                c.circle(*P(nums[0], nums[1]), 1.4, stroke=0, fill=1)
            elif cmd == 'arrow':
                (xa, ya), (xb, yb) = P(nums[0], nums[1]), P(nums[2], nums[3])
                c.setDash()
                arrow(c, xa, ya, xb, yb, color=col, width=lw, head=4)
            elif cmd == 'dim':   # dim x1 y1 x2 y2 "label": dimension line with arrows and a label above
                (xa, ya), (xb, yb) = P(nums[0], nums[1]), P(nums[2], nums[3])
                c.setDash()
                arrow(c, xa, ya, xb, yb, color=col, width=0.5, head=3.5, both=True)
                label = toks[5] if len(toks) > 5 else ''   # label by position (it may be a number like "20")
                ang = math.degrees(math.atan2(yb - ya, xb - xa))
                if ang > 90 or ang < -90:
                    ang += 180
                c.translate((xa + xb) / 2, (ya + yb) / 2); c.rotate(ang)
                c.setFillColor(INK); c.setFont('Sans', 6.4); c.drawCentredString(0, 2.2, label)
            elif cmd == 'hatch':   # hatch x1 y1 x2 y2 ...: section lines at 45° inside a polygon
                pts = [P(*nums[i:i + 2]) for i in range(0, len(nums) - 1, 2)]
                c.setDash()
                c.clipPath(path_of(pts, True), stroke=0, fill=0)
                xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
                x1, x2, y1, y2 = min(xs), max(xs), min(ys), max(ys)
                d = -(y2 - y1)
                while d < x2 - x1:
                    c.line(x1 + d, y1, x1 + d + (y2 - y1), y2)
                    d += 3.2
            elif cmd in ('text', 'itext'):   # text x y "label" [left|center|right] [size=N] [bold]
                n = 3 if cmd == 'itext' else 2
                tx, ty = I(*nums[:3]) if cmd == 'itext' else P(*nums[:2])
                label = toks[n + 1] if len(toks) > n + 1 else ''   # label by position (may be numeric)
                size = next((float(w[5:]) for w in words if w.startswith('size=')), 6.8)
                font = 'Sans-Bold' if 'bold' in words else 'Sans-Italic' if 'italic' in words else 'Sans'
                c.setFillColor(NAVY if style == 'navy' else INK); c.setFont(font, size)
                runs = fig_runs(label, font, size)
                run_w = sum(pdfmetrics.stringWidth(*run[:3]) for run in runs)
                tx -= run_w / 2 if 'center' in words else run_w if 'right' in words else 0
                for run in runs:
                    c.setFont(*run[1:3]); c.drawString(tx, ty + run[3], run[0]); tx += pdfmetrics.stringWidth(*run[:3])
            c.restoreState()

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
        elif k == 'draw':
            self.draw_tech(c, x0)
        if self.opts.get('note'):
            c.setFillColor(GREY); c.setFont('Sans', 6.6)
            c.drawCentredString(self.width / 2, 7, self.opts['note'])


# ---------- page decoration ----------
class Doc(BaseDocTemplate):
    def __init__(self, path, meta):
        super().__init__(path, pagesize=A4, leftMargin=LM, rightMargin=RM, topMargin=58, bottomMargin=60,
                         title='%s · %s - %s' % (meta['code'], meta['subject'], meta.get('book', 'SIMP Questions') + ' with Answers' if meta.get('kind') == 'simp' else 'Lab Manual' if meta.get('kind') == 'lab' else 'Module %s' % meta['module']),
                         author='VTU Star', subject='VTU %s notes' % meta['code'], creator='VTU Star notes')
        self.meta, self.simp, self.lab, self.part = meta, meta.get('kind') == 'simp', meta.get('kind') == 'lab', ''
        cover = Frame(LM, 60, CW, PAGE_H - BAND_H - 8 - 22 - 60, id='cover', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
        body = Frame(LM, 60, CW, PAGE_H - 58 - 60, id='body', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
        self.addPageTemplates([PageTemplate('cover', [cover], onPage=self.cover_page),
                               PageTemplate('body', [body], onPage=self.body_page, onPageEnd=self.body_end)])

    def afterFlowable(self, f):
        self.part = getattr(f, 'part', self.part)

    def body_end(self, c, doc):   # drawn last, when the module that starts on this page is known
        if self.simp or self.lab:
            c.saveState(); c.setFont('Sans', 7.2); c.setFillColor(GREY)
            c.drawRightString(PAGE_W - RM, PAGE_H - 34, self.part or ('Lab Manual' if self.lab else self.meta.get('book', 'SIMP Questions') + ' with Answers')); c.restoreState()

    def watermark(self, c):
        c.saveState(); c.setFillColor(WM); c.setFont('Sans-Bold', 88)
        c.translate(PAGE_W / 2, PAGE_H / 2 - 20); c.rotate(55); c.drawCentredString(0, -30, 'VTU STAR'); c.restoreState()

    def cover_page(self, c, doc):
        m = self.meta
        self.watermark(c)
        c.saveState()
        c.setFillColor(NAVY); c.rect(0, PAGE_H - BAND_H, PAGE_W, BAND_H, fill=1, stroke=0)
        c.setFillColor(GOLD); c.rect(0, PAGE_H - BAND_H - 8, PAGE_W, 8, fill=1, stroke=0)
        c.setFillColor(colors.white); c.setFont('Sans-Bold', 9.5)
        c.drawString(LM, PAGE_H - 50, 'VTU STAR   ·   ' + (m.get('band', 'IMPORTANT QUESTIONS') if self.simp else 'PRACTICAL' if self.lab else 'STUDY NOTES'))
        c.setFillColor(H('#c9d4e3')); c.setFont('Sans', 7.8)
        c.drawString(LM, PAGE_H - 70, '%s · %s   ·   %s' % (m['code'], m['subject'], m.get('scheme', 'VTU 2022 Scheme')))
        c.setFillColor(colors.white); c.setFont('Sans-Bold', 30)
        c.drawString(LM, PAGE_H - 132, m.get('book', 'SIMP Questions') if self.simp else 'Lab Manual' if self.lab else 'Module %s' % m['module'])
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
        if not self.simp and not self.lab:
            c.drawRightString(PAGE_W - RM, PAGE_H - 34, 'Module %s' % m['module'])
        c.setStrokeColor(H('#d5dbe3')); c.setLineWidth(0.6)
        c.line(LM, PAGE_H - 42, PAGE_W - RM, PAGE_H - 42)
        c.line(LM, 46, PAGE_W - RM, 46)
        c.drawString(LM, 34, 'VTU STAR')
        c.drawRightString(PAGE_W - RM, 34, 'Page %d' % doc.page)
        c.restoreState()


# ---------- blocks ----------
def bar_table(rows, bg, bar, pad=(8, 8), left=12):
    t = Table([[r] for r in rows], colWidths=[CW])
    st = [('BACKGROUND', (0, 0), (-1, -1), bg), ('LINEBEFORE', (0, 0), (0, -1), 3, bar),
          ('LEFTPADDING', (0, 0), (-1, -1), left), ('RIGHTPADDING', (0, 0), (-1, -1), 10),
          ('TOPPADDING', (0, 0), (-1, -1), 1.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 1.5),
          ('TOPPADDING', (0, 0), (-1, 0), pad[0]), ('BOTTOMPADDING', (0, -1), (-1, -1), pad[1])]
    for i, r in enumerate(rows):   # parts of one long program: no gap between them
        if getattr(r, 'join_prev', False):
            st += [('TOPPADDING', (0, i), (-1, i), 0), ('BOTTOMPADDING', (0, i - 1), (-1, i - 1), 0)]
    t.setStyle(TableStyle(st))
    return t


def height(f, width=None):
    return f.wrap(width or CW, 10000)[1]


def keep(story, high, limit):
    """Start a new page unless the next `high` points fit on this one, taking the headings and the short
    lead-in line directly above along, so that these are never left alone at the foot of a page."""
    after_heading = story and getattr(getattr(story[-1], 'style', None), 'name', '') in ('h1', 'h2', 'h3', 'ans', 'sub')
    # directly under a heading the whole block moves with that heading (keepWithNext), so count all of it
    if high >= limit and not (after_heading and high < 620):
        high = min(high, 110)
    k, lead = len(story), True
    while k:
        p = story[k - 1]
        if isinstance(p, CondPageBreak) and k > 1 and getattr(getattr(story[k - 2], 'style', None), 'name', '') in ('h1', 'h2'):
            k -= 1; continue
        if hasattr(p, 'question'):
            high += height(p); k -= 1; continue
        if not isinstance(p, Paragraph):
            break
        name = p.style.name
        if not (name in ('h1', 'h2', 'h3', 'ans', 'sub') or (lead and name == 'body' and height(p) < (75 if p.text.rstrip().endswith(':') else 45))):
            break
        high += height(p) + p.style.spaceBefore + p.style.spaceAfter; lead = False; k -= 1
    story.insert(k, CondPageBreak(high + 2))


def question_bar(no, topic, text):
    t = Table([[Paragraph(no, S['qside']), [Paragraph(inline(topic), S['qhead']), Paragraph(inline(text), S['q'])]]], colWidths=[38, CW - 38])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (0, 0), NAVY), ('BACKGROUND', (1, 0), (1, 0), PANEL_BG),
                           ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('LEFTPADDING', (0, 0), (-1, -1), 4), ('RIGHTPADDING', (0, 0), (-1, -1), 4),
                           ('LEFTPADDING', (1, 0), (1, 0), 9), ('RIGHTPADDING', (1, 0), (1, 0), 9),
                           ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 6)]))
    t.question, t.keepWithNext = no, 1
    return t


def longest_word(text, head=False):
    """Width in points of the longest unbreakable word of a table cell."""
    size, best = (S['head'] if head else S['cell']).fontSize, 0
    for part in re.split(r'(\*\*.+?\*\*|`[^`]+`)', text):
        font = 'Sans-Bold' if head or part.startswith('**') else 'Mono' if part.startswith('`') else 'Sans'
        for w in re.sub(r'[*`\\]|[_^](?=\{)|(?<=[_^])\{', '', part).replace('{', '').replace('}', '').split():
            best = max(best, pdfmetrics.stringWidth(w, font, size))
    return best


def make_table(rows, width=None, size=None):
    data = [split_cells(re.sub(r'^\||(?<!\\)\|$', '', r.strip())) for r in rows if not re.match(r'^\|?\s*:?-{2,}', r.strip())]
    ncol = max(len(r) for r in data)
    data = [r + [''] * (ncol - len(r)) for r in data]
    lens = [max(min(len(r[i]), 60) for r in data) + 6 for i in range(ncol)]
    tot = sum(lens)
    width = width or CW
    widths = [max(58, width * l / tot) for l in lens]
    scale = width / sum(widths)
    widths = [w * scale for w in widths]
    # a long word (0x00000018, a function name) must not be cut in two: widen its column
    # and take the space from the columns that have room to spare
    need = [max(longest_word(r[i], ri == 0) for ri, r in enumerate(data)) + 11 for i in range(ncol)]
    if sum(need) < width and any(w < n for w, n in zip(widths, need)):
        spare = sum(max(0, w - n) for w, n in zip(widths, need))
        short = sum(max(0, n - w) for w, n in zip(widths, need))
        widths = [n if w < n else w - (w - n) * short / spare for w, n in zip(widths, need)]
    cell = ParagraphStyle('cells', parent=S['cell'], fontSize=size, leading=size * 1.32) if size else S['cell']
    cells = []
    for ri, r in enumerate(data):
        row = []
        for ci, v in enumerate(r):
            if ri == 0:
                row.append(Paragraph(inline(v), S['head']))
            else:
                row.append(Paragraph(inline(v), cell))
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
    t = bar_table(rows, CODE_BG, CODE_BAR, pad=(7, 7), left=11)
    # if it has to split: never after one or two lines, nor between a >>> statement and its result
    n = len(lines); cuts = [('NOSPLIT', (0, 0), (0, min(3, n - 1))), ('NOSPLIT', (0, max(0, n - 4)), (0, n - 1))]
    at = [i for i, l in enumerate(lines) if l.startswith('>>> ')] + [n]
    cuts += [('NOSPLIT', (0, a), (0, b - 1)) for a, b in zip(at, at[1:]) if b - a > 1]
    t.setStyle(TableStyle(cuts))
    return t


def code_parts(lines):
    """A long program in a box may continue on the next page, but only at a blank line."""
    if len(lines) <= 22:
        return [lines]
    parts, cur = [], []
    for i, l in enumerate(lines):
        cur.append(l)
        if not l.strip() and len(cur) >= 8 and len(lines) - i > 6:
            parts.append(cur); cur = []
    return parts + [cur]


class MathRow(Flowable):
    """One displayed formula, from a line that starts with $$. It is text with **bold**, ^{sup} and _{sub} and with
    ⟦1 & 2; 3 & 4⟧ (matrix), ⟦det 1 & 2; 3 & 4⟧ (determinant), ⟦1 & 2 && 5; 3 & 4 && 6⟧ (line before the last column)
    and ⟦frac a + b // c⟧ (fraction). A formula that is too long goes on in a new line."""
    GAP, PITCH = 9, 12.6

    def __init__(self, text, size=9, indent=14):
        super().__init__()
        self.size, self.indent, self.style = size, indent, ParagraphStyle('math', spaceBefore=1, spaceAfter=5)
        self.spaceBefore, self.spaceAfter = 1, 5
        self.pieces, bold = [], False
        for part in re.split(r'(⟦.*?⟧(?:\^\{[^}]*\})?)', text.strip()):
            if part.startswith('⟦'):
                body, up = re.match(r'⟦(.*?)⟧(?:\^\{([^}]*)\})?$', part).groups()
                self.pieces.append(self.block(body, up or '', bold))
                continue
            for k, t in enumerate(part.split('**')):
                if k:
                    bold = not bold
                for w in re.findall(r' |(?:[_^]\{[^}]*\}|[^ ])+', t):
                    self.pieces.append(self.word(w, bold) if w != ' ' else None)

    def runs(self, t, bold, size=None):
        r = fig_runs(t, 'Sans-Bold' if bold else 'Sans', size or self.size)
        return r, sum(pdfmetrics.stringWidth(x, f, z) for x, f, z, _ in r)

    def word(self, w, bold):
        r, wide = self.runs(w, bold)
        return wide, self.size * .62, self.size * .5, lambda c, x: self.text(c, x, 0, r)

    def text(self, c, x, y, runs):
        for t, f, z, dy in runs:
            c.setFont(f, z); c.drawString(x, y - self.size * .35 + dy, t); x += pdfmetrics.stringWidth(t, f, z)

    def block(self, body, up, bold):
        z = self.size - .3
        if body.startswith('frac '):
            (a, wa), (b, wb) = (self.runs(t.strip(), bold, z) for t in body[5:].split('//'))
            w = max(wa, wb) + 4

            def frac(c, x):
                self.text(c, x + (w - wa) / 2, z * .78, a); self.text(c, x + (w - wb) / 2, -z * .82, b)
                c.setLineWidth(.7); c.line(x, 0, x + w, 0)
            return w, z * 1.45, z * 1.45, frac
        det = body.startswith('det ')
        rows, bars = [], set()
        for row in body[4 * det:].split(';'):
            cells = []
            for k, cell in enumerate(re.split(r'(&&?)', row)):
                if k % 2:
                    bars |= {len(cells)} if cell == '&&' else set()
                else:
                    cells.append(self.runs(cell.strip(), bold, z))
            rows.append(cells)
        cols = [max(r[k][1] for r in rows) for k in range(len(rows[0]))]
        w, h = sum(cols) + self.GAP * (len(cols) - 1) + 9, len(rows) * self.PITCH / 2 + .8
        u, uw = self.runs(up, bold, self.size * .74)

        def matrix(c, x):
            c.setLineWidth(.8)
            for side, d in ((x + 1, 2.6), (x + w - 1, -2.6)):
                c.line(side, -h, side, h)
                if not det:
                    c.line(side, h, side + d, h); c.line(side, -h, side + d, -h)
            for i, r in enumerate(rows):
                cx, cy = x + 4.5, (len(rows) - 1) * self.PITCH / 2 - i * self.PITCH
                for k, (run, wide) in enumerate(r):
                    self.text(c, cx + (cols[k] - wide) / 2, cy, run)
                    cx += cols[k] + self.GAP
            cx = x + 4.5
            for k in range(1, len(cols)):
                cx += cols[k - 1] + self.GAP
                if k in bars:
                    c.line(cx - self.GAP / 2, -h, cx - self.GAP / 2, h)
            if up:
                self.text(c, x + w + 1, h - 1, u)
        return w + (uw + 2 if up else 0), h + (3 if up else 0), h, matrix

    def wrap(self, avail, _):
        space = pdfmetrics.stringWidth(' ', 'Sans', self.size) * 1.15
        # words that touch each other stay together; the space before a word is lost at the start of a line
        groups, new = [], True
        for p in self.pieces:
            if p is None:
                new = True
            elif new:
                groups.append([p]); new = False
            else:
                groups[-1].append(p)
        self.rows, x = [], 0
        for g in groups:
            w = sum(p[0] for p in g)
            if not self.rows or x + w > avail - 6:
                x = self.indent * (1 if not self.rows else 2); self.rows.append([])
            for p in g:
                self.rows[-1].append((x, p)); x += p[0]
            x += space
        self.high = [(max(p[1] for _, p in r), max(p[2] for _, p in r)) for r in self.rows]
        self.width, self.height = avail, sum(a + b + 4 for a, b in self.high)
        return avail, self.height

    def draw(self):
        c, y = self.canv, self.height
        c.setFillColor(INK); c.setStrokeColor(INK)
        for r, (a, b) in zip(self.rows, self.high):
            y -= a + 2
            for x, p in r:
                c.saveState(); c.translate(0, y); p[3](c, x); c.restoreState()
            y -= b + 2


def inline_code(l):
    t = l.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    # keep indentation and runs of spaces (aligned comments); single spaces stay breakable
    return fix_glyphs(re.sub(r'(^ +| {2,})', lambda m: '&nbsp;' * len(m.group()), t), 'Mono')


def list_items(lines, start=1):
    """Turn panel/list lines into Paragraphs (bullets, numbers, text)."""
    out, n = [], start - 1
    for kind, text in lines:
        if kind == 'b':
            out.append(Paragraph(inline(text), S['bullet'], bulletText='•'))
        elif kind == 'n':
            n += 1
            out.append(Paragraph(inline(text), S['num'], bulletText='%d.' % n))
        else:
            out.append(Paragraph(inline(text), S['small']))
    return out


def box_rows(block):
    """Contents of a note or panel box: markdown tables (a header row followed by a |---| row)
    become real tables, ``` fences become code with its indentation kept; everything else
    becomes paragraphs and list items."""
    out, text, i = [], [], 0
    while i < len(block):
        s = block[i].strip()
        if s.startswith('|') and i + 1 < len(block) and re.match(r'^\|?\s*:?-{2,}', block[i + 1].strip()):
            out += list_items(gather_list(text)); text = []
            rows = []
            while i < len(block) and block[i].strip().startswith('|'):
                rows.append(block[i]); i += 1
            out.append(make_table(rows, CW - 26)); out.append(Spacer(1, 3))
            continue
        if s.startswith('$$'):
            out += list_items(gather_list(text)) + [MathRow(s[2:], 8.4, 6)]; text = []; i += 1
            continue
        if s.startswith('```'):
            lead = list_items(gather_list(text)); text = []; code = []; i += 1
            while i < len(block) and not block[i].strip().startswith('```'):
                code.append(block[i].rstrip()); i += 1
            i += 1
            parts = code_parts(code)
            for k, part in enumerate(parts):
                t = Table([[Paragraph(inline_code(l) or '&nbsp;', S['code'])] for l in part], colWidths=[CW - 26])
                t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), CODE_BG), ('LEFTPADDING', (0, 0), (-1, -1), 8),
                                       ('TOPPADDING', (0, 0), (-1, -1), 1.2), ('BOTTOMPADDING', (0, 0), (-1, -1), 1.2)]
                                      + ([('TOPPADDING', (0, 0), (-1, 0), 5)] if k == 0 else [])
                                      + ([('BOTTOMPADDING', (0, -1), (-1, -1), 5)] if k == len(parts) - 1 else [])))
                t.join_prev = k > 0
                if k == 0 and lead and height(lead[-1], CW - 26) < 40:   # "Output:" stays with its output
                    out += lead[:-1] + [[lead[-1], t]]
                else:
                    out += (lead if k == 0 else []) + [t]
            out.append(Spacer(1, 3))
            continue
        text.append(block[i]); i += 1
    out += list_items(gather_list(text))
    if out and isinstance(out[-1], Spacer):   # else this empty row can end up alone on the next page
        out.pop()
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


LEAD = ParagraphStyle('sub', parent=S['body'], keepWithNext=1)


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
    simp, asked = meta.get('kind') == 'simp', []   # asked: (module heading, [question])
    lab = meta.get('kind') == 'lab'                # one book: every experiment starts on a new page

    def flush():
        if para and simp and len(para) == 1 and re.match(r'^\*\*[^*=]{3,80}[^*=.]\*\*(?: \([^()=]+\))?:?$', para[0]):
            story.append(Paragraph(inline(para[0].replace('**', '').rstrip(':')), S['sub'])); para.clear()
        elif para:
            # a short bold line that stands alone ("Complete solution") is a small heading: it stays with the next lines
            lead = len(para) == 1 and re.match(r'^\*\*[^*=]{3,80}\*\*:?$', para[0])
            story.append(Paragraph(inline(' '.join(para)), LEAD if lead else S['body'])); para.clear()

    while i < len(lines):
        line = lines[i]
        st = line.strip()
        if simp and st.startswith('# '):          # a new module starts on a new page
            flush(); asked.append((st[2:], [])); story.append(PageBreak())
            h = Paragraph(inline(st[2:]), S['h1']); h.part = st[2:].split(':')[0]; story.append(h)
        elif simp and st.startswith('## '):       # ## Headline :: question text [7 marks]; the marks only guide the length of the answer
            flush(); topic, q = re.match(r'^## (.+?) :: (.+?)\s*\[\d+ marks\]$', st).groups()
            asked[-1][1].append('**%s:** %s' % (topic, q))
            bar = question_bar('Q%d' % len(asked[-1][1]), topic, q)
            given = []                            # a table on the very next line is the data of the question
            while i + 1 < len(lines) and lines[i + 1].startswith('|'):
                given.append(lines[i + 1]); i += 1
            data = [Spacer(1, 5), make_table(given)] if given else []
            for d in data:
                d.keepWithNext = 1
            story += [Spacer(1, 8), CondPageBreak(height(bar) + 75 + sum(height(d) for d in data)), bar] + data + [Paragraph('Answer', S['ans'])]
        elif st.startswith('# '):
            flush(); contents.append(st[2:]); exp = lab and st.startswith('# Experiment ')
            story.append(PageBreak() if exp else CondPageBreak(90)); h = Paragraph(inline(st[2:]), S['h1'])
            if lab:
                h.part = st[2:].split(':')[0]
            story.append(h)
        elif st.startswith('## '):
            flush()
            if story and getattr(getattr(story[-1], 'style', None), 'name', '') == 'h1':
                story[-2] = CondPageBreak(125)   # section heading, sub-heading and the first lines stay together
            else:
                story.append(CondPageBreak(60))
            story.append(Paragraph(inline(st[3:]), S['h2']))
        elif st.startswith('### '):
            flush(); story.append(Paragraph(inline(st[4:]), S['h3']))
        elif st.startswith('```'):
            flush(); block = []; i += 1
            while i < len(lines) and not lines[i].strip().startswith('```'):
                block.append(lines[i].rstrip()); i += 1
            cb = code_block(block); keep(story, height(cb), 250)
            story.append(cb); story.append(Spacer(1, 8))
        elif st.startswith('$$'):                 # a displayed formula with matrices or fractions
            flush(); row = MathRow(st[2:]); keep(story, height(row) + 6, 300); story.append(row)
        elif st.startswith(':::'):
            flush(); head = st[3:].strip(); block = []; i += 1
            while i < len(lines) and lines[i].strip() != ':::':
                block.append(lines[i]); i += 1
            kind, _, title = head.partition(' ')
            if kind == 'fig':
                fig_no += 1
                cap = Paragraph('Figure %s%d %s' % ('' if simp or lab else meta['module'] + '.', fig_no, inline(title)), S['caption'])
                fig = Figure(block); keep(story, height(fig) + height(cap) + 12, 400)
                story.append(Spacer(1, 4)); story.append(KeepTogether([fig, cap]))
            elif kind == 'panel':
                rows = box_rows(block); box = bar_table(rows, PANEL_BG, NAVY); high = height(box)
                # a small box stays whole; a longer one starts with at least its title and two more rows
                flat = [f for r in rows[:3] for f in (r if isinstance(r, list) else [r])]
                keep(story, high if high < 170 else sum(height(f, CW - 22) + 4 for f in flat) + 8, 420)
                story.append(box); story.append(Spacer(1, 8))
            elif kind == 'note':
                rows = box_rows(block)
                if title:   # title shares a cell with the first paragraph, so it is never left alone at the foot of a page
                    head = Paragraph(inline(title), S['notetitle'])
                    first = rows[0] if rows else []
                    rows = [[head] + (first if isinstance(first, list) else [first])] + rows[1:]
                box = bar_table(rows, NOTE_BG, GOLD)
                # start a box on a new page rather than leave its title and a line or two at the foot of this one
                flat = [r if isinstance(r, list) else [r] for r in rows[:2]]
                if any(isinstance(f, Table) for f in flat[0]):
                    flat = flat[:1]
                high = height(box)
                keep(story, high if high < 130 else sum(height(f, CW - 22) + 3 for r in flat for f in r) + 8, 420)
                story.append(box); story.append(Spacer(1, 8))
        elif st.startswith('|'):
            flush(); rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                rows.append(lines[i]); i += 1
            table = make_table(rows)
            keep(story, height(table), 160)   # a short table is not split across two pages
            story.append(table); story.append(Spacer(1, 9))
            continue
        elif st.startswith('- ') or re.match(r'^\d+\.\s', st):
            flush(); block = []
            while i < len(lines) and lines[i].strip() and (lines[i].strip().startswith('- ') or re.match(r'^\d+\.\s', lines[i].strip()) or lines[i].startswith('  ')):
                block.append(lines[i]); i += 1
            first = re.match(r'^\s*(\d+)\.\s', block[0])   # steps go on counting after a formula box
            items = list_items(gather_list(block), int(first.group(1)) if first else 1)
            keep(story, sum(height(f) + 4 for f in items[:2]), 1000)   # the lead-in line stays with its list
            story += items; story.append(Spacer(1, 4))
            continue
        elif not st:
            flush()
        else:
            para.append(st)
        i += 1
    flush()

    if simp:
        contents = [h for h, q in asked]
        glance = [Paragraph('All questions at a glance', S['h1'])]
        for h, qs in asked:
            t = make_table(['| No. | %s |' % h.replace('|', '\\|'), '|---|---|'] + ['| Q%d | %s |' % (n, q.replace('|', '\\|')) for n, q in enumerate(qs, 1)], size=7.1)
            t._argW[0:2] = [32, CW - 32]
            glance += [CondPageBreak(120), t, Spacer(1, 9)]
        story = glance + story
    cover = [Paragraph('About these questions' if simp else 'About this manual' if lab else 'Syllabus covered', S['label']),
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
