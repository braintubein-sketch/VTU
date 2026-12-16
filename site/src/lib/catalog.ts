// Subjects, branches and syllabus for both VTU schemes, in one place.
import subjectsJson from '../data/subjects.json';
import branchesJson from '../data/branches.json';
import syllabusJson from '../data/syllabus.json';

export type SchemeId = '2022' | '2025';
export interface Subject { code: string; name: string; credits: number; type: string; }
export interface Branch { id: string; short: string; name: string; icon: string; }
export interface Offering { scheme: SchemeId; branch: string; sem: number; }
export interface SubjectInfo extends Subject { offered: Offering[]; }
export interface SyllabusModule { num: number; title: string; hours: number | null; topics: string[]; }
export interface Syllabus { modules: SyllabusModule[]; objectives: string[]; outcomes: string[]; }

type SubjectTable = Record<string, Record<string, Record<string, Subject[]>>>;
const table = subjectsJson as SubjectTable;

export const SCHEMES: { id: SchemeId; label: string; blurb: string }[] = [
  { id: '2022', label: '2022 Scheme', blurb: 'For students who joined from 2022 to 2024' },
  { id: '2025', label: '2025 Scheme', blurb: 'For students who joined in 2025 or later' }
];
export const branches = branchesJson as Branch[];
export const syllabus = syllabusJson as Record<string, Syllabus>;

export const getBranch = (id: string) => branches.find((b) => b.id === id);
export const getScheme = (id: string) => SCHEMES.find((s) => s.id === id);

export function semestersFor(scheme: SchemeId, branch: string): number[] {
  return Object.keys(table[scheme]?.[branch] ?? {}).map(Number).sort((a, b) => a - b);
}
export function subjectsFor(scheme: SchemeId, branch: string, sem: number): Subject[] {
  return table[scheme]?.[branch]?.[String(sem)] ?? [];
}

// Every subject code once, with every place it is offered.
export const subjectIndex: Map<string, SubjectInfo> = (() => {
  const m = new Map<string, SubjectInfo>();
  for (const scheme of ['2022', '2025'] as SchemeId[])
    for (const b of branches)
      for (const sem of semestersFor(scheme, b.id))
        for (const s of subjectsFor(scheme, b.id, sem)) {
          const e = m.get(s.code) ?? { ...s, offered: [] };
          e.offered.push({ scheme, branch: b.id, sem });
          m.set(s.code, e);
        }
  return m;
})();

export const subjectUrl = (code: string) => `/subjects/${code.toLowerCase()}/`;
export const semUrl = (scheme: string, branch: string, sem: number) => `/${scheme}/${branch}/sem-${sem}/`;
export const branchUrl = (scheme: string, branch: string) => `/${scheme}/${branch}/`;

export function semLabel(sem: number): string {
  if (sem <= 2) return 'First year';
  if (sem <= 4) return 'Core subjects';
  if (sem <= 6) return 'Core + electives';
  return sem === 7 ? 'Electives + project' : 'Project + internship';
}

const TYPE_LABEL: Record<string, string> = {
  Theory: 'Theory', Lab: 'Lab', Elective: 'Elective', Project: 'Project', Internship: 'Internship',
  AEC: 'Ability enhancement', SDC: 'Skill development', HSMC: 'Humanities', ESC: 'Engineering science',
  ETC: 'Emerging technology', PLC: 'Programming language'
};
export const typeLabel = (t: string) => TYPE_LABEL[t] ?? t;

// Groups for a semester list: core first, then electives / options.
export function groupSubjects(list: Subject[]) {
  const optionTypes = new Set(['Elective', 'ESC', 'ETC', 'PLC']);
  const core = list.filter((s) => !optionTypes.has(s.type));
  const options = list.filter((s) => optionTypes.has(s.type));
  return { core, options };
}
