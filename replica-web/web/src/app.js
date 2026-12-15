'use strict';
const fs = require('fs');
const path = require('path');
const express = require('express');
const session = require('express-session');
const morgan = require('morgan');

const config = require('./config');
const { uiContext } = require('./uiSettings');
const proxy = require('./proxy');
const pages = require('./routes/pages');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const VIEWS_DIR = path.join(__dirname, '..', 'views');

function parseCookies(header) {
  const out = {};
  for (const part of String(header || '').split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    if (k) out[k] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

/** res.page(view, locals, status): renderiza la vista dentro de views/layout.ejs. */
function pageRenderer(req, res, next) {
  res.page = (view, locals = {}, status = 200) => {
    const data = { ...res.locals, ...locals };
    req.app.render(view, data, (err, body) => {
      if (err) return next(err);
      req.app.render('layout', { ...data, body }, (err2, html) => {
        if (err2) return next(err2);
        res.status(status).type('html').send(html);
      });
    });
  };
  next();
}

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('view engine', 'ejs');
  app.set('views', VIEWS_DIR);

  app.use(morgan('dev'));

  // Raíz → index.htm
  app.get(['/', '/parabank', '/parabank/'], (req, res) => res.redirect('/parabank/index.htm'));

  // Estáticos (jQuery: si no se copió en postinstall, se sirve desde node_modules)
  app.get('/parabank/js/jquery.min.js', (req, res, next) => {
    const local = path.join(PUBLIC_DIR, 'js', 'jquery.min.js');
    if (fs.existsSync(local)) return next();
    try {
      return res.sendFile(require.resolve('jquery/dist/jquery.min.js'));
    } catch (err) {
      return next(err);
    }
  });
  app.use('/parabank', express.static(PUBLIC_DIR, { index: false }));

  // Sesión: cookie JSESSIONID (httpOnly, sameSite=lax)
  app.use(session({
    name: 'JSESSIONID',
    secret: config.sessionSecret,
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: { httpOnly: true, sameSite: 'lax', path: '/parabank', maxAge: 30 * 60 * 1000 },
  }));

  app.use('/parabank', express.urlencoded({ extended: false }));
  app.use('/parabank', express.json());
  app.use('/parabank', uiContext);
  app.use(pageRenderer);
  app.use((req, res, next) => {
    res.locals.user = (req.session && req.session.user) || null;
    const cookies = parseCookies(req.headers.cookie);
    res.locals.cookieConsent = (req.session && req.session.cookieConsent) || cookies.pb_cookie_consent || null;
    res.locals.title = 'ParaBank | Welcome | Online Banking';
    res.locals.privatePage = false;
    if (!res.locals.ui) res.locals.ui = null;
    next();
  });

  app.use(proxy);
  app.use(pages);

  // 404
  app.use((req, res) => {
    if (!res.locals.ui) return res.status(404).type('text').send('Not found');
    return res.page('error', { title: 'ParaBank | Error', message: 'The page you requested could not be found.' }, 404);
  });

  // 500
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    console.error('[web] Error no controlado:', err);
    if (req.path.startsWith('/parabank/services_proxy/')) {
      return res.status(500).json({ message: 'An internal error has occurred and has been logged.' });
    }
    if (!res.locals.ui || typeof res.page !== 'function') {
      return res.status(500).type('text').send('An internal error has occurred and has been logged.');
    }
    return res.page('error', { title: 'ParaBank | Error', message: 'An internal error has occurred and has been logged.' }, 500);
  });

  return app;
}

module.exports = { createApp };
