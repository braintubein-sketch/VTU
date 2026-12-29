'use strict';
/**
 * VTU Star forms server.
 *
 * It passes on a message from the contact page and a file from the "Share your notes" page to
 * VTU Star's mailbox, and it counts how many students are on the website right now and how many
 * have used it so far, and how often each notes PDF was downloaded. It keeps nothing about anybody: no database, no accounts, no payments, no
 * list that can be read. So there is no student data here that could leak.
 */
const { createHmac, randomBytes, timingSafeEqual } = require('node:crypto');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const multer = require('multer');

// The website's address, and the old one as long as it is still open
const SITES = ['https://vtustar.com', 'https://www.vtustar.com'];
const MB = 1024 * 1024;
const MAX_FILE = 20 * MB;

/** One line of plain text: no control characters, no line breaks, spaces joined. */
const line = (v) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim() : '');
/** Several lines of plain text. */
const block = (v) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/g, '').trim() : '');
const isEmail = (v) => v.length <= 254 && /^[^\s@<>(),;:"[\]\\]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(v);

/** The real kind of a file, read from its content and not from its name. */
function fileKind(buf) {
  if (buf.subarray(0, 1024).includes('%PDF-')) return { ext: 'pdf', type: 'application/pdf' };
  if (buf.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 3, 4])) && buf.includes('[Content_Types].xml') && buf.includes('word/') && !buf.includes('vbaProject'))
    return { ext: 'docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
  if (buf.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]))) return { ext: 'doc', type: 'application/msword' };
  return null;
}

/** The visitor's address. Render sits behind Cloudflare, which sets this header itself on every request. */
function visitor(req) {
  const ip = String(req.headers['cf-connecting-ip'] || req.ip || 'unknown');
  return ip.includes(':') && !ip.includes('.') ? ip.split(':').slice(0, 4).join(':') : ip; // an IPv6 home owns a whole /64
}

/**
 * How many students are here right now. Every open website sends a random number now and then;
 * it is forgotten when it was not heard for "stay" milliseconds. No names, no addresses, nothing saved.
 */
function liveCounter({ clock = Date.now, stay = 100_000, max = 20_000 } = {}) {
  const seen = new Map(); // the one heard longest ago is always first
  let notes = 0;
  const forget = (id) => { if (seen.get(id)?.onNotes) notes -= 1; seen.delete(id); };
  return (id, onNotes) => {
    const now = clock(), known = seen.has(id);
    forget(id);
    for (const [k, v] of seen) { if (now - v.at < stay) break; forget(k); }
    if (seen.size < max) { seen.set(id, { at: now, onNotes }); if (onNotes) notes += 1; }
    return { known, online: seen.size, notes };
  };
}

/** Lets one address add at most "most" a day, so that one script cannot push a number up. */
function dailyShare(most, clock) {
  const today = new Map();
  let day = 0;
  return (address) => {
    const d = Math.floor(clock() / 86_400_000);
    if (d !== day) { day = d; today.clear(); }
    const n = today.get(address) || 0;
    if (n >= most || (!n && today.size >= 50_000)) return false;
    today.set(address, n + 1);
    return true;
  };
}

/** Our signature under a number that travels with the visitors, and the check that it is really ours. */
const signer = (secret, what) => (s) => createHmac('sha256', secret).update(`vtustar ${what} ${s}`).digest('hex').slice(0, 32);
const ours = (given, right) => given.length === right.length && timingSafeEqual(Buffer.from(given), Buffer.from(right));

/**
 * How many students have used the website so far: every browser is counted once, on its first visit.
 *
 * The free server forgets everything when it sleeps, so the total travels with the visitors: every answer
 * carries a card with the total and our signature, the browser keeps it and shows it next time. After a
 * restart the highest real card, or the copy GitHub saves (students.yml), brings the total back. A card
 * holds only that number, the same for everyone, so it says nothing about who carries it. A restart can
 * make the total a little too low for a while, never too high.
 */
function studentTotal({ saved = 0, secret = randomBytes(32), perAddress = 300, clock = Date.now } = {}) {
  const run = randomBytes(4).toString('hex'); // this start of the server
  const sign = signer(secret, 'students'), share = dailyShare(perAddress, clock);
  const counted = new Set(); // the first-visit numbers of browsers already counted: two tabs or a lost answer count once
  let before = saved, now = 0;
  const total = () => before + now;
  return {
    total,
    card: () => { const s = `${total()}.${run}`; return `${s}.${sign(s)}`; },
    show: (card) => {
      const m = /^((\d{1,9})\.([0-9a-f]{8}))\.([0-9a-f]{32})$/.exec(card);
      if (m && m[3] !== run && ours(m[4], sign(m[1]))) before = Math.max(before, Number(m[2]));
    },
    add: (address, browser) => {
      if (browser && counted.has(browser)) return;
      if (!share(address)) return;
      now += 1;
      if (browser && counted.size < 50_000) counted.add(browser);
    }
  };
}

/** A notes PDF of the website: "BCS301/module-1", "BAIL504/lab-manual", "BCS301/simp-questions" or "BCS508/mcq-questions". */
const isFile = (v) => typeof v === 'string' && /^[0-9A-Z]{5,12}\/(module-\d{1,2}|lab-manual|simp-questions|mcq-questions)$/.test(v);

/**
 * How often each notes PDF was downloaded. One visit counts once for one PDF, however often the button is pressed.
 * The numbers survive a restart like the number of students: GitHub saves a copy, and the visitors carry the
 * signed list. Like there, a restart can make a number a little too low for a while, never too high.
 */
function downloadCount({ saved = {}, secret = randomBytes(32), perAddress = 300, max = 3000, clock = Date.now } = {}) {
  const run = randomBytes(4).toString('hex');
  const sign = signer(secret, 'downloads'), share = dailyShare(perAddress, clock);
  const clean = (o) => Object.entries(o && typeof o === 'object' ? o : {}).filter(([f, n]) => isFile(f) && Number.isSafeInteger(n) && n > 0 && n < 1e9).sort(([a], [b]) => (a < b ? -1 : 1));
  const before = new Map(clean(saved)), now = new Map(), counted = new Set();
  const files = () => clean(Object.fromEntries([...before.keys(), ...now.keys()].map((f) => [f, (before.get(f) || 0) + (now.get(f) || 0)])));
  return {
    list: () => { const all = files(); return { files: Object.fromEntries(all), card: `${run}.${sign(run + JSON.stringify(all))}` }; },
    show: (old) => {
      const m = /^([0-9a-f]{8})\.([0-9a-f]{32})$/.exec(typeof old?.card === 'string' ? old.card : '');
      if (!m || m[1] === run) return;
      const all = clean(old.files);
      if (ours(m[2], sign(m[1] + JSON.stringify(all)))) for (const [f, n] of all) before.set(f, Math.max(before.get(f) || 0, n));
    },
    add: (file, visit, address) => {
      const key = `${visit} ${file}`;
      if (counted.has(key) || (!before.has(file) && !now.has(file) && before.size + now.size >= max) || !share(address)) return;
      if (counted.size >= 100_000) counted.clear();
      counted.add(key);
      now.set(file, (now.get(file) || 0) + 1);
    }
  };
}

/**
 * @param {object} o
 * @param {(mail: {subject: string, text: string, replyTo?: string, attachments?: {filename: string, content: Buffer}[]}) => Promise<void>} o.send
 */
function createApp({ send, ready = () => true, perHour = 10, perDay = 90, sites = SITES, live = {}, students = {}, downloads = {} }) {
  const app = express();
  app.set('trust proxy', 1);
  app.set('query parser', 'simple');
  app.use(helmet());
  app.use(cors({ origin: sites, methods: ['GET', 'POST'], allowedHeaders: ['Content-Type'], maxAge: 600 }));

  const say = (res, code, error) => res.status(code).json({ success: false, error });
  const limit = (windowMs, max, keyGenerator, error) => rateLimit({
    windowMs, limit: max, keyGenerator, standardHeaders: 'draft-7', legacyHeaders: false, validate: false,
    handler: (_req, res) => say(res, 429, error)
  });

  // Only VTU Star's own pages may use the counter and the forms
  const fromSite = (req, res, next) => (sites.includes(req.headers.origin) ? next() : say(res, 403, 'Please use the form on the VTU Star website.'));

  // Before the general limit: a whole hostel can share one address, and the counter must not use up its forms
  const count = liveCounter(live), all = studentTotal(students), pdfs = downloadCount(downloads);
  const isVisit = (id) => typeof id === 'string' && /^[0-9a-f]{24}$/.test(id);
  app.post('/api/live', fromSite, limit(60_000, 400, visitor, 'Too many requests.'), express.json({ limit: '1kb' }), (req, res) => {
    const { id, notes, first, card } = req.body || {};
    if (!isVisit(id)) return say(res, 400, 'Not a visit.');
    const { known, ...here } = count(id, notes === true);
    if (typeof card === 'string') all.show(card);
    if (isVisit(first)) all.add(visitor(req), first);
    else if (first === true && !known) all.add(visitor(req)); // pages opened before this was added
    res.set('Cache-Control', 'no-store').json({ ...here, total: all.total(), card: all.card() });
  });

  // The downloads of every notes PDF; a press on a download button sends the PDF's name along
  app.post('/api/downloads', fromSite, limit(60_000, 400, visitor, 'Too many requests.'), express.json({ limit: '150kb' }), (req, res) => {
    const { id, file, old } = req.body || {};
    if (!isVisit(id) || (file !== undefined && !isFile(file))) return say(res, 400, 'Not a download.');
    pdfs.show(old);
    if (file) pdfs.add(file, id, visitor(req));
    res.set('Cache-Control', 'no-store').json(pdfs.list());
  });

  app.use(limit(60_000, 60, visitor, 'Too many requests. Please try again in a minute.'));
  app.get('/api/students', (_req, res) => res.set('Cache-Control', 'no-store').json({ students: all.total() })); // GitHub saves this
  app.get('/api/downloads', (_req, res) => res.set('Cache-Control', 'no-store').json({ files: pdfs.list().files })); // and this
  app.get('/api/health', (_req, res) => res.json({ status: 'healthy', forms: ready() }));

  const perVisitor = limit(3_600_000, perHour, visitor, 'Too many messages. Please try again in an hour.');
  const inTotal = limit(86_400_000, perDay, () => 'all', 'The form is busy today. Please send an email.');
  const guard = [fromSite, perVisitor, inTotal];

  /** Sends the mail, and tells the visitor honestly if it did not go out. */
  const deliver = async (res, mail) => {
    try {
      await send(mail);
      res.status(201).json({ success: true });
    } catch (e) {
      console.error('Mail was not sent:', e.message);
      say(res, 502, 'Could not send right now.');
    }
  };

  app.post('/api/contact', guard, express.json({ limit: '20kb' }), async (req, res) => {
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    if (line(b.website)) return res.status(201).json({ success: true }); // a hidden box that only robots fill in
    const name = line(b.name), email = line(b.email), subject = line(b.subject), message = block(b.message);
    if (name.length < 2 || name.length > 80) return say(res, 400, 'Please write your name.');
    if (!isEmail(email)) return say(res, 400, 'Please check your email address.');
    if (!subject || subject.length > 120) return say(res, 400, 'Please choose what your message is about.');
    if (message.length < 10 || message.length > 5000) return say(res, 400, 'Please write a message of 10 to 5000 letters.');
    await deliver(res, {
      subject: `Contact form: ${subject}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\nAbout: ${subject}\n\n${message}\n\n--\nSent from the VTU Star contact page. Do not open links from people you do not know.`
    });
  });

  let busy = 0; // files are held in memory for a moment, so only a few at a time
  const oneAtATime = (_req, res, next) => {
    if (busy >= 3) return say(res, 503, 'Many files are arriving right now. Please try again in a minute.');
    busy += 1;
    res.on('close', () => { busy -= 1; });
    next();
  };
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_FILE, files: 1, fields: 12, fieldSize: 2000, fieldNameSize: 60, parts: 14 } });

  app.post('/api/contributions/upload', guard, oneAtATime, upload.single('file'), async (req, res) => {
    const b = req.body || {};
    if (line(b.website)) return res.status(201).json({ success: true });
    const name = line(b.userName), title = line(b.title), code = line(b.subjectCode).toUpperCase();
    const branch = line(b.branch), sem = line(b.semester);
    if (!req.file) return say(res, 400, 'Please choose a file.');
    if (name.length < 2 || name.length > 80) return say(res, 400, 'Please write your name.');
    if (!/^[A-Z0-9]{4,12}$/.test(code)) return say(res, 400, 'Please check the subject code.');
    if (!title || title.length > 150) return say(res, 400, "Please write what's in the file.");
    if (!/^[a-z0-9-]{1,30}$/i.test(branch) || !/^[1-8]$/.test(sem)) return say(res, 400, 'Please choose the branch and semester.');
    const kind = fileKind(req.file.buffer);
    if (!kind) return say(res, 415, 'Only PDF and Word files can be sent.');
    await deliver(res, {
      subject: `Notes from a student: ${code}`,
      text: `Name: ${name}\nSubject code: ${code}\nBranch and semester: ${branch}, ${sem}\nIn the file: ${title}\n\n--\nSent from the "Share your notes" page of VTU Star. Look at the file before you publish it.`,
      attachments: [{ filename: `${code}-notes.${kind.ext}`, content: req.file.buffer }] // our own name, never the sender's
    });
  });

  app.use((_req, res) => say(res, 404, 'Not found'));
  app.use((err, _req, res, _next) => {
    if (res.headersSent) return res.destroy();
    if (err.code === 'LIMIT_FILE_SIZE') return say(res, 413, 'The file is over 20 MB.');
    if (err instanceof multer.MulterError) return say(res, 400, 'Please send one file with the form.');
    if (err.status >= 400 && err.status < 500) return say(res, err.status, 'The form could not be read.');
    console.error('Error:', err.message);
    say(res, 500, 'Something went wrong.');
  });
  return app;
}

module.exports = { createApp, SITES };
