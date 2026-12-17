#!/usr/bin/env node
// Groups the upcoming exams in tools/vtuwatch/exams.json by scheme, semester and branch,
// for the time-table images drawn by ttimage.py. Branches with exactly the same exams
// share one group.   node tools/vtuwatch/timetable.mjs [fromDate YYYY-MM-DD] > groups.json
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = join(HERE, '..', '..', 'site', 'src', 'data');
const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const subjects = read(join(DATA, 'subjects.json'));
const branches = read(join(DATA, 'branches.json'));
const { exams, session } = read(join(HERE, 'exams.json'));

const ist = (t) => new Date(t + 5.5 * 3600e3).toISOString().slice(0, 10);
const from = process.argv[2] ?? ist(Date.now());

const toRegex = (p) => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '[A-Z]{1,4}').replace(/\*$/, '[A-Z]?') + '$');
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (d) => { const x = new Date(d + 'T12:00:00Z'); return `${DAY[x.getUTCDay()]}, ${x.getUTCDate()} ${MON[x.getUTCMonth()]} ${x.getUTCFullYear()}`; };
const fmtTime = (t) => t.replace(/\b(am|pm)\b/g, (m) => m.toUpperCase()).replace(' to ', ' – ');

const groups = new Map();
for (const [scheme, brs] of Object.entries(subjects)) {
  for (const [branch, sems] of Object.entries(brs)) {
    for (const [semKey, list] of Object.entries(sems)) {
      const sem = Number(semKey);
      const offered = new Map(list.map((s) => [s.code, s.name]));
      const rows = [];
      for (const slot of exams.filter((e) => e.scheme === scheme && e.sem === sem && e.date >= from)) {
        const items = [];
        let unmatched = [];
        for (const c of slot.codes) {
          const hits = c.includes('*') ? [...offered.keys()].filter((code) => toRegex(c).test(code)) : offered.has(c) ? [c] : [];
          if (hits.length) for (const code of hits.sort()) items.push({ code: slot.codes.length === 1 && slot.label && !c.includes('*') ? slot.label : code, name: offered.get(code) });
          else if (c.includes('*')) unmatched.push(c);
        }
        // an elective slot with no subject in our lists: still show it, so nobody misses the date
        if (!items.length && unmatched.length) {
          const nums = unmatched.map((c) => c.replace(/^[^0-9]*/, '').replace(/\*$/, '')).join(' or ');
          items.push({ code: 'Elective', name: `your elective with code ending ${nums}, as per your registration` });
        }
        // several papers in one slot for a branch means each student writes one of them
        if (items.length) rows.push({ date: slot.date, day: fmt(slot.date), time: fmtTime(slot.time), items, elective: items.length > 1 });
      }
      if (!rows.length) continue;
      rows.sort((a, b) => (a.date + a.time < b.date + b.time ? -1 : 1));
      const key = `${scheme}|${sem}|${JSON.stringify(rows)}`;
      const g = groups.get(key) ?? { scheme, sem, branches: [], rows };
      g.branches.push(branches.find((b) => b.id === branch)?.short ?? branch.toUpperCase());
      groups.set(key, g);
    }
  }
}
const out = [...groups.values()].sort((a, b) => a.scheme.localeCompare(b.scheme) || a.sem - b.sem || a.branches[0].localeCompare(b.branches[0]));
console.log(JSON.stringify({ session, from, groups: out }, null, 1));
