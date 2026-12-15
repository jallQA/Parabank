'use strict';
const bcrypt = require('bcryptjs');
const { HttpError } = require('../middlewares/errorHandler');
const { parseId } = require('../utils/money');

/** Saldo inicial de la cuenta CHECKING creada al registrarse (como el original). */
const INITIAL_BALANCE_CENTS = 51550;

/** Fila de BD → modelo Customer (nunca expone username ni password). */
function toCustomer(row) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    address: {
      street: row.street,
      city: row.city,
      state: row.state,
      zipCode: row.zip_code,
    },
    phoneNumber: row.phone_number || '',
    ssn: row.ssn,
  };
}

function str(v) {
  return v === undefined || v === null ? '' : String(v).trim();
}

/** Normaliza y valida el body de registro. Acepta address anidado o campos planos. */
function normalizeRegistration(body) {
  const b = body || {};
  const a = b.address || {};
  const data = {
    firstName: str(b.firstName),
    lastName: str(b.lastName),
    street: str(a.street ?? b.street),
    city: str(a.city ?? b.city),
    state: str(a.state ?? b.state),
    zipCode: str(a.zipCode ?? b.zipCode),
    phoneNumber: str(b.phoneNumber),
    ssn: str(b.ssn),
    username: str(b.username),
    password: b.password === undefined || b.password === null ? '' : String(b.password),
  };
  const required = [
    ['firstName', 'firstName'],
    ['lastName', 'lastName'],
    ['street', 'address.street'],
    ['city', 'address.city'],
    ['state', 'address.state'],
    ['zipCode', 'address.zipCode'],
    ['ssn', 'ssn'],
    ['username', 'username'],
    ['password', 'password'],
  ];
  const missing = required.filter(([key]) => !data[key]).map(([, label]) => label);
  if (missing.length) throw new HttpError(400, `Missing required fields: ${missing.join(', ')}.`);
  return data;
}

function createCustomerService(db) {
  const stmt = {
    byId: db.prepare('SELECT * FROM customers WHERE id = ?'),
    byUsername: db.prepare('SELECT * FROM customers WHERE username = ?'),
    insertCustomer: db.prepare(`
      INSERT INTO customers (first_name, last_name, street, city, state, zip_code, phone_number, ssn, username, password_hash)
      VALUES (@firstName, @lastName, @street, @city, @state, @zipCode, @phoneNumber, @ssn, @username, @passwordHash)`),
    insertAccount: db.prepare('INSERT INTO accounts (customer_id, type, balance_cents) VALUES (?, ?, ?)'),
  };

  /** Registro: crea cliente + cuenta CHECKING con 515.50 (sin transacción, como el original). */
  function register(body) {
    const data = normalizeRegistration(body);
    const passwordHash = bcrypt.hashSync(data.password, 10);
    const row = db.transaction(() => {
      if (stmt.byUsername.get(data.username)) throw new HttpError(409, 'This username already exists.');
      const info = stmt.insertCustomer.run({ ...data, passwordHash });
      stmt.insertAccount.run(info.lastInsertRowid, 'CHECKING', INITIAL_BALANCE_CENTS);
      return stmt.byId.get(info.lastInsertRowid);
    })();
    return toCustomer(row);
  }

  function login(username, password) {
    const u = str(username);
    const p = password === undefined || password === null ? '' : String(password);
    if (!u || !p) throw new HttpError(400, 'Please enter a username and password.');
    const row = stmt.byUsername.get(u);
    if (!row || !bcrypt.compareSync(p, row.password_hash)) {
      throw new HttpError(401, 'The username and password could not be verified.');
    }
    return toCustomer(row);
  }

  function requireCustomerRow(customerId) {
    const id = parseId(customerId);
    if (id === null) throw new HttpError(400, 'Invalid customerId: must be a positive integer.');
    const row = stmt.byId.get(id);
    if (!row) throw new HttpError(404, `Could not find customer #${id}`);
    return row;
  }

  function getCustomer(customerId) {
    return toCustomer(requireCustomerRow(customerId));
  }

  return { register, login, getCustomer, requireCustomerRow };
}

module.exports = { createCustomerService, toCustomer, INITIAL_BALANCE_CENTS };
