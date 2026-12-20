#!/usr/bin/env node
// Checks vtu.ac.in (WordPress REST API) and results.vtu.ac.in for new student-relevant
// notices and result announcements, and records them in site/src/data/updates.json.
// The file is rewritten only when something new appears, so a run with nothing new
// changes nothing. Runs every 5 minutes from .github/workflows/vtu-updates.yml.
//
//   node tools/vtuwatch/check.mjs            check and save
//   node tools/vtuwatch/check.mjs --dry-run  check and print, save nothing
//
// Network problems never fail the run (a GitHub warning is printed instead),
// so a slow VTU server does not send failure emails every 5 minutes.
import { readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DATA = join(ROOT, 'site', 'src', 'data', 'updates.json');
const DRY = process.argv.includes('--dry-run');
const MAX_ITEMS = 120;

import { vtuPosts, vtuResults } from './vtu.mjs';

function warn(msg) {
  console.log(process.env.GITHUB_ACTIONS ? `::warning::${msg}` : `WARNING: ${msg}`);
}
function output(name, value) {
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${String(value).replace(/[\r\n]+/g, ' ')}\n`);
}

const data = existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8')) : { results: null, items: [] };
const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const seed = data.items.length === 0;
const known = new Set(data.items.map((i) => i.id));
const added = [];

try {
  for (const it of await vtuPosts()) {
    if (known.has(it.id)) continue;
    // on the very first run, record what is already there without flagging it as new
    added.push({ ...it, added: seed ? it.date.slice(0, 10) + 'T00:00:00Z' : now });
  }
} catch (e) {
  warn(`VTU notices not checked: ${e.message}`);
}

try {
  const r = await vtuResults();
  const prev = data.results;
  if (!prev) {
    data.results = { ...r, changed: now };
  } else if (r.updatedOn !== prev.updatedOn || r.exams.join('|') !== prev.exams.join('|')) {
    const fresh = r.exams.filter((e) => !prev.exams.includes(e));
    const title = fresh.length
      ? `VTU results announced: ${fresh.join('; ')}`
      : `VTU results updated${r.updatedOn ? ` on ${r.updatedOn}` : ''}`;
    added.push({ id: `results-${now}`, date: now, title, link: 'https://results.vtu.ac.in/', pdf: null, cat: 'Results', added: now });
    data.results = { ...r, changed: now };
  }
} catch (e) {
  warn(`VTU results not checked: ${e.message}`);
}

const resultsChanged = JSON.stringify(data.results) !== JSON.stringify(existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8')).results : null);
if (!added.length && !resultsChanged) {
  console.log('No new VTU updates.');
  output('changed', 'false');
} else {
  data.items = [...added, ...data.items].sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0)).slice(0, MAX_ITEMS);
  const summary = added.length ? added.slice(0, 3).map((a) => a.title.slice(0, 70)).join(' | ') : 'results status';
  console.log(`${added.length} new: ${summary}`);
  for (const a of added) console.log(`  [${a.cat}] ${a.title}\n    ${a.pdf ?? a.link}`);
  if (!DRY) {
    writeFileSync(DATA, JSON.stringify(data, null, 2) + '\n');
    output('changed', 'true');
    output('summary', summary);
  }
}
