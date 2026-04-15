import crypto from 'node:crypto';

const text = 'Blockchain';

const hash = crypto
  .createHash('sha256')
  .update(text)
  .digest('hex');

console.log('Matn:', text);
console.log('SHA-256:', hash);