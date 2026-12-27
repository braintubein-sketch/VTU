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
        z = X(x); side = 9 if any(abs(x - s) < 1e-9 and k in ('pin', 'roller') for s, k in sup) else 3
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
