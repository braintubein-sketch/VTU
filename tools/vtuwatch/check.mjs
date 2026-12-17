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

// WordPress category ids on vtu.ac.in (from /wp-json/wp/v2/categories)
const CAT = { 87: 'Exam', 90: 'Timetable', 106: 'Academic calendar', 89: 'Regulation', 96: 'Placement', 92: 'Circular', 110: 'Circular', 111: 'Sports' };
const EXCLUDE = [84, 100, 95, 85, 102, 91]; // tenders, Ph.D/M.Sc(Engg), workshops/FDPs, affiliation, DPAR, NSS
const SKIP_TITLE = /\b(tenders?|quotations?|e-?procurement|recruitment|faculty|fdp|conference|survey|aishe|post-?doctoral|fellow|fellowship|post of|bba|bca|red ?cross|inaugural|ceremony|live telecast)\b/i;
const PG_ONLY = /\b(m\.?\s?tech|mba|mca|m\.?\s?arch|ph\.?\s?d|m\.?\s?sc|pg (courses?|students|programmes?|programs?))\b/i;
const UG = /\b(ug|b\.?\s?e\b|b\.?\s?tech|b\.?\s?arch|b\.?\s?plan)/i;

const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; BraintubeUpdates/1.0; +https://braintube.site/updates/)' };

async function get(url, type = 'text', tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return type === 'json' ? await r.json() : await r.text();
    } catch (e) {
      last = e;
      await new Promise((res) => setTimeout(res, 3000 * (i + 1)));
    }
  }
  throw new Error(`${url}: ${last?.message ?? last}`);
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”' };
function decode(s) {
  return String(s ?? '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .trim();
}

function category(post, title) {
  if (/\bresults?\b|revaluation/i.test(title)) return 'Results';
  if (/time[\s-]?table/i.test(title)) return 'Timetable';
  if (/academic calendar/i.test(title)) return 'Academic calendar';
  for (const c of post.categories ?? []) if (CAT[c] && CAT[c] !== 'Circular') return CAT[c];
  return 'Circular';
}

function wanted(post, title) {
  if ((post.categories ?? []).some((c) => EXCLUDE.includes(c))) return false;
  if (SKIP_TITLE.test(title)) return false;
  if (!/[a-z]{3}/i.test(title.replace(/[^\x00-\x7f]/g, ''))) return false; // Kannada-only event notices
  if (PG_ONLY.test(title) && !UG.test(title.replace(PG_ONLY, ''))) return false;
  return true;
}

async function vtuPosts() {
  const url = 'https://vtu.ac.in/wp-json/wp/v2/posts?per_page=40&_fields=id,date,link,title,categories,content'
    + `&categories_exclude=${EXCLUDE.join(',')}`;
  const posts = await get(url, 'json');
  return posts.map((p) => {
    const title = decode(p.title?.rendered);
    const pdf = (p.content?.rendered ?? '').match(/href="(https?:\/\/[^"]+\.pdf)"/i)?.[1] ?? null;
    return { post: p, item: { id: String(p.id), date: p.date, title, link: p.link, pdf, cat: category(p, title) } };
  }).filter(({ post, item }) => item.title && wanted(post, item.title)).map(({ item }) => item);
}

async function vtuResults() {
  const html = await get('https://results.vtu.ac.in/');
  const text = html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, '\n');
  const lines = text.split('\n').map(decode).filter(Boolean);
  const at = lines.findIndex((l) => /results updated on/i.test(l));
  const updatedOn = at >= 0 ? lines[at].replace(/.*results updated on\s*:?\s*/i, '').replace(/\.\s*$/, '') : null;
  const exams = (at >= 0 ? lines.slice(at + 1) : lines)
    .filter((l) => /(exam|examination|results?)\b/i.test(l) && /20\d\d/.test(l) && l.length < 140)
        .filter((l, i, a) => a.indexOf(l) === i)
    .slice(0, 15);
  if (!updatedOn && !exams.length) throw new Error('results.vtu.ac.in: page layout not recognised');
  return { updatedOn, exams };
}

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
