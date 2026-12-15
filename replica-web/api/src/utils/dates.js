'use strict';

/**
 * Fecha "del día" como medianoche UTC en ISO 8601, igual que el original
 * (p. ej. 1797292800000 → 2026-12-14T00:00:00.000Z).
 */
function todayIso(now = new Date()) {
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())).toISOString();
}

/** ISO 8601 → epoch en milisegundos. */
function toEpochMs(iso) {
  return Date.parse(iso);
}

module.exports = { todayIso, toEpochMs };
