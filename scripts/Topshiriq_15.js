import crypto from 'node:crypto';

const faylNomi = 'hisobot.txt';

const hash = crypto
  .createHash('sha256')
  .update(faylNomi)
  .digest('hex');

console.log('Fayl hash:', hash);