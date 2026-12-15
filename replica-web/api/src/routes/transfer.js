'use strict';
const express = require('express');
const { param } = require('./accounts');

const router = express.Router();

// POST /transfer?fromAccountId=&toAccountId=&amount=  → 200 text/plain
router.post('/transfer', (req, res) => {
  const message = req.app.locals.services.transfers.transfer({
    fromAccountId: param(req, 'fromAccountId'),
    toAccountId: param(req, 'toAccountId'),
    amount: param(req, 'amount'),
  });
  res.type('text/plain').send(message);
});

module.exports = router;
