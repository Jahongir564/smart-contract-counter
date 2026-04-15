import crypto from 'node:crypto';

const login = 'foydalanuvchi_login';

const hash = crypto
  .createHash('sha256')
  .update(login)
  .digest('hex');

console.log('Login hash:', hash);