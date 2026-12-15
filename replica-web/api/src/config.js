'use strict';
const path = require('path');

require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

function bool(value, fallback) {
  if (value === undefined || value === '') return fallback;
  return /^(1|true|yes|on)$/i.test(String(value).trim());
}

const config = {
  port: Number(process.env.API_PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  dbPath: process.env.DB_PATH || './database/parabank.db',
  internalApiKey: process.env.INTERNAL_API_KEY || 'dev-internal-key',
  allowPublicApi: bool(process.env.ALLOW_PUBLIC_API, false),
  allowOverdraft: bool(process.env.ALLOW_OVERDRAFT, true),
};

if (!process.env.INTERNAL_API_KEY) {
  console.warn('[api] INTERNAL_API_KEY no definido: se usa el valor de desarrollo "dev-internal-key".');
}

module.exports = config;
