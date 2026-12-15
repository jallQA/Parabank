'use strict';
/**
 * Proxy ALL /parabank/services_proxy/bank/*  →  ${API_URL}/parabank/services/bank/*
 *
 * Orden de cada petición:
 *   1. Exige sesión (401).
 *   2. Solo rutas conocidas (404).
 *   3. Seguridad: customerId (ruta o query) = el de la sesión; fromAccountId y accountId
 *      pertenecen al cliente de la sesión (403 {"message":"Forbidden"}).
 *   4. Capa de dificultad: latencia aleatoria (nivel ≥ 2) y 503 intermitente (nivel 3).
 *      El 503 se decide ANTES de llamar a la API: nunca se aplica una operación dos veces.
 *   5. Reenvía método, query y body; devuelve el mismo status, content-type y body.
 */
const express = require('express');
const api = require('./apiClient');

const router = express.Router();

const ROUTES = [
  { method: 'GET', re: /^customers\/([^/]+)$/, customerParam: 1 },
  { method: 'GET', re: /^customers\/([^/]+)\/accounts$/, customerParam: 1 },
  { method: 'GET', re: /^accounts\/([^/]+)$/, accountParam: 1 },
  { method: 'GET', re: /^accounts\/([^/]+)\/transactions$/, accountParam: 1 },
  { method: 'POST', re: /^createAccount$/, checkFromAccount: true, requireCustomerId: true, unstable: true },
  { method: 'POST', re: /^transfer$/, checkFromAccount: true, unstable: true },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const randomBetween = (min, max) => Math.floor(min + Math.random() * (max - min + 1));
const forbidden = (res) => res.status(403).json({ message: 'Forbidden' });

function param(req, name) {
  const v = req.query[name] ?? (req.body ? req.body[name] : undefined);
  return Array.isArray(v) ? v[0] : v;
}

async function ownedAccountIds(customerId) {
  const r = await api.getAccounts(customerId);
  if (!r.ok || !Array.isArray(r.json)) return new Set();
  return new Set(r.json.map((a) => Number(a.id)));
}

router.all('/parabank/services_proxy/bank/*', async (req, res, next) => {
  try {
    const user = req.session && req.session.user;
    if (!user) return res.status(401).json({ message: 'Unauthorized' });

    const rest = req.params[0] || '';
    const route = ROUTES.find((r) => r.method === req.method && r.re.test(rest));
    if (!route) return res.status(404).json({ message: 'Not found' });
    const match = rest.match(route.re);
    const sessionCustomerId = Number(user.customerId);

    // --- Seguridad ---------------------------------------------------------
    if (route.customerParam && Number(decodeURIComponent(match[route.customerParam])) !== sessionCustomerId) {
      return forbidden(res);
    }
    const queryCustomerId = param(req, 'customerId');
    if (queryCustomerId !== undefined && Number(queryCustomerId) !== sessionCustomerId) return forbidden(res);
    if (route.requireCustomerId && queryCustomerId === undefined) return forbidden(res);

    let accountToCheck = null;
    if (route.accountParam) accountToCheck = decodeURIComponent(match[route.accountParam]);
    if (route.checkFromAccount) accountToCheck = param(req, 'fromAccountId') ?? '';
    if (accountToCheck !== null) {
      const owned = await ownedAccountIds(sessionCustomerId);
      if (!/^\d+$/.test(String(accountToCheck).trim()) || !owned.has(Number(accountToCheck))) return forbidden(res);
    }

    // --- Capa de dificultad ------------------------------------------------
    const ui = req.ui;
    if (ui && ui.flags.randomLatency) await sleep(randomBetween(ui.delays.minMs, ui.delays.maxMs));
    if (ui && route.unstable && ui.flags.intermittentErrors && Math.random() < ui.failureRate) {
      return res.status(503).json({ message: 'Service temporarily unavailable' });
    }

    // --- Reenvío -----------------------------------------------------------
    const qIndex = req.originalUrl.indexOf('?');
    const search = qIndex >= 0 ? req.originalUrl.slice(qIndex) : '';
    const hasBody = !['GET', 'HEAD'].includes(req.method) && req.body && Object.keys(req.body).length > 0;
    let upstream;
    try {
      upstream = await api.request(req.method, `/${rest}`, { query: search, body: hasBody ? req.body : undefined });
    } catch (err) {
      console.error('[web] Error llamando a la API:', err.message);
      return res.status(502).json({ message: 'API unavailable' });
    }

    res.status(upstream.status);
    if (upstream.contentType) res.set('Content-Type', upstream.contentType);
    return res.send(upstream.text);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
