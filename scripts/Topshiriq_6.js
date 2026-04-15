import crypto from 'node:crypto';

const ism = 'Jahongir';

const hash = crypto
  .createHash('sha256')
  .update(ism)
  .digest('hex');

console.log('Ism:', ism);
console.log('Hash:', hash);