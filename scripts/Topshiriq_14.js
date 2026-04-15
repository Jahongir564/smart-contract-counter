import crypto from 'node:crypto';

const xabar = 'Salom dunyo';

const hash = crypto
  .createHash('sha256')
  .update(xabar)
  .digest('hex');

console.log('Xabar hash:', hash);