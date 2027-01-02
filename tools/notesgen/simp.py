"""SIMP (super important) question books: content/<CODE>/simp.md -> out/<CODE>_SIMP_Questions.pdf

simp.md has front matter (code, subject, scheme, title, syllabus), then "# Module N: title" and
"## Headline :: question text [7 marks]" followed by the answer. The marks are not printed (nor is the
number of questions): they only tell report() how long the answer should be. A line that is bold from end to end
becomes a sub-headline of the answer. A table on the line right after the heading is data of the question. A line starting with @ copies checked text from
the module notes, so that an answer never differs from the notes:

  @2 sec 2.1.3             body of section 2.1.3 of module-2.md (up to the next heading)
  @2 ex 5 skip 1           worked example 5 without its first line (the question)
  @2 ex 5 skip 1 take 3    ... only the next three lines
  @2 fig The sense         the figure whose caption starts with these words
  @2 table | Feature | No  the table with a row that starts like this
  @2 from Text .. Other    from the line that starts with "Text" to the line that starts with "Other"
  @5 func dfs bfs         the C functions dfs and bfs of the programs, in one code box
                           (push@3.6 = the function push of section 3.6)
  @5 prog dfs             the complete program in which the function dfs stands, with its output
  @lab all 9.2             the same for a lab manual (content/<CODE>/lab.md)
  @q BMATEC301 4.1         a whole question (heading and answer) of another subject's simp.md

Changes to the copied text of the question they stand in (worked examples are numbered again in every question):

  @no 10                   leave out worked example 10
  @4 all 4.2.3             section 4.2.3 with its sub-sections (their headings become bold lines)
  @drop Text               leave out the paragraph, list item, table or box that starts with "Text"
  @nocode Text             leave out the program whose heading line starts with "Text", with that heading
  @noprog -                leave out the complete programs (with main) and their outputs
  @sub old => new          replace words

Usage: python simp.py CODE [CODE ...]
"""
import os
import re
import sys

import make_notes

HERE = os.path.dirname(os.path.abspath(__file__))


class Notes:
    def __init__(self, code, mod):
        self.name = '%s module %s' % (code, mod)
        with open(os.path.join(HERE, 'content', code, 'lab.md' if mod == 'lab' else 'module-%s.md' % mod), encoding='utf-8') as f:
            self.lines = f.read().split('\n')

    def find(self, start, what, at=0):
        for i in range(at, len(self.lines)):
            if self.lines[i].strip().startswith(start):
                return i
        raise SystemExit('%s: no %s starting %r' % (self.name, what, start))

    def block(self, i):
        j = i + 1
        while self.lines[j].strip() != ':::':
            j += 1
        return self.lines[i:j + 1]

    def sec(self, no):
        i = next((k for k, l in enumerate(self.lines) if re.match(r'^#+ %s(\s|$)' % re.escape(no), l)), None)
        if i is None:
            raise SystemExit('%s: no section %s' % (self.name, no))
        j, code = i + 1, False
        while j < len(self.lines) and (code or not re.match(r'^#+ ', self.lines[j])):
            code ^= self.lines[j].startswith('```')
            j += 1
        return self.lines[i + 1:j]

    def whole(self, no):
        """A section with its sub-sections; their headings become bold lines."""
        i = next((k for k, l in enumerate(self.lines) if re.match(r'^#+ %s(\s|$)' % re.escape(no), l)), None)
        if i is None:
            raise SystemExit('%s: no section %s' % (self.name, no))
        level = len(self.lines[i]) - len(self.lines[i].lstrip('#'))
        out, code = [], False
        for l in self.lines[i + 1:]:
            h = None if code else re.match(r'^(#+) (?:\d+(?:\.\d+)* )?(.+)$', l)
            if h and len(h.group(1)) <= level:
                break
            code ^= l.startswith('```')
            out.append('**%s**' % h.group(2) if h else l)
        return out

    def ex(self, no, skip=0, take=None):
        i = next((k for k, l in enumerate(self.lines) if re.match(r'^:::note Example %s\b' % no, l)), None)
        if i is None:
            raise SystemExit('%s: no example %s' % (self.name, no))
        out = []
        body = self.block(i)[1:-1][skip:]
        body = body[:take] if take else body
        body = ['$$ ' + b if re.match(r'^\|.*[^|]$', b.strip()) else b for b in body]   # |A| = ... is a formula, not a table
        code = False
        for k, l in enumerate(body):       # every line of a worked example is a step of its own
            code ^= l.startswith('```')
            out.append(l)
            nxt = body[k + 1] if k + 1 < len(body) else ''
            if not code and not (l.startswith(('|', '- ')) and nxt.startswith(('|', '- '))):
                out.append('')
        return out

    def func(self, name):
        """A C function of a program: from its first line to the closing bracket."""
        name, _, sec = name.partition('@')
        first = next(k for k, l in enumerate(self.lines) if re.match(r'^#+ %s ' % re.escape(sec), l)) if sec else 0
        for i, l in enumerate(self.lines):
            if i >= first and re.match(r'^[A-Za-z][\w *]*\b%s\(' % re.escape(name), l) and not l.endswith(';'):
                j = i
                while not (self.lines[j].startswith('}') or j == i and l.endswith('}')):
                    j += 1
                return self.lines[i:j + 1]
        raise SystemExit('%s: no function %s' % (self.name, name))

    def prog(self, name):
        i = self.lines.index(self.func(name)[0])
        while not self.lines[i].startswith('```'):
            i -= 1
        j = i + 1
        while not self.lines[j].startswith('```'):
            j += 1
        k = next((k for k in range(j + 1, j + 4) if self.lines[k] == '**Output**'), None)
        if k:                                   # the output is the next code box
            j = next(x for x in range(k, len(self.lines)) if self.lines[x].startswith('```'))
            j = next(x for x in range(j + 1, len(self.lines)) if self.lines[x].startswith('```'))
        return self.lines[i:j + 1]

    def table(self, start):
        i = self.find(start, 'table')
        while self.lines[i - 1].startswith('|'):
            i -= 1
        j = i
        while self.lines[j].startswith('|'):
            j += 1
        return self.lines[i:j]


def question(code, no):
    """Question 4.1 = the first question of module 4 of another book, with its answer."""
    mod, q = map(int, no.split('.'))
    part = re.split(r'(?m)^(?=# )', expand(code))[mod]
    return re.split(r'(?m)^(?=## )', part)[q].strip().split('\n')


def expand(code):
    cache, out = {}, []
    for line in open(os.path.join(HERE, 'content', code, 'simp.md'), encoding='utf-8').read().split('\n'):
        m = re.match(r'^@q (\w+) (\d\.\d+)$', line)
        if m:
            out += [''] + question(*m.groups()) + ['']
            continue
        if re.match(r'^@(no|drop|nocode|noprog|sub) ', line):
            out.append(line)
            continue
        m = re.match(r'^@(\w+/)?(\d|lab) (sec|all|ex|fig|table|from|func|prog) (.+)$', line)
        if not m:
            if line.startswith('@'):
                raise SystemExit('bad directive: ' + line)
            out.append(line)
            continue
        other, mod, what, arg = m.groups()
        src = (other or code + '/')[:-1]
        n = cache.setdefault((src, mod), None) or Notes(src, mod)
        cache[(src, mod)] = n
        if what == 'sec':
            got = n.sec(arg.strip())
        elif what == 'all':
            got = n.whole(arg.strip())
        elif what == 'ex':
            a = re.match(r'^(\w+)(?: skip (\d+))?(?: take (\d+))?$', arg.strip())
            got = n.ex(a.group(1), int(a.group(2) or 0), int(a.group(3)) if a.group(3) else None)
        elif what == 'fig':
            got = n.block(n.find(':::fig ' + arg.strip(), 'figure'))
        elif what == 'table':
            got = n.table(arg.strip())
        elif what == 'prog':
            got = n.prog(arg.strip())
        elif what == 'func':
            got = ['```'] + '\n\n'.join('\n'.join(n.func(f)) for f in arg.split()).split('\n') + ['```']
        else:
            a, b = (x.strip() for x in arg.split(' .. '))
            i = n.find(a, 'text')
            got = n.lines[i:n.find(b, 'text', i + 1 if a == b else i) + 1]
        out += [''] + got + ['']
    parts = re.split(r'(?m)^(?=#{1,2} )', '\n'.join(out))
    return re.sub(r'\n{3,}', '\n\n', ''.join(tidy(p) for p in parts))


def tidy(q):
    """Apply the @no, @drop and @sub lines of one question and number its worked examples from 1."""
    todo = re.findall(r'(?m)^@(no|drop|nocode|noprog|sub) (.+)$', q)
    q = re.sub(r'(?m)^@(no|drop|nocode|noprog|sub) .+\n?', '', q)
    for what, arg in todo:
        arg, old = arg.strip(), q
        if what == 'no':
            q = re.sub(r'(?ms)^:::note Example %s\b.*?^:::$\n?' % arg, '', q, count=1)
        elif what == 'noprog':
            q = re.sub(r'(?ms)^```\w*\n(?:(?!^```).)*?^int main\(.*?^```\n+(?:\*\*Output\*\*\n+```.*?^```\n*)?', '', q)
        elif what == 'nocode':
            q = re.sub(r'(?ms)^(\*\*)?%s[^\n]*\n+```.*?^```[^\n]*\n+(For the data [^\n]*\n+)?(\*\*Output:?\*\*:?[^\n]*\n+```.*?^```[^\n]*\n+)?' % re.escape(arg), '', q, count=1)
        elif what == 'drop':
            i = q.find('\n' + arg)
            if i >= 0:
                rest = q[i + 1:]
                if rest.startswith(':::'):
                    k = re.search(r'(?m)^:::$', rest).end()
                elif re.match(r'- |\d+\. ', rest):
                    k = (rest + '\n').index('\n')
                else:
                    k = re.search(r'\n(?=\n|:::$)', rest + '\n\n', re.M).start()
                    if rest[k:].startswith('\n:::'):   # last lines of a box: keep its end
                        k += 1
                q = q[:i + 1] + rest[k:].lstrip('\n' if not re.match(r'- |\d+\. ', rest) else '')
        else:
            a, b = (arg + ' ').split(' => ')
            q = q.replace(a.strip(), b.strip())
        if q == old:
            raise SystemExit('nothing to change for @%s %s in %s' % (what, arg, q[:70]))
    q = re.sub(r'\b([Ii]n|of) Figure \d\.\d+', r'\1 the figure below', q)   # the figures of the book have other numbers
    nos = re.findall(r'(?m)^:::note Example (\d+)\b', q)
    new = {o: str(i + 1) for i, o in enumerate(nos)}
    q = re.sub(r'\bExample (\d+)\b', lambda m: ('Example ' + new[m.group(1)] if len(nos) > 1 else 'Example') if m.group(1) in new else m.group(0), q)
    return q


def report(code, text):
    """Words per mark for every answer, and references that make sense only inside the notes."""
    mod = q = 0
    counts = {}
    for part in re.split(r'(?m)^(?=#{1,2} )', text)[1:]:
        head, body = part.split('\n', 1)
        if head.startswith('# '):
            mod, q = mod + 1, 0
            continue
        q += 1
        marks = int(re.search(r'\[(\d+) marks\]$', head.strip()).group(1))
        figs = len(re.findall(r'(?m)^:::fig', body))
        plain = re.sub(r'(?ms)^:::fig.*?^:::$', ' ', body)
        words = len(re.findall(r'\S*\w\S*', plain))
        counts.setdefault(mod, []).append('Q%d %dm %dw%s' % (q, marks, words, ' +%dfig' % figs if figs else ''))
        if words + 60 * figs < 18 * marks or words > 75 * marks:
            print('  M%d Q%d: %d words for %d marks' % (mod, q, words, marks))
        for r in re.findall(r'.{0,40}(?:(?<!:::note )\bExamples? \d+|\bFigures? \d|\bSections? \d|\bModules? \d|\bWorked|\babove\b|\bearlier\b|\bin the figure).{0,30}', plain):
            print('  M%d Q%d refers to: %s' % (mod, q, r.strip()))
    for m, c in counts.items():
        print('  M%d: %s' % (m, ', '.join(c)))
        if len(c) != 7:
            print('  M%d has %d questions, not 7' % (m, len(c)))


if __name__ == '__main__':
    for code in sys.argv[1:]:
        text = expand(code)
        os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
        tmp = os.path.join(HERE, 'out', code + '_simp.md')
        with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
            f.write(text)
        out = os.path.join(HERE, 'out', code + '_SIMP_Questions.pdf')
        print('%s: %d pages' % (code, make_notes.build(tmp, out)))
        report(code, text)
