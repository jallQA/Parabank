'use strict';
const crypto = require('crypto');

function safeEqual(a, b) {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

/**
 * Exige el header X-Internal-Key (lo añade el proxy del servidor web).
 * Excepción: con NODE_ENV=development y ALLOW_PUBLIC_API=true se acepta sin header
 * (para probar la API directamente con Postman o curl).
 */
function internalAuth(config) {
  return function internalAuthMiddleware(req, res, next) {
    if (config.nodeEnv === 'development' && config.allowPublicApi) return next();
    const key = req.get('X-Internal-Key');
    if (key && safeEqual(key, config.internalApiKey)) return next();
    return res.status(401).json({ message: 'Unauthorized: missing or invalid X-Internal-Key header.' });
  };
}

module.exports = internalAuth;
