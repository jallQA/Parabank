'use strict';
const path = require('path');

require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

function num(value, fallback) {
  const n = Number(value);
  return value === undefined || value === '' || Number.isNaN(n) ? fallback : n;
}

const config = {
  port: num(process.env.WEB_PORT, 8080),
  nodeEnv: process.env.NODE_ENV || 'development',
  apiUrl: (process.env.API_URL || 'http://localhost:3000').replace(/\/+$/, ''),
  internalApiKey: process.env.INTERNAL_API_KEY || 'dev-internal-key',
  sessionSecret: process.env.SESSION_SECRET || 'parabank-replica-dev-secret',
  // Valores por defecto de la capa de dificultad (prioridad más baja: .env)
  ui: {
    level: num(process.env.UI_LEVEL, 0),
    delayMinMs: num(process.env.UI_DELAY_MIN_MS, 300),
    delayMaxMs: num(process.env.UI_DELAY_MAX_MS, 2500),
    failureRate: num(process.env.UI_FAILURE_RATE, 0.15),
    sessionWarningSeconds: num(process.env.UI_SESSION_WARNING_SECONDS, 120),
  },
};

module.exports = config;
