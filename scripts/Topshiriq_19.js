import crypto from 'node:crypto';

const tasodifiy = Math.random().toString();

const hash = crypto
  .createHash('sha256')
  .update(tasodifiy)
  .digest('hex');

console.log('Tasodifiy son hash:', hash);