import crypto from 'node:crypto';

const foydalanuvchi = 'Ali';

const hash = crypto
  .createHash('sha256')
  .update(foydalanuvchi)
  .digest('hex');

console.log('Foydalanuvchi:', foydalanuvchi);
console.log('Hash:', hash);