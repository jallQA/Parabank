'use strict';
/**
 * Capa de dificultad para testing de UI (sección 5.9).
 *
 * Fuentes de configuración, de menor a mayor prioridad:
 *   1. .env                (UI_LEVEL, UI_DELAY_MIN_MS, UI_DELAY_MAX_MS, UI_FAILURE_RATE, UI_SESSION_WARNING_SECONDS)
 *   2. tabla ui_settings   (editable desde /parabank/admin.htm; se lee vía API)
 *   3. ?uiLevel=N          (se guarda en la sesión; ?uiLevel=default la borra)
 *
 * Con nivel 0 todas las flags están apagadas, siempre: la réplica es idéntica al original.
 */
const config = require('./config');
const api = require('./apiClient');

/** Elementos de la capa, con el nivel a partir del cual se activan. */
const FLAG_DEFS = [
  { name: 'loader', level: 1, label: 'Loader global (#loadingOverlay) durante las peticiones AJAX' },
  { name: 'busyButtons', level: 1, label: 'Botones deshabilitados con "PROCESSING..." durante las peticiones' },
  { name: 'selectLoadingState', level: 1, label: 'Selects deshabilitados con "Loading accounts..." mientras cargan' },
  { name: 'confirmTransferModal', level: 1, label: 'Modal de confirmación en Transfer (#confirmTransferModal)' },
  { name: 'accountOpenedModal', level: 1, label: 'Modal de éxito en Open Account (#accountOpenedModal)' },
  { name: 'toasts', level: 1, label: 'Toasts (#toastContainer)' },
  { name: 'randomLatency', level: 2, label: 'Latencia aleatoria en el proxy (UI_DELAY_MIN_MS..UI_DELAY_MAX_MS)' },
  { name: 'delayedRender', level: 2, label: '#rightPanel aparece con retraso (300–800 ms)' },
  { name: 'animations', level: 2, label: 'Animaciones (resultados, toasts, banner)' },
  { name: 'cookieBanner', level: 2, label: 'Banner de cookies bloqueante (#cookieBanner)' },
  { name: 'termsModal', level: 2, label: 'Modal de Términos en Register (#termsModal, #acceptTerms)' },
  { name: 'slowSelectOptions', level: 2, label: 'Opciones de los selects llegan de una en una (150 ms)' },
  { name: 'intermittentErrors', level: 3, label: 'Errores 503 intermitentes con botón Reintentar (#retryBanner)' },
  { name: 'sessionWarning', level: 3, label: 'Aviso de sesión por expirar (#sessionWarningModal)' },
  { name: 'shadowDomModal', level: 3, label: 'Modal de confirmación dentro de <pb-confirm-dialog> (Shadow DOM)' },
  { name: 'autoDismissToasts', level: 3, label: 'Toasts que se cierran solos a los 4 s (sin botón cerrar)' },
];

const NUMERIC_SETTINGS = {
  delayMinMs: { env: 'delayMinMs', min: 0, max: 60000, integer: true },
  delayMaxMs: { env: 'delayMaxMs', min: 0, max: 60000, integer: true },
  failureRate: { env: 'failureRate', min: 0, max: 1, integer: false },
  sessionWarningSeconds: { env: 'sessionWarningSeconds', min: 5, max: 86400, integer: true },
};

const CACHE_TTL_MS = 2000;
let cache = { at: 0, settings: {} };

function parseLevel(value) {
  if (value === undefined || value === null || value === '') return null;
  const s = String(value).trim();
  return /^[0-3]$/.test(s) ? Number(s) : null;
}

function parseNumber(value, spec) {
  if (value === undefined || value === null || String(value).trim() === '') return null;
  const n = Number(value);
  if (Number.isNaN(n) || n < spec.min || n > spec.max) return null;
  if (spec.integer && !Number.isInteger(n)) return null;
  return n;
}

/** Configuración guardada (tabla ui_settings), con caché corta. */
async function loadStoredSettings({ force = false } = {}) {
  if (!force && Date.now() - cache.at < CACHE_TTL_MS) return cache.settings;
  try {
    const r = await api.getUiSettings();
    cache = { at: Date.now(), settings: (r.ok && r.json && r.json.settings) || {} };
  } catch (_) {
    // Si la API no responde, se usan los valores del .env
    cache = { at: Date.now(), settings: {} };
  }
  return cache.settings;
}

function invalidateCache() {
  cache = { at: 0, settings: {} };
}

/** Calcula la configuración efectiva para una petición. */
function buildUi(stored = {}, sessionLevel = null) {
  const envLevel = parseLevel(config.ui.level) ?? 0;
  const storedLevel = parseLevel(stored.level);
  let level = envLevel;
  let source = 'env';
  if (storedLevel !== null) {
    level = storedLevel;
    source = 'admin';
  }
  if (sessionLevel !== null && sessionLevel !== undefined) {
    level = sessionLevel;
    source = 'query';
  }

  const flags = {};
  for (const def of FLAG_DEFS) {
    let on = level >= def.level;
    const override = stored[`flag.${def.name}`];
    if (override === 'on') on = true;
    if (override === 'off') on = false;
    flags[def.name] = level > 0 && on;
  }

  const numbers = {};
  for (const [key, spec] of Object.entries(NUMERIC_SETTINGS)) {
    numbers[key] = parseNumber(stored[key], spec) ?? config.ui[spec.env];
  }
  const delayMinMs = Math.min(numbers.delayMinMs, numbers.delayMaxMs);
  const delayMaxMs = Math.max(numbers.delayMinMs, numbers.delayMaxMs);

  const delays = {
    minMs: delayMinMs,
    maxMs: delayMaxMs,
    renderMinMs: 300,
    renderMaxMs: 800,
    selectOptionMs: 150,
    toastMs: 4000,
    modalMs: 300,
    sessionWarningSeconds: numbers.sessionWarningSeconds,
    sessionCountdownSeconds: 30,
  };

  const bodyClasses = [];
  if (level > 0) bodyClasses.push(`ui-level-${level}`);
  if (flags.animations) bodyClasses.push('ui-anim');
  if (flags.delayedRender) bodyClasses.push('ui-delay-render');

  const client = { level, flags, delays };
  return {
    level,
    source,
    flags,
    delays,
    failureRate: numbers.failureRate,
    bodyClass: bodyClasses.join(' '),
    // JSON seguro para incrustar en <script>
    clientJson: JSON.stringify(client).replace(/</g, '\\u003c'),
  };
}

/**
 * Middleware: guarda ?uiLevel=N en la sesión y deja la configuración en req.ui / res.locals.ui.
 */
async function uiContext(req, res, next) {
  try {
    if (req.query && req.query.uiLevel !== undefined) {
      const raw = String(req.query.uiLevel);
      const parsed = parseLevel(raw);
      if (parsed !== null) req.session.uiLevel = parsed;
      else if (/^(default|reset|)$/i.test(raw)) delete req.session.uiLevel;
    }
    const stored = await loadStoredSettings();
    const sessionLevel = req.session ? parseLevel(req.session.uiLevel) : null;
    req.ui = buildUi(stored, sessionLevel);
    res.locals.ui = req.ui;
    next();
  } catch (err) {
    next(err);
  }
}

/**
 * Convierte el body del formulario de admin.htm en cambios para PUT /uiSettings.
 * Solo se tocan las claves presentes en el formulario; '' o 'auto' borran la clave.
 */
function settingsFromForm(body) {
  const changes = {};
  const errors = [];
  if (body.level !== undefined) {
    const v = String(body.level).trim();
    if (v === '') changes.level = null;
    else if (parseLevel(v) !== null) changes.level = v;
    else errors.push('Level must be 0, 1, 2 or 3.');
  }
  for (const def of FLAG_DEFS) {
    const key = `flag.${def.name}`;
    if (body[key] === undefined) continue;
    const v = String(body[key]).trim().toLowerCase();
    if (v === '' || v === 'auto') changes[key] = null;
    else if (v === 'on' || v === 'off') changes[key] = v;
    else errors.push(`${key} must be auto, on or off.`);
  }
  for (const [key, spec] of Object.entries(NUMERIC_SETTINGS)) {
    if (body[key] === undefined) continue;
    const v = String(body[key]).trim();
    if (v === '') {
      changes[key] = null;
      continue;
    }
    const n = parseNumber(v, spec);
    if (n === null) errors.push(`${key} must be ${spec.integer ? 'an integer' : 'a number'} between ${spec.min} and ${spec.max}.`);
    else changes[key] = String(n);
  }
  return { changes, errors };
}

module.exports = {
  FLAG_DEFS,
  NUMERIC_SETTINGS,
  parseLevel,
  buildUi,
  uiContext,
  loadStoredSettings,
  invalidateCache,
  settingsFromForm,
};
