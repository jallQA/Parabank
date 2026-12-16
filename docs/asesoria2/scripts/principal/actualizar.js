#!/usr/bin/env node
/* =====================================================================
 * ACTUALIZAR ASESORÍA 2  (script PRINCIPAL)
 *   uso:  node docs/asesoria2/scripts/principal/actualizar.js
 *         (o desde docs/asesoria2:  npm run actualizar)
 *
 * Documento acumulado = Capítulo I corregido + Capítulo II (marco teórico).
 *   - Capítulo I: se LEE de docs/asesoria1 (fuentes en asesoria1/caso/, librerías en
 *     asesoria1/scripts/). No se copia nada ni se escribe en docs/asesoria1.
 *   - Capítulo II: fuente en docs/asesoria2/caso/marco-teorico-datos.js.
 *
 * En cada corrida:
 *   1. arma el Capítulo I con las librerías de la Asesoría 1 (fecha y entrega de la Asesoría 2);
 *   2. arma el Capítulo II (citas, cifras del Capítulo I y referencias);
 *   3. controla mínimos, periodo, citas ↔ referencias y trazabilidad con VI / VD / OE / indicadores;
 *   4. regenera el entregable y los datos que lee la presentación.
 *
 * Salidas:
 *   entregables/asesoria2.md                          entregable (para el asesor)
 *   scripts/secundario/generados/marco.generado.js    Capítulo II armado (lo lee la presentación)
 *   revision/revision.generado.md                     informe INTERNO: cambios + controles + verificación de fuentes
 *   revision/fuentes.generado.json                    huellas de las fuentes (detectar cambios)
 * ===================================================================== */
const fs = require('fs');
const path = require('path');

const BASE = path.resolve(__dirname, '..', '..');              // docs/asesoria2
const REPO = path.resolve(BASE, '..', '..');
const ASESORIA1 = path.resolve(BASE, '..', 'asesoria1');
const MARCO_DATOS = path.join(BASE, 'caso', 'marco-teorico-datos.js');
const CONTENIDO2 = path.join(BASE, 'scripts', 'secundario', 'contenido.js');
const GENERADOR = 'docs/asesoria2/scripts/principal/actualizar.js';
const SALIDA = {
  md: path.join(BASE, 'entregables', 'asesoria2.md'),
  marco: path.join(BASE, 'scripts', 'secundario', 'generados', 'marco.generado.js'),
  revision: path.join(BASE, 'revision', 'revision.generado.md'),
  huellas: path.join(BASE, 'revision', 'fuentes.generado.json'),
};
const A1 = require(path.join(ASESORIA1, 'scripts', 'principal', 'actualizar.js')); // solo lectura
const FOTO_E1 = path.join(ASESORIA1, 'revision', 'excel-asesoria1-E1.json');
const rel = (p) => path.relative(REPO, p).replace(/\\/g, '/');

// ---------------------------------------------------------------- construir los dos capítulos
function construirTodo() {
  const { X, caso, CASO } = A1.leerFuentes();
  const MOD = { datos: A1.PROYECTO_DATOS, calculos: path.join(A1.SECUNDARIO, 'calculos.js'), contenido: path.join(A1.SECUNDARIO, 'contenido.js'), marco: MARCO_DATOS, contenido2: CONTENIDO2 };
  Object.values(MOD).forEach((m) => delete require.cache[require.resolve(m)]);
  const M = require(MOD.marco);
  const CALC = require(MOD.calculos);
  // Capítulo I tal como se corrigió en la Asesoría 1, con la fecha y el nombre de esta entrega
  const P0 = JSON.parse(JSON.stringify(require(MOD.datos)));
  P0.entrega = M.entrega;
  P0.actualizado = M.actualizado > P0.actualizado ? M.actualizado : P0.actualizado;
  P0.portada = { ...P0.portada, fecha: M.portadaFecha };
  const XA = fs.existsSync(FOTO_E1) ? JSON.parse(fs.readFileSync(FOTO_E1, 'utf8')).entradas : null;
  const K1 = require(MOD.contenido).construir(P0, X, CALC, CASO, XA);
  const K2 = require(MOD.contenido2).construir(M, K1, CALC);
  return { X, caso, CASO, CALC, M, K1, K2 };
}

// ---------------------------------------------------------------- controles del Capítulo II
function controles(M, K1, K2) {
  const R = [];
  const reg = (ok, grupo, regla, detalle) => R.push({ ok: !!ok, grupo, regla, detalle: String(detalle) });
  const A = K2.antecedentes, todos = [...A.internacionales, ...A.nacionales];
  const oeIds = K1.objetivos.oe.map((_, i) => `OE${i + 1}`), indIds = K1.lineaBase.metricas.map((m) => m.id);
  const bases = [...K2.bases.VI, ...K2.bases.VD];

  // mínimos y periodo
  reg(todos.length >= M.minimos.total, 'Antecedentes', `Mínimo ${M.minimos.total} antecedentes`, `${todos.length}`);
  reg(A.internacionales.length >= M.minimos.internacionales, 'Antecedentes', `Mínimo ${M.minimos.internacionales} internacionales`, `${A.internacionales.length}`);
  reg(A.nacionales.length >= M.minimos.nacionales, 'Antecedentes', `Mínimo ${M.minimos.nacionales} nacionales o latinoamericanos`, `${A.nacionales.length}`);
  todos.forEach((a) => {
    const anio = parseInt(a.anio, 10);
    reg(anio >= M.periodo.desde && anio <= M.periodo.hasta, 'Antecedentes', `${a.id} dentro de ${M.periodo.desde}–${M.periodo.hasta}`, `${a.autor} (${a.anio})`);
    const vacios = ['objetivo', 'metodologia', 'resultados', 'relacion', 'url'].filter((k) => !a[k]);
    reg(!vacios.length, 'Antecedentes', `${a.id} con autor, objetivo, metodología, resultados, relación y enlace`, vacios.length ? `falta: ${vacios.join(', ')}` : 'completo');
  });
  M.temas.forEach((t) => { const n = todos.filter((a) => a.temas.includes(t.id)).length; reg(n > 0, 'Antecedentes', `Tema ${t.id} cubierto`, `${n} antecedente(s)`); });

  // trazabilidad con el Capítulo I
  [...todos.map((a) => ({ ...a, tipoT: 'Antecedente' })), ...bases.map((b) => ({ ...b, tipoT: 'Base' }))].forEach((x) => {
    const malos = [...(x.variables || [x.variable]).filter((v) => !['VI', 'VD'].includes(v)), ...x.oe.filter((o) => !oeIds.includes(o)), ...x.indicadores.filter((i) => !indIds.includes(i))];
    reg(x.oe.length && x.indicadores.length && !malos.length, 'Trazabilidad', `${x.tipoT} ${x.id} ligado a variable, OE e indicador del Capítulo I`,
      malos.length ? `no existen en el Capítulo I: ${malos.join(', ')}` : `${(x.variables || [x.variable]).join('+')} · ${x.oe.join(', ')} · ${x.indicadores.join(', ')}`);
  });
  oeIds.forEach((o) => {
    const na = todos.filter((a) => a.oe.includes(o)).length, nb = bases.filter((b) => b.oe.includes(o)).length;
    reg(na && nb, 'Trazabilidad', `${o} sustentado por antecedentes y bases`, `${na} antecedente(s) · ${nb} base(s)`);
  });
  indIds.forEach((i) => { const n = bases.filter((b) => b.indicadores.includes(i)).length + todos.filter((a) => a.indicadores.includes(i)).length; reg(n, 'Trazabilidad', `Indicador ${i} con sustento teórico`, `${n} antecedente(s) o base(s)`); });
  ['VI', 'VD'].forEach((v) => reg(K2.bases[v].length, 'Trazabilidad', `Bases de la ${v}`, `${K2.bases[v].length} base(s)`));

  // citas y referencias
  reg(!K2.control.faltan.length, 'Citas', 'Toda cita y cifra {{…}} se resuelve', K2.control.faltan.length ? `sin resolver: ${[...new Set(K2.control.faltan)].join(' ')}` : 'todas resueltas');
  const noCitadas = M.referencias.filter((r) => !K2.control.usadas.includes(r.id));
  reg(!noCitadas.length, 'Citas', 'Toda referencia se cita en el texto', noCitadas.length ? `sin citar: ${noCitadas.map((r) => r.id).join(', ')}` : `${M.referencias.length} referencias citadas`);
  const claves = M.referencias.map((r) => `${r.cita}|${r.anio}`);
  const dup = claves.filter((k, i) => claves.indexOf(k) !== i);
  reg(!dup.length, 'Citas', 'Autor y año distintos en cada referencia (sufijos a, b, c)', dup.length ? `repetidas: ${dup.join(', ')}` : 'sin repetidas');
  M.referencias.forEach((r) => {
    const autores = r.apa.split(/\.\s\(/)[0];
    reg(!/\s y\s/.test(autores), 'Citas', `APA con «&» entre autores: ${r.id}`, /\s y\s/.test(autores) ? 'usa «y»' : 'ok');
    const anio = parseInt(r.anio, 10);
    if (!Number.isNaN(anio)) reg(r.apa.includes(`(${r.anio})`), 'Citas', `Año de la cita = año de la referencia: ${r.id}`, `${r.anio}`);
  });

  // términos
  M.terminosRequeridos.forEach((t) => {
    const x = K2.terminos.lista.find((y) => y.termino === t);
    reg(x && (x.operacional || /\(ISTQB, /.test(x.definicion)), 'Términos', `Término «${t}» definido con fuente`, !x ? 'falta' : x.operacional ? 'definición operacional (basada en ISTQB)' : `ISTQB: ${x.istqb}`);
  });

  // afirmaciones de la síntesis
  const reds = K2.control.reducciones;
  reg(!K2.control.brecha.playwrightYActions.length, 'Síntesis', 'Brecha: ningún antecedente combina Playwright y GitHub Actions', K2.control.brecha.playwrightYActions.join(', ') || 'se cumple');
  reg(reds.length && Math.min(...reds) > K1.C.redReg * 100, 'Síntesis', 'Las reducciones reportadas superan la meta 1 (−' + (K1.C.redReg * 100).toFixed(1).replace('.', ',') + ' %)', reds.length ? `mínimo ${Math.min(...reds)} %` : 'sin datos');
  return R;
}

// ---------------------------------------------------------------- markdown del Capítulo II
const md = (s) => String(s ?? '').replace(/ /g, ' ');
const celda = (s) => md(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const tablaMd = (cab, filas) => [`| ${cab.join(' | ')} |`, `| ${cab.map(() => ':--').join(' | ')} |`, ...filas.map((f) => `| ${f.map(celda).join(' | ')} |`)].join('\n');

function markdownCapII(K2) {
  const L = [];
  const p = (...x) => L.push(...x);
  const A = K2.antecedentes, B = K2.bases, T = K2.terminos;
  p('# Capítulo II · Marco teórico', '');
  p('## 2.1 Antecedentes', '', md(A.intro), '');
  p('### 2.1.1 Antecedentes internacionales', '');
  A.internacionales.forEach((a) => p(md(a.parrafo), ''));
  p('### 2.1.2 Antecedentes nacionales y latinoamericanos', '');
  A.nacionales.forEach((a) => p(md(a.parrafo), ''));
  p('**Síntesis de los antecedentes**', '');
  p(tablaMd(['Antecedente', 'Ámbito', 'Tipo', 'Temas', 'Herramientas', 'Resultado principal', 'OE'],
    A.tabla.map((t) => [t.antecedente, t.ambito, t.tipo, t.temas, t.herramientas, t.resultado, t.oe])), '');
  p(`Temas: ${A.temas.map((t) => `**${t.id}** ${t.nombre}`).join(' · ')}.`, '');
  p(md(A.sintesis), '');
  p('## 2.2 Bases teóricas', '', md(B.intro), '');
  [['VI', '2.2.1 Variable independiente', B.vi], ['VD', '2.2.2 Variable dependiente', B.vd]].forEach(([v, tit, def]) => {
    p(`### ${tit}`, '', `*${md(def)}*`, '');
    B[v].forEach((b) => { p(`#### ${b.titulo}`, ''); b.parrafos.forEach((x) => p(md(x), '')); });
  });
  p('**Bases teóricas por variable, objetivo e indicador**', '');
  p(tablaMd(['Variable', 'Base teórica', 'Concepto clave', 'OE', 'Indicadores', 'Fuentes'], B.tabla.map((t) => [t.variable, t.base, t.concepto, t.oe, t.indicadores, t.fuentes])), '');
  p('## 2.3 Definición de términos', '', md(T.intro), '');
  T.lista.forEach((t) => p(`- **${t.termino}.** ${md(t.definicion)}${t.nota ? ' ' + md(t.nota) : ''}`));
  p('', '**Referencias del Capítulo II (APA 7)**', '');
  K2.referencias.forEach((r) => p(`- ${md(r.apa)} ${r.url}`));
  p('');
  return L.join('\n');
}

// ---------------------------------------------------------------- informe interno
function generarRevision(cambios, R, R1, K2) {
  const ok = R.filter((r) => r.ok).length, ok1 = R1.filter((r) => r.ok).length;
  const out = [];
  out.push(`<!-- GENERADO por ${GENERADOR} — informe INTERNO del equipo (no es para el asesor). -->`, '');
  out.push('# Revisión de fuentes · Asesoría 2', '');
  out.push(`> Generado el ${new Date().toLocaleString('es-PE')}. Generación anterior: ${cambios.previo ? new Date(cambios.previo).toLocaleString('es-PE') : '—'}.`, '');
  out.push('## 1. Cambios desde la última generación', '');
  out.push(tablaMd(['Archivo', 'Estado', 'Qué revisar'], cambios.filas.map((f) => [f.archivo, f.estado === 'sin cambios' ? 'sin cambios' : `**${f.estado}**`, f.impacto])), '');
  out.push(`## 2. Control del Capítulo II (${ok} ✔ · ${R.length - ok} ⚠)`, '');
  out.push(tablaMd(['', 'Grupo', 'Regla', 'Detalle'], [...R].sort((a, b) => a.ok - b.ok).map((r) => [r.ok ? '✔' : '⚠', r.grupo, r.regla, r.detalle])), '');
  out.push(`## 3. Control del Capítulo I (reglas de la Asesoría 1: ${ok1} ✔ · ${R1.length - ok1} ⚠)`, '');
  const mal1 = R1.filter((r) => !r.ok);
  out.push(mal1.length ? tablaMd(['Fuente', 'Regla', 'Detalle'], mal1.map((r) => [r.fuente, r.regla, r.detalle])) : 'Todas las reglas se cumplen.', '');
  out.push('## 4. Verificación de las fuentes del Capítulo II (15/12/2026)', '');
  out.push(tablaMd(['Referencia', 'Verificación', 'Enlace'], K2.referencias.map((r) => [r.apa.split(/\.\s\(/)[0] + ' (' + (r.apa.match(/\(([^)]*)\)/) || [])[1] + ')', r.verificacion, r.url])), '');
  return out.join('\n');
}

// ---------------------------------------------------------------- huellas
function compararHuellas(actual) {
  let previo = null;
  try { previo = JSON.parse(fs.readFileSync(SALIDA.huellas, 'utf8')); } catch { /* primera generación */ }
  const ant = (previo && previo.archivos) || {};
  const IMP = (k) => (k.startsWith('asesoria2/') ? 'Capítulo II (2.1 – 2.3 y referencias)' : 'Capítulo I (se arma desde docs/asesoria1): revisar también las cifras citadas en el Capítulo II');
  const claves = [...new Set([...Object.keys(ant), ...Object.keys(actual)])].sort();
  return { previo: previo && previo.generado, filas: claves.map((k) => ({ archivo: k,
    estado: !previo ? 'primera lectura' : !(k in ant) ? 'nuevo' : !(k in actual) ? 'eliminado' : ant[k] !== actual[k] ? 'modificado' : 'sin cambios', impacto: IMP(k) })) };
}

// ---------------------------------------------------------------- main
function main() {
  const { X, caso, CASO, CALC, M, K1, K2 } = construirTodo();
  const R = controles(M, K1, K2);
  const R1 = A1.controles(K1, X, CASO, caso.textos, caso.docs, CALC);
  const actuales = { 'asesoria2/caso/marco-teorico-datos.js': A1.L.huella(fs.readFileSync(MARCO_DATOS, 'utf8')) };
  Object.entries(A1.huellas(caso)).forEach(([k, v]) => { actuales[`asesoria1/caso/${k}`] = v; });
  const cambios = compararHuellas(actuales);

  // documento acumulado: Capítulo I (librería de la Asesoría 1) + Capítulo II antes de «Pendientes»
  let md1 = A1.generarMarkdown(K1, CALC, { generador: GENERADOR, entrega: M.entrega, correcciones: true });
  md1 = md1.replace(/Corregir docs\/asesoria1\/caso\/\* y correr:/, 'Corregir docs/asesoria1/caso/* (Capítulo I) o docs/asesoria2/caso/* (Capítulo II) y correr:');
  const corte = md1.indexOf('\n## Pendientes');
  const doc = corte < 0 ? md1 + '\n' + markdownCapII(K2) : md1.slice(0, corte) + '\n' + markdownCapII(K2) + md1.slice(corte);

  const { control, ...publico } = K2;
  const meta = { entrega: M.entrega, curso: K1.P.curso, titulo: K1.titulo.texto, equipo: K1.P.equipo, sistema: K1.P.sistema, actualizado: K1.P.actualizado };
  Object.values(SALIDA).forEach((f) => fs.mkdirSync(path.dirname(f), { recursive: true }));
  fs.writeFileSync(SALIDA.md, doc, 'utf8');
  fs.writeFileSync(SALIDA.marco, `/* ARCHIVO GENERADO por ${GENERADOR} desde caso/marco-teorico-datos.js — no editar a mano. */
(function (root) {
  const MARCO_TEORICO = ${JSON.stringify({ meta, ...publico }, null, 2).replace(/\n/g, '\n  ')};
  if (typeof module === 'object' && module.exports) module.exports = MARCO_TEORICO;
  else root.MARCO_TEORICO = MARCO_TEORICO;
})(typeof globalThis !== 'undefined' ? globalThis : this);
`, 'utf8');
  fs.writeFileSync(SALIDA.revision, generarRevision(cambios, R, R1, K2), 'utf8');
  fs.writeFileSync(SALIDA.huellas, JSON.stringify({ generado: new Date().toISOString(), archivos: actuales }, null, 2) + '\n', 'utf8');

  console.log(`✔ Capítulo I desde docs/asesoria1 · Capítulo II: ${K2.antecedentes.internacionales.length + K2.antecedentes.nacionales.length} antecedentes, ${K2.bases.VI.length + K2.bases.VD.length} bases, ${K2.terminos.lista.length} términos, ${K2.referencias.length} referencias`);
  for (const s of Object.values(SALIDA)) console.log('✔ Generado:', rel(s));
  const cambiados = cambios.filas.filter((f) => !['sin cambios', 'primera lectura'].includes(f.estado));
  if (cambiados.length) { console.log('\nCambios desde la última generación (revisar):'); cambiados.forEach((f) => console.log(`  • ${f.archivo} [${f.estado}] → ${f.impacto}`)); }
  const mal = R.filter((r) => !r.ok), mal1 = R1.filter((r) => !r.ok);
  console.log(`\nControl Capítulo II: ${R.length - mal.length} ✔ · ${mal.length} ⚠`);
  mal.forEach((r) => console.log(`  ⚠ [${r.grupo}] ${r.regla}: ${r.detalle}`));
  console.log(`Control Capítulo I: ${R1.length - mal1.length} ✔ · ${mal1.length} ⚠`);
  mal1.forEach((r) => console.log(`  ⚠ [${r.fuente}] ${r.regla}: ${r.detalle}`));
  console.log(`\nDetalle en ${rel(SALIDA.revision)}`);
}

module.exports = { BASE, ASESORIA1, A1, construirTodo, controles, markdownCapII };

if (require.main === module) {
  try { main(); } catch (err) { console.error('✖', err.message); process.exit(1); }
}
