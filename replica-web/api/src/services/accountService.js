'use strict';
const { HttpError } = require('../middlewares/errorHandler');
const { Money, parseId } = require('../utils/money');
const { todayIso, toEpochMs } = require('../utils/dates');

const ACCOUNT_TYPES = ['CHECKING', 'SAVINGS', 'LOAN']; // newAccountType 0, 1, 2
const MIN_OPENING_DEPOSIT_CENTS = 10000; // 100.00

function toAccount(row) {
  return {
    id: row.id,
    customerId: row.customer_id,
    type: row.type,
    balance: new Money(row.balance_cents),
  };
}

function toTransaction(row) {
  return {
    id: row.id,
    accountId: row.account_id,
    type: row.type,
    date: toEpochMs(row.date),
    amount: new Money(row.amount_cents),
    description: row.description,
  };
}

function createAccountService(db, customerService) {
  const stmt = {
    byId: db.prepare('SELECT * FROM accounts WHERE id = ?'),
    byCustomer: db.prepare('SELECT * FROM accounts WHERE customer_id = ? ORDER BY id'),
    insertAccount: db.prepare('INSERT INTO accounts (customer_id, type, balance_cents) VALUES (?, ?, ?)'),
    addToBalance: db.prepare('UPDATE accounts SET balance_cents = balance_cents + ? WHERE id = ?'),
    insertTx: db.prepare('INSERT INTO transactions (account_id, type, date, amount_cents, description) VALUES (?, ?, ?, ?, ?)'),
    txByAccount: db.prepare('SELECT * FROM transactions WHERE account_id = ? ORDER BY id'),
  };

  function requireAccountRow(accountId, label = 'accountId') {
    const id = parseId(accountId);
    if (id === null) throw new HttpError(400, `Invalid ${label}: must be a positive integer.`);
    const row = stmt.byId.get(id);
    if (!row) throw new HttpError(404, `Could not find account #${id}`);
    return row;
  }

  function listByCustomer(customerId) {
    const customer = customerService.requireCustomerRow(customerId);
    return stmt.byCustomer.all(customer.id).map(toAccount);
  }

  function getAccount(accountId) {
    return toAccount(requireAccountRow(accountId));
  }

  function listTransactions(accountId) {
    const account = requireAccountRow(accountId);
    return stmt.txByAccount.all(account.id).map(toTransaction);
  }

  /**
   * Abre una cuenta nueva con un depósito fijo de 100.00 tomado de fromAccountId.
   * Crea Debit "Funds Transfer Sent" en el origen y Credit "Funds Transfer Received" en la nueva.
   */
  function createAccount({ customerId, newAccountType, fromAccountId }) {
    const cid = parseId(customerId);
    if (cid === null) throw new HttpError(400, 'Invalid customerId: must be a positive integer.');
    const typeIndex = String(newAccountType ?? '').trim();
    if (!/^[0-2]$/.test(typeIndex)) throw new HttpError(400, 'Invalid newAccountType: must be 0 (CHECKING), 1 (SAVINGS) or 2 (LOAN).');
    const fromId = parseId(fromAccountId);
    if (fromId === null) throw new HttpError(400, 'Invalid fromAccountId: must be a positive integer.');
    const type = ACCOUNT_TYPES[Number(typeIndex)];

    const created = db.transaction(() => {
      customerService.requireCustomerRow(cid);
      const from = stmt.byId.get(fromId);
      if (!from || from.customer_id !== cid) {
        throw new HttpError(400, `Account #${fromId} does not exist or does not belong to customer #${cid}`);
      }
      if (from.balance_cents < MIN_OPENING_DEPOSIT_CENTS) throw new HttpError(400, 'Insufficient funds');

      const date = todayIso();
      stmt.addToBalance.run(-MIN_OPENING_DEPOSIT_CENTS, from.id);
      const info = stmt.insertAccount.run(cid, type, MIN_OPENING_DEPOSIT_CENTS);
      const newId = Number(info.lastInsertRowid);
      stmt.insertTx.run(from.id, 'Debit', date, MIN_OPENING_DEPOSIT_CENTS, 'Funds Transfer Sent');
      stmt.insertTx.run(newId, 'Credit', date, MIN_OPENING_DEPOSIT_CENTS, 'Funds Transfer Received');
      return stmt.byId.get(newId);
    })();

    return toAccount(created);
  }

  return { listByCustomer, getAccount, listTransactions, createAccount, requireAccountRow };
}

module.exports = { createAccountService, toAccount, toTransaction, ACCOUNT_TYPES, MIN_OPENING_DEPOSIT_CENTS };
