#!/usr/bin/env node
// Ejecuta bddgen + playwright test con un filtro de tags. Funciona igual en Windows, Mac y Linux
// (reemplaza a `HU=... npm run test:hu`, que solo funcionaba en bash).
//
//   npm test                                   todo
//   npm run test:hu -- HU-04                   una HU            (tags: @HU-04)
//   npm run test:flujo -- transferencias       un flujo          (tags: @transferencias)
//   npm run test:tags -- "@HU-04 and @smoke"   expresión libre
//   npm run test:smoke | test:regresion | test:web | test:api | test:framework
//   npm run test:hu -- HU-04 --env qa --headed  (--env: ambiente; el resto pasa a playwright test)
//   --conservar-resultados: no vacía ../reportes/allure-results/web antes de ejecutar
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const tags = [];
const resto = [];
const env = { ...process.env };
let conservar = false;

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--conservar-resultados') {
    conservar = true;
  } else if (a === '--hu' || a === '--flujo') {
    const v = args[++i];
    if (!v) salir(`Falta el valor de ${a} (ej.: npm run test:hu -- HU-04)`);
    tags.push(v.startsWith('@') ? v : `@${v}`);
  } else if (a === '--tags') {
    const v = args[++i];
    if (!v) salir('Falta la expresión de --tags');
    tags.push(`(${v})`);
  } else if (a === '--env') {
    env.ENV = args[++i];
  } else {
    resto.push(a);
  }
}
if (tags.length) env.TAGS = tags.join(' and ');

function salir(msg) { console.error(msg); process.exit(2); }

function npx(cmd) {
  // shell en Windows para resolver npx.cmd; cada argumento va entre comillas.
  const linea = ['npx', ...cmd].map(x => (/[\s()&|<>^"]/.test(x) ? JSON.stringify(x) : x)).join(' ');
  const r = spawnSync(linea, { cwd: web, env, stdio: 'inherit', shell: true });
  return r.status ?? 1;
}

if (!conservar) vaciar(path.resolve(web, '../reportes/allure-results/web'));

// Vacía la carpeta sin borrarla (en Windows no se puede borrar una carpeta abierta por otro proceso).
function vaciar(dir) {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir)) {
    try { rmSync(path.join(dir, f), { recursive: true, force: true }); }
    catch (e) { console.warn(`No se pudo borrar ${f} (${e.code}); se conserva.`); }
  }
}
console.log(`Ambiente: ${env.ENV || 'dev'} · tags: ${env.TAGS || '(todos)'}`);
let code = npx(['bddgen']);
if (code === 0) code = npx(['playwright', 'test', ...resto]);
process.exit(code);
