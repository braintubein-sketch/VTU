"""MCQ books for subjects whose VTU exam is multiple choice: content/<CODE>/mcq.md -> out/<CODE>_MCQ_Questions.pdf

mcq.md has the front matter of a SIMP book (with "book: MCQ Questions"), "# Module N: title", "## topic" and one question a line:
  Question :: right answer | wrong | wrong | wrong :: short reason [:: where it was asked before, letters of ASKED]
The right answer always comes first in the file; the options are mixed here, the same way every time
(numbers are put in order of size). load(code) gives the questions as they are printed.

Usage: python mcq.py CODE [CODE ...]
"""
import os
import random
import re
import sys

from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import CondPageBreak, KeepTogether, NextPageTemplate, PageBreak, Paragraph, Table, TableStyle
from reportlab.pdfbase.pdfmetrics import stringWidth

import make_notes as mn

HERE = os.path.dirname(os.path.abspath(__file__))
Q = ParagraphStyle('mq', parent=mn.S['q'], fontSize=9.2, leading=13, leftIndent=24, bulletIndent=0, spaceAfter=2,
                   bulletFontName='Sans-Bold', bulletFontSize=9.2, bulletColor=mn.NAVY)
O = ParagraphStyle('mo', parent=mn.S['small'], fontSize=8.8, leading=12, leftIndent=16, bulletIndent=0, bulletFontName='Sans-Bold', bulletFontSize=8.4)
A = ParagraphStyle('ma', parent=mn.S['small'], fontSize=8.3, leading=11.6)
ASKED = {}   # letter -> paper, from the front matter: "papers: A=VTU exam June/July 2024; B=..." (two letters or more on a question: repeated)
T = ParagraphStyle('mt', parent=mn.S['small'], fontSize=7.6, leading=10.5, leftIndent=24, spaceAfter=2, textColor=mn.H('#9a6700'))
GREEN, GREEN_BG = mn.H('#1d7a46'), mn.H('#ecf6ef')


def size(o):
    """The number an option starts with, when it is one (1,000 mg/L, SDG 4, pH 6.5 to 8.5)."""
    m = re.match(r'^(?:SDG )?(\d[\d,]*(?:\.\d+)?)', o)
    return float(m.group(1).replace(',', '')) if m else None


def load(code):
    text = open(os.path.join(HERE, 'content', code, 'mcq.md'), encoding='utf-8').read()
    head, body = re.match(r'^---\n(.*?)\n---\n(.*)$', text, re.S).groups()
    meta = {k.strip(): v.strip() for k, v in (l.split(':', 1) for l in head.splitlines())}
    ASKED.clear(); ASKED.update(p.strip().split('=', 1) for p in meta.get('papers', '').split(';') if '=' in p)
    rnd, mods, last = random.Random(code), [], []
    for l in body.splitlines():
        if l.startswith('# '):
            mods.append({'title': l[2:], 'items': []})
        elif l.startswith('## '):
            mods[-1]['items'].append({'topic': l[3:]})
        elif l.strip():
            (q, opts, why), asked = l.split(' :: ')[:3], ''.join(l.split(' :: ')[3:]); opts = opts.split(' | '); right = opts[0]
            nums = [size(o) for o in opts]
            if None not in nums and len(set(nums)) == 4 and len({re.sub(r'[\d,.]+', '', o) for o in opts}) == 1:
                opts.sort(key=size)
            else:                          # never the same letter four times in a row
                while True:
                    rnd.shuffle(opts)
                    if last[-3:] != [opts.index(right)] * 3:
                        break
            last.append(opts.index(right))
            mods[-1]['items'].append({'q': q, 'options': opts, 'right': opts.index(right), 'why': why, 'asked': asked})
    return meta, mods


def question(no, it):
    ps = [Paragraph(mn.inline(o), O, bulletText='abcd'[i] + ')') for i, o in enumerate(it['options'])]
    wide = max(stringWidth(re.sub(r'[_^]\{([^}]*)\}|\*', r'\1', o), 'Sans', O.fontSize) for o in it['options'])
    w = mn.CW - 24
    rows, cols = ([ps[:2], ps[2:]], [w / 2] * 2) if wide < w / 2 - 28 else ([[p] for p in ps], [w])
    opts = Table(rows, colWidths=cols, hAlign='RIGHT')
    opts.setStyle(TableStyle([('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 6), ('TOPPADDING', (0, 0), (-1, -1), 1),
                              ('BOTTOMPADDING', (0, 0), (-1, -1), 1), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
    ans = Table([[Paragraph('<font name="Sans-Bold" color="#1d7a46">Answer: %s) %s.</font> %s' % ('abcd'[it['right']], mn.inline(it['options'][it['right']].rstrip('.')), mn.inline(it['why'])), A)]],
                colWidths=[w], hAlign='RIGHT', spaceBefore=3, spaceAfter=9)
    ans.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), GREEN_BG), ('LINEBEFORE', (0, 0), (0, -1), 2.5, GREEN), ('LEFTPADDING', (0, 0), (-1, -1), 8),
                             ('RIGHTPADDING', (0, 0), (-1, -1), 6), ('TOPPADDING', (0, 0), (-1, -1), 3), ('BOTTOMPADDING', (0, 0), (-1, -1), 4)]))
    tag = [Paragraph(('<font name="Sans-Bold">Repeated:</font> ' if len(it['asked']) > 1 else 'Asked: ') + ', '.join(dict.fromkeys(ASKED[c] for c in it['asked'])), T)] if it['asked'] else []
    return KeepTogether([Paragraph(mn.inline(it['q']), Q, bulletText='%d.' % no), *tag, opts, ans])


def revision(mods):
    """The points that came in the papers, each with its answer in one line: repeated ones first."""
    asked = [it for m in mods for it in m['items'] if it.get('asked')]
    lists = [('Repeated in more than one paper', [it for it in asked if len(it['asked']) > 1]),
             ('Asked in a VTU exam', [it for it in asked if len(it['asked']) == 1 and 'exam' in ASKED[it['asked']]])]
    out = [PageBreak(), Paragraph('Quick revision: points asked before', mn.S['h1'])]; out[1].part = 'Quick revision'
    for title, its in lists:
        if its:
            t = Table([[Paragraph(mn.inline(it['q']), A), Paragraph('<font name="Sans-Bold" color="#1d7a46">%s</font>' % mn.inline(it['options'][it['right']]), A)] for it in its],
                      colWidths=[mn.CW * .58, mn.CW * .42])
            t.setStyle(TableStyle([('LINEBELOW', (0, 0), (-1, -1), .4, mn.H('#d9e0ea')), ('VALIGN', (0, 0), (-1, -1), 'TOP'), ('TOPPADDING', (0, 0), (-1, -1), 3),
                                   ('BOTTOMPADDING', (0, 0), (-1, -1), 3), ('LEFTPADDING', (0, 0), (-1, -1), 4), ('RIGHTPADDING', (0, 0), (-1, -1), 6)]))
            out += [CondPageBreak(120), Paragraph(title, ParagraphStyle('mr', parent=mn.S['h2'], keepWithNext=0)), t]
    return out if asked else []


def build(code):
    meta, mods = load(code)
    story = revision(mods)
    for m in mods:
        story.append(PageBreak()); h = Paragraph(mn.inline(m['title']), mn.S['h1']); h.part = m['title'].split(':')[0]; story.append(h); no = 0
        for it in m['items']:
            if 'topic' in it:
                story += [CondPageBreak(120), Paragraph(mn.inline(it['topic']), mn.S['h2'])]
            else:
                no += 1; story.append(question(no, it))
    P = mn.Paragraph
    cover = [P('About these questions', mn.S['label']), mn.bar_table([P(mn.inline(meta['syllabus']), mn.S['small'])], mn.NOTE_BG, mn.GOLD, pad=(8, 8)),
             P('Contents', mn.S['label']), mn.bar_table([P(mn.inline(m['title']), mn.S['bullet'], bulletText='•') for m in [*([{'title': 'Quick revision: points asked before'}] if story[1].part == 'Quick revision' else []), *mods]], mn.PANEL_BG, mn.NAVY, pad=(8, 8)),
             NextPageTemplate('body')]
    out = os.path.join(HERE, 'out', '%s_MCQ_Questions.pdf' % code)
    doc = mn.Doc(out, meta); doc.build(cover + story)
    return doc.page


if __name__ == '__main__':
    for c in sys.argv[1:]:
        print('%s: %d pages' % (c, build(c)))
