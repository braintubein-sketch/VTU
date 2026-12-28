"""Short form -> content/<CODE>/simp.md:  python simp_mk.py spec.txt [more.txt]

!CODE|Subject|Scheme          start of a book
=1|Module title               start of module 1
?Headline|Question?|marks     a question
1.2.1 [Sub-headline]          copies section 1.2.1 of the notes (module = first digit), under an optional sub-headline
1.2.1+ [Sub-headline]         the same with its sub-sections (###)
no 3 4 | drop Text | sub a => b | 2 ex 5 ... | 2 table | Row    directives of simp.py without the @
anything else                 kept as it is
"""
import re
import sys

INTRO = ('These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past '
         'VTU papers. Every answer is written in full, with %s. SIMP means "super important". It is a study guide, not a promise of what will be '
         'in the paper, so revise the complete notes too.')


def book(text):
    out, code = [], None
    for l in text.split('\n'):
        l = l.rstrip()
        if l.startswith('!'):
            code, subject, scheme, extra = (l[1:] + '|diagrams, tables and worked examples').split('|')[:4]
            out += ['---', 'code: ' + code, 'subject: ' + subject, 'scheme: ' + scheme, 'module: 0', 'kind: simp',
                    'title: Most important questions with full answers', 'syllabus: ' + INTRO % extra, '---', '']
        elif l.startswith('='):
            n, t = l[1:].split('|')
            out += ['# Module %s: %s' % (n, t), '']
        elif l.startswith('?'):
            h, q, m = l[1:].split('|')
            out += ['## %s :: %s [%s marks]' % (h, q, m), '']
        elif re.match(r'^(\d)\.\d+(\.\d+)?\+?( .+)?$', l):
            s, _, h = l.partition(' ')
            out += (['**%s**' % h, ''] if h else []) + ['@%s %s %s' % (s[0], 'all' if s.endswith('+') else 'sec', s.rstrip('+')), '']
        elif re.match(r'^no [\d ]+$', l):
            for n in l.split()[1:]:
                out += ['@no ' + n, '']
        elif re.match(r'^(drop|sub) |^(\w+/)?\d (ex|fig|table|from|sec|all) ', l):
            out += ['@' + l, '']
        elif l:
            out += [l, '']
    with open('content/%s/simp.md' % code, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out).rstrip() + '\n')
    return code


for name in sys.argv[1:]:
    for part in re.split(r'(?m)^(?=!)', open(name, encoding='utf-8').read()):
        if part.strip():
            print(book(part))
