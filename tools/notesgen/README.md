# Braintube notes generator

Builds module notes PDFs in the Braintube style (navy cover, gold rule, watermark,
syllabus + contents boxes, tables, diagrams, Quick Revision, Important Questions).

```
pip install reportlab
python make_notes.py content/BCS701/module-1.md out/BCS701_Module_1_Notes.pdf
```

Then copy the PDFs to `site/public/assets/notes/<CODE>/` and make sure the subject's
entry in `site/src/data/syllabus.json` matches the official VTU syllabus.

## Content format

Front matter: `code`, `subject`, `scheme`, `module`, `title`, `syllabus`.

- `# 1.1 Heading`, `## 1.1.1 Sub-heading`, `### (a) Minor heading`
- Paragraphs; `**bold**`, `*italic*`, `` `code` ``, `^{sup}`, `_{sub}`
- `- bullet` and `1. numbered` lists
- Pipe tables (first row is the header)
- Fenced code blocks
- `:::note Title` ... `:::` (gold box), `:::panel` ... `:::` (blue panel)
- `:::fig Caption` ... `:::` diagrams, with `type:` one of
  - `cards` (grid of boxes; `cols:`), `flow` (boxes with arrows), `steps` (numbered, snake layout; `cols:`):
    one box per line `Title | line 1; line 2 | colour`
  - `layers`: one layer per line `Label | chip; chip; chip | colour` (`labelw:` label width)
  - `hub`: `left: a, b, c`, `center: Title | text | colour` (repeatable), `right: x, y`, optional `lefttitle:` / `righttitle:`
  - `seq`: `lanes: A | sub | colour, B | sub | colour`, then lines `A -> B : label` (`-->` dashed, `<->` both ways)

  - `draw`: technical drawing to scale. `size: W H` (drawing units, y up), optional `maxh:` (pt) and
    `iso: ox oy` (origin for isometric commands). One command per line; quote labels; styles
    thick (default), thin, hidden, center, cons, navy, gold, red, blue; `fill=colour` for closed shapes:
    `line x1 y1 x2 y2`, `pline x y x y ...`, `poly x y x y ...`, `circle cx cy r`, `ellipse cx cy rx ry`,
    `arc cx cy r a1 a2`, `earc cx cy rx ry a1 a2`, `dot x y`, `arrow x1 y1 x2 y2`,
    `dim x1 y1 x2 y2 "label"`, `hatch x y x y ...` (45° section lines), `text x y "label" [center|right] [bold|italic] [size=N]`,
    isometric: `iline x y z x y z`, `ipline ...`, `ipoly ...`, `icircle cx cy cz r xy|xz|yz [a1 a2]`, `itext x y z "label"`.

Colours: blue, cream, pink, green, lav, grey. Write a literal `|` inside tables and figure labels as `\|`.
Symbols missing from Verdana (→, ∇, ∈, ⟨⟩ ...) are drawn with Segoe UI Symbol (DejaVu on Linux).

## Text on the website

`python -X utf8 web.py [CODE ...]` turns the same Markdown into the text shown on the subject pages
(`site/src/data/text/<CODE>/module-N.html`, `simp-questions.html`, `simp.json`), with the figures as SVG.
Run it after the PDFs of a subject are copied to `site/public/assets/notes/<CODE>/`, and commit both.
Search engines read this text; the PDF alone gives them almost nothing.
A subject that has only PDFs can have a short hand-written `summary-N.html` beside its module N.
