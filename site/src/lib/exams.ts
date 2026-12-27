// Exam dates from the VTU time table kept in tools/vtuwatch/exams.json (** = branch letters, trailing * = elective letter).
// Used only to put subjects in a useful order: the website does not show exam dates (the user's decision).
import fs from 'node:fs';
import path from 'node:path';
import { subjectIndex } from './catalog';

interface Slot { date: string; scheme: string; sem: number; codes: string[]; }
const FILE = path.join(process.cwd(), '..', 'tools', 'vtuwatch', 'exams.json');
const slots: Slot[] = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')).exams : [];
const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
const toRegex = (p: string) =>
  new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '[A-Z]{1,4}').replace(/\*$/, '[A-Z]?') + '$');

/** Date (yyyy-mm-dd) of the next exam of a subject in the published time table, or null. */
export function nextExam(code: string): string | null {
  const offered = subjectIndex.get(code)?.offered ?? [];
  const s = slots
    .filter((x) => x.date >= today && x.codes.some((c) => (c.includes('*')
      ? toRegex(c).test(code) && offered.some((o) => o.scheme === x.scheme && o.sem === x.sem) : c === code)))
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  return s?.date ?? null;
}
