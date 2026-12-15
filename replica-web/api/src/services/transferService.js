'use strict';
const { HttpError } = require('../middlewares/errorHandler');
const { toCents, formatCurrency, parseId } = require('../utils/money');
const { todayIso } = require('../utils/dates');

/**
 * Transferencias entre cuentas.
 * - amount > 0 y máximo 2 decimales.
 * - Se permite origen = destino (el saldo neto no cambia).
 * - Sin control de saldo si allowOverdraft = true (comportamiento del original).
 */
function createTransferService(db, { allowOverdraft = true } = {}) {
  const stmt = {
    byId: db.prepare('SELECT * FROM accounts WHERE id = ?'),
    addToBalance: db.prepare('UPDATE accounts SET balance_cents = balance_cents + ? WHERE id = ?'),
    insertTx: db.prepare('INSERT INTO transactions (account_id, type, date, amount_cents, description) VALUES (?, ?, ?, ?, ?)'),
  };

  function transfer({ fromAccountId, toAccountId, amount }) {
    const fromId = parseId(fromAccountId);
    if (fromId === null) throw new HttpError(400, 'Invalid fromAccountId: must be a positive integer.');
    const toId = parseId(toAccountId);
    if (toId === null) throw new HttpError(400, 'Invalid toAccountId: must be a positive integer.');
    const cents = toCents(amount);
    if (cents === null || cents <= 0) {
      throw new HttpError(400, 'Invalid amount: must be a number greater than 0 with at most 2 decimals.');
    }

    db.transaction(() => {
      const from = stmt.byId.get(fromId);
      if (!from) throw new HttpError(404, `Could not find account #${fromId}`);
      const to = stmt.byId.get(toId);
      if (!to) throw new HttpError(404, `Could not find account #${toId}`);
      if (!allowOverdraft && from.balance_cents < cents) throw new HttpError(400, 'Insufficient funds');

      const date = todayIso();
      stmt.addToBalance.run(-cents, fromId);
      stmt.addToBalance.run(cents, toId);
      stmt.insertTx.run(fromId, 'Debit', date, cents, 'Funds Transfer Sent');
      stmt.insertTx.run(toId, 'Credit', date, cents, 'Funds Transfer Received');
    })();

    return `Successfully transferred ${formatCurrency(cents)} from account #${fromId} to account #${toId}`;
  }

  return { transfer };
}

module.exports = { createTransferService };
