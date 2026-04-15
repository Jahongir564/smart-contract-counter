import crypto from 'node:crypto';

const blokMalumot = '1-blok maʼlumotlari';

const hash = crypto
  .createHash('sha256')
  .update(blokMalumot)
  .digest('hex');

console.log('Blok hash:', hash);