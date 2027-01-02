// The text of the PDFs, the questions of the SIMP books and the revision points of the notes (made by tools/notesgen/web.py from the source of the PDFs).
import fs from 'node:fs';
import path from 'node:path';

/** page = the page of the PDF where the question and its answer start */
export interface SimpModule { title: string; questions: { id: string; topic: string; q: string; page: number }[]; }

/** Short revision points and common mistakes of a module, as HTML (from the notes). */
export interface RevisionModule { num: number; points: string[]; mistakes: string[]; }

const read = (code: string, file: string) => {
  const p = path.join(process.cwd(), 'src', 'data', 'text', code, file);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : [];
};
export const revisionPoints = (code: string): RevisionModule[] => read(code, 'revision.json');

/** The text of one PDF as HTML, or an empty string when there is only the PDF. */
export const noteText = (code: string, slug: string): string => {
  const p = path.join(process.cwd(), 'src', 'data', 'text', code, `${slug}.html`);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
};
/** Main headings of such a text: [{ id, title }]. */
export const textSections = (html: string) =>
  [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => ({ id: m[1], title: m[2] }));

/** Modules and questions of a subject's SIMP book. */
export const simpQuestions = (code: string): SimpModule[] => read(code, 'simp.json');
