import crypto from 'node:crypto';

const tranzaksiya = 'Ali -> Vali : 5 BTC';

const hash = crypto
  .createHash('sha256')
  .update(tranzaksiya)
  .digest('hex');

console.log('Tranzaksiya xeshi:', hash);