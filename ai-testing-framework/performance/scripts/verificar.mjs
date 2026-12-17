#!/usr/bin/env node
// Verifica sin generar carga: compila e inspecciona (k6 inspect) cada escenario con cada perfil permitido,
// y comprueba que las protecciones del sitio público (qa) rechazan lo que deben. No llama a ningún ambiente.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const perf = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const k6 = process.env.K6_BIN || 'k6';
const dirEscenarios = path.join(perf, 'escenarios');
const escenarios = existsSync(dirEscenarios) ? readdirSync(dirEscenarios).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3)) : [];
if (!escenarios.length) {
  console.log('Sin escenarios todavía: se generan con la skill performance-k6 (ver ai-testing-framework/context/performance.md). Nada que verificar.');
  process.exit(0);
}
// Tipos (solo si hay código): tsc con la configuración de tsconfig.json
const tsc = spawnSync('npx', ['tsc', '--noEmit'], { cwd: perf, stdio: 'inherit', shell: process.platform === 'win32' });
if (tsc.status !== 0) process.exit(tsc.status ?? 1);
const perfiles = ['smoke', 'carga', 'estres', 'picos', 'resistencia'];
let errores = 0;

function inspeccionar(esc, perfil, ambiente) {
  // "k6 inspect" no recibe las variables del sistema: se pasan con -e. No hace peticiones de red.
  const r = spawnSync(k6, ['inspect', '-e', `PERF_PERFIL=${perfil}`, '-e', `PERF_AMBIENTE=${ambiente}`, `escenarios/${esc}.ts`], {
    cwd: perf, encoding: 'utf-8',
  });
  return { ok: r.status === 0, salida: `${r.stdout}${r.stderr}` };
}

for (const esc of escenarios) {
  for (const perfil of perfiles) {
    const { ok, salida } = inspeccionar(esc, perfil, 'dev');
    if (!ok) { errores++; console.log(`✘ ${esc} · ${perfil} · dev\n${salida.slice(0, 600)}`); }
  }
  // qa: smoke permitido salvo el escenario de registro; el resto debe rechazarse
  const smoke = inspeccionar(esc, 'smoke', 'qa');
  const esperaOk = esc !== 'registro';
  if (smoke.ok !== esperaOk) { errores++; console.log(`✘ ${esc} · smoke · qa: se esperaba ${esperaOk ? 'permitido' : 'rechazado'}`); }
  const carga = inspeccionar(esc, 'carga', 'qa');
  if (carga.ok) { errores++; console.log(`✘ ${esc} · carga · qa: debía rechazarse`); }
}
console.log(errores ? `\n${errores} problema(s).` : `✔ ${escenarios.length} escenarios × ${perfiles.length} perfiles válidos; protecciones de qa correctas.`);
process.exit(errores ? 1 : 0);
