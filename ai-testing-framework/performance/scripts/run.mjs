#!/usr/bin/env node
// Ejecuta un escenario de k6 con un perfil y un ambiente, exporta el dashboard HTML de k6 y convierte
// los umbrales en resultados de Allure (reporte unificado con web y móvil). Windows, Mac y Linux.
//
//   npm run smoke                                         recorrido-cliente · smoke · dev (réplica)
//   npm run carga | estres | picos | resistencia          recorrido-cliente con ese perfil (solo dev)
//   npm run escenario -- transferencias --perfil carga    un escenario concreto
//   npm run smoke -- --ambiente qa                        smoke contra el sitio público (sin registro)
//   npm run smoke -- --en-vivo                            además abre el dashboard en vivo (http://localhost:5665)
//   --conservar-resultados                                no vacía ../reportes/allure-results/performance
//   Cualquier otra opción pasa a "k6 run" (p. ej. --vus 2 --duration 1m).
//
// Variables (opcionales, en el entorno o en performance/.env): K6_BIN (ruta del binario k6), BASE_URL,
// PERF_USUARIO, PERF_CLAVE.
import { spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const perf = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dirEscenarios = path.join(perf, 'escenarios');
const ESCENARIOS = existsSync(dirEscenarios) ? readdirSync(dirEscenarios).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3)) : [];
if (!ESCENARIOS.length) {
  console.error('Aún no hay escenarios de performance: se generan con la skill performance-k6 cuando las HU estén refinadas\n'
    + '(especificación en ai-testing-framework/context/performance.md).');
  process.exit(2);
}
const PERFILES = ['smoke', 'carga', 'estres', 'picos', 'resistencia'];
const HU_POR_FLUJO = { registro: 'HU-01', autenticacion: 'HU-02', cuentas: 'HU-03', transferencias: 'HU-04' };

// ---------- argumentos ----------
const args = process.argv.slice(2);
let escenario = 'recorrido-cliente', perfil = 'smoke', ambiente = 'dev', enVivo = false, conservar = false;
const resto = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--escenario') escenario = args[++i];
  else if (a === '--perfil') perfil = args[++i];
  else if (a === '--ambiente') ambiente = args[++i];
  else if (a === '--en-vivo') enVivo = true;
  else if (a === '--conservar-resultados') conservar = true;
  else if (!a.startsWith('-') && ESCENARIOS.includes(a)) escenario = a; // npm run escenario -- transferencias
  else resto.push(a);
}
const salir = (msg, code = 2) => { console.error(msg); process.exit(code); };
if (!ESCENARIOS.includes(escenario)) salir(`Escenario desconocido: ${escenario} (${ESCENARIOS.join(', ')})`);
if (!PERFILES.includes(perfil)) salir(`Perfil desconocido: ${perfil} (${PERFILES.join(', ')})`);
if (!['dev', 'qa'].includes(ambiente)) salir(`Ambiente desconocido: ${ambiente} (dev = réplica local, qa = sitio público)`);
if (ambiente === 'qa' && perfil !== 'smoke') {
  salir('El sitio público de Parasoft es compartido: contra "qa" solo se permite el perfil smoke. Usa la réplica local (dev).');
}

// ---------- entorno ----------
const env = { ...process.env, PERF_PERFIL: perfil, PERF_AMBIENTE: ambiente };
const archivoEnv = path.join(perf, '.env');
if (existsSync(archivoEnv)) {
  for (const linea of readFileSync(archivoEnv, 'utf-8').split(/\r?\n/)) {
    const m = linea.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !linea.trim().startsWith('#') && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const k6 = env.K6_BIN || 'k6';
const ver = spawnSync(k6, ['version'], { encoding: 'utf-8' });
if (ver.error || ver.status !== 0) salir(`No se encontró k6 ("${k6}"). Instálalo (v2.4.0 o superior) o define K6_BIN.`, 127);
const mayor = Number((ver.stdout.match(/v(\d+)\./) || [])[1]);
if (mayor < 2) console.warn(`Aviso: ${ver.stdout.trim()} — el framework está hecho para k6 v2.4.0 o superior.`);

// ---------- ejecución ----------
const sello = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
const salidaRel = `resultados/${sello}-${escenario}-${perfil}-${ambiente}`;
const salida = path.join(perf, salidaRel);
mkdirSync(salida, { recursive: true });
Object.assign(env, {
  PERF_SALIDA: salidaRel,
  K6_WEB_DASHBOARD: 'true',
  K6_WEB_DASHBOARD_EXPORT: `${salidaRel}/dashboard.html`,
  K6_WEB_DASHBOARD_PORT: enVivo ? '5665' : '-1',
  K6_WEB_DASHBOARD_OPEN: enVivo ? 'true' : 'false',
});

console.log(`k6 · escenario ${escenario} · perfil ${perfil} · ambiente ${ambiente} → ${salidaRel}`);
const inicio = Date.now();
// Las variables (PERF_*, BASE_URL, credenciales de prueba) van por el entorno, no por argumentos (no quedan en la lista de procesos).
const r = spawnSync(k6, ['run', '--include-system-env-vars', `escenarios/${escenario}.ts`, ...resto], { cwd: perf, env, stdio: 'inherit' });
const fin = Date.now();
const codigo = r.status ?? 1;

// ---------- Allure ----------
const destino = path.resolve(perf, '../reportes/allure-results/performance');
mkdirSync(destino, { recursive: true });
if (!conservar) for (const f of readdirSync(destino)) { try { rmSync(path.join(destino, f), { recursive: true, force: true }); } catch { /* en uso */ } }

const resumenJson = path.join(salida, 'resumen.json');
const resumen = existsSync(resumenJson) ? JSON.parse(readFileSync(resumenJson, 'utf-8')) : null;
const base = { parentSuite: 'Performance (k6)', suite: escenario, subSuite: `${perfil} · ${ambiente}` };
const etiquetas = (extra = []) => [
  { name: 'parentSuite', value: base.parentSuite }, { name: 'suite', value: base.suite }, { name: 'subSuite', value: base.subSuite },
  { name: 'epic', value: 'Performance' }, { name: 'tag', value: 'performance' }, { name: 'tag', value: perfil },
  { name: 'framework', value: 'k6' }, { name: 'language', value: 'typescript' }, ...extra,
];
const md5 = s => createHash('md5').update(s).digest('hex');
let fallidos = 0;

function escribirResultado({ nombre, clave, status, mensaje, extra = [], adjuntos = [], parametros = [] }) {
  const uuid = randomUUID();
  const attachments = adjuntos.filter(a => existsSync(a.ruta)).map(a => {
    const source = `${randomUUID()}-attachment${path.extname(a.ruta)}`;
    copyFileSync(a.ruta, path.join(destino, source));
    return { name: a.nombre, source, type: a.tipo };
  });
  const fullName = `performance:${escenario}:${perfil}:${ambiente}:${clave}`;
  writeFileSync(path.join(destino, `${uuid}-result.json`), JSON.stringify({
    uuid, historyId: md5(fullName), testCaseId: md5(`performance:${escenario}:${clave}`), fullName,
    name: nombre, status, stage: 'finished', statusDetails: mensaje ? { message: mensaje } : {},
    start: inicio, stop: fin, labels: etiquetas(extra), parameters: parametros, attachments, steps: [],
  }, null, 2));
}

function medido(m, expr) {
  const est = (expr.match(/^\s*([a-z]+(?:\(\d+(?:\.\d+)?\))?)/) || [])[1] || '';
  const v = m.values?.[est];
  if (v === undefined) return '—';
  if (est === 'rate') return `${(v * 100).toFixed(2)} %`;
  return m.type === 'trend' ? `${v.toFixed(1)} ms` : String(Math.round(v * 100) / 100);
}

if (resumen) {
  for (const [metrica, m] of Object.entries(resumen.metricas)) {
    const flujo = (metrica.match(/flujo:([a-z-]+)/) || [])[1];
    for (const [expr, res] of Object.entries(m.thresholds || {})) {
      if (!res.ok) fallidos++;
      const extra = flujo ? [{ name: 'feature', value: flujo }, { name: 'story', value: HU_POR_FLUJO[flujo] || flujo }]
        : [{ name: 'feature', value: 'global' }];
      escribirResultado({
        nombre: `${metrica} · ${expr}`,
        clave: `${metrica}:${expr}`,
        status: res.ok ? 'passed' : 'failed',
        mensaje: `Medido: ${medido(m, expr)} · Umbral: ${expr} (SUPUESTO a validar, config/umbrales.ts)`,
        extra,
        parametros: [{ name: 'medido', value: medido(m, expr) }, { name: 'umbral', value: expr }],
      });
    }
  }
}
escribirResultado({
  nombre: `Resumen · ${escenario} · ${perfil} · ${ambiente}`,
  clave: 'resumen',
  status: !resumen ? 'broken' : fallidos ? 'failed' : 'passed',
  mensaje: !resumen ? `k6 terminó con código ${codigo} sin resumen (ver consola).`
    : `${resumen.peticiones} peticiones en ${(resumen.duracionMs / 1000).toFixed(1)} s · ${fallidos} umbral(es) no cumplido(s)`,
  extra: [{ name: 'feature', value: 'resumen' }],
  adjuntos: [
    { nombre: 'Dashboard de k6', ruta: path.join(salida, 'dashboard.html'), tipo: 'text/html' },
    { nombre: 'Resumen de umbrales', ruta: path.join(salida, 'resumen.txt'), tipo: 'text/plain' },
  ],
});

console.log(`\nDashboard: ${path.relative(process.cwd(), path.join(salida, 'dashboard.html'))}` +
  `${existsSync(path.join(salida, 'dashboard.html')) ? '' : ' (no generado: la prueba fue demasiado corta)'}`);
console.log('Allure: npm run reporte (unifica web, móvil y performance)');
process.exit(codigo);
