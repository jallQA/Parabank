'use strict';
const express = require('express');

const router = express.Router();

// POST /customers — interno (registro desde el servidor web)
router.post('/customers', (req, res) => {
  const customer = req.app.locals.services.customers.register(req.body);
  res.status(201).json(customer);
});

// GET /customers/{customerId}
router.get('/customers/:customerId', (req, res) => {
  res.json(req.app.locals.services.customers.getCustomer(req.params.customerId));
});

// GET /customers/{customerId}/accounts
router.get('/customers/:customerId/accounts', (req, res) => {
  res.json(req.app.locals.services.accounts.listByCustomer(req.params.customerId));
});

module.exports = router;
