'use strict';
/**
 * Utilidades de dinero. Internamente todo va en céntimos (enteros).
 * La API expone números con exactamente 2 decimales (515.50), como el original.
 */
const crypto = require('crypto');

const AMOUNT_RE = /^\d+(\.\d{1,2})?$/;
const MARK = `__money_${crypto.randomBytes(4).toString('hex')}__`;
const MARK_RE = new RegExp(`"${MARK}(-?\\d+\\.\\d{2})${MARK}"`, 'g');

/** "50", "50.5", "50.55" o 50 → céntimos. Devuelve null si no es un importe válido (≥ 0, máx. 2 decimales). */
function toCents(value) {
  if (value === undefined || value === null) return null;
  const s = String(value).trim();
  if (!AMOUNT_RE.test(s)) return null;
  const [int, dec = ''] = s.split('.');
  const cents = Number(int) * 100 + Number((dec + '00').slice(0, 2));
  return Number.isSafeInteger(cents) ? cents : null;
}

/** 51550 → "515.50" */
function centsToPlain(cents) {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, '0')}`;
}

/** 5000 → "$50.00"; 123456 → "$1,234.56"; -500 → "-$5.00" */
function formatCurrency(cents) {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  const int = Math.floor(abs / 100).toLocaleString('en-US');
  return `${sign}$${int}.${String(abs % 100).padStart(2, '0')}`;
}

/** Valor monetario que se serializa en JSON como número con 2 decimales. */
class Money {
  constructor(cents) {
    this.cents = cents;
  }
  toJSON() {
    return `${MARK}${centsToPlain(this.cents)}${MARK}`;
  }
}

/** JSON.stringify que deja los Money como 515.50 (número, sin comillas). */
function stringifyWithMoney(body) {
  return JSON.stringify(body).replace(MARK_RE, '$1');
}

/** Ids enteros positivos. Devuelve null si no lo es. */
function parseId(value) {
  if (value === undefined || value === null) return null;
  const s = String(value).trim();
  if (!/^\d{1,15}$/.test(s)) return null;
  const n = Number(s);
  return n > 0 ? n : null;
}

module.exports = { toCents, centsToPlain, formatCurrency, Money, stringifyWithMoney, parseId };
