// Polyfill para Node.js 18: hace 'crypto' global disponible en módulos CJS
if (!global.crypto) {
  global.crypto = require('crypto').webcrypto;
}
