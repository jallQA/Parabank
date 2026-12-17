#!/usr/bin/env node
// Genera el reporte Allure unificado (web + móvil + performance). Windows, Mac y Linux.
//   node scripts/generar.mjs            → allure-report/ (carpeta; abrir servido con: npm run abrir)
//   node scripts/generar.mjs --archivo  → allure-report-archivo/index.html (todo incrustado: doble clic o compartir)
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const archivo = process.argv.includes('--archivo');
const resultados = ['web', 'movil', 'performance'].map(c => `allure-results/${c}`);
for (const r of resultados) mkdirSync(path.join(dir, r), { recursive: true });

const r = spawnSync('npx', ['allure', 'generate', ...resultados, '--clean'], {
  cwd: dir, stdio: 'inherit', shell: process.platform === 'win32',
  env: { ...process.env, ALLURE_ARCHIVO_UNICO: archivo ? '1' : '' },
});
if (r.status === 0) {
  console.log(archivo
    ? `\nReporte (archivo único): ${path.join(dir, 'allure-report-archivo', 'index.html')}\nSe abre con doble clic y se puede compartir.`
    : '\nReporte: allure-report/  →  ábrelo con "npm run abrir" (doble clic sobre su index.html no carga capturas ni videos).');
}
process.exit(r.status ?? 1);
