'use strict';
const fs = require('fs');
const path = require('path');
const express = require('express');
const morgan = require('morgan');
const YAML = require('yaml');
const swaggerUi = require('swagger-ui-express');

const internalAuth = require('./middlewares/internalAuth');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const { stringifyWithMoney } = require('./utils/money');
const { createCustomerService } = require('./services/customerService');
const { createAccountService } = require('./services/accountService');
const { createTransferService } = require('./services/transferService');

const BASE_PATH = '/parabank/services/bank';
const OPENAPI_FILE = path.join(__dirname, '..', 'openapi.yaml');

/** res.json que serializa los importes como 515.50 (2 decimales, sin comillas). */
function moneyJson(req, res, next) {
  res.json = function json(body) {
    if (!this.get('Content-Type')) this.type('application/json');
    return this.send(stringifyWithMoney(body));
  };
  next();
}

/**
 * Crea la app Express de la API.
 * @param {object} options
 * @param {import('better-sqlite3').Database} options.db conexión SQLite (archivo o :memory:)
 * @param {object} [options.config] ver src/config.js
 * @param {boolean} [options.logger] activa morgan
 */
function createApp({ db, config, logger } = {}) {
  if (!db) throw new Error('createApp requiere una conexión db');
  const cfg = config || require('./config');

  const app = express();
  app.disable('x-powered-by');

  const customers = createCustomerService(db);
  const accounts = createAccountService(db, customers);
  const transfers = createTransferService(db, { allowOverdraft: cfg.allowOverdraft });
  app.locals.db = db;
  app.locals.config = cfg;
  app.locals.services = { customers, accounts, transfers };

  if (logger ?? cfg.nodeEnv !== 'test') app.use(morgan('dev'));
  app.use(moneyJson);

  // Documentación OpenAPI (pública)
  const spec = YAML.parse(fs.readFileSync(OPENAPI_FILE, 'utf8'));
  app.get('/parabank/api-docs.json', (req, res) => res.json(spec));
  app.use('/parabank/api-docs', swaggerUi.serve, swaggerUi.setup(spec, { customSiteTitle: 'ParaBank (réplica local) API' }));
  app.get('/', (req, res) => res.redirect('/parabank/api-docs'));

  // API REST (protegida con X-Internal-Key)
  const api = express.Router();
  api.use(internalAuth(cfg));
  api.use(express.json());
  api.use(express.urlencoded({ extended: false }));
  api.use(require('./routes/customers'));
  api.use(require('./routes/accounts'));
  api.use(require('./routes/transfer'));
  api.use(require('./routes/auth'));
  api.use(require('./routes/admin'));
  app.use(BASE_PATH, api);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp, BASE_PATH };
