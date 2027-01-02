// The questions of the SIMP books and the revision points of the notes (made by tools/notesgen/web.py from the source of the PDFs).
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

/** Modules and questions of a subject's SIMP book. */
export const simpQuestions = (code: string): SimpModule[] => read(code, 'simp.json');
