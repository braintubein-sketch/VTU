"""figs.py : writes `draw` figures (see make_notes.py) for beam problems: loaded beam, shear force and bending moment diagrams.

beam(L, sup, loads, V, M, ...) returns the text of a :::fig block.
  sup    [(x, 'pin'|'roller'|'fixl'|'fixr')]
  loads  [('P', x, label), ('U', x1, x2, label), ('T', x1, x2, h1, h2, label)  h from 0 to 1, ('C', x, label, 'cw'|'ccw')]
  V, M   [(x, value)], equal x twice = a jump.   vl, ml [(x, value, label, dx, dy, align)]
  names  [(x, 'A')]   dims [(x1, x2, label)]     marks [(x, label)] dashed line through both diagrams
"""
import math
X0, X1 = 78, 412


def n(v):
    return f'{v:.1f}'.rstrip('0').rstrip('.')


def beam(cap, L, sup, loads, V=None, M=None, names=(), dims=(), vl=(), ml=(), marks=(), unitv='kN', unitm='kN·m', hv=44, hm=48, defl=None):
    o = []
    X = lambda x: X0 + (X1 - X0) * x / L

    def rng(p):
        return (max([0] + [v for _, v in p]), min([0] + [v for _, v in p])) if p else (0, 0)
    # vertical layout, from the bottom up
    y = 12
    if M:
        mx, mn = rng(M); sm = hm / (mx - mn); mb = y + 8 - mn * sm; y = mb + mx * sm + 22
    if V:
        vx, vn = rng(V); sv = hv / (vx - vn); vb = y + 6 - vn * sv; y = vb + vx * sv + 20
    if defl:
        y += 16
    yd = y + 2 - (14 if defl else 0); yb = y + 32
    top = yb + (44 if any(l[0] != 'P' for l in loads) and any(l[0] == 'P' for l in loads) else 34)
    o += ['type: draw', f'size: 460 {n(top)}']
    a = o.append
    if V or M:
        lo = (mb if M else vb)
        for x in sorted({x for x, _ in names} | {x for x, *_ in sup}):
            a(f'line {n(X(x))} {n(yb - 16)} {n(X(x))} {n(lo)} cons')
    for x1, x2, *r in [(q[1], q[2], *q[3:]) for q in loads if q[0] == 'U']:
        p, q = X(x1), X(x2); a(f'poly {n(p)} {n(yb + 2)} {n(q)} {n(yb + 2)} {n(q)} {n(yb + 13)} {n(p)} {n(yb + 13)} thin fill=blue')
        k = max(2, round((q - p) / 15))
        for i in range(k + 1):
            z = p + (q - p) * i / k; a(f'arrow {n(z)} {n(yb + 13)} {n(z)} {n(yb + 2)} thin')
        a(f'text {n((p + q) / 2)} {n(yb + 17)} "{r[0]}" center size=7.2')
    for q in loads:
        if q[0] == 'T':
            _, x1, x2, h1, h2, lab = q; p, r = X(x1), X(x2); h = 24
            a(f'poly {n(p)} {n(yb + 2)} {n(r)} {n(yb + 2)} {n(r)} {n(yb + 2 + h * h2)} {n(p)} {n(yb + 2 + h * h1)} thin fill=blue')
            for i in range(1, 16):
                z = p + (r - p) * i / 16; hh = h * (h1 + (h2 - h1) * i / 16)
                if hh > 6:
                    a(f'arrow {n(z)} {n(yb + 2 + hh)} {n(z)} {n(yb + 2)} thin')
            e = r if h2 > h1 else p
            a(f'text {n(e + (5 if h2 > h1 else -5))} {n(yb + 18)} "{lab}" {"left" if h2 > h1 else "right"} size=7.2')
        if q[0] == 'P':
            x = X(q[1]); a(f'arrow {n(x)} {n(yb + 30)} {n(x)} {n(yb + 2)} red'); a(f'text {n(x)} {n(yb + 33)} "{q[2]}" center size=7.2')
        if q[0] == 'C':
            x = X(q[1]); a(f'arc {n(x)} {n(yb)} 11 20 250 red')
            a(f'arrow {n(x + 9)} {n(yb + 7)} {n(x + 11.5)} {n(yb - 1)} red' if q[3] == 'cw' else f'arrow {n(x - 5)} {n(yb - 9.5)} {n(x - 1)} {n(yb - 11)} red')
            a(f'text {n(x)} {n(yb + 15)} "{q[2]}" center size=7.2')
    a(f'line {n(X0)} {n(yb)} {n(X1)} {n(yb)} navy'); a(f'line {n(X0)} {n(yb + 1.4)} {n(X1)} {n(yb + 1.4)} navy')
    if defl:   # deflected shape, drawn downwards from the beam line
        k = 18 / max(abs(v) for _, v in defl)
        a('pline ' + ' '.join(f'{n(X(x))} {n(yb - abs(v) * k)}' for x, v in defl) + ' red')
    for x, k in sup:
        z = X(x)
        if k in ('pin', 'roller'):
            a(f'poly {n(z)} {n(yb)} {n(z - 6)} {n(yb - 9)} {n(z + 6)} {n(yb - 9)} thin fill=cream')
            if k == 'roller':
                a(f'circle {n(z - 3)} {n(yb - 11)} 1.8'); a(f'circle {n(z + 3)} {n(yb - 11)} 1.8')
        else:
            s = -1 if k == 'fixl' else 1
            a(f'line {n(z)} {n(yb - 14)} {n(z)} {n(yb + 15)}'); a(f'hatch {n(z)} {n(yb - 14)} {n(z + 7 * s)} {n(yb - 14)} {n(z + 7 * s)} {n(yb + 15)} {n(z)} {n(yb + 15)}')
    for x, t in names:
        z = X(x); side = 9 if any(abs(x - s) < 1e-9 and k in ('pin', 'roller') for s, k in sup) else -11 if any(abs(x - s) < 1e-9 and k == 'fixr' for s, k in sup) else 3
        a(f'text {n(z + side)} {n(yb - 10)} "{t}" left bold navy size=7.6')
    for x1, x2, t in dims:
        a(f'dim {n(X(x1))} {n(yd)} {n(X(x2))} {n(yd)} "{t}"')
    for p, b, s, f, nm, un, lab in ((V, vb if V else 0, sv if V else 0, 'blue', 'SFD', unitv, vl), (M, mb if M else 0, sm if M else 0, 'pink', 'BMD', unitm, ml)):
        if not p:
            continue
        pts = [(p[0][0], 0)] + list(p) + [(p[-1][0], 0)]
        a('poly ' + ' '.join(f'{n(X(x))} {n(b + v * s)}' for x, v in pts) + f' navy fill={f}')
        a(f'line {n(X0 - 6)} {n(b)} {n(X1 + 6)} {n(b)} thin')
        a(f'text 8 {n(b + 1)} "{nm}" bold navy size=7.6'); a(f'text 8 {n(b - 8)} "({un})" size=6.4')
        for x, v, t, dx, dy, al in lab:
            a(f'text {n(X(x) + dx)} {n(b + v * s + dy)} "{t}" {al} size=7')
        for x, v, sg in signs(p):
            a(f'text {n(X(x))} {n(b + v * s / 2 - 2.6)} "{sg}" center bold size=8')
    for x, t in marks:
        lo = mb if M else vb; hi = vb if V else mb
        a(f'line {n(X(x))} {n(lo)} {n(X(x))} {n(hi)} hidden')
    return f':::fig {cap}\n' + '\n'.join(o) + '\n:::'


def signs(p):
    """place one + or − in every part of a diagram that is big enough"""
    out, cur = [], []
    big = max(abs(v) for _, v in p); L = p[-1][0] - p[0][0]
    fine = []
    for (x1, v1), (x2, v2) in zip(p, p[1:]):
        for i in range(20):
            t = i / 20; fine.append((x1 + (x2 - x1) * t, v1 + (v2 - v1) * t))
    fine.append(p[-1])
    for x, v in fine:
        s = (v > 1e-9) - (v < -1e-9)
        if cur and s != cur[0][2]:
            out.append(cur); cur = []
        cur.append((x, v, s))
    out.append(cur); res = []
    for g in out:
        if g[0][2] and g[-1][0] - g[0][0] > 0.05 * L:
            m = max(abs(v) for _, v, _ in g)
            if m > 0.3 * big:
                area = sum((abs(v)) for _, v, _ in g); x = sum(x * abs(v) for x, v, _ in g) / area
                v = min(g, key=lambda q: abs(q[0] - x))[1]
                res.append((x, v, '+' if g[0][2] > 0 else '−'))
    return res


def curve(f, x1, x2, k=24):
    return [(x1 + (x2 - x1) * i / k, f(x1 + (x2 - x1) * i / k)) for i in range(k + 1)]


# ---- general drawing pieces: fig(caption, height, part, part, ...) puts lists of drawing lines into one figure ----

def fig(cap, H, *parts):
    """H is only a guide: the drawing is trimmed to its content"""
    ls = [l for p in parts for l in ([p] if isinstance(p, str) else p)]
    ys = []
    for l in ls:
        w = l.split('"')[0].split(); c = w[0]; v = []
        for q in w[1:]:
            try:
                v.append(float(q))
            except ValueError:
                break
        if c == 'circle' or c == 'arc':
            ys += [v[1] - v[2], v[1] + v[2]]
        elif c in ('ellipse', 'earc'):
            ys += [v[1] - v[3], v[1] + v[3]]
        elif c in ('text', 'dot'):
            ys += [v[1], v[1] + (6 if c == 'text' else 0)]
        else:
            ys += v[1::2]
    d = 7 - min(ys)
    for i, l in enumerate(ls):
        h, *rest = l.split('"'); w = h.split(); c = w[0]; k = 0; m = {'circle': 2, 'arc': 2, 'ellipse': 2, 'earc': 2, 'text': 2, 'dot': 2}.get(c, 10 ** 6)
        for j in range(1, len(w)):
            try:
                x = float(w[j])
            except ValueError:
                break
            if k % 2 and k < m:
                w[j] = f'{x + d:.1f}'.rstrip('0').rstrip('.')
            k += 1
        ls[i] = ' '.join(w) + (' "' + '"'.join(rest) if rest else '')
    return f':::fig {cap}\ntype: draw\nsize: 460 {n(max(ys) + d + 6)}\n' + '\n'.join(ls) + '\n:::'


def text(x, y, t, al='center', size=7.2, sty=''):
    return [f'text {n(x)} {n(y)} "{t}" {al} {sty} size={size}'.replace('  ', ' ')]


def lines(x, y, t, al='center', size=7.2, sty='', gap=8.6):
    """text of several lines ("\\n"), centred on y"""
    r = t.split('\n')
    return [text(x, y + (len(r) - 1) * gap / 2 - i * gap - size * .36, l, al, size, sty)[0] for i, l in enumerate(r)]


def box(x, y, w, h, t='', fill='blue', size=7.2, sty=''):
    """rectangle with its centre at x, y"""
    a, b, c, d = n(x - w / 2), n(x + w / 2), n(y - h / 2), n(y + h / 2)
    return [f'poly {a} {c} {b} {c} {b} {d} {a} {d} thin fill={fill}'] + (lines(x, y, t, size=size, sty=sty) if t else [])


def turb(x, y, w, h1, h2, t='', fill='pink', size=7.2):
    """turbine or compressor: left height h1, right height h2"""
    a, b = n(x - w / 2), n(x + w / 2)
    return [f'poly {a} {n(y - h1 / 2)} {b} {n(y - h2 / 2)} {b} {n(y + h2 / 2)} {a} {n(y + h1 / 2)} thin fill={fill}'] + (lines(x, y, t, size=size) if t else [])


def ball(x, y, r, t='', fill='white', size=7.2):
    return [f'circle {n(x)} {n(y)} {n(r)} fill={fill} thin'] + (lines(x, y, t, size=size) if t else [])


def pipe(*p, sty='navy', head=True):
    """broken line through the points, with an arrow head at its end"""
    o = [] if len(p) == 2 and head else ['pline ' + ' '.join(f'{n(x)} {n(y)}' for x, y in (p[:-1] if head else p)) + ' ' + sty]
    if head:
        o.append(f'arrow {n(p[-2][0])} {n(p[-2][1])} {n(p[-1][0])} {n(p[-1][1])} {sty}')
    return o


def panel(x0, y0, w, h, xr, yr, xl='', yl='', curves=(), pts=(), fills=(), labels=(), title='', dots=True, axes=True):
    """graph: xr, yr ranges of the data; curves [(points, style)]; pts [(x, y, label, dx, dy, align)] with a dot; labels the same without a dot"""
    X = lambda v: x0 + (v - xr[0]) / (xr[1] - xr[0]) * w
    Y = lambda v: y0 + (v - yr[0]) / (yr[1] - yr[0]) * h
    P = lambda q: ' '.join(f'{X(x):.1f} {Y(y):.1f}' for x, y in q)
    o = [f'poly {P(q)} thin fill={c}' for q, c in fills]
    if axes:
        o += [f'arrow {n(x0)} {n(y0)} {n(x0 + w + 8)} {n(y0)} navy', f'arrow {n(x0)} {n(y0)} {n(x0)} {n(y0 + h + 8)} navy']
    o += [f'pline {P(q)} {s}' for q, s in curves]
    for x, y, t, dx, dy, al in pts:
        o += ([f'dot {X(x):.1f} {Y(y):.1f}'] if dots else []) + text(X(x) + dx, Y(y) + dy - 2.6, t, al, 7.5, 'bold')
    for x, y, t, dx, dy, al in labels:
        o += text(X(x) + dx, Y(y) + dy - 2.6, t, al, 7)
    if xl:
        o += text(x0 + w + 6, y0 - 10, xl, 'right', 7.4)
    if yl:
        o += text(x0 + 5, y0 + h + 3, yl, 'left', 7.4)
    if title:
        o += text(x0 + w / 2, y0 - 21, title, 'center', 7.5, 'bold')
    return o


class Sk:
    """sketch of a frame, truss, arch or cable: Sk(x0, y0, scale, nodes) maps data coordinates (m) to the drawing"""
    def __init__(s, x0, y0, sc, nodes=None, sy=None):
        s.x0, s.y0, s.s, s.t, s.nd = x0, y0, sc, sy or sc, nodes or {}

    def p(s, q):
        x, y = s.nd[q] if isinstance(q, str) else q
        return s.x0 + x * s.s, s.y0 + y * s.t

    def mem(s, *ends, sty='navy', joints=False):
        o = []
        for i, j in ends:
            (a, b), (c, d) = s.p(i), s.p(j)
            o.append(f'line {n(a)} {n(b)} {n(c)} {n(d)} {sty}')
        if joints:
            for q in sorted({k for e in ends for k in e}):
                a, b = s.p(q)
                o.append(f'circle {n(a)} {n(b)} 2 fill=white thin')
        return o

    def crv(s, pts, sty='navy'):
        return ['pline ' + ' '.join(f'{n(a)} {n(b)}' for a, b in map(s.p, pts)) + ' ' + sty]

    def sup(s, q, k):
        x, y = s.p(q); o = []
        if k in ('pin', 'roller'):
            o.append(f'poly {n(x)} {n(y - 1.5)} {n(x - 6)} {n(y - 10.5)} {n(x + 6)} {n(y - 10.5)} thin fill=cream')
            if k == 'roller':
                o += [f'circle {n(x - 3)} {n(y - 12.5)} 1.8', f'circle {n(x + 3)} {n(y - 12.5)} 1.8']
        elif k == 'fix':
            o += [f'line {n(x - 12)} {n(y)} {n(x + 12)} {n(y)}', f'hatch {n(x - 12)} {n(y)} {n(x - 12)} {n(y - 7)} {n(x + 12)} {n(y - 7)} {n(x + 12)} {n(y)}']
        elif k in ('fixl', 'fixr', 'pinl', 'pinr'):
            d = -1 if k[-1] == 'l' else 1
            if k[:3] == 'pin':
                o.append(f'poly {n(x + 1.5 * d)} {n(y)} {n(x + 10 * d)} {n(y - 6)} {n(x + 10 * d)} {n(y + 6)} thin fill=cream'); x += 10 * d
            o += [f'line {n(x)} {n(y - 12)} {n(x)} {n(y + 12)}', f'hatch {n(x)} {n(y - 12)} {n(x + 7 * d)} {n(y - 12)} {n(x + 7 * d)} {n(y + 12)} {n(x)} {n(y + 12)}']
        return o

    def load(s, q, d, t='', L=24, sty='red', gap=2, size=7.2):
        """force acting at q in direction d (d, u, l, r); the arrow head touches the point"""
        x, y = s.p(q); u, v = {'d': (0, -1), 'u': (0, 1), 'l': (-1, 0), 'r': (1, 0)}[d]
        x1, y1, x2, y2 = x - u * (L + gap), y - v * (L + gap), x - u * gap, y - v * gap
        o = [f'arrow {n(x1)} {n(y1)} {n(x2)} {n(y2)} {sty}']
        if t:
            o += {'d': text(x1, y1 + 3, t, 'center', size), 'u': text(x1, y1 - 9, t, 'center', size), 'l': text(x1 + 3, y1 - 2.6, t, 'left', size), 'r': text(x1 - 3, y1 - 2.6, t, 'right', size)}[d]
        return o

    def udl(s, a, b, t='', h=11, up=2, size=7.2):
        (x1, y1), (x2, y2) = s.p(a), s.p(b); y = max(y1, y2) + up
        o = [f'poly {n(x1)} {n(y)} {n(x2)} {n(y)} {n(x2)} {n(y + h)} {n(x1)} {n(y + h)} thin fill=blue']
        k = max(2, round((x2 - x1) / 14))
        o += [f'arrow {n(x1 + (x2 - x1) * i / k)} {n(y + h)} {n(x1 + (x2 - x1) * i / k)} {n(y)} thin' for i in range(k + 1)]
        return o + (text((x1 + x2) / 2, y + h + 4, t, 'center', size) if t else [])

    def lab(s, q, t, dx=0, dy=0, al='center', size=7.4, sty='bold'):
        x, y = s.p(q)
        return text(x + dx, y + dy - 2.6, t, al, size, sty)

    def on(s, i, j, t, d=8, f=.5, size=7, sty='', al='center'):
        """text beside member i-j at the fraction f, d to the left of the direction i to j"""
        (a, b), (c, e) = s.p(i), s.p(j); L = math.hypot(c - a, e - b)
        return text(a + (c - a) * f - (e - b) / L * d, b + (e - b) * f + (c - a) / L * d - 2.6, t, al, size, sty)

    def dim(s, a, b, t):
        (x1, y1), (x2, y2) = s.p(a), s.p(b)
        return [f'dim {n(x1)} {n(y1)} {n(x2)} {n(y2)} "{t}"']

    def bmd(s, i, j, pts, k, fill='pink'):
        """bending moment diagram on the tension side: pts [(x, sagging M)] measured from i, k drawing units per unit of M"""
        (a, b), (c, e) = s.p(i), s.p(j); L = math.hypot(c - a, e - b); u, v = (c - a) / L, (e - b) / L; l = pts[-1][0]
        q = [(a, b)] + [(a + u * L * x / l + v * m * k, b + v * L * x / l - u * m * k) for x, m in pts] + [(c, e)]
        return ['poly ' + ' '.join(f'{n(x)} {n(y)}' for x, y in q) + f' thin fill={fill}']


# ---- electric circuits: every element is drawn along the line from (x1, y1) to (x2, y2); a label at +d stands to the left of that direction ----

def _al(x1, y1, x2, y2):
    L = math.hypot(x2 - x1, y2 - y1); u, v = (x2 - x1) / L, (y2 - y1) / L
    return L, (lambda a, b: (x1 + u * a - v * b, y1 + v * a + u * b))


def _pl(pts, sty=''):
    return ['pline ' + ' '.join(f'{n(x)} {n(y)}' for x, y in pts) + ' ' + sty]


def _lab(P, L, t, d, size=7.2):
    x, y = P(L / 2, d); h = abs(P(0, 1)[0] - P(0, 0)[0]) > .7   # element is vertical: text beside it
    return text(x, y - 2.6, t, ('left' if x > P(L / 2, 0)[0] else 'right') if h else 'center', size) if t else []


def wire(*p, sty=''):
    return _pl(p, sty)


def res(x1, y1, x2, y2, t='', d=10, w=22, h=4, fill='cream', var=False):
    L, P = _al(x1, y1, x2, y2); a, b = (L - w) / 2, (L + w) / 2
    o = _pl([P(0, 0), P(a, 0)]) + _pl([P(b, 0), P(L, 0)]) + ['poly ' + ' '.join(f'{n(x)} {n(y)}' for x, y in (P(a, -h), P(b, -h), P(b, h), P(a, h))) + f' thin fill={fill}']
    if var:
        (p, q), (r, s) = P(a + 2, -h - 5), P(b - 2, h + 6); o.append(f'arrow {n(p)} {n(q)} {n(r)} {n(s)} thin')
    return o + _lab(P, L, t, d)


def coil(x1, y1, x2, y2, t='', d=10, w=28, k=4, side=1, sty=''):
    L, P = _al(x1, y1, x2, y2); a, r = (L - w) / 2, w / k / 2
    q = [P(0, 0), P(a, 0)] + [P(a + r * (2 * i + 1) - r * math.cos(math.pi * j / 6), side * 1.25 * r * math.sin(math.pi * j / 6)) for i in range(k) for j in range(7)] + [P(L, 0)]
    return _pl(q, sty) + _lab(P, L, t, d)


def cap(x1, y1, x2, y2, t='', d=12, g=4, h=8):
    L, P = _al(x1, y1, x2, y2); a, b = (L - g) / 2, (L + g) / 2
    return _pl([P(0, 0), P(a, 0)]) + _pl([P(b, 0), P(L, 0)]) + _pl([P(a, -h), P(a, h)], 'thick') + _pl([P(b, -h), P(b, h)], 'thick') + _lab(P, L, t, d)


def switch(x1, y1, x2, y2, t='', d=12, w=18, closed=False):
    L, P = _al(x1, y1, x2, y2); a, b = (L - w) / 2, (L + w) / 2; o = _pl([P(0, 0), P(a, 0)]) + _pl([P(b, 0), P(L, 0)]) + _pl([P(a, 0), P(b - 1, 0 if closed else 8)], 'thick')
    for q in (P(a, 0), P(b, 0)):
        o.append(f'circle {n(q[0])} {n(q[1])} 1.6 fill=white')
    return o + _lab(P, L, t, d)


def term(x, y, t='', al='right', dx=5):
    return [f'circle {n(x)} {n(y)} 2 fill=white'] + (text(x + (-dx if al == 'right' else dx if al == 'left' else 0), y - 2.6 + (8 if al == 'center' else 0), t, al) if t else [])


def mach(x, y, t='M', r=13, br='v', fill='blue', size=7.6):
    """rotating machine: a circle with its brushes (v: above and below, h: left and right)"""
    o = []
    if br:
        o += [f'poly {n(x + a * (r + 1.5) - 3)} {n(y + b * (r + 1.5) - 3)} {n(x + a * (r + 1.5) + 3)} {n(y + b * (r + 1.5) - 3)} {n(x + a * (r + 1.5) + 3)} {n(y + b * (r + 1.5) + 3)} {n(x + a * (r + 1.5) - 3)} {n(y + b * (r + 1.5) + 3)} thin fill=grey' for a, b in (((0, 1), (0, -1)) if br == 'v' else ((1, 0), (-1, 0)))]
    return o + [f'circle {n(x)} {n(y)} {n(r)} fill={fill}'] + lines(x, y, t, size=size, sty='bold')


def meter(x, y, t, r=8):
    return [f'circle {n(x)} {n(y)} {n(r)} fill=white'] + lines(x, y, t, size=7, sty='bold')


def dots(*p):
    return [f'dot {n(x)} {n(y)}' for x, y in p]


def phas(x0, y0, L, ang, t='', sty='navy', off=7, x1=None, y1=None, size=7.4, f=1, side=0):
    """phasor of length L at ang degrees from x0, y0; the label stands beyond its head, or beside it at the fraction f with side = +1 or -1"""
    a = math.radians(ang); x, y = x0 + L * math.cos(a), y0 + L * math.sin(a); o = [f'arrow {n(x0)} {n(y0)} {n(x)} {n(y)} {sty}']
    if t:
        if side:
            tx, ty = x0 + L * f * math.cos(a) - side * off * math.sin(a), y0 + L * f * math.sin(a) + side * off * math.cos(a)
        else:
            tx, ty = x + off * math.cos(a), y + off * math.sin(a)
        c = math.cos(a) if not side else -side * math.sin(a)
        o += text(tx, ty - 2.6, t, 'left' if c > .4 else 'right' if c < -.4 else 'center', size, 'bold')
    return o


def power(cap, st, ls, H=100, w=70):
    """power flow diagram: st the boxes from input to output, ls the losses that leave between them"""
    k = len(st); g = (440 - w) / (k - 1); o = []
    for i, t in enumerate(st):
        x = 10 + w / 2 + g * i; o += box(x, 70, w, 34, t, 'blue' if 0 < i < k - 1 else 'cream', 6.8)
        if i < k - 1:
            o += [f'arrow {n(x + w / 2)} 70 {n(x + g - w / 2)} 70 navy', f'arrow {n(x + g / 2)} 70 {n(x + g / 2)} 34 red'] + lines(x + g / 2, 22, ls[i], size=6.8)
    return fig(cap, H, o)
