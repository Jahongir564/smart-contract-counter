import crypto from 'node:crypto';

const token = 'xavfsiz_token';

const hash = crypto
  .createHash('sha256')
  .update(token)
  .digest('hex');

console.log('Token hash:', hash);