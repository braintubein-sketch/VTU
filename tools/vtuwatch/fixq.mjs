#!/usr/bin/env node
// Fixed Questions for the Braintube WhatsApp channel. They are posted ONLY in the channel:
// never on the website and never committed to this (public) repository. The question sets
// and the ready-to-paste messages live in a local folder (OneDrive syncs it to the phone):
//   FIXQ_DIR, default ~/OneDrive/Braintube WhatsApp/Fixed Questions
//     sets/<CODE>.json                       {"title": "...", "modules": [["q1", ...], ...]}
//     <YYYY-MM-DD> <CODE> <Subject>.txt      message to paste into the channel
// Exam alerts with the subject's Braintube notes link are channel-only too:
//   ~/OneDrive/Braintube WhatsApp/Exam alerts/<YYYY-MM-DD> <CODE> <Subject>.txt
//
//   node tools/vtuwatch/fixq.mjs pending [days] [--json]  papers in the next N days (default 6) without a set
//   node tools/vtuwatch/fixq.mjs drafts [days]            write Fixed Questions and exam-alert messages for the next N days
//
// The exam time table is tools/vtuwatch/exams.json: ** = branch letters, trailing * = elective letter.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { homedir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const SITE_DATA = join(HERE, '..', '..', 'site', 'src', 'data');
const DIR = process.env.FIXQ_DIR || join(homedir(), 'OneDrive', 'Braintube WhatsApp', 'Fixed Questions');
const SETS = join(DIR, 'sets');
const ALERTS = process.env.ALERTS_DIR || join(DIR, '..', 'Exam alerts');
const NOTES = join(HERE, '..', '..', 'site', 'public', 'assets', 'notes');
const SITE = 'https://braintube.site';
const CHANNEL = 'https://whatsapp.com/channel/0029VbBLfm7K5cDDwzRUOc00';

const [cmd = 'pending', ...rest] = process.argv.slice(2);
const days = Number(rest.find((a) => /^\d+$/.test(a)) ?? 6);
const asJson = rest.includes('--json');

const readJson = (f) => JSON.parse(readFileSync(f, 'utf8'));
const subjects = readJson(join(SITE_DATA, 'subjects.json'));
const syllabus = readJson(join(SITE_DATA, 'syllabus.json'));
const { exams } = readJson(join(HERE, 'exams.json'));
const getSet = (code) => (existsSync(join(SETS, `${code}.json`)) ? readJson(join(SETS, `${code}.json`)) : null);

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
const papers = exams
  .filter((s) => !s.skip && s.date >= today && s.date <= until)
  .flatMap((s) => expand(s).map((code) => ({ ...s, code, label: s.codes.length === 1 && s.label ? s.label : code })))
  .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.code < b.code ? -1 : 1));

const fmtDate = (d) => new Date(d + 'T00:00:00+05:30').toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

function message(p, set) {
  // link the subject's own notes only when Braintube has them; otherwise the notes library
  const notes = existsSync(join(NOTES, p.code)) ? `${SITE}/subjects/${p.code.toLowerCase()}/` : `${SITE}/notes/`;
  const lines = ['📝 *FIXED QUESTIONS*', `*${p.label} – ${set.title}*`, `🗓️ Exam: ${fmtDate(p.date)}, ${p.time}`];
  set.modules.forEach((qs, i) => {
    lines.push('', `*Module ${i + 1}*`);
    qs.forEach((q, j) => lines.push(`${j + 1}. ${q}`));
  });
  lines.push('', `📚 Free notes: ${notes}`, '✅ Revise the full syllabus too. All the best! 👍', '', `📲 Join for more: ${CHANNEL}`);
  return lines.join('\n') + '\n';
}

function alertMessage(p) {
  const files = readdirSync(join(NOTES, p.code)).filter((f) => f.toLowerCase().endsWith('.pdf')).length;
  return [
    '📢 *EXAM ALERT*',
    `*${p.label} – ${index.get(p.code)?.name ?? p.code}*`,
    `🗓️ Exam: ${fmtDate(p.date)}, ${p.time}`,
    '',
    `📚 Free notes${files > 1 ? ` (all ${files} modules)` : ''}:`,
    `👉 ${SITE}/subjects/${p.code.toLowerCase()}/`,
    '',
    '✅ Read online or download the PDF. Share with your friends!',
    '',
    `📲 Join for more: ${CHANNEL}`
  ].join('\n') + '\n';
}

if (cmd === 'pending') {
  const pending = papers.filter((p) => !getSet(p.code)).map((p) => {
    const info = index.get(p.code);
    return {
      date: p.date, time: p.time, scheme: p.scheme, sem: p.sem, code: p.code, name: info?.name ?? null,
      branches: info ? [...new Set(info.offered.filter((o) => o.scheme === p.scheme).map((o) => o.branch))] : [],
      syllabus: syllabus[p.code]?.modules?.map((m) => `Module ${m.num}: ${m.title}: ${m.topics.join('; ')}`) ?? null,
      notes: existsSync(join(HERE, '..', 'notesgen', 'content', p.code))
    };
  });
  if (asJson) console.log(JSON.stringify(pending, null, 1));
  else {
    console.log(`Sets folder: ${SETS}`);
    console.log(`${pending.length} paper(s) without Fixed Questions between ${today} and ${until}:`);
    for (const p of pending) console.log(`  ${p.date}  ${p.code}  ${p.name ?? '(not in subjects.json)'}  [${p.scheme} sem ${p.sem}: ${p.branches.join(', ')}]${p.syllabus ? '  (syllabus.json)' : ''}${p.notes ? '  (Braintube notes)' : ''}`);
  }
} else if (cmd === 'drafts') {
  mkdirSync(DIR, { recursive: true });
  const existing = new Set(readdirSync(DIR));
  const postBy = ist(Date.now() + 4 * 86400e3);
  let written = 0;
  for (const p of papers) {
    const set = getSet(p.code);
    if (!set) continue;
    const safe = `${p.date} ${p.code} ${set.title}`.replace(/[\\/:*?"<>|]+/g, '-').slice(0, 120) + '.txt';
    writeFileSync(join(DIR, safe), message(p, set));
    console.log(`${existing.has(safe) ? 'updated' : 'NEW    '}  ${p.date <= postBy ? 'post now ' : 'later    '}  ${join(DIR, safe)}`);
    written++;
  }
  console.log(`${written} Fixed Questions message file(s) in ${DIR} (post each one 3-4 days before its exam date in the file name).`);
  // exam alerts with the notes link, for subjects that have Braintube notes
  mkdirSync(ALERTS, { recursive: true });
  let alerts = 0;
  for (const p of papers) {
    if (!existsSync(join(NOTES, p.code))) continue;
    const name = `${p.date} ${p.code} ${index.get(p.code)?.name ?? ''}`.trim().replace(/[\\/:*?"<>|]+/g, '-').slice(0, 120) + '.txt';
    writeFileSync(join(ALERTS, name), alertMessage(p));
    console.log(`ALERT    ${p.date <= postBy ? 'post now ' : 'later    '}  ${join(ALERTS, name)}`);
    alerts++;
  }
  console.log(`${alerts} exam-alert message file(s) in ${ALERTS}.`);
} else {
  console.error('usage: fixq.mjs pending|drafts [days] [--json]');
  process.exit(1);
}
