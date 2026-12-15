'use strict';
const express = require('express');
const api = require('../apiClient');
const requireAuth = require('../middlewares/requireAuth');
const { validateRegister } = require('../validators/registerValidator');
const { FLAG_DEFS, NUMERIC_SETTINGS, loadStoredSettings, invalidateCache, settingsFromForm } = require('../uiSettings');
const config = require('../config');

const router = express.Router();
const B = '/parabank';

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const TITLES = {
  index: 'ParaBank | Welcome | Online Banking',
  register: 'ParaBank | Register for Free Online Account Access',
  customerCreated: 'ParaBank | Customer Created',
  overview: 'ParaBank | Accounts Overview',
  openaccount: 'ParaBank | Open Account',
  transfer: 'ParaBank | Transfer Funds',
  activity: 'ParaBank | Transaction Activity',
  admin: 'ParaBank | Administration',
  error: 'ParaBank | Error',
};

/**
 * Inicia la sesión del cliente regenerando el id (evita fijación de sesión),
 * conservando el nivel de UI elegido con ?uiLevel y el consentimiento de cookies.
 */
function establishSession(req, user) {
  const keep = { uiLevel: req.session.uiLevel, cookieConsent: req.session.cookieConsent };
  return new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      for (const [k, v] of Object.entries(keep)) if (v !== undefined) req.session[k] = v;
      req.session.user = user;
      req.session.save((err2) => (err2 ? reject(err2) : resolve()));
    });
  });
}

function errorPage(res, message, status = 200) {
  return res.page('error', { title: TITLES.error, message }, status);
}

// ---------------------------------------------------------------------------
// Públicas
// ---------------------------------------------------------------------------
router.get([`${B}/index.htm`, `${B}/home.htm`], (req, res) => res.page('index', { title: TITLES.index }));

// --- Register (5.1) ---------------------------------------------------------
router.get(`${B}/register.htm`, (req, res) => {
  res.page('register', { title: TITLES.register, values: {}, errors: {} });
});

router.post(`${B}/register.htm`, asyncHandler(async (req, res) => {
  const { values, errors, customer } = validateRegister(req.body, { requireTerms: req.ui.flags.termsModal });
  if (!customer) return res.page('register', { title: TITLES.register, values, errors });

  const r = await api.register(customer);
  if (r.status === 409) {
    return res.page('register', {
      title: TITLES.register,
      values,
      errors: { 'customer.username': 'This username already exists.' },
    });
  }
  if (r.status !== 201 || !r.json) {
    console.error(`[web] Registro rechazado por la API (${r.status}): ${r.text}`);
    return errorPage(res, 'An internal error has occurred and has been logged.', 500);
  }

  await establishSession(req, {
    customerId: r.json.id,
    username: customer.username,
    firstName: r.json.firstName,
    lastName: r.json.lastName,
  });
  res.locals.user = req.session.user;
  return res.page('register-success', { title: TITLES.customerCreated, username: customer.username });
}));

// --- Login / Logout (5.2) ---------------------------------------------------
router.get(`${B}/login.htm`, (req, res) => res.redirect(`${B}/index.htm`));

router.post(`${B}/login.htm`, asyncHandler(async (req, res) => {
  const username = String(req.body.username || '').trim();
  const password = String(req.body.password || '');
  if (!username || !password) return errorPage(res, 'Please enter a username and password.');

  const r = await api.login(username, password);
  if (r.status !== 200 || !r.json) return errorPage(res, 'The username and password could not be verified.');

  await establishSession(req, {
    customerId: r.json.id,
    username,
    firstName: r.json.firstName,
    lastName: r.json.lastName,
  });
  return res.redirect(`${B}/overview.htm`);
}));

router.get(`${B}/logout.htm`, (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('JSESSIONID', { path: B });
    return res.redirect(`${B}/index.htm`);
  });
});

// --- Sesión y cookies (capa de dificultad) -----------------------------------
router.get(`${B}/session/keepalive`, (req, res) => {
  if (!req.session || !req.session.user) return res.status(401).json({ message: 'Session expired' });
  req.session.lastKeepAlive = Date.now();
  return res.status(204).end();
});

router.post(`${B}/cookie-consent`, (req, res) => {
  const choice = req.body.choice === 'rejected' ? 'rejected' : 'accepted';
  req.session.cookieConsent = choice;
  res.cookie('pb_cookie_consent', choice, { path: B, maxAge: 365 * 24 * 3600 * 1000, sameSite: 'lax' });
  res.status(204).end();
});

// --- Admin Page: configuración de la capa de UI y reset de BD (5.9) ----------
async function renderAdmin(req, res, { message = null, errors = [], status = 200 } = {}) {
  const stored = await loadStoredSettings({ force: true });
  res.page('admin', {
    title: TITLES.admin,
    stored,
    flagDefs: FLAG_DEFS,
    numericSettings: NUMERIC_SETTINGS,
    envUi: config.ui,
    sessionLevel: req.session.uiLevel,
    message,
    errors,
  }, status);
}

router.get(`${B}/admin.htm`, asyncHandler(async (req, res) => renderAdmin(req, res)));

router.post(`${B}/admin.htm`, asyncHandler(async (req, res) => {
  const action = String(req.body.action || 'save');

  if (action === 'reset' || action === 'clean') {
    const r = action === 'reset' ? await api.initializeDB() : await api.cleanDB();
    if (!r.ok) return renderAdmin(req, res, { errors: [`The API returned ${r.status}: ${r.text}`] });
    return renderAdmin(req, res, {
      message: action === 'reset'
        ? 'Database initialized: seed data restored (john / demo).'
        : 'Database cleaned: customers, accounts and transactions removed.',
    });
  }

  const { changes, errors } = settingsFromForm(req.body);
  if (errors.length) return renderAdmin(req, res, { errors, status: 400 });
  if (Object.keys(changes).length) {
    const r = await api.saveUiSettings(changes);
    invalidateCache();
    if (!r.ok) return renderAdmin(req, res, { errors: [`The API returned ${r.status}: ${r.text}`] });
  }
  return renderAdmin(req, res, { message: 'Settings saved.' });
}));

// --- Páginas no implementadas -----------------------------------------------
const PUBLIC_NOT_IMPLEMENTED = {
  'about.htm': 'About Us',
  'services.htm': 'Services',
  'products.htm': 'Products',
  'locations.htm': 'Locations',
  'sitemap.htm': 'Site Map',
  'contact.htm': 'Contact Us',
  'lookup.htm': 'Customer Lookup',
};
for (const [page, heading] of Object.entries(PUBLIC_NOT_IMPLEMENTED)) {
  router.get(`${B}/${page}`, (req, res) => res.page('notimplemented', { title: `ParaBank | ${heading}`, heading }));
}

// ---------------------------------------------------------------------------
// Privadas (requieren sesión)
// ---------------------------------------------------------------------------
const privatePage = (req, res, next) => {
  res.locals.privatePage = true;
  next();
};

router.get(`${B}/overview.htm`, requireAuth, privatePage, (req, res) => res.page('overview', { title: TITLES.overview }));
router.get(`${B}/openaccount.htm`, requireAuth, privatePage, (req, res) => res.page('openaccount', { title: TITLES.openaccount }));
router.get(`${B}/transfer.htm`, requireAuth, privatePage, (req, res) => res.page('transfer', { title: TITLES.transfer }));
router.get(`${B}/activity.htm`, requireAuth, privatePage, (req, res) => {
  const id = String(req.query.id || '').trim();
  if (!/^\d+$/.test(id)) return errorPage(res, 'An internal error has occurred and has been logged.', 500);
  return res.page('activity', { title: TITLES.activity, accountId: Number(id) });
});

const PRIVATE_NOT_IMPLEMENTED = {
  'billpay.htm': 'Bill Pay',
  'findtrans.htm': 'Find Transactions',
  'updateprofile.htm': 'Update Contact Info',
  'requestloan.htm': 'Request Loan',
};
for (const [page, heading] of Object.entries(PRIVATE_NOT_IMPLEMENTED)) {
  router.get(`${B}/${page}`, requireAuth, privatePage, (req, res) =>
    res.page('notimplemented', { title: `ParaBank | ${heading}`, heading }));
}

module.exports = router;
