'use strict';
const express = require('express');
const { resetDatabase, cleanDatabase } = require('../../../database/seed');
const { HttpError } = require('../middlewares/errorHandler');

const router = express.Router();

const UI_KEY_RE = /^(level|delayMinMs|delayMaxMs|failureRate|sessionWarningSeconds|flag\.[A-Za-z]+)$/;

function wantsUiSettings(req) {
  return /^(1|true|yes)$/i.test(String(req.query.uiSettings ?? ''));
}

// POST /initializeDB — restaura los datos semilla (john/demo, ids 12212/12345/14476).
// ?uiSettings=true también borra la configuración de la capa de UI.
router.post('/initializeDB', (req, res) => {
  const counts = resetDatabase(req.app.locals.db, { uiSettings: wantsUiSettings(req) });
  res.json({ message: 'Database initialized', counts });
});

// POST /cleanDB — vacía clientes, cuentas y transacciones.
router.post('/cleanDB', (req, res) => {
  const counts = cleanDatabase(req.app.locals.db, { uiSettings: wantsUiSettings(req) });
  res.json({ message: 'Database cleaned', counts });
});

// GET /uiSettings — configuración guardada de la capa de dificultad (tabla ui_settings)
router.get('/uiSettings', (req, res) => {
  const rows = req.app.locals.db.prepare('SELECT key, value FROM ui_settings ORDER BY key').all();
  res.json({ settings: Object.fromEntries(rows.map((r) => [r.key, r.value])) });
});

// PUT /uiSettings — body { settings: { key: value | null } }; null borra la clave
router.put('/uiSettings', (req, res) => {
  const settings = req.body && req.body.settings;
  if (!settings || typeof settings !== 'object' || Array.isArray(settings)) {
    throw new HttpError(400, 'Body must be { "settings": { key: value | null } }.');
  }
  const db = req.app.locals.db;
  const upsert = db.prepare('INSERT INTO ui_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
  const remove = db.prepare('DELETE FROM ui_settings WHERE key = ?');
  db.transaction(() => {
    for (const [key, value] of Object.entries(settings)) {
      if (!UI_KEY_RE.test(key)) throw new HttpError(400, `Unknown UI setting: ${key}`);
      if (value === null || value === undefined || value === '') remove.run(key);
      else upsert.run(key, String(value));
    }
  })();
  const rows = db.prepare('SELECT key, value FROM ui_settings ORDER BY key').all();
  res.json({ settings: Object.fromEntries(rows.map((r) => [r.key, r.value])) });
});

module.exports = router;
