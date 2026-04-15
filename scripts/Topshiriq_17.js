import crypto from 'node:crypto';

const blokRaqami = 'Blok_100';

const hash = crypto
  .createHash('sha256')
  .update(blokRaqami)
  .digest('hex');

console.log('Blok raqami hash:', hash);