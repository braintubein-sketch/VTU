// Notes are read straight from public/assets/notes/<CODE>/ at build time.
// Drop PDFs there (name them "..._Module_1_...pdf" etc.) and they appear on the site
// with their size and page count. A file without a module number is listed as complete notes.
import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument } from 'pdf-lib';
import { syllabus } from './catalog';

export interface NoteFile {
  code: string;
  module: number | null;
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
export const addedDate = (files: NoteFile[]): string => files.reduce((m, f) => (f.created < m ? f.created : m), files[0]?.created ?? '');

/** Subjects with notes, newest first. */
export async function getNotesNewestFirst(): Promise<{ code: string; files: NoteFile[]; added: string }[]> {
  return [...(await getAllNotes()).entries()]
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
        const module = m ? Number(m[1]) : null;
        const sylTitle = module != null ? syllabus[code]?.modules.find((x) => x.num === module)?.title : undefined;
        files.push({
          code,
          module,
          slug: module != null ? `module-${module}` : name.replace(/\.pdf$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          title: module != null ? sylTitle ?? `Module ${module}` : 'Complete notes (all modules)',
          url: `/assets/notes/${dir.name}/${encodeURIComponent(name)}`,
          fileName: name,
          size: formatSize(fs.statSync(full).size),
          ...(await pdfInfo(full))
        });
      }
      files.sort((a, b) => (a.module ?? 99) - (b.module ?? 99));
      if (files.length) out.set(code, files);
    }
    return out;
  })();
  return cache;
}

export async function getNotes(code: string): Promise<NoteFile[]> {
  return (await getAllNotes()).get(code.toUpperCase()) ?? [];
}
