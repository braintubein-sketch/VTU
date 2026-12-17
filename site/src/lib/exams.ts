// Exam alerts with notes links for the WhatsApp posting desk (/wa/).
// The time table is tools/vtuwatch/exams.json (public VTU data; ** = branch letters,
// trailing * = elective letter). Fixed Questions are NOT handled here: they never go
// on the website (see tools/vtuwatch/fixq.mjs).
import examsJson from '../../../tools/vtuwatch/exams.json';
import { SITE } from '../config';
import { subjectIndex, subjectUrl } from './catalog';
import { getAllNotes } from './notes';

interface ExamSlot { date: string; time: string; scheme: string; sem: number; codes: string[]; label?: string; skip?: boolean }
export interface ExamAlert { date: string; time: string; code: string; label: string; title: string; url: string; files: number; pages: number }

const slots = examsJson.exams as ExamSlot[];

const toRegex = (p: string) =>
  new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '[A-Z]{1,4}').replace(/\*$/, '[A-Z]?') + '$');

function expand(slot: ExamSlot): string[] {
  const out = slot.codes.flatMap((c) => !c.includes('*') ? [c]
    : [...subjectIndex].filter(([code, i]) => toRegex(c).test(code) && i.offered.some((o) => o.scheme === slot.scheme && o.sem === slot.sem)).map(([code]) => code));
  return [...new Set(out)].sort();
}

/** Every upcoming exam paper whose subject has notes on Braintube. */
export async function examAlerts(fromDate: string): Promise<ExamAlert[]> {
  const notes = await getAllNotes();
  return slots.filter((s) => s.date >= fromDate).flatMap((s) => expand(s).flatMap((code) => {
    const files = notes.get(code);
    if (!files?.length) return [];
    return [{
      date: s.date, time: s.time, code,
      label: s.codes.length === 1 && s.label ? s.label : code,
      title: subjectIndex.get(code)?.name ?? code,
      url: `${SITE.url}${subjectUrl(code)}`,
      files: files.length,
      pages: files.reduce((n, f) => n + f.pages, 0)
    }];
  })).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.code < b.code ? -1 : 1));
}

export const fmtExamDate = (d: string) =>
  new Date(d + 'T00:00:00+05:30').toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

/** Ready-to-paste channel message: exam coming up, here are the free notes. */
export function alertText(a: ExamAlert): string {
  return [
    '📢 *EXAM ALERT*',
    `*${a.label} – ${a.title}*`,
    `🗓️ Exam: ${fmtExamDate(a.date)}, ${a.time}`,
    '',
    `📚 Free notes: ${a.files > 1 ? `all ${a.files} modules` : 'complete notes'}, ${a.pages} pages`,
    `👉 ${a.url}`,
    '',
    '✅ Read online or download the PDF. Share with your friends!',
    '',
    `📲 Join for more: ${SITE.whatsapp}`
  ].join('\n');
}
