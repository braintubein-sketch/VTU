#!/usr/bin/env python3
"""Draws one exam time-table image (PNG, 1080 px wide) per group from timetable.mjs.

    node tools/vtuwatch/timetable.mjs > groups.json
    python tools/vtuwatch/ttimage.py groups.json OUT_DIR

Needs reportlab and pymupdf. Uses Windows Verdana, falling back to DejaVu Sans on Linux.
"""
import io
import json
import os
import re
import sys

import pymupdf
from reportlab.lib import colors
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

H = colors.HexColor
NAVY, GOLD, GREY, LINE, INK = H('#1f3a5f'), H('#c8901a'), H('#5b6573'), H('#c9d2de'), H('#1d1d1f')
PANEL_BG, ROW_ALT, SOFT = H('#edf4fb'), H('#f4f7fa'), H('#cfd8e6')

FONT_DIRS = ['C:/Windows/Fonts', '/usr/share/fonts/truetype/dejavu']
for name, files in {'Sans': ('verdana.ttf', 'DejaVuSans.ttf'), 'Sans-Bold': ('verdanab.ttf', 'DejaVuSans-Bold.ttf'),
                    'Sans-Italic': ('verdanai.ttf', 'DejaVuSans-Oblique.ttf')}.items():
    path = next(os.path.join(d, f) for f in files for d in FONT_DIRS if os.path.exists(os.path.join(d, f)))
    pdfmetrics.registerFont(TTFont(name, path))

W, M = 540, 24                  # page width and side margin, in points (PNG is drawn at 2x)
DATE_W = 150                    # date & time column
SUB_X = M + DATE_W + 12
SUB_W = W - M - SUB_X - 10
ORD = {1: '1st', 2: '2nd', 3: '3rd'}


def item_lines(item):
    """Wrapped lines of one subject: code in bold, then the name."""
    code = item['code'] + '  '
    first_w = SUB_W - pdfmetrics.stringWidth(code, 'Sans-Bold', 10)
    words = simpleSplit(item['name'], 'Sans', 10, first_w)
    rest = simpleSplit(' '.join(words[1:]), 'Sans', 10, SUB_W) if len(words) > 1 else []
    return [(code, words[0] if words else '')] + [('', w) for w in rest]


def row_height(row):
    n = sum(len(item_lines(i)) for i in row['items'])
    h = n * 14 + (len(row['items']) - 1) * 3 + (13 if row['elective'] else 0)
    return max(h, 30) + 16


def draw(group, session):
    rows = group['rows']
    head_h, info_h, th_h, foot_h = 96, 58, 26, 62
    total = head_h + 3 + 14 + info_h + 12 + th_h + sum(row_height(r) for r in rows) + 16 + foot_h + 10
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=(W, total))
    y = total

    # header band
    c.setFillColor(NAVY); c.rect(0, y - head_h, W, head_h, stroke=0, fill=1)
    c.setFillColor(GOLD); c.setFont('Sans-Bold', 9); c.drawString(M, y - 24, 'B R A I N T U B E')
    c.setFillColor(colors.white); c.setFont('Sans-Bold', 22); c.drawString(M, y - 54, 'VTU EXAM TIME TABLE')
    c.setFillColor(SOFT); c.setFont('Sans', 10.5); c.drawString(M, y - 76, re.sub(r'\s+', ' ', session))
    y -= head_h
    c.setFillColor(GOLD); c.rect(0, y - 3, W, 3, stroke=0, fill=1)
    y -= 3 + 14

    # scheme, semester and branches
    c.setFillColor(PANEL_BG); c.roundRect(M, y - info_h, W - 2 * M, info_h, 8, stroke=0, fill=1)
    c.setFillColor(GOLD); c.rect(M, y - info_h, 4, info_h, stroke=0, fill=1)
    sem = group['sem']
    c.setFillColor(NAVY); c.setFont('Sans-Bold', 15)
    c.drawString(M + 16, y - 24, f"{ORD.get(sem, f'{sem}th')} Semester  ·  B.E. {group['scheme']} Scheme")
    c.setFillColor(INK); c.setFont('Sans', 11.5)
    c.drawString(M + 16, y - 44, '  ·  '.join(group['branches']))
    y -= info_h + 12

    # table header
    c.setFillColor(NAVY); c.rect(M, y - th_h, W - 2 * M, th_h, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont('Sans-Bold', 9.5)
    c.drawString(M + 10, y - 17, 'DATE & TIME'); c.drawString(SUB_X, y - 17, 'SUBJECT CODE & NAME')
    y -= th_h

    for k, row in enumerate(rows):
        rh = row_height(row)
        if k % 2:
            c.setFillColor(ROW_ALT); c.rect(M, y - rh, W - 2 * M, rh, stroke=0, fill=1)
        c.setStrokeColor(LINE); c.setLineWidth(0.6); c.line(M, y - rh, W - M, y - rh)
        c.setFillColor(INK); c.setFont('Sans-Bold', 11); c.drawString(M + 10, y - 20, row['day'])
        c.setFillColor(GREY); c.setFont('Sans', 9.5); c.drawString(M + 10, y - 35, row['time'])
        ty = y - 20
        for item in row['items']:
            for code, text in item_lines(item):
                if code:
                    c.setFillColor(NAVY); c.setFont('Sans-Bold', 10); c.drawString(SUB_X, ty, code)
                    x = SUB_X + pdfmetrics.stringWidth(code, 'Sans-Bold', 10)
                else:
                    x = SUB_X
                c.setFillColor(INK); c.setFont('Sans', 10); c.drawString(x, ty, text)
                ty -= 14
            ty -= 3
        if row['elective']:
            c.setFillColor(GOLD); c.setFont('Sans-Italic', 8.5)
            c.drawString(SUB_X, ty - 1, 'Elective: write the one you registered for')
        y -= rh

    # footer
    y -= 16
    c.setFillColor(GOLD); c.rect(M, y, W - 2 * M, 1.5, stroke=0, fill=1)
    c.setFillColor(GREY); c.setFont('Sans', 8.5)
    c.drawString(M, y - 16, 'As per the official VTU time table (vtu.ac.in). Check vtu.ac.in for any later changes.')
    c.setFillColor(NAVY); c.setFont('Sans-Bold', 10.5)
    c.drawString(M, y - 36, 'braintube.site')
    c.setFillColor(INK); c.setFont('Sans', 10)
    c.drawString(M + pdfmetrics.stringWidth('braintube.site', 'Sans-Bold', 10.5) + 8, y - 36,
                 '·  Free VTU notes, updates and SGPA calculator')
    c.showPage(); c.save()
    doc = pymupdf.open(stream=buf.getvalue(), filetype='pdf')
    return doc[0].get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)


def main(src, out_dir):
    data = json.load(open(src, encoding='utf-8'))
    os.makedirs(out_dir, exist_ok=True)
    manifest = []
    for g in data['groups']:
        name = re.sub(r'[\\/:*?"<>|]+', '-', f"{g['scheme']} Scheme Sem {g['sem']} - {', '.join(g['branches'])}.png")
        path = os.path.join(out_dir, name)
        draw(g, data['session']).save(path)
        manifest.append({'file': name, 'scheme': g['scheme'], 'sem': g['sem'], 'branches': g['branches'],
                         'first': g['rows'][0]['date'], 'last': g['rows'][-1]['date'], 'session': data['session']})
        print(path)
    # read by tools/wabot/bot.mjs to post each image a few days before its first exam
    with open(os.path.join(out_dir, 'manifest.json'), 'w', encoding='utf-8') as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
