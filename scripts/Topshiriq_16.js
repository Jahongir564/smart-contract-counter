import crypto from 'node:crypto';

const id = 'ID_2026';

const hash = crypto
  .createHash('sha256')
  .update(id)
  .digest('hex');

console.log('ID hash:', hash);