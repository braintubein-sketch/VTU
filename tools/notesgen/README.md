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

Colours: blue, cream, pink, green, lav, grey.
