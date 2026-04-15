import crypto from 'node:crypto';

const sana = new Date().toString();

const hash = crypto
  .createHash('sha256')
  .update(sana)
  .digest('hex');

console.log('Sana:', sana);
console.log('Hash:', hash);