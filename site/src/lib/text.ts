// The notes and SIMP books as web text (made by tools/notesgen/web.py from the source of the PDFs).
import fs from 'node:fs';
import path from 'node:path';

export interface SimpModule { title: string; questions: { id: string; topic: string; q: string }[]; }
const DIR = path.join(process.cwd(), 'src', 'data', 'text');
const read = (code: string, name: string): string | null => {
  const p = path.join(DIR, code, name);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
};

/** HTML of one note file, or null when it exists only as a PDF. */
export const noteText = (code: string, slug: string): string | null => read(code, `${slug}.html`);
/** Modules and questions of a subject's SIMP book. */
export const simpQuestions = (code: string): SimpModule[] => JSON.parse(read(code, 'simp.json') ?? '[]');
/** Section headings of a note file: [{ id, title }]. */
export const textSections = (html: string | null) =>
  [...(html ?? '').matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => ({ id: m[1], title: m[2] }));
