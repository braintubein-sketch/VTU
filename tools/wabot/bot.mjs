#!/usr/bin/env node
// Braintube WhatsApp channel bot. Runs on the owner's PC as a linked device of their WhatsApp
// (Baileys, unofficial: WhatsApp has no API for channels) and posts into the Braintube channel,
// one post at a time, spaced out, between 7 AM and 10 PM IST:
//   1. new VTU notices and results: site/src/data/updates.json on GitHub (vtu-updates.yml, every 5 min)
//   2. exam alerts with the notes link:  OneDrive/Braintube WhatsApp/Exam alerts, up to 4 days before the exam
//   3. "Fixed Questions available" (DM the owner): one post per exam date, up to 3 days before it
// Never the time-table images or the Fixed Questions themselves: the owner wants time tables sent to
// them only, and Fixed Questions are their own product.
// Login, state and log live in ~/.braintube-wabot (never in the repo: the auth folder is a WhatsApp login).
//
//   node bot.mjs                  run; the first time it shows a QR code on http://127.0.0.1:3939
//   node bot.mjs --pair 91XXXXXXXXXX   link with an 8-letter code instead of the QR
//   node bot.mjs --dry-run [--all]     list what it would post now (--all: ignore the time of day), without connecting
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, appendFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import makeWASocket, { Browsers, DisconnectReason, fetchLatestBaileysVersion, useMultiFileAuthState } from 'baileys';
import pino from 'pino';
import QRCode from 'qrcode';
import { vtuPosts, vtuResults } from '../vtuwatch/vtu.mjs';
import tls from 'node:tls';

// results.vtu.ac.in does not send its intermediate certificate, so Node's own list cannot verify it
// (UNABLE_TO_VERIFY_LEAF_SIGNATURE). Windows has that certificate: trust the Windows store as well.
tls.setDefaultCACertificates([...tls.getCACertificates('default'), ...tls.getCACertificates('system')]);

const BOT_DIR = process.env.WABOT_DIR || join(homedir(), '.braintube-wabot');
const WA_DIR = process.env.WA_DIR || join(homedir(), 'OneDrive', 'Braintube WhatsApp');
const AUTH = join(BOT_DIR, 'auth');
const STATE = join(BOT_DIR, 'state.json');
const LOG = join(BOT_DIR, 'bot.log');
const LOCK = join(BOT_DIR, 'bot.pid');
const LOCK_PORT = 39391;
const UPDATES_URL = 'https://raw.githubusercontent.com/braintubein-sketch/VTU/main/site/src/data/updates.json';
const INVITE = '0029VbBLfm7K5cDDwzRUOc00';
const CHANNEL = `https://whatsapp.com/channel/${INVITE}`;
const SITE = 'https://braintube.site';

const GAP_MIN = 4;              // minutes between two posts
const DAY_CAP = 40;             // posts per IST day at most
const HOURS = [7, 22];          // post only from 7:00 to 22:00 IST
const ALERT_DAYS = 4, FIXQ_DAYS = 3;
const QR_PORT = 3939;
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const EXAMS = join(REPO, 'tools', 'vtuwatch', 'exams.json');
const SUBJECTS = join(REPO, 'site', 'src', 'data', 'subjects.json');
const CONFIG = join(BOT_DIR, 'config.json');   // { "fixqContact": "https://wa.me/91..." }: kept off the public repo

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const ALL = args.includes('--all');
const PAIR = args.includes('--pair') ? args[args.indexOf('--pair') + 1]?.replace(/\D/g, '') : null;

mkdirSync(BOT_DIR, { recursive: true });
const QUIET = args.includes('--quiet');   // started by the login task: no console to print to
const log = (...m) => {
  const line = `${new Date().toISOString()} ${m.join(' ')}`;
  if (!DRY) appendFileSync(LOG, line + '\n');   // the file first, so a stuck console can never hide progress
  if (!QUIET) console.log(line);
};

// ---------- time (IST) ----------
const istNow = () => new Date(Date.now() + 5.5 * 3600e3);
const istDate = () => istNow().toISOString().slice(0, 10);
const istHour = () => istNow().getUTCHours() + istNow().getUTCMinutes() / 60;
const daysUntil = (d) => Math.round((Date.parse(d + 'T00:00:00Z') - Date.parse(istDate() + 'T00:00:00Z')) / 864e5);
const parseTime = (s) => Date.parse(/Z$|[+-]\d\d:\d\d$/.test(s) ? s : s + '+05:30');

// ---------- state ----------
const loadState = () => (existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { posted: {} });
const saveState = (s) => { if (!DRY) writeFileSync(STATE, JSON.stringify(s, null, 1)); };
const state = loadState();
if (!state.updatesSince) { state.updatesSince = new Date().toISOString(); saveState(state); } // never post the backlog

// ---------- what to post ----------
const fmtDate = (iso) => new Date(parseTime(iso)).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' });
function updateText(u) {   // same wording as site/src/lib/updates.ts waText()
  if (u.cat === 'Results') {
    return ['🎓 *VTU Results Update*', '', u.title, '', '🔗 Check your result: https://results.vtu.ac.in/',
      `🧮 Calculate SGPA: ${SITE}/calculator/`, '', `👉 All VTU updates: ${SITE}/updates/`].join('\n');
  }
  return [`📢 *VTU ${u.cat === 'Circular' ? 'Update' : u.cat}*`, '', `*${u.title}*`, '', `📅 ${fmtDate(u.date)}`,
    `📄 Official notice: ${u.pdf ?? u.link}`, '', `👉 All VTU updates & free notes: ${SITE}/updates/`].join('\n');
}

let updatesCache = { at: 0, items: [] };
async function vtuUpdates() {
  if (Date.now() - updatesCache.at > 4 * 60e3) {
    try {
      const r = await fetch(`${UPDATES_URL}?t=${Date.now()}`, { signal: AbortSignal.timeout(20e3) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      updatesCache = { at: Date.now(), items: j.items ?? [], results: j.results ?? null };
    } catch (e) { log('updates.json not reachable:', e.message); }
  }
  const since = Date.parse(state.updatesSince);
  return updatesCache.items
    .filter((u) => parseTime(u.added) > since)
    .filter((u) => !(u.cat === 'Results' && state.vtuResults))   // results come from the direct check below
    .sort((a, b) => parseTime(a.added) - parseTime(b.added))
    .map((u) => ({ key: `u:${u.id}`, prio: 0, when: u.added, label: `VTU ${u.cat}: ${u.title}`, text: updateText(u) }));
}

// Direct check of vtu.ac.in and results.vtu.ac.in from this PC, every 5 minutes, with the same rules as
// the website's checker (tools/vtuwatch/vtu.mjs). GitHub runs the website's checker only every few hours and
// cannot verify results.vtu.ac.in (its intermediate certificate is missing), so the channel must not depend on it.
let directCache = { at: 0, items: [] };
async function directUpdates() {
  if (Date.now() - directCache.at < 5 * 60e3) return directCache.items;
  directCache.at = Date.now();
  const since = Date.parse(state.updatesSince), items = [];
  try {
    for (const it of await vtuPosts()) {
      if (parseTime(it.date) <= since) continue;
      items.push({ key: `u:${it.id}`, prio: 0, when: it.date, label: `VTU ${it.cat}: ${it.title}`, text: updateText(it) });
    }
  } catch (e) { log('vtu.ac.in not reachable:', e.message); }
  try {
    const r = await vtuResults();
    // start from the last results the website recorded, so a change it missed is still announced
    const prev = state.vtuResults ?? updatesCache.results;
    if (!prev) { state.vtuResults = r; saveState(state); }
    else if (r.updatedOn !== prev.updatedOn || r.exams.join('|') !== prev.exams.join('|')) {
      const fresh = r.exams.filter((e) => !prev.exams.includes(e));
      const title = fresh.length ? `VTU results announced: ${fresh.join('; ')}` : `VTU results updated${r.updatedOn ? ` on ${r.updatedOn}` : ''}`;
      state.pendingResults = { key: `r:${r.updatedOn ?? ''}|${fresh.join('|')}`, title, date: new Date().toISOString() };
      state.vtuResults = { updatedOn: r.updatedOn, exams: r.exams }; saveState(state);
    } else if (!state.vtuResults) { state.vtuResults = { updatedOn: r.updatedOn, exams: r.exams }; saveState(state); }
  } catch (e) { log('results.vtu.ac.in not reachable:', e.message); }
  const p = state.pendingResults;
  if (p) items.push({ key: p.key, prio: 0, when: p.date, label: `VTU Results: ${p.title}`, text: updateText({ cat: 'Results', title: p.title }) });
  directCache.items = items;
  return items;
}

const DATED = /^(\d{4}-\d{2}-\d{2}) (\S+) (.+)\.txt$/;
function datedFiles(dir, prio, kind, within) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const m = f.match(DATED);
    if (!m) return [];
    const d = daysUntil(m[1]);
    if (d < 0 || d > within) return [];
    return [{ key: `${kind}:${f}`, prio, when: m[1], label: `Exam alert: ${m[2]} ${m[3]} (exam ${m[1]})`, text: readFileSync(join(dir, f), 'utf8').trim() }];
  });
}

// "Fixed Questions available": one post per exam date, up to FIXQ_DAYS before it, listing every subject
// (all schemes, semesters and branches) with an exam that day. Students DM the owner (config.json).
const toRegex = (p) => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '[A-Z]{1,4}').replace(/\*$/, '[A-Z]?') + '$');
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayName = (d) => { const x = new Date(d + 'T12:00:00Z'); return `${DAY[x.getUTCDay()]}, ${x.getUTCDate()} ${MON[x.getUTCMonth()]}`; };
const fmtTime = (t) => t.replace(/\b(am|pm)\b/g, (m) => m.toUpperCase()).replace(' to ', ' – ');
const ORD = { 1: '1st', 2: '2nd', 3: '3rd' };

function fixqAvailable() {
  const cfg = existsSync(CONFIG) ? JSON.parse(readFileSync(CONFIG, 'utf8')) : {};
  if (!cfg.fixqContact) return [];
  const subjects = JSON.parse(readFileSync(SUBJECTS, 'utf8'));
  const { exams } = JSON.parse(readFileSync(EXAMS, 'utf8'));
  const byDate = new Map();
  for (const e of exams) {
    if (e.skip || daysUntil(e.date) < 0 || daysUntil(e.date) > FIXQ_DAYS) continue;
    const offered = new Map();
    for (const sems of Object.values(subjects[e.scheme] ?? {})) for (const s of sems[e.sem] ?? []) offered.set(s.code, s.name);
    const items = new Map();
    for (const c of e.codes) {
      const hits = c.includes('*') ? [...offered.keys()].filter((k) => toRegex(c).test(k)).sort() : offered.has(c) ? [c] : [];
      for (const h of hits) items.set(e.label && e.codes.length === 1 && !c.includes('*') ? e.label : h, offered.get(h));
    }
    if (!items.size) continue;   // e.g. an elective slot with no subject in our lists
    const groups = byDate.get(e.date) ?? [];
    groups.push({ head: `*${ORD[e.sem] ?? e.sem + 'th'} Sem · ${e.scheme} Scheme* (${fmtTime(e.time)})`, items: [...items] });
    byDate.set(e.date, groups);
  }
  return [...byDate].map(([date, groups]) => ({
    key: `q:${date}`, prio: 2, when: date,
    label: `Fixed Questions available: exams on ${date} (${groups.reduce((n, g) => n + g.items.length, 0)} subjects)`,
    text: ['📝 *FIXED QUESTIONS AVAILABLE*', `🗓️ Exams on *${dayName(date)}*`,
      ...groups.flatMap((g) => ['', g.head, ...g.items.map(([code, name]) => `• ${code} – ${name}`)]),
      '', `📩 DM on WhatsApp to get them: ${cfg.fixqContact}`, `📲 Join for more: ${CHANNEL}`].join('\n'),
  }));
}

async function queue() {
  const github = await vtuUpdates();   // fetched first: it also supplies the website's last results
  const items = [
    ...new Map([...github, ...(await directUpdates())].map((i) => [i.key, i])).values(),
    ...datedFiles(join(WA_DIR, 'Exam alerts'), 1, 'a', ALERT_DAYS),
    ...fixqAvailable(),
  ].filter((i) => !state.posted[i.key] && (state.failed?.[i.key] ?? 0) < 3);
  return items.sort((a, b) => a.prio - b.prio || (a.when < b.when ? -1 : a.when > b.when ? 1 : 0) || (a.key < b.key ? -1 : 1));
}

const postedToday = () => Object.values(state.posted).filter((t) => new Date(Date.parse(t) + 5.5 * 3600e3).toISOString().slice(0, 10) === istDate()).length;
const inHours = () => istHour() >= HOURS[0] && istHour() < HOURS[1];

// ---------- dry run ----------
if (DRY) {
  const q = await queue();
  console.log(`${q.length} post(s) waiting. Now ${inHours() ? 'inside' : 'outside'} posting hours (7 AM-10 PM IST); ${postedToday()} posted today of ${DAY_CAP}.`);
  q.forEach((i, n) => console.log(`${String(n + 1).padStart(2)}. ${i.label}${i.image ? '  [image]' : ''}`));
  if (args.includes('--show')) for (const i of q.slice(0, 3)) console.log('\n----\n' + i.text);
  process.exit(0);
}

// ---------- one bot at a time ----------
// Holding a local port is the lock: Windows frees it when the process dies, so a stale lock or a
// process id reused by another program can never keep the bot from starting (a pid file could).
log(`Braintube bot starting (process ${process.pid}).`);
await new Promise((resolve) => {
  const lock = createServer().once('error', (e) => {
    log(e.code === 'EADDRINUSE' ? 'Another copy of the bot is already running; this one exits.' : `Lock failed: ${e.message}`);
    process.exit(0);
  });
  lock.listen(LOCK_PORT, '127.0.0.1', resolve);
});
writeFileSync(LOCK, String(process.pid));   // for people: which process is the bot
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(0));

// ---------- QR page (only until linked) ----------
let currentQr = null, qrServer = null;
function qrPage() {
  if (qrServer) return;
  qrServer = createServer(async (req, res) => {
    if (req.url === '/qr.png' && currentQr) {
      res.writeHead(200, { 'content-type': 'image/png', 'cache-control': 'no-store' });
      return res.end(await QRCode.toBuffer(currentQr, { width: 360, margin: 2 }));
    }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    res.end(`<!doctype html><meta name=viewport content="width=device-width"><title>Link Braintube bot</title>
<body style="font-family:Segoe UI,sans-serif;text-align:center;padding:24px;color:#1f3a5f">
<h2>Link the Braintube bot to your WhatsApp</h2>
<p>On your phone: WhatsApp → ⋮ → <b>Linked devices</b> → <b>Link a device</b>, then scan this code.</p>
${currentQr ? '<img id=q src="/qr.png" width=360 height=360 alt="QR code">' : '<p><b>Linked. You can close this page.</b></p>'}
<p style="color:#666">The code changes every few seconds; this page refreshes itself.</p>
<script>setTimeout(()=>location.reload(),4000)</script>`);
  }).listen(QR_PORT, '127.0.0.1', () => log(`QR code page: http://127.0.0.1:${QR_PORT}`));
}

// ---------- WhatsApp ----------
let sock = null, ready = false, channelJid = state.channelJid ?? null, busy = false, pairAsked = false;

async function connect() {
  const { state: auth, saveCreds } = await useMultiFileAuthState(AUTH);
  const { version } = await fetchLatestBaileysVersion().catch(() => ({ version: undefined }));
  sock = makeWASocket({
    auth, version, logger: pino({ level: 'silent' }), browser: Browsers.windows('Braintube Bot'),
    markOnlineOnConnect: false, syncFullHistory: false, shouldSyncHistoryMessage: () => false,
  });
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', async (u) => {
    if (u.qr && !auth.creds.registered) {
      if (PAIR && !pairAsked) {
        pairAsked = true;
        const code = await sock.requestPairingCode(PAIR);
        log(`PAIRING CODE: ${code}  (WhatsApp → Linked devices → Link a device → Link with phone number instead)`);
      } else if (!PAIR) { currentQr = u.qr; qrPage(); }
    }
    if (u.connection === 'open') {
      ready = true; currentQr = null;
      if (qrServer) { qrServer.close(); qrServer = null; }
      log('Connected to WhatsApp.');
      try {
        let meta = await sock.newsletterMetadata('invite', INVITE);
        // an invite lookup leaves out the viewer's role; a lookup by the channel's id includes it
        if (meta?.id && !meta.viewer_metadata?.role) meta = { ...meta, ...(await sock.newsletterMetadata('jid', meta.id).catch(() => null)) };
        const role = meta?.viewer_metadata?.role ?? 'unknown';
        log(`Channel: ${meta?.thread_metadata?.name?.text ?? '?'} (${meta?.id}), your role: ${role}`);
        if (/subscriber|guest/i.test(role)) { log('This WhatsApp account only follows the channel and cannot post in it. Not posting.'); channelJid = null; return; }
        if (!/owner|admin/i.test(role)) log('Role not reported by WhatsApp; posting anyway (WhatsApp refuses posts from non-admins).');
        channelJid = meta.id; state.channelJid = channelJid; saveState(state);
      } catch (e) { log('Channel lookup failed:', e.message); }
    }
    if (u.connection === 'close') {
      ready = false;
      const code = u.lastDisconnect?.error?.output?.statusCode;
      if (code === DisconnectReason.loggedOut) {
        log('WhatsApp logged this bot out (removed from Linked devices). Delete', AUTH, 'and run again to link.');
        process.exit(2);
      }
      log(`Connection closed (${code ?? 'no code'}); reconnecting in 15 s.`);
      setTimeout(() => connect().catch((e) => log('Reconnect failed:', e.message)), 15e3);
    }
  });
}

async function tick() {
  if (!ready || !channelJid || busy) return;
  if (!inHours() || postedToday() >= DAY_CAP) return;
  if (state.lastPostAt && Date.now() - Date.parse(state.lastPostAt) < GAP_MIN * 60e3) return;
  busy = true;
  let next;
  try {
    [next] = await queue();
    if (!next) return;
    const content = next.image ? { image: readFileSync(next.image), caption: next.text } : { text: next.text };
    await sock.sendMessage(channelJid, content);
    state.posted[next.key] = state.lastPostAt = new Date().toISOString();
    saveState(state);
    log('Posted', next.label);
  } catch (e) {
    log('Post failed:', next?.label ?? '', '-', e.message);
    if (next) { state.failed ??= {}; state.failed[next.key] = (state.failed[next.key] ?? 0) + 1; }  // skipped after 3 tries
    state.lastPostAt = new Date().toISOString(); saveState(state); // wait a gap before trying again
  } finally { busy = false; }
}

// keep running through a bad message or a network hiccup; Baileys reconnects by itself
process.on('uncaughtException', (e) => log('Error:', e?.stack ?? e));
process.on('unhandledRejection', (e) => log('Error:', e?.stack ?? e));
await connect();
setInterval(() => tick().catch((e) => log('tick:', e.message)), 60e3);
