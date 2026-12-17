// VTU notices and results, collected every 5 minutes by tools/vtuwatch/check.mjs
// (GitHub Actions: .github/workflows/vtu-updates.yml) into src/data/updates.json.
import data from '../data/updates.json';
import { SITE } from '../config';

export interface Update {
  id: string;
  date: string;
  title: string;
  link: string;
  pdf: string | null;
  cat: string;
  added: string;
}

export const updates: Update[] = [...(data.items as Update[])].sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0));
export const results = data.results as { updatedOn: string | null; exams: string[]; changed: string } | null;

export const CATS = ['Exam', 'Timetable', 'Results', 'Academic calendar', 'Circular', 'Regulation', 'Placement'];

const TZ = { timeZone: 'Asia/Kolkata' } as const;
export const fmtDate = (iso: string) =>
  new Date(iso.endsWith('Z') ? iso : iso + '+05:30').toLocaleDateString('en-IN', { ...TZ, day: 'numeric', month: 'short', year: 'numeric' });

export const badgeClass = (cat: string) =>
  cat === 'Results' ? 'badge-green' : cat === 'Exam' || cat === 'Timetable' ? 'badge-amber' : cat === 'Circular' ? 'badge-plain' : 'badge-brand';

export const sourceUrl = (u: Update) => u.pdf ?? u.link;

/** Ready-to-paste WhatsApp channel message for one update. */
export function waText(u: Update): string {
  if (u.cat === 'Results') {
    return [
      '🎓 *VTU Results Update*', '', u.title, '',
      '🔗 Check your result: https://results.vtu.ac.in/',
      `🧮 Calculate SGPA: ${SITE.url}/calculator/`, '',
      `👉 All VTU updates: ${SITE.url}/updates/`
    ].join('\n');
  }
  return [
    `📢 *VTU ${u.cat === 'Circular' ? 'Update' : u.cat}*`, '', `*${u.title}*`, '',
    `📅 ${fmtDate(u.date)}`,
    `📄 Official notice: ${sourceUrl(u)}`, '',
    `👉 All VTU updates & free notes: ${SITE.url}/updates/`
  ].join('\n');
}

export const waShareUrl = (u: Update) => `https://wa.me/?text=${encodeURIComponent(waText(u))}`;
