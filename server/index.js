'use strict';
const { createHash } = require('node:crypto');
const { createApp } = require('./app');
const { send, ready } = require('./mail');

const PORT = process.env.PORT || 5000;
const SAVED = 'https://raw.githubusercontent.com/braintubein-sketch/VTU/counter/students.json';

/** The number of students that GitHub saved last; 0 if it cannot be read (the visitors' cards bring it back). */
async function savedStudents() {
  try {
    const n = (await (await fetch(SAVED, { signal: AbortSignal.timeout(4000) })).json()).students;
    return Number.isSafeInteger(n) && n > 0 ? n : 0;
  } catch { return 0; }
}

(async () => {
  // The signature must stay the same after a restart, so it is made from the key the server already has
  const secret = ready() ? createHash('sha256').update(`students:${process.env.RESEND_API_KEY}`).digest() : undefined;
  createApp({ send, ready, students: { saved: await savedStudents(), secret } }).listen(PORT, () => {
    console.log(`VTU Star forms server on port ${PORT}`);
    if (!ready()) console.error('RESEND_API_KEY is missing: the forms will ask visitors to send an email instead.');
  });
})();
