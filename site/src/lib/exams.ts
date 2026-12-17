// Exam time table (src/data/exams.json) and Fixed Questions (src/data/fixq.json)
// for the WhatsApp posting page /wa/. Patterns: ** = branch letters, trailing * = elective letter.
import examsJson from '../data/exams.json';
import fixqJson from '../data/fixq.json';
import { SITE } from '../config';
import { subjectIndex, subjectUrl } from './catalog';

export interface ExamSlot { date: string; time: string; scheme: string; sem: number; codes: string[]; label?: string; skip?: boolean }
export interface FixSet { title: string; modules: string[][] }
export interface ExamPaper { date: string; time: string; scheme: string; sem: number; code: string; label: string; title: string; set: FixSet | null; skip: boolean }

export const exams = examsJson.exams as ExamSlot[];
export const fixq = fixqJson as Record<string, FixSet>;

const toRegex = (p: string) =>
  new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '[A-Z]{1,4}').replace(/\*$/, '[A-Z]?') + '$');

/** Every subject code an exam slot stands for. */
export function expand(slot: ExamSlot): string[] {
  const out: string[] = [];
  for (const c of slot.codes) {
    if (!c.includes('*')) { out.push(c); continue; }
    const re = toRegex(c);
    for (const [code, info] of subjectIndex)
      if (re.test(code) && info.offered.some((o) => o.scheme === slot.scheme && o.sem === slot.sem)) out.push(code);
  }
  return [...new Set(out)].sort();
}

export function papers(): ExamPaper[] {
  return exams.flatMap((slot) => expand(slot).map((code) => ({
    date: slot.date, time: slot.time, scheme: slot.scheme, sem: slot.sem, code,
    label: slot.codes.length === 1 && slot.label ? slot.label : code,
    title: fixq[code]?.title ?? subjectIndex.get(code)?.name ?? code,
    set: fixq[code] ?? null,
    skip: !!slot.skip
  })));
}

export const fmtExamDate = (d: string) =>
  new Date(d + 'T00:00:00+05:30').toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

/** Ready-to-paste WhatsApp channel message with the Fixed Questions for one paper. */
export function fixqText(p: ExamPaper): string {
  if (!p.set) return '';
  const notes = subjectIndex.has(p.code) ? `${SITE.url}${subjectUrl(p.code)}` : `${SITE.url}/notes/`;
  const lines = ['📝 *FIXED QUESTIONS*', `*${p.label} – ${p.title}*`, `🗓️ Exam: ${fmtExamDate(p.date)}, ${p.time}`];
  p.set.modules.forEach((qs, i) => {
    lines.push('', `*Module ${i + 1}*`);
    qs.forEach((q, j) => lines.push(`${j + 1}. ${q}`));
  });
  lines.push('', `📚 Free notes: ${notes}`, '✅ Revise the full syllabus too. All the best! 👍', '', `📲 Join for more: ${SITE.whatsapp}`);
  return lines.join('\n');
}
