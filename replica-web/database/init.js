'use strict';
/**
 * Crea el archivo SQLite desde schema.sql + seed.sql.
 *
 *   npm run db:init    → crea la BD si no existe (si ya existe, no toca los datos)
 *   npm run db:reset   → borra el archivo .db (y sus -wal/-shm) y lo vuelve a crear
 *
 * Para restaurar los datos SIN borrar el archivo (por ejemplo con la API levantada),
 * usa `npm run db:seed` o `POST /parabank/services/bank/initializeDB`.
 */
const fs = require('fs');
const { loadEnv, resolveDbPath, openDatabase, applySchema, resetDatabase, ensureInitialized, summary, DEMO_USER } = require('./seed');

loadEnv();
const args = process.argv.slice(2);
const reset = args.includes('--reset');
const dbArg = args.includes('--db') ? args[args.indexOf('--db') + 1] : undefined;
const file = resolveDbPath(dbArg);

if (file === ':memory:') {
  console.error('[db] init.js necesita una ruta de archivo, no :memory:');
  process.exit(1);
}

if (reset) {
  for (const f of [file, `${file}-wal`, `${file}-shm`]) {
    try {
      if (fs.existsSync(f)) fs.unlinkSync(f);
    } catch (err) {
      if (err.code === 'EBUSY' || err.code === 'EPERM') {
        console.error(`[db] No se pudo borrar ${f}: el archivo está en uso (¿la API está levantada?).`);
        console.error('[db] Usa `npm run db:seed` para restaurar los datos sin borrar el archivo.');
        process.exit(1);
      }
      throw err;
    }
  }
  console.log(`[db] Archivo eliminado: ${file}`);
}

const existed = fs.existsSync(file);
const db = openDatabase(file);
try {
  if (!existed) {
    applySchema(db);
    resetDatabase(db, { uiSettings: true });
    console.log(`[db] Base de datos creada: ${file}`);
  } else {
    const seeded = ensureInitialized(db);
    console.log(seeded
      ? `[db] Base de datos existente sin datos: sembrada (${file})`
      : `[db] La base de datos ya existe y tiene datos; no se modificó (${file}). Usa db:reset o db:seed para restaurarla.`);
  }
  const s = summary(db);
  console.log(`[db] clientes=${s.customers} cuentas=${s.accounts} transacciones=${s.transactions}`);
  console.log(`[db] Usuario demo: ${DEMO_USER.username} / ${DEMO_USER.password}`);
} finally {
  db.close();
}
