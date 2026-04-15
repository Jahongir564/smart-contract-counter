import crypto from 'node:crypto';

const telefon = '998901234567';

const hash = crypto
  .createHash('sha256')
  .update(telefon)
  .digest('hex');

console.log('Telefon hash:', hash);