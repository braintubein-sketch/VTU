'use strict';
const { createHash } = require('node:crypto');
const { createApp } = require('./app');
const { send, ready } = require('./mail');

const PORT = process.env.PORT || 5000;
const SAVED = 'https://raw.githubusercontent.com/braintubein-sketch/VTU/counter/';

/** What GitHub saved last (students.yml); nothing if it cannot be read, then the visitors' cards bring the numbers back. */
const saved = (name) => fetch(SAVED + name, { signal: AbortSignal.timeout(4000) }).then((r) => r.json()).catch(() => ({}));

(async () => {
  // The signature must stay the same after a restart, so it is made from the key the server already has
  const secret = ready() ? createHash('sha256').update(`students:${process.env.RESEND_API_KEY}`).digest() : undefined;
  const [{ students: n }, files] = await Promise.all([saved('students.json'), saved('downloads.json')]);
  createApp({ send, ready, students: { saved: Number.isSafeInteger(n) && n > 0 ? n : 0, secret }, downloads: { saved: files, secret } }).listen(PORT, () => {
    console.log(`VTU Star forms server on port ${PORT}`);
    if (!ready()) console.error('RESEND_API_KEY is missing: the forms will ask visitors to send an email instead.');
  });
})();
