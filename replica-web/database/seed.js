'use strict';
/**
 * Mecanismo de limpieza y restauración de datos de la réplica.
 *
 * Es la única pieza que sabe "cómo es la base de datos inicial". La usan:
 *   - database/init.js            (crear el .db la primera vez o con --reset)
 *   - api/src/db.js               (autoinicializa la BD al arrancar la API si está vacía)
 *   - POST /initializeDB y /cleanDB de la API (y el botón "Reset DB" de admin.htm)
 *   - los tests de Jest (BD en memoria) y el globalSetup de Playwright
 *
 * A diferencia de `init.js --reset` (que borra el archivo), restaurar NO borra el archivo:
 * vacía las tablas, reinicia los contadores de ids y vuelve a cargar seed.sql dentro de una
 * transacción. Por eso funciona aunque la API esté levantada y con la BD abierta.
 *
 * Uso por línea de comandos (desde la raíz del proyecto):
 *   npm run db:seed                     → restaura los datos iniciales (incluye ui_settings)
 *   node database/seed.js --keep-ui     → restaura, pero conserva la configuración de UI
 *   npm run db:clean                    → vacía clientes, cuentas y transacciones (sin john)
 *   node database/seed.js --db <ruta>   → trabaja sobre otra BD
 */
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');

const ROOT_DIR = path.resolve(__dirname, '..');
const SCHEMA_FILE = path.join(__dirname, 'schema.sql');
const SEED_FILE = path.join(__dirname, 'seed.sql');
const DEFAULT_DB_PATH = './database/parabank.db';

const DEMO_USER = { username: 'john', password: 'demo' };
// Orden de borrado respetando las claves foráneas.
const BUSINESS_TABLES = ['transactions', 'accounts', 'customers'];
// Primer id de cada tabla (debe coincidir con seed.sql).
const SEQUENCE_START = { customers: 12212, accounts: 12345, transactions: 14476 };

let demoHashCache = null;
function demoPasswordHash() {
  if (!demoHashCache) demoHashCache = bcrypt.hashSync(DEMO_USER.password, 10);
  return demoHashCache;
}

/** Carga el .env de la raíz del proyecto (si existe). */
function loadEnv() {
  try {
    require('dotenv').config({ path: path.join(ROOT_DIR, '.env') });
  } catch (_) {
    /* dotenv es opcional para este módulo */
  }
}

/** Resuelve DB_PATH relativo a la raíz del proyecto. Admite ':memory:'. */
function resolveDbPath(dbPath) {
  const value = dbPath || process.env.DB_PATH || DEFAULT_DB_PATH;
  if (value === ':memory:' || path.isAbsolute(value)) return value;
  return path.resolve(ROOT_DIR, value);
}

/** Abre (o crea) la BD con los pragmas de la réplica. */
function openDatabase(dbPath) {
  const file = resolveDbPath(dbPath);
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  if (file !== ':memory:') db.pragma('journal_mode = WAL');
  db.pragma('busy_timeout = 5000');
  db.pragma('foreign_keys = ON');
  return db;
}

function applySchema(db) {
  db.exec(fs.readFileSync(SCHEMA_FILE, 'utf8'));
}

function seedSql() {
  // Se usa una función como reemplazo para que los '$' del hash bcrypt no se interpreten.
  return fs.readFileSync(SEED_FILE, 'utf8').replace(/\{\{JOHN_PASSWORD_HASH\}\}/g, () => demoPasswordHash());
}

function deleteBusinessRows(db) {
  for (const table of BUSINESS_TABLES) db.prepare(`DELETE FROM ${table}`).run();
}

function resetSequences(db) {
  db.prepare(`DELETE FROM sqlite_sequence WHERE name IN (${BUSINESS_TABLES.map(() => '?').join(',')})`).run(...BUSINESS_TABLES);
  const insert = db.prepare('INSERT INTO sqlite_sequence (name, seq) VALUES (?, ?)');
  for (const [name, first] of Object.entries(SEQUENCE_START)) insert.run(name, first - 1);
}

/** Conteos por tabla, útil para informar qué quedó en la BD. */
function summary(db) {
  const count = (t) => db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get().n;
  return {
    customers: count('customers'),
    accounts: count('accounts'),
    transactions: count('transactions'),
    uiSettings: count('ui_settings'),
  };
}

/**
 * Restaura los datos iniciales: vacía tablas, reinicia ids y ejecuta seed.sql.
 * @param {object} [options]
 * @param {boolean} [options.uiSettings=false] también borra la configuración de la capa de UI
 */
function resetDatabase(db, { uiSettings = false } = {}) {
  const sql = seedSql(); // el hash bcrypt se calcula fuera de la transacción
  db.transaction(() => {
    deleteBusinessRows(db);
    if (uiSettings) db.prepare('DELETE FROM ui_settings').run();
    db.exec(sql);
  })();
  return summary(db);
}

/**
 * Vacía clientes, cuentas y transacciones (no siembra a john) y reinicia los ids.
 * @param {object} [options]
 * @param {boolean} [options.uiSettings=false] también borra la configuración de la capa de UI
 */
function cleanDatabase(db, { uiSettings = false } = {}) {
  db.transaction(() => {
    deleteBusinessRows(db);
    if (uiSettings) db.prepare('DELETE FROM ui_settings').run();
    resetSequences(db);
  })();
  return summary(db);
}

/**
 * Crea el esquema si falta y siembra solo si la BD es nueva
 * (sin filas y sin contadores de ids, es decir, nunca se sembró ni se limpió).
 */
function ensureInitialized(db) {
  applySchema(db);
  const customers = db.prepare('SELECT COUNT(*) AS n FROM customers').get().n;
  const seq = db.prepare("SELECT COUNT(*) AS n FROM sqlite_sequence WHERE name = 'customers'").get().n;
  if (customers === 0 && seq === 0) {
    resetDatabase(db, { uiSettings: true });
    return true;
  }
  return false;
}

module.exports = {
  ROOT_DIR,
  DEMO_USER,
  SEQUENCE_START,
  loadEnv,
  resolveDbPath,
  openDatabase,
  applySchema,
  resetDatabase,
  cleanDatabase,
  ensureInitialized,
  summary,
};

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------
if (require.main === module) {
  loadEnv();
  const args = process.argv.slice(2);
  const dbArg = args.includes('--db') ? args[args.indexOf('--db') + 1] : undefined;
  const clean = args.includes('--clean');
  const keepUi = args.includes('--keep-ui');
  const file = resolveDbPath(dbArg);

  const db = openDatabase(file);
  try {
    applySchema(db);
    const result = clean
      ? cleanDatabase(db, { uiSettings: !keepUi })
      : resetDatabase(db, { uiSettings: !keepUi });
    console.log(`[db] ${clean ? 'Base de datos vaciada' : 'Datos iniciales restaurados'}: ${file}`);
    console.log(`[db] clientes=${result.customers} cuentas=${result.accounts} transacciones=${result.transactions} ui_settings=${result.uiSettings}`);
    if (!clean) {
      console.log(`[db] Usuario demo: ${DEMO_USER.username} / ${DEMO_USER.password} (cliente ${SEQUENCE_START.customers}, cuentas ${SEQUENCE_START.accounts} y ${SEQUENCE_START.accounts + 1})`);
    }
    console.log(`[db] Los próximos ids serán: cliente ${clean ? SEQUENCE_START.customers : SEQUENCE_START.customers + 1}, cuenta ${clean ? SEQUENCE_START.accounts : SEQUENCE_START.accounts + 2}, transacción ${SEQUENCE_START.transactions}`);
  } finally {
    db.close();
  }
}
