import crypto from 'node:crypto';

const email = 'foydalanuvchi@mail.com';

const hash = crypto
  .createHash('sha256')
  .update(email)
  .digest('hex');

console.log('Email xeshi:', hash);