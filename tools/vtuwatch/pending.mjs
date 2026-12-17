#!/usr/bin/env node
// Lists exam papers in the next N days (default 6) that have no Fixed Questions yet
// in site/src/data/fixq.json, using the time table in site/src/data/exams.json.
// Same pattern rules as site/src/lib/exams.ts: ** = branch letters, trailing * = elective letter.
//
//   node tools/vtuwatch/pending.mjs [days] [--json]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DATA = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'site', 'src', 'data');
const read = (f) => JSON.parse(readFileSync(join(DATA, f), 'utf8'));
const days = Number(process.argv.find((a) => /^\d+$/.test(a)) ?? 6);
const asJson = process.argv.includes('--json');

const subjects = read('subjects.json');
const syllabus = read('syllabus.json');
const fixq = read('fixq.json');
const { exams } = read('exams.json');

const index = new Map();
for (const [scheme, brs] of Object.entries(subjects))
  for (const [branch, sems] of Object.entries(brs))
    for (const [sem, list] of Object.entries(sems))
      for (const s of list) {
        const e = index.get(s.code) ?? { ...s, offered: [] };
        e.offered.push({ scheme, branch, sem: Number(sem) });
        index.set(s.code, e);
      }

const toRegex = (p) => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '[A-Z]{1,4}').replace(/\*$/, '[A-Z]?') + '$');
const expand = (slot) => [...new Set(slot.codes.flatMap((c) => !c.includes('*') ? [c]
  : [...index.entries()].filter(([code, i]) => toRegex(c).test(code) && i.offered.some((o) => o.scheme === slot.scheme && o.sem === slot.sem)).map(([code]) => code)))].sort();

const ist = (t) => new Date(t + 5.5 * 3600e3).toISOString().slice(0, 10);
const today = ist(Date.now());
const until = ist(Date.now() + days * 86400e3);

const pending = [];
for (const slot of exams) {
  if (slot.skip || slot.date < today || slot.date > until) continue;
  for (const code of expand(slot)) {
    if (fixq[code]) continue;
    const info = index.get(code);
    pending.push({
      date: slot.date, time: slot.time, scheme: slot.scheme, sem: slot.sem, code,
      name: info?.name ?? null,
      branches: info ? [...new Set(info.offered.filter((o) => o.scheme === slot.scheme).map((o) => o.branch))] : [],
      syllabus: syllabus[code]?.modules?.map((m) => `Module ${m.num}: ${m.title}: ${m.topics.join('; ')}`) ?? null
    });
  }
}
pending.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.code < b.code ? -1 : 1));

if (asJson) console.log(JSON.stringify(pending, null, 1));
else {
  console.log(`${pending.length} paper(s) without Fixed Questions between ${today} and ${until}:`);
  for (const p of pending) console.log(`  ${p.date}  ${p.code}  ${p.name ?? '(not in subjects.json)'}  [${p.scheme} sem ${p.sem}: ${p.branches.join(', ')}]${p.syllabus ? '  (syllabus.json has modules)' : ''}`);
}
