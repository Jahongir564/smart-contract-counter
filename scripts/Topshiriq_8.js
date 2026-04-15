import crypto from 'node:crypto';

const manzil = 'Toshkent';

const hash = crypto
  .createHash('sha256')
  .update(manzil)
  .digest('hex');

console.log('Manzil:', manzil);
console.log('Hash:', hash);