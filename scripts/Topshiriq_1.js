import crypto from 'node:crypto';

const matn = 'Blokcheyn';

const hash = crypto
  .createHash('sha256')
  .update(matn)
  .digest('hex');

console.log('Matn:', matn);
console.log('SHA256:', hash);
