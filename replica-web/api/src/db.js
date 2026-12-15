'use strict';
/**
 * Conexión SQLite de la API. La lógica de esquema/seed vive en database/seed.js,
 * que es la fuente única del estado inicial de la BD.
 */
const { openDatabase, ensureInitialized, resolveDbPath } = require('../../database/seed');

/**
 * Abre la BD y, si es nueva, crea el esquema y siembra los datos iniciales.
 * @param {string} dbPath ruta relativa a la raíz del proyecto, absoluta o ':memory:'
 */
function createDb(dbPath) {
  const db = openDatabase(dbPath);
  const seeded = ensureInitialized(db);
  if (seeded && dbPath !== ':memory:') {
    console.log(`[api] Base de datos nueva inicializada con los datos semilla: ${resolveDbPath(dbPath)}`);
  }
  return db;
}

module.exports = { createDb };
