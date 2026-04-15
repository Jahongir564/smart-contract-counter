import crypto from 'node:crypto';

const blok = 'OldingiHash + Malumot + Nonce';

const hash = crypto
  .createHash('sha256')
  .update(blok)
  .digest('hex');

console.log('Blokcheyn hash:', hash);

