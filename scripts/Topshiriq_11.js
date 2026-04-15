import crypto from 'node:crypto';

const hujjat = 'Muhim hujjat';

const hash = crypto
  .createHash('sha256')
  .update(hujjat)
  .digest('hex');

console.log('Hujjat hash:', hash);