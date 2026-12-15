'use strict';
const express = require('express');
const { param } = require('./accounts');

const router = express.Router();

// POST /login — interno. Body { username, password } → Customer o 401
router.post('/login', (req, res) => {
  const customer = req.app.locals.services.customers.login(param(req, 'username'), param(req, 'password'));
  res.json(customer);
});

module.exports = router;
