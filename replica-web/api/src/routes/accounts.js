'use strict';
const express = require('express');

const router = express.Router();

/** Los parámetros van en la query (como el original); se acepta también el body JSON. */
function param(req, name) {
  return req.query[name] ?? (req.body ? req.body[name] : undefined);
}

// GET /accounts/{accountId}
router.get('/accounts/:accountId', (req, res) => {
  res.json(req.app.locals.services.accounts.getAccount(req.params.accountId));
});

// GET /accounts/{accountId}/transactions
router.get('/accounts/:accountId/transactions', (req, res) => {
  res.json(req.app.locals.services.accounts.listTransactions(req.params.accountId));
});

// POST /createAccount?customerId=&newAccountType=&fromAccountId=
router.post('/createAccount', (req, res) => {
  const account = req.app.locals.services.accounts.createAccount({
    customerId: param(req, 'customerId'),
    newAccountType: param(req, 'newAccountType'),
    fromAccountId: param(req, 'fromAccountId'),
  });
  res.json(account);
});

module.exports = router;
module.exports.param = param;
