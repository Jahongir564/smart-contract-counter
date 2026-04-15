import crypto from 'node:crypto';

const parol = 'maxfiy_parol';

const hash = crypto
  .createHash('sha256')
  .update(parol)
  .digest('hex');

console.log('Parol xeshi:', hash);