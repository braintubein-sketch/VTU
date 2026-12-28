'use strict';
/** Sends a mail to Braintube's own mailbox. The receiver is fixed here: a visitor can never choose it. */
const TO = process.env.ADMIN_EMAIL || 'braintube.in@gmail.com';

const ready = () => Boolean(process.env.RESEND_API_KEY);

async function send({ subject, text, replyTo, attachments = [] }) {
  if (!ready()) throw new Error('RESEND_API_KEY is not set in Render');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Braintube website <noreply@braintube.site>', to: [TO], subject, text, reply_to: replyTo,
      attachments: attachments.map((a) => ({ filename: a.filename, content: a.content.toString('base64') }))
    }),
    signal: AbortSignal.timeout(60_000)
  });
  if (!r.ok) throw new Error(`the mail service answered ${r.status}`);
}

module.exports = { send, ready };
