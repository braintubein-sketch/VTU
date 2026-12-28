'use strict';
const { createApp } = require('./app');
const { send, ready } = require('./mail');

const PORT = process.env.PORT || 5000;
createApp({ send, ready }).listen(PORT, () => {
  console.log(`Braintube forms server on port ${PORT}`);
  if (!ready()) console.error('RESEND_API_KEY is missing: the forms will ask visitors to send an email instead.');
});
