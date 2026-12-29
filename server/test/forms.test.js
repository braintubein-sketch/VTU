'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../app');

const SITE = 'https://vtustar.com';
const PDF = Buffer.from('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF');

/** Starts the server on a free port with a pretend mailbox. */
async function start(t, opts = {}) {
  const sent = [];
  const app = createApp({ send: async (m) => { if (opts.mailDown) throw new Error('secret-key-123 refused'); sent.push(m); }, ...opts });
  const server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  t.after(() => { server.closeAllConnections(); server.close(); });
  const url = `http://127.0.0.1:${server.address().port}`;
  const good = { name: 'Asha', email: 'asha@example.com', subject: 'Report a mistake', message: 'Module 2 has a wrong value.' };
  const contact = (body, headers = {}) => fetch(`${url}/api/contact`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: SITE, ...headers }, body: typeof body === 'string' ? body : JSON.stringify({ ...good, ...body })
  });
  const upload = (file, name = 'notes.pdf', fields = {}, headers = {}, more = 0) => {
    const f = new FormData();
    for (const [k, v] of Object.entries({ userName: 'Asha', subjectCode: 'bcs401', branch: 'cse', semester: '4', title: 'Module 3', ...fields })) f.append(k, v);
    for (let i = 0; i <= more; i++) if (file) f.append('file', new Blob([file], { type: 'application/pdf' }), name);
    return fetch(`${url}/api/contributions/upload`, { method: 'POST', headers: { Origin: SITE, ...headers }, body: f });
  };
  return { url, sent, contact, upload };
}

test('a normal message arrives once, with the visitor as the reply address', async (t) => {
  const s = await start(t);
  assert.equal((await s.contact({})).status, 201);
  assert.equal(s.sent.length, 1);
  assert.equal(s.sent[0].replyTo, 'asha@example.com');
  assert.match(s.sent[0].text, /wrong value/);
});

/** One sign of life from an open website. */
const visit = (s, n, notes, headers = {}) => fetch(`${s.url}/api/live`, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: SITE, ...headers },
  body: JSON.stringify({ id: typeof n === 'number' ? n.toString(16).padStart(24, '0') : n, notes })
});

test('the live counter counts every open website once and forgets those who left', async (t) => {
  let now = 1_000_000;
  const s = await start(t, { live: { clock: () => now } });
  const get = async (...a) => { const { online, notes } = await (await visit(s, ...a)).json(); return { online, notes }; };
  assert.deepEqual(await get(1, false), { online: 1, notes: 0 });
  assert.deepEqual(await get(2, true), { online: 2, notes: 1 });
  assert.deepEqual(await get(2, true), { online: 2, notes: 1 });
  now += 60_000;
  assert.deepEqual(await get(1, true), { online: 2, notes: 2 });
  assert.deepEqual(await get(1, false), { online: 2, notes: 1 });
  now += 60_000;
  assert.deepEqual(await get(1, false), { online: 1, notes: 0 });
});

test('the live counter takes only our own pages and only random numbers, and stays small', async (t) => {
  const s = await start(t, { live: { max: 3 } });
  assert.equal((await visit(s, 1, true, { Origin: 'https://evil.example' })).status, 403);
  for (const bad of ['', 'x', 'Asha', '<script>', 'a'.repeat(25), { a: 1 }, null]) assert.equal((await visit(s, bad, true)).status, 400);
  assert.equal((await visit(s, 'a'.repeat(3000), true)).status, 413);
  for (let i = 1; i <= 6; i++) await visit(s, i, true);
  const { online, notes } = await (await visit(s, 2, true)).json();
  assert.deepEqual({ online, notes }, { online: 3, notes: 3 });
  assert.equal((await fetch(`${s.url}/api/live`, { headers: { Origin: SITE } })).status, 404);
});

test('a hostel behind one address can be counted, and its forms still work', async (t) => {
  const s = await start(t);
  const r = await Promise.all(Array.from({ length: 150 }, (_, i) => visit(s, i + 1, i % 2 === 0)));
  assert.ok(r.every((x) => x.status === 200));
  const { online, notes } = await (await visit(s, 1, true)).json();
  assert.deepEqual({ online, notes }, { online: 150, notes: 75 });
  assert.equal((await s.contact({})).status, 201);
});

/** A page that says whether this browser is new, or shows its card. */
const come = async (s, n, more = {}, headers = {}) => (await fetch(`${s.url}/api/live`, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: SITE, ...headers },
  body: JSON.stringify({ id: n.toString(16).padStart(24, '0'), notes: false, ...more })
})).json();

test('every browser is counted once in the total', async (t) => {
  const s = await start(t, { students: { saved: 40 } });
  assert.equal((await come(s, 1, { first: true })).total, 41);
  assert.equal((await come(s, 1, { first: true })).total, 41); // the answer got lost and the page asks again
  const { card } = await come(s, 2, { first: true });
  assert.equal((await come(s, 2, { card })).total, 42);
  assert.equal((await come(s, 3, { card })).total, 42); // the next visit of the same browser
  assert.equal((await come(s, 4)).total, 42); // a browser that cannot keep the card is not counted
  assert.deepEqual(await (await fetch(`${s.url}/api/students`)).json(), { students: 42 });
});

test('a browser that comes back is never counted twice', async (t) => {
  const s = await start(t, { students: { saved: 7 } });
  const first = 'ab'.repeat(12); // kept in the browser, the same in all its tabs
  const [a, b] = await Promise.all([come(s, 1, { first }), come(s, 2, { first })]); // two tabs at the same moment
  assert.deepEqual([a.total, b.total].sort(), [8, 8]);
  assert.equal((await come(s, 9, { first })).total, 8); // the answer got lost and the student came back much later
  assert.equal((await come(s, 10, { card: a.card })).total, 8); // every later visit
  assert.equal((await come(s, 11, { first: 'cd'.repeat(12) })).total, 9); // somebody else
  assert.equal((await come(s, 12, { first: 'cd'.repeat(20) })).total, 9);
});

test('the total comes back after a restart, and is never too high', async (t) => {
  const secret = 'the same key';
  const a = await start(t, { students: { secret, saved: 100 } });
  const old = (await come(a, 1, { first: true })).card; // 101
  const last = (await come(a, 2, { first: true })).card; // 102
  const b = await start(t, { students: { secret, saved: 90 } });
  assert.equal((await come(b, 3, { first: true })).total, 91);
  assert.equal((await come(b, 1, { card: old })).total, 102);
  const now = await come(b, 2, { card: last });
  assert.equal(now.total, 103); // 102 before the restart and one new
  for (let i = 0; i < 5; i++) assert.equal((await come(b, 2, { card: now.card })).total, 103); // its own cards add nothing
});

test('nobody can write their own total or push it up', async (t) => {
  const s = await start(t, { students: { secret: 'k', saved: 10, perAddress: 5 } });
  const other = await start(t, { students: { secret: 'another key', saved: 99999 } });
  const { card } = await come(other, 1);
  const own = (await come(s, 1)).card;
  for (const bad of [card, own.replace(/^\d+/, '99999'), '99999', `99999.aaaaaaaa.${'0'.repeat(32)}`, '', 'x'.repeat(500), { total: 9 }, 99999, null, ['1']])
    assert.equal((await come(s, 1, { card: bad })).total, 10, JSON.stringify(bad));
  for (const first of ['true', 1, {}, null]) assert.equal((await come(s, 50, { first })).total, 10);
  for (let i = 100; i < 120; i++) await come(s, i, { first: true }, { 'cf-connecting-ip': '203.0.113.5' });
  assert.equal((await come(s, 1)).total, 15); // one address: only five a day here
  assert.equal((await come(s, 300, { first: true }, { 'cf-connecting-ip': '203.0.113.6' })).total, 16);
  assert.equal((await fetch(`${s.url}/api/students`, { method: 'POST', headers: { Origin: SITE } })).status, 404);
});

/** A notes page asking for the downloads, or a press on a download button. */
const load = async (s, n, more = {}, headers = {}) => {
  const r = await fetch(`${s.url}/api/downloads`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: SITE, ...headers }, body: JSON.stringify({ id: n.toString(16).padStart(24, '0'), ...more })
  });
  return r.status === 200 ? r.json() : r.status;
};

test('every download is counted, once for a visit, and saved by GitHub', async (t) => {
  const s = await start(t, { downloads: { saved: { 'BCS301/module-1': 4, 'BCS301/module-2': -3, evil: 7, 'BCS302/module-1': '9' } } });
  assert.deepEqual((await load(s, 1)).files, { 'BCS301/module-1': 4 });
  for (let i = 0; i < 3; i++) assert.deepEqual((await load(s, 1, { file: 'BCS301/module-1' })).files, { 'BCS301/module-1': 5 });
  await load(s, 1, { file: '1BMATS101/simp-questions' });
  await load(s, 3, { file: 'BAIL504/lab-manual' });
  assert.deepEqual((await load(s, 2, { file: 'BCS301/module-1' })).files, { '1BMATS101/simp-questions': 1, 'BAIL504/lab-manual': 1, 'BCS301/module-1': 6 });
  assert.deepEqual(await (await fetch(`${s.url}/api/downloads`)).json(), { files: { '1BMATS101/simp-questions': 1, 'BAIL504/lab-manual': 1, 'BCS301/module-1': 6 } });
});

test('the downloads come back after a restart, and are never too high', async (t) => {
  const secret = 'the same key', f = 'BCS301/module-1', g = 'BCS302/module-3';
  const a = await start(t, { downloads: { secret } });
  const old = await load(a, 1, { file: f });
  const last = await load(a, 2, { file: f });
  const b = await start(t, { downloads: { secret, saved: { [g]: 5 } } });
  assert.deepEqual((await load(b, 3, { file: f })).files, { [f]: 1, [g]: 5 });
  assert.deepEqual((await load(b, 2, { old: last })).files, { [f]: 3, [g]: 5 });
  const now = await load(b, 1, { old });
  assert.deepEqual(now.files, { [f]: 3, [g]: 5 });
  assert.deepEqual((await load(b, 1, { old: now })).files, { [f]: 3, [g]: 5 });
});

test('nobody can write their own downloads or push them up', async (t) => {
  const s = await start(t, { downloads: { secret: 'k', perAddress: 5, max: 7 } });
  const other = await start(t, { downloads: { secret: 'another key', saved: { 'BCS301/module-1': 99999 } } });
  const f = 'BCS301/module-1', strange = await load(other, 1), own = await load(s, 1);
  for (const old of [strange, { files: strange.files, card: own.card }, { files: strange.files, card: own.card.replace(/^.{8}/, 'aaaaaaaa') }, { files: strange.files }, 'x', 7, null, [], { card: 'a.b', files: null }])
    assert.deepEqual((await load(s, 1, { old })).files, {}, JSON.stringify(old));
  for (const file of ['', 'BCS301', 'bcs301/module-1', '../../etc/passwd', 'BCS301/module-1/x', '__proto__', '<b>/module-1', 7, {}, null]) assert.equal(await load(s, 1, { file }), 400, String(file));
  assert.equal(await load(s, 'zz', { file: f }), 400);
  assert.equal(await load(s, 1, { file: f }, { Origin: 'https://evil.example' }), 403);
  assert.equal(await load(s, 1, { old: 'x'.repeat(200_000) }), 413);
  for (let i = 1; i < 20; i++) await load(s, i, { file: f }, { 'cf-connecting-ip': '203.0.113.5' });
  assert.deepEqual((await load(s, 1)).files, { [f]: 5 }); // one address: only five a day here
  for (let i = 1; i < 20; i++) await load(s, i, { file: `BCS4${String(i).padStart(2, '0')}/module-1` }, { 'cf-connecting-ip': `203.0.113.${i + 10}` });
  assert.equal(Object.keys((await load(s, 1)).files).length, 7); // made-up names cannot fill the memory
});

test('nobody can read messages, buyers or accounts: the old doors are closed', async (t) => {
  const s = await start(t);
  await s.contact({});
  for (const p of ['/api/contact', '/api/fix-questions/submissions', '/api/admin/purchases', '/api/admin/stats', '/api/admin/purchases?password=x', '/api/payments/test-email', '/api/payments/plans', '/api/auth/me', '/api/contributions', '/assets/notes/', '/.env', '/server/index.js', '/..%2f.env', '/']) {
    const r = await fetch(s.url + p, { headers: { Origin: SITE, 'x-admin-password': 'x' } });
    const text = await r.text();
    assert.equal(r.status, 404, p);
    assert.doesNotMatch(text, /asha|example\.com/i, p);
  }
  for (const p of ['/api/auth/login', '/api/auth/register', '/api/payments/create-order', '/api/payments/verify', '/api/payments/webhook', '/api/fix-questions/submit', '/api/admin/send-pdf-email'])
    assert.equal((await fetch(s.url + p, { method: 'POST', headers: { Origin: SITE, 'Content-Type': 'application/json' }, body: '{}' })).status, 404, p);
});

test('other websites and scripts cannot use the forms', async (t) => {
  const s = await start(t);
  for (const Origin of ['https://evil.example', 'https://vtustar.com.evil.example', 'http://vtustar.com', 'https://braintube.site', 'null', '']) {
    const r = await s.contact({}, { Origin });
    assert.equal(r.status, 403, Origin);
    assert.notEqual(r.headers.get('access-control-allow-origin'), Origin || '*');
  }
  assert.equal((await s.upload(PDF, 'a.pdf', {}, { Origin: 'https://evil.example' })).status, 403);
  assert.equal(s.sent.length, 0);
});

test('a visitor cannot change the receiver or add mail headers', async (t) => {
  const s = await start(t);
  const r = await s.contact({ name: 'Asha\r\nBcc: all@example.com', subject: 'Hi\r\nBcc: all@example.com', to: 'victim@example.com', message: '<img src=x onerror=alert(1)> hello there' });
  assert.equal(r.status, 201);
  const m = s.sent[0];
  assert.doesNotMatch(m.subject, /[\r\n]/);
  assert.match(m.text, /^Name: Asha Bcc: all@example\.com\n/);
  assert.deepEqual(Object.keys(m).sort(), ['replyTo', 'subject', 'text']); // plain text only, no receiver, no html
  for (const email of ['a@b.com\r\nBcc: x@y.com,z@y.com', 'a@b.com,c@d.com', '<a@b.com>', 'a b@c.com', 'a@b', '@b.com'])
    assert.equal((await s.contact({ email })).status, 400, email);
});

test('wrong kinds of data are refused, and errors tell nothing', async (t) => {
  const s = await start(t, { perHour: 100 });
  for (const b of [{ email: { $gt: '' } }, { name: ['a', 'b'] }, { message: { $ne: null } }, { subject: 5 }, { message: 'x'.repeat(5001) }, { message: 'short' }, { name: '' }])
    assert.equal((await s.contact(b)).status, 400, JSON.stringify(b).slice(0, 50));
  for (const b of ['{bad json', '[]', 'null', '"text"', '{"__proto__":{"name":"x"}}']) {
    const r = await s.contact(b); const text = await r.text();
    assert.equal(r.status, 400, b);
    assert.doesNotMatch(text, /node_modules|SyntaxError|at /, b);
  }
  assert.equal((await s.contact('{"message":"' + 'x'.repeat(30000) + '"}')).status, 413);
  assert.equal(({}).name, undefined);
  assert.equal(s.sent.length, 0);
});

test('only real PDF and Word files pass, under a name we choose', async (t) => {
  const s = await start(t, { perHour: 100 });
  assert.equal((await s.upload(PDF, '../../../server/index.js')).status, 201);
  assert.equal(s.sent[0].attachments[0].filename, 'BCS401-notes.pdf');
  assert.ok(s.sent[0].attachments[0].content.equals(PDF));
  const zip = (names) => Buffer.concat([Buffer.from([0x50, 0x4b, 3, 4]), Buffer.from(names)]);
  assert.equal((await s.upload(zip('[Content_Types].xml word/document.xml'), 'a.docx')).status, 201);
  for (const [f, n] of [[Buffer.from('<script>alert(1)</script>'), 'a.pdf'], [Buffer.from('MZ\x90\x00 program'), 'notes.pdf.exe'], [zip('any.txt'), 'a.docx'], [zip('[Content_Types].xml word/vbaProject.bin'), 'a.docx'], [Buffer.alloc(0), 'a.pdf'], [Buffer.concat([Buffer.alloc(2000, 32), PDF]), 'a.pdf']])
    assert.equal((await s.upload(f, n)).status, 415, n);
  assert.equal((await s.upload(null)).status, 400);
  assert.equal((await s.upload(PDF, 'a.pdf', {}, {}, 1)).status, 400); // two files
  assert.equal((await s.upload(PDF, 'a.pdf', { subjectCode: '../../x' })).status, 400);
  assert.equal((await s.upload(PDF, 'a.pdf', { semester: '9' })).status, 400);
  assert.equal((await s.upload(PDF, 'a.pdf', { title: 'x'.repeat(3000) })).status, 400);
  assert.equal(s.sent.length, 2);
});

test('a file over 20 MB is refused', async (t) => {
  const s = await start(t);
  assert.equal((await s.upload(Buffer.concat([PDF, Buffer.alloc(20 * 1024 * 1024)]))).status, 413);
  assert.equal(s.sent.length, 0);
});

test('one visitor cannot flood the mailbox, and a made-up address does not help', async (t) => {
  const s = await start(t, { perHour: 3 });
  const codes = [];
  for (let i = 0; i < 5; i++) codes.push((await s.contact({}, { 'cf-connecting-ip': '203.0.113.7', 'x-forwarded-for': `10.0.0.${i}` })).status);
  assert.deepEqual(codes, [201, 201, 201, 429, 429]);
  assert.equal((await s.contact({}, { 'cf-connecting-ip': '203.0.113.8' })).status, 201); // another student is not blocked
  const v6 = [];
  for (let i = 0; i < 4; i++) v6.push((await s.contact({}, { 'cf-connecting-ip': `2001:db8:1:2::${i + 1}` })).status);
  assert.deepEqual(v6, [201, 201, 201, 429]);
});

test('many visitors together cannot flood it either', async (t) => {
  const s = await start(t, { perDay: 4 });
  const codes = [];
  for (let i = 0; i < 6; i++) codes.push((await s.contact({}, { 'cf-connecting-ip': `198.51.100.${i}` })).status);
  assert.deepEqual(codes, [201, 201, 201, 201, 429, 429]);
});

test('if the mail does not go out, the visitor is told, without inside details', async (t) => {
  const s = await start(t, { mailDown: true });
  const r = await s.contact({}); const text = await r.text();
  assert.equal(r.status, 502);
  assert.doesNotMatch(text, /secret|refused/);
});

test('robots that fill the hidden box are ignored', async (t) => {
  const s = await start(t);
  assert.equal((await s.contact({ website: 'http://spam.example' })).status, 201);
  assert.equal((await s.upload(PDF, 'a.pdf', { website: 'x' })).status, 201);
  assert.equal(s.sent.length, 0);
});

test('the VTU Star pages may call the server, and safe headers are set', async (t) => {
  const s = await start(t);
  const pre = await fetch(`${s.url}/api/contact`, { method: 'OPTIONS', headers: { Origin: SITE, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' } });
  assert.equal(pre.headers.get('access-control-allow-origin'), SITE);
  assert.equal(pre.headers.get('access-control-allow-credentials'), null);
  const r = await fetch(`${s.url}/api/health`);
  assert.deepEqual(await r.json(), { status: 'healthy', forms: true });
  assert.equal(r.headers.get('x-powered-by'), null);
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.match(r.headers.get('content-security-policy'), /default-src 'self'/);
  assert.match(r.headers.get('strict-transport-security'), /max-age=/);
});

test('forms work from both addresses of the website, and no longer from the old one', async (t) => {
  const s = await start(t);
  for (const Origin of ['https://vtustar.com', 'https://www.vtustar.com']) assert.equal((await s.contact({}, { Origin })).status, 201, Origin);
  assert.equal(s.sent.length, 2);
});
