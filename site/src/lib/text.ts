// The questions of the SIMP books (made by tools/notesgen/web.py from the source of the PDFs).
import fs from 'node:fs';
import path from 'node:path';

/** page = the page of the PDF where the question and its answer start */
export interface SimpModule { title: string; questions: { id: string; topic: string; q: string; page: number }[]; }

/** Modules and questions of a subject's SIMP book. */
export const simpQuestions = (code: string): SimpModule[] => {
  const p = path.join(process.cwd(), 'src', 'data', 'text', code, 'simp.json');
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : [];
};
