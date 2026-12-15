'use strict';
const request = require('supertest');
const { createDb } = require('../src/db');
const { createApp } = require('../src/app');

const BASE = '/parabank/services/bank';
const KEY = 'test-internal-key';

/** App con BD SQLite en memoria, ya sembrada con los datos iniciales. */
function createTestApp(overrides = {}) {
  const db = createDb(':memory:');
  const config = {
    nodeEnv: 'test',
    internalApiKey: KEY,
    allowPublicApi: false,
    allowOverdraft: true,
    ...overrides,
  };
  const app = createApp({ db, config, logger: false });
  return { app, db };
}

/** Cliente supertest que añade X-Internal-Key y el base path. */
function client(app) {
  const withKey = (req) => req.set('X-Internal-Key', KEY);
  return {
    get: (p) => withKey(request(app).get(BASE + p)),
    post: (p) => withKey(request(app).post(BASE + p)),
    put: (p) => withKey(request(app).put(BASE + p)),
  };
}

let counter = 0;
function newCustomer(extra = {}) {
  counter += 1;
  return {
    firstName: 'Juan',
    lastName: 'Prueba',
    address: { street: 'Av. Demo 123', city: 'Lima', state: 'LIM', zipCode: '15001' },
    phoneNumber: '999000111',
    ssn: '000-00-0000',
    username: `test_user_${Date.now()}_${counter}`,
    password: 'Secreto123',
    ...extra,
  };
}

module.exports = { BASE, KEY, createTestApp, client, newCustomer };
