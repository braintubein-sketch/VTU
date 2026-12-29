// Notes are read straight from public/assets/notes/<CODE>/ at build time.
// Drop PDFs there (name them "..._Module_1_...pdf" etc.) and they appear on the site
// with their size and page count. A file without a module number is listed as complete notes,
// one with SIMP in its name as the important questions of the subject, and one with Lab_Manual in its
// name as the lab manual of a practical subject (a lab has experiments, not modules).
import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument } from 'pdf-lib';
import { subjectIndex, syllabus } from './catalog';

export interface NoteFile {
  code: string;      // the subject the file belongs to (its folder)
  module: number | null;
  mcq: boolean;      // a book of multiple choice questions (it is also marked simp)
  simp: boolean;     // SIMP (super important) questions with answers
  lab: boolean;      // the lab manual of a practical subject
  slug: string;
  title: string;
  url: string;
  fileName: string;
  size: string;
  pages: number;
  created: string;   // ISO date the PDF was made (its creation date, else the file time)
}

const NOTES_DIR = path.join(process.cwd(), 'public', 'assets', 'notes');

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

async function pdfInfo(file: string): Promise<{ pages: number; created: string }> {
  const fallback = fs.statSync(file).mtime.toISOString();
  try {
    const doc = await PDFDocument.load(fs.readFileSync(file), { ignoreEncryption: true, updateMetadata: false });
    return { pages: doc.getPageCount(), created: doc.getCreationDate()?.toISOString() ?? fallback };
  } catch {
    return { pages: 0, created: fallback };
  }
}

/** When a subject's notes were added: the creation date of its oldest PDF (rebuilding one module
 *  later does not make the subject look new). */
export const addedDate = (all: NoteFile[]): string => {
  const files = all.some((f) => !f.simp) ? all.filter((f) => !f.simp) : all;
  return files.reduce((m, f) => (f.created < m ? f.created : m), files[0]?.created ?? '');
};

/** "Module 2: Relational Model" / "SIMP Questions with Answers" */
export const noteLabel = (f: NoteFile): string => (f.module != null ? `Module ${f.module}: ` : '') + f.title;
/** The name of a PDF in the download counter: "BCS301/module-1" */
export const noteKey = (f: NoteFile): string => `${f.code}/${f.slug}`;
export const noteUrl = (f: NoteFile): string => `/subjects/${f.code.toLowerCase()}/${f.slug}/`;

/** "5 PDFs", "5 module PDFs" or "Lab manual"; a subject that has only the important questions says so. */
export function notesSummary(files: NoteFile[], word = 'PDFs'): string {
  const n = files.filter((f) => !f.simp).length;
  const book = files.some((f) => f.mcq) ? 'MCQ questions' : 'SIMP questions';
  if (!n) return book;
  return `${files.some((f) => f.lab) ? 'Lab manual' : `${n} ${n === 1 ? 'PDF' : word}`} · ${files.filter((f) => !f.simp).reduce((t, f) => t + f.pages, 0)} pages${files.some((f) => f.simp) ? ` · ${book}` : ''}`;
}

// The same course under a second code: one paper for the CSE and the data science branches ...
const SAME_COURSE: Record<string, string> = { BDS301: 'BCS301' };
// ... and first-year courses taught in either semester (1BCHES102 / 1BCHES202).
function firstSemesterCode(code: string): string | undefined {
  const other = code.replace(/^(1B[A-Z]+)2(\d\d[A-Z]?)$/, (_, course, rest) => `${course}1${rest}`);
  return other !== code && subjectIndex.get(other)?.name === subjectIndex.get(code)?.name ? other : undefined;
}


/** Subjects with notes, newest first. */
export async function getNotesNewestFirst(): Promise<{ code: string; files: NoteFile[]; added: string }[]> {
  return [...(await getAllNotes()).entries()]
    .filter(([code, files]) => files[0].code === code)   // once, not again under its second code
    .map(([code, files]) => ({ code, files, added: addedDate(files) }))
    .sort((a, b) => (b.added > a.added ? 1 : b.added < a.added ? -1 : a.code.localeCompare(b.code)));
}

let cache: Promise<Map<string, NoteFile[]>> | null = null;

export function getAllNotes(): Promise<Map<string, NoteFile[]>> {
  cache ??= (async () => {
    const out = new Map<string, NoteFile[]>();
    if (!fs.existsSync(NOTES_DIR)) return out;
    for (const dir of fs.readdirSync(NOTES_DIR, { withFileTypes: true })) {
      if (!dir.isDirectory()) continue;
      const code = dir.name.toUpperCase();
      const files: NoteFile[] = [];
      for (const name of fs.readdirSync(path.join(NOTES_DIR, dir.name)).filter((f) => f.toLowerCase().endsWith('.pdf'))) {
        const full = path.join(NOTES_DIR, dir.name, name);
        const m = name.match(/mod(?:ule)?[\s_-]*0?(\d{1,2})/i);
        const mcq = /mcq/i.test(name), simp = mcq || /simp/i.test(name);
        const lab = !simp && /lab[\s_-]*manual/i.test(name);
        const module = m && !simp && !lab ? Number(m[1]) : null;
        const sylTitle = module != null ? syllabus[code]?.modules.find((x) => x.num === module)?.title : undefined;
        files.push({
          code,
          module,
          mcq,
          simp,
          lab,
          slug: mcq ? 'mcq-questions' : lab ? 'lab-manual' : simp ? 'simp-questions' : module != null ? `module-${module}` : name.replace(/\.pdf$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          title: mcq ? 'MCQ Questions with Answers' : lab ? 'Lab Manual with Viva Questions' : simp ? 'SIMP Questions with Answers' : module != null ? sylTitle ?? `Module ${module}` : 'Complete notes (all modules)',
          url: `/assets/notes/${dir.name}/${encodeURIComponent(name)}`,
          fileName: name,
          size: formatSize(fs.statSync(full).size),
          ...(await pdfInfo(full))
        });
      }
      files.sort((a, b) => (a.simp ? 100 : a.module ?? 99) - (b.simp ? 100 : b.module ?? 99));
      if (files.length) out.set(code, files);
    }
    for (const code of subjectIndex.keys()) {
      const files = out.get(SAME_COURSE[code] ?? firstSemesterCode(code) ?? '');
      if (files && !out.has(code)) out.set(code, files);
    }
    return out;
  })();
  return cache;
}

export async function getNotes(code: string): Promise<NoteFile[]> {
  return (await getAllNotes()).get(code.toUpperCase()) ?? [];
}
