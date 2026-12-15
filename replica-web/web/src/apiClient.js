'use strict';
/**
 * Cliente HTTP del servidor web hacia la API (fetch nativo).
 * Añade siempre X-Internal-Key y Accept: application/json.
 */
const config = require('./config');

const API_BASE = '/parabank/services/bank';
const DEFAULT_TIMEOUT_MS = 30000;

/**
 * @param {string} method
 * @param {string} pathname ruta relativa al base path, p. ej. '/customers/12212'
 * @param {object} [opts]
 * @param {string|object} [opts.query] querystring ya formado ('?a=1') u objeto
 * @param {any} [opts.body] se envía como JSON
 */
async function request(method, pathname, { query, body, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  let url = `${config.apiUrl}${API_BASE}${pathname}`;
  if (typeof query === 'string') {
    url += query;
  } else if (query && typeof query === 'object') {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) if (v !== undefined && v !== null) qs.append(k, String(v));
    const s = qs.toString();
    if (s) url += `?${s}`;
  }

  const headers = { 'X-Internal-Key': config.internalApiKey, Accept: 'application/json' };
  let payload;
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  const resp = await fetch(url, { method, headers, body: payload, signal: AbortSignal.timeout(timeoutMs) });
  const text = await resp.text();
  const contentType = resp.headers.get('content-type') || '';
  let json = null;
  if (contentType.includes('application/json') && text) {
    try {
      json = JSON.parse(text);
    } catch (_) {
      json = null;
    }
  }
  return { status: resp.status, ok: resp.ok, contentType, text, json };
}

module.exports = {
  request,
  register: (customer) => request('POST', '/customers', { body: customer }),
  login: (username, password) => request('POST', '/login', { body: { username, password } }),
  getCustomer: (customerId) => request('GET', `/customers/${encodeURIComponent(customerId)}`),
  getAccounts: (customerId) => request('GET', `/customers/${encodeURIComponent(customerId)}/accounts`),
  getUiSettings: () => request('GET', '/uiSettings', { timeoutMs: 5000 }),
  saveUiSettings: (settings) => request('PUT', '/uiSettings', { body: { settings } }),
  initializeDB: () => request('POST', '/initializeDB'),
  cleanDB: () => request('POST', '/cleanDB'),
};
