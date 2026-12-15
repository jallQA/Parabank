#!/usr/bin/env node
/* =====================================================================
 * ACTUALIZAR ASESORÍA 1  (script PRINCIPAL: el único que se ejecuta)
 *   uso:  node docs/asesoria1/scripts/principal/actualizar.js
 *         (o desde docs/asesoria1:  npm run actualizar)
 *
 * Lee TODAS las fuentes de docs/asesoria1/caso/:
 *   - Plan_Estimacion_QA.xlsx  -> cifras de estimación
 *   - *.md (propuesta-caso, plan, riesgos, wbs y cualquier otro .md nuevo)
 *   - proyecto-datos.js        -> lo que no está en los documentos (título, citas, costo/h...)
 * y en cada corrida:
 *   1. toma valores directamente de los documentos (equipo, agentes, días de regresión, riesgos...);
 *   2. detecta qué fuentes cambiaron desde la última generación y qué secciones revisar;
 *   3. controla la consistencia entre documentos (p. ej. plan.md vs Excel);
 *   4. regenera el entregable y los datos que lee la presentación.
 *
 * Salidas:
 *   entregables/asesoria1.md                       entregable (para el asesor)
 *   scripts/secundario/generados/excel.generado.js entradas del Excel   (las lee la presentación)
 *   scripts/secundario/generados/caso.generado.js  lo extraído de *.md  (las lee la presentación)
 *   scripts/secundario/generados/foto-e1.generado.js foto del Excel entregado (la lee la presentación)
 *   revision/revision.generado.md                  informe INTERNO: cambios + consistencia
 *   revision/fuentes.generado.json                 huellas de las fuentes (detectar cambios)
 * Fuente fija (no se regenera ni se edita):
 *   revision/excel-asesoria1-E1.json               foto del Excel entregado el 04/12/2026 (commit 57bec03):
 *                                                  da el «antes» de la tabla «Correcciones aplicadas al Capítulo I»
 * ===================================================================== */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const BASE = path.resolve(__dirname, '..', '..');          // docs/asesoria1
const REPO = path.resolve(BASE, '..', '..');
const CASO_DIR = path.join(BASE, 'caso');
const SECUNDARIO = path.join(BASE, 'scripts', 'secundario');
const GENERADOS = path.join(SECUNDARIO, 'generados');
const XLSX = path.join(CASO_DIR, 'Plan_Estimacion_QA.xlsx');
const PROYECTO_DATOS = path.join(CASO_DIR, 'proyecto-datos.js');
const FOTO_E1 = path.join(BASE, 'revision', 'excel-asesoria1-E1.json'); // «antes» de las correcciones
const SALIDA = {
  md: path.join(BASE, 'entregables', 'asesoria1.md'),
  excel: path.join(GENERADOS, 'excel.generado.js'),
  caso: path.join(GENERADOS, 'caso.generado.js'),
  fotoE1: path.join(GENERADOS, 'foto-e1.generado.js'),
  revision: path.join(BASE, 'revision', 'revision.generado.md'),
  huellas: path.join(BASE, 'revision', 'fuentes.generado.json'),
};
const L = require(path.join(SECUNDARIO, 'lector-fuentes.js'));
const rel = (p) => path.relative(REPO, p).replace(/\\/g, '/');

// Qué secciones de la Asesoría 1 dependen de cada fuente
const IMPACTO = {
  'propuesta-caso.md': 'Portada (equipo) · 2 Realidad (organización) · 3 Línea base · 4 Causas · 5 y 7 (agentes por problema)',
  'plan.md': '3 Línea base (flujos) · controles de casos, automatización, esfuerzo, re-test y DRE (3, 6, 7)',
  'riesgos.md': '4 Causas (Ishikawa ↔ riesgos)',
  'wbs.md': 'Controles de E, E + 2σ y horas de automatización (6 Justificación económica)',
  'Plan_Estimacion_QA.xlsx': '3 Métricas · 6 Justificación económica · 7 Objetivos e hipótesis',
  'proyecto-datos.js': 'Título, citas, causas, costo por hora y supuestos (todas las secciones)',
};
const IMPACTO_NUEVO = 'Documento nuevo: todavía no alimenta ninguna sección; revisar si debe hacerlo';

// ---------------------------------------------------------------- Excel
function extraerEntradas(libro) {
  const hoja = (n) => { if (!libro[n]) throw new Error(`Falta la hoja «${n}» en el Excel`); return libro[n]; };
  const n = (h, nh, ref) => {
    const v = h[ref];
    if (typeof v !== 'number' || Number.isNaN(v)) throw new Error(`Excel «${nh}»!${ref} debe ser un número (vale: ${JSON.stringify(v)})`);
    return v;
  };
  const pert = hoja('PERT proyecto'), esf = hoja('Esfuerzo de pruebas'), def = hoja('Defectos esperados'), vg = hoja('Valor ganado');
  const actividades = [];
  for (let f = 4; f <= 24; f++) {
    const a = pert['A' + f];
    if (a == null || String(a).trim() === '') continue;
    actividades.push({ celda: 'A' + f, actividad: String(a).trim(),
      o: n(pert, 'PERT proyecto', 'B' + f), m: n(pert, 'PERT proyecto', 'C' + f), p: n(pert, 'PERT proyecto', 'D' + f) });
  }
  return {
    entradas: {
      fuente: 'caso/Plan_Estimacion_QA.xlsx',
      leido: new Date().toISOString().slice(0, 10),
      pert: { proyecto: pert.C1 || '', actividades, horasSemana: n(pert, 'PERT proyecto', 'B31'), semanas: n(pert, 'PERT proyecto', 'B32') },
      esfuerzo: { hu: n(esf, 'Esfuerzo', 'B3'), casosPorHu: n(esf, 'Esfuerzo', 'B4'), minDiseno: n(esf, 'Esfuerzo', 'B5'),
        pctAutomatizar: n(esf, 'Esfuerzo', 'B6'), minAutomatizar: n(esf, 'Esfuerzo', 'B7'), minEjecManual: n(esf, 'Esfuerzo', 'B8'),
        ciclos: n(esf, 'Esfuerzo', 'B9'), pctRetrabajo: n(esf, 'Esfuerzo', 'B10') },
      defectos: { puntos: n(def, 'Defectos', 'B3'), tasa: n(def, 'Defectos', 'B4'), dre: n(def, 'Defectos', 'B5'), hRetest: n(def, 'Defectos', 'B6') },
      valorGanado: { nota: vg.C1 || '', bac: n(vg, 'Valor ganado', 'B3'), pv: n(vg, 'Valor ganado', 'B4'), ev: n(vg, 'Valor ganado', 'B5'), ac: n(vg, 'Valor ganado', 'B6') },
    },
    control: { E: pert.B27, sigma: pert.B28, esfuerzo: esf.B20, retest: def.B11, spi: vg.B10 },
  };
}

// ---------------------------------------------------------------- documentos .md del caso
function leerCaso() {
  const archivos = fs.readdirSync(CASO_DIR).filter((f) => /\.md$/i.test(f)).sort();
  const docs = {}, textos = {};
  for (const f of archivos) {
    const t = fs.readFileSync(path.join(CASO_DIR, f), 'utf8').replace(/^﻿/, '').replace(/\r\n?/g, '\n');
    textos[f] = t;
    docs[f] = L.leerMarkdown(t);
  }
  return { archivos, docs, textos };
}

function derivar(docs) {
  const d = {};
  // --- propuesta-caso.md: tabla «Campo | Respuesta»
  const prop = docs['propuesta-caso.md'];
  const tProp = prop && prop.tablas.find((t) => /^campo$/i.test(t.cabecera[0] || ''));
  const campos = {};
  if (tProp) tProp.filas.forEach((f) => { campos[L.limpiar(f[tProp.cabecera[0]])] = L.limpiar(f[tProp.cabecera[1]]); });
  const campo = (re) => { const k = Object.keys(campos).find((x) => re.test(x)); return k ? { clave: k, valor: campos[k] } : null; };

  const alumno = campo(/alumno|integrante|equipo/i);
  d.equipo = alumno ? alumno.valor.split(/\s*[,;]\s*|\s+y\s+/).map((s) => s.trim()).filter(Boolean) : [];

  const prob = campo(/problema/i);
  d.problema = prob ? prob.valor : null;
  d.fuenteProblema = prob ? `propuesta-caso.md, «${prob.clave}»` : null;
  const m = prob && /regresi[oó]n[^.]*?(\d+(?:[.,]\d+)?)\s*d[ií]as/i.exec(prob.valor);
  d.regresionDias = m ? Number(m[1].replace(',', '.')) : null;
  d.fuenteRegresion = d.fuenteProblema;
  d.sinAutomatizacion = !!prob && /no existe automatizaci|sin automatizaci|100\s*%\s*manual/i.test(prob.valor);
  d.sinIA = !!prob && /(no|tampoco)\s+se\s+(trabaja|usa|utiliza)\s+con\s+(la\s+)?IA|sin\s+(uso\s+de\s+)?IA/i.test(prob.valor);

  const ag = campo(/agente/i);
  d.agentes = ag ? ag.valor.split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean).map((s) => s[0].toUpperCase() + s.slice(1)) : [];
  d.camposPropuesta = campos;

  // --- plan.md: tabla «Sección | Contenido»
  const plan = docs['plan.md'];
  const tPlan = plan && plan.tablas.find((t) => /secci/i.test(t.cabecera[0] || ''));
  d.planSecciones = {};
  if (tPlan) tPlan.filas.forEach((f) => { d.planSecciones[L.limpiar(f[tPlan.cabecera[0]])] = L.limpiar(f[tPlan.cabecera[1]]); });
  d.fuenteFlujos = 'plan.md, «Alcance»';

  // --- riesgos.md: tablas cuya 1.ª columna es «ID»
  d.riesgos = [];
  const rz = docs['riesgos.md'];
  if (rz) rz.tablas.filter((t) => /^id$/i.test(t.cabecera[0] || '')).forEach((t) => t.filas.forEach((f) => {
    const id = L.limpiar(f[t.cabecera[0]]);
    if (!/^R[A-Z]*\d+$/i.test(id)) return;
    const col = (k) => { const c = t.cabecera.find((x) => x.toLowerCase() === k.toLowerCase()); return c ? f[c] : ''; };
    d.riesgos.push({ id, tipo: /producto/i.test(t.seccion || '') ? 'producto' : 'proyecto', descripcion: L.limpiar(f[t.cabecera[1]]),
      p: L.numeroEs(col('P')), i: L.numeroEs(col('I')), pxi: L.numeroEs(col('P×I')), dueno: L.limpiar(col('Dueño')), estado: L.limpiar(col('Estado')) });
  }));

  // --- wbs.md: tabla «Código | ...» y tabla «Hito | Fecha | ...»
  d.wbs = { actividades: [], hitos: [] };
  const wbs = docs['wbs.md'];
  if (wbs) wbs.tablas.forEach((t) => {
    if (/c[oó]digo/i.test(t.cabecera[0] || '')) t.filas.forEach((f) => {
      const cod = L.limpiar(f[t.cabecera[0]]);
      if (/^\d+(\.\d+)*$/.test(cod)) d.wbs.actividades.push({ codigo: cod, nombre: L.limpiar(f[t.cabecera[1]]), E: L.numeroEs(f[t.cabecera[2]]) });
    });
    if (/^hito$/i.test(t.cabecera[0] || '')) t.filas.forEach((f) => d.wbs.hitos.push({ hito: L.limpiar(f[t.cabecera[0]]), fecha: L.limpiar(f[t.cabecera[1]]), entregable: L.limpiar(f[t.cabecera[2]]) }));
  });
  return d;
}

// ---------------------------------------------------------------- detección de cambios
function huellas(caso) {
  const h = {};
  for (const f of caso.archivos) h[f] = L.huella(caso.textos[f]);
  h['Plan_Estimacion_QA.xlsx'] = crypto.createHash('sha1').update(fs.readFileSync(XLSX)).digest('hex').slice(0, 12);
  h['proyecto-datos.js'] = L.huella(fs.readFileSync(PROYECTO_DATOS, 'utf8'));
  return h;
}
function compararHuellas(actual, rutaHuellas = SALIDA.huellas) {
  let previo = null;
  try { previo = JSON.parse(fs.readFileSync(rutaHuellas, 'utf8')); } catch { /* primera generación */ }
  const ant = (previo && previo.archivos) || {};
  const claves = [...new Set([...Object.keys(ant), ...Object.keys(actual)])].sort();
  const filas = claves.map((k) => {
    const estado = !previo ? 'primera lectura' : !(k in ant) ? 'nuevo' : !(k in actual) ? 'eliminado' : ant[k] !== actual[k] ? 'modificado' : 'sin cambios';
    return { archivo: k, estado, impacto: IMPACTO[k] || IMPACTO_NUEVO };
  });
  return { previo: previo && previo.generado, filas };
}

// ---------------------------------------------------------------- controles de consistencia
function controles(K, X, CASO, textos, docs, CALC) {
  const { P, C } = K, F = CALC.fmt, d = CASO.derivados, R = [];
  const s = (x) => String(x).replace(/ /g, ' ');
  const reg = (ok, fuente, regla, detalle, secciones) => R.push({ ok: !!ok, fuente, regla, detalle: s(detalle), secciones });
  const igual = (a, b, dec) => a != null && Math.abs(a - Number(b.toFixed(dec))) < Math.pow(10, -dec) / 2 + 1e-9;
  // todas las capturas de `re` en el archivo deben valer `esperado` (redondeado a `dec`)
  const todas = (f, re, esperado, dec, regla, secc) => {
    if (textos[f] == null) return reg(false, f, regla, 'archivo no encontrado', secc);
    const vals = [...s(textos[f]).matchAll(re)].map((m) => L.numeroEs(m[1]));
    const malos = vals.filter((v) => !igual(v, esperado, dec));
    reg(vals.length && !malos.length, f, regla,
      !vals.length ? 'no se encontró el dato en el documento' : malos.length
        ? `dice ${[...new Set(malos)].map((v) => F.num(v, dec)).join(', ')}; valor actual ${F.num(esperado, dec)} → actualizar el documento o el Excel`
        : `${vals.length} mención(es) = ${F.num(esperado, dec)}`, secc);
  };
  // filas de una tabla (1.ª columna por regex) contra valores esperados
  const filasTabla = (f, cabRe, colValor, reglas) => {
    const t = docs[f] && docs[f].tablas.find((x) => cabRe.test(x.cabecera[0] || ''));
    if (!t) return reg(false, f, 'Tabla de estimación', 'tabla no encontrada', '6');
    for (const [re, esperado, dec, regla, secc] of reglas) {
      const fila = t.filas.find((x) => re.test(L.limpiar(x[t.cabecera[0]])));
      const v = fila ? L.numeroEs(fila[colValor]) : null;
      reg(fila && igual(v, esperado, dec), f, regla, !fila ? 'fila no encontrada' : igual(v, esperado, dec)
        ? `${F.num(v, dec)}` : `dice ${F.num(v, dec)}; valor actual ${F.num(esperado, dec)} → actualizar`, secc);
    }
  };

  // propuesta-caso.md
  reg(d.equipo.length, 'propuesta-caso.md', 'Equipo (fila «Alumno»)', d.equipo.join(', ') || 'no encontrado', 'Portada');
  reg(d.regresionDias != null || P.lineaBase.regresionDiasManual != null, 'propuesta-caso.md', 'Días de regresión en «Problema de calidad»',
    d.regresionDias != null ? `${d.regresionDias} días` : 'no se encontró «regresión ... N días»', '2, 3, 4, 7');
  if (P.lineaBase.regresionDiasManual != null) reg(false, 'proyecto-datos.js', 'regresionDiasManual está activo',
    `se usa ${P.lineaBase.regresionDiasManual} días en vez de lo que dice la propuesta (${d.regresionDias ?? '—'}); actualizar la propuesta y volver a null`, '2, 3, 4, 7');
  reg(d.agentes.length, 'propuesta-caso.md', 'Agentes IA («Agente IA que imagino»)', d.agentes.join(' · ') || 'no encontrados', '5, 7');
  K.formulacion.pe.forEach((pe) => reg(pe.agentes.length, 'propuesta-caso.md', `Agente que responde ${pe.id}`, pe.agentes.join(' + ') || 'ningún agente de la propuesta coincide', '5, 7'));
  reg(P.lineaBase.automatizacionPct !== 0 || d.sinAutomatizacion, 'propuesta-caso.md', 'Línea base «0 % automatización» respaldada por el texto', d.problema || '—', '2, 3');
  reg(!/^ningun/i.test(P.lineaBase.usoIA) || d.sinIA, 'propuesta-caso.md', 'Línea base «sin IA» respaldada por el texto', d.problema || '—', '2, 3');

  // Excel vs datos
  const disenos = X.pert.actividades.filter((a) => /dise[ñn]o/i.test(a.actividad)).length;
  reg(P.flujos.length === X.esfuerzo.hu, 'Plan_Estimacion_QA.xlsx', 'N.° de flujos = HU del Excel (B3)', `${P.flujos.length} flujos · ${X.esfuerzo.hu} HU`, '3');
  reg(disenos === P.flujos.length, 'Plan_Estimacion_QA.xlsx', 'Una actividad «Diseño de casos» por flujo en el PERT', `${disenos} actividades de diseño`, '3, 6');

  // plan.md
  const mFl = textos['plan.md'] && /(\d+)\s+flujos\s+cr[ií]ticos/i.exec(textos['plan.md']);
  reg(mFl && +mFl[1] === P.flujos.length, 'plan.md', 'N.° de flujos críticos', mFl ? `plan.md dice ${mFl[1]}; datos tienen ${P.flujos.length}` : 'no se encontró «N flujos críticos»', '3');
  const alcance = (d.planSecciones.Alcance || '').toLowerCase();
  P.flujos.forEach((f) => {
    const clave = f.nombre.split(/\s+/)[0].toLowerCase();
    reg(alcance.includes(clave), 'plan.md', `«Alcance» menciona el flujo ${f.id} («${clave}»)`, f.nombre, '3, 4');
  });
  // Cifras en contexto: TODAS las apariciones deben coincidir con el valor actual (detecta contradicciones)
  todas('plan.md', /(\d+)\s*HU\s*·/g, X.esfuerzo.hu, 0, 'HU en «Alcance»', '3');
  todas('plan.md', /HU\s*·\s*(\d+)\s*casos/g, C.casos, 0, 'Casos en «Alcance»', '3, 6');
  todas('plan.md', /(\d+)\s+casos automatizados/g, C.casosAuto, 0, 'Casos automatizados en «Enfoque»', '3, 7');
  todas('plan.md', /DRE[^|\n]*\|\s*≥\s*(\d+)\s*%/g, X.defectos.dre * 100, 0, 'Meta DRE en criterios', '3, 7');
  filasTabla('plan.md', /^concepto$/i, 'Resultado', [
    [/^total de casos/i, C.casos, 0, 'Estimación: total de casos', '3, 6'],
    [/^dise/i, C.hDisenoIA, 2, 'Estimación: horas de diseño', '3'],
    [/^automatizaci/i, C.hAutomatizacion, 2, 'Estimación: horas de automatización', '6'],
    [/^ejecuci/i, C.hEjecManual, 2, 'Estimación: horas de ejecución manual', '6'],
    [/^esfuerzo de pruebas/i, C.esfuerzoTotal, 2, 'Estimación: esfuerzo de pruebas', '6'],
    [/^re-?test/i, C.hRetest, 2, 'Estimación: horas de re-test', '6'],
    [/^total pruebas/i, C.esfuerzoTotal + C.hRetest, 2, 'Estimación: total pruebas + re-test', '6'],
  ]);

  // plan.md: tabla «Indicadores del Capítulo I (I1–I5)» → la meta de cada indicador = la calculada
  const tInd = docs['plan.md'] && docs['plan.md'].tablas.find((x) => /^id$/i.test(x.cabecera[0] || '') && x.cabecera.some((c) => /^meta$/i.test(c)));
  const metaEsperada = { I1: [C.hDisenoIA, 2], I2: [C.diasMeta, 1], I3: [C.pctAuto * 100, 0], I4: [X.defectos.dre * 100, 0], I5: [P.supuestos.aceptacionIA.valor * 100, 0] };
  if (!tInd) reg(false, 'plan.md', 'Tabla «Indicadores del Capítulo I (I1–I5)»', 'tabla no encontrada', '3, 7');
  else K.lineaBase.metricas.forEach((m) => {
    const [esp, dec] = metaEsperada[m.id] || [];
    const fila = tInd.filas.find((x) => L.limpiar(x[tInd.cabecera[0]]) === m.id);
    const v = fila ? L.numeroEs(fila.Meta) : null;
    reg(fila && esp != null && igual(v, esp, dec), 'plan.md', `Meta de ${m.id} en «Indicadores del Capítulo I»`,
      !fila ? 'fila no encontrada' : igual(v, esp, dec) ? `${F.num(v, dec)}` : `dice ${F.num(v, dec)}; valor actual ${F.num(esp, dec)} → actualizar`, '3, 7');
  });

  // wbs.md
  const nivel3 = CASO.wbs.actividades.filter((a) => a.codigo.split('.').length === 3);
  const sumaE = nivel3.reduce((a, x) => a + (x.E || 0), 0);
  reg(nivel3.length === X.pert.actividades.length, 'wbs.md', 'Actividades nivel 3 = actividades del PERT', `${nivel3.length} en WBS · ${X.pert.actividades.length} en Excel`, '6');
  reg(Math.abs(sumaE - C.E) < 0.05, 'wbs.md', 'Suma de E (nivel 3) = PERT E del Excel', `WBS ${F.num(sumaE)} h · Excel ${F.num(C.E)} h`, '6');
  todas('wbs.md', /Cuadre de E:[^\n]*?=\s*\**([\d.,]+)\s*h/g, C.E, 2, 'Cuadre de E', '6');
  todas('wbs.md', /E \+ 2σ = [\d.,]+ \+ [\d.,]+ = \**([\d.,]+) h/g, C.E2s, 2, 'E + 2σ', '6');

  // riesgos.md
  todas('riesgos.md', /([\d.,]+) h \(E ?\+ ?2σ\)/g, C.E2s, 1, 'E + 2σ citado', '6');
  todas('riesgos.md', /([\d.,]+) h en «Defectos esperados»/g, C.hRetest, 2, 'Re-test citado', '6');
  P.ishikawa.forEach((g) => (g.riesgos || []).forEach((id) => {
    const r = CASO.riesgos.find((x) => x.id === id);
    reg(r && !/cerrad/i.test(r.estado), 'riesgos.md', `Riesgo ${id} relacionado con «${g.categoria}»`,
      !r ? 'el ID ya no existe: revisar la causa del Ishikawa' : /cerrad/i.test(r.estado) ? `riesgo ${r.estado}: ¿sigue siendo causa?` : `${r.estado} · P×I ${r.pxi}`, '4');
  }));

  // título
  reg(K.titulo.ok, 'proyecto-datos.js', 'Título ≤ máximo de palabras', `${K.titulo.palabras}/${K.titulo.max}`, '1');
  return R;
}

// ---------------------------------------------------------------- markdown (entregable)
const md = (s) => String(s ?? '').replace(/ /g, ' ');
const celda = (s) => md(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const tabla = (cab, filas) => [`| ${cab.join(' | ')} |`, `| ${cab.map(() => ':--').join(' | ')} |`, ...filas.map((f) => `| ${f.map(celda).join(' | ')} |`)].join('\n');
const cifraTxt = (p, F) => `${p.prefijo || ''}${F.num(p.valor, p.dec ?? 2)}${p.sufijo || ''}`;
const mm = (s) => '"' + md(s).replace(/"/g, '#quot;') + '"';

// op (opcional): { generador, entrega, correcciones: true, sinPresentacion: true }
function generarMarkdown(K, CALC, op = {}) {
  const F = CALC.fmt, { P, C } = K, L2 = [];
  const push = (...x) => L2.push(...x);
  const generador = op.generador || 'docs/asesoria1/scripts/principal/actualizar.js';
  push(`<!-- ARCHIVO GENERADO por ${generador} — no editar a mano.`,
    `     Corregir docs/asesoria1/caso/* y correr: node ${generador} -->`, '');
  push(`# ${op.entrega || P.entrega} · ${md(K.titulo.texto)}`, '');
  push(`> ${P.curso} · Equipo: ${P.equipo.join(', ')} · Datos al ${P.actualizado}`);
  push(`> Sistema bajo prueba: **${P.sistema.nombre}** (${P.sistema.descripcion}, ${P.sistema.tipo}) · ${P.sistema.url}`);
  push('> Convenciones: **SUPUESTO** = propuesta a validar · **PENDIENTE** = dato por confirmar.' + (op.sinPresentacion ? '' : ' Presentación interactiva: [presentacion.html](presentacion.html).'), '');

  if (op.correcciones && K.correcciones && K.correcciones.length) {
    push('## Correcciones aplicadas al Capítulo I', '', 'Observaciones del asesor a la entrega de la Asesoría 1 y cambios realizados en este documento.', '');
    (P.correcciones || []).forEach((o) => push(`- **${o.id}.** ${md(o.observacion)}`));
    push('');
    push(tabla(['Obs.', 'Sección', 'Qué cambió', 'Antes (entrega de la Asesoría 1)', 'Ahora (corregido)'],
      K.correcciones.map((c) => [c.id, c.seccion, c.cambio, c.antes, c.despues])), '');
  }

  push('## 1. Título del proyecto', '');
  push(`**${md(K.titulo.texto)}** (${K.titulo.palabras} / ${K.titulo.max} palabras${K.titulo.ok ? '' : ' ⚠ excede el máximo'})`, '');
  push(tabla(['Parte', 'Rol'], K.titulo.partes.map((p) => [p.texto, p.rol])), '');
  push(`Criterio: ${K.titulo.criterio}`, '');

  push('## 2. Descripción de la realidad problemática', '');
  for (const n of K.realidad.niveles) {
    push(`**${n.nivel}**`, '');
    n.puntos.forEach((p) => push(`- **${md(cifraTxt(p, F))}** ${md(p.texto)} (${md(p.ref)}).`));
    push('');
  }
  push(`**Síntesis.** ${md(K.realidad.sintesis)}`, '', '**Referencias (APA 7)**', '');
  K.realidad.referencias.forEach((r) => push(`- ${md(r.apa)} ${r.url}`));
  push('', `> ${K.realidad.nota}`, '');

  push('## 3. Evidencias, línea base y métricas', '', '**Línea base**', '');
  push(tabla(['Dato', 'Valor', 'Fuente', 'Periodo'], K.lineaBase.filas.map((f) => [f.dato, f.valor, f.fuente, f.periodo])), '');
  push('**Métricas de resultado**', '');
  push(tabla(['ID', 'Indicador', 'Línea base', 'Meta', 'Cálculo', 'Instrumento'],
    K.lineaBase.metricas.map((m) => [m.id, m.indicador, m.baseTxt, m.metaTxt, m.calculo, m.instrumento])), '');
  push(`> ${md(K.lineaBase.nota)}`, '');

  push('## 4. Causas y consecuencias', '', '**Árbol de problemas**', '', '```mermaid', 'flowchart BT');
  push(`  P(${mm(K.causas.problema)})`);
  K.causas.causas.forEach((c, i) => push(`  C${i + 1}[${mm(c)}] --> P`));
  K.causas.efectos.forEach((e, i) => push(`  P --> E${i + 1}[${mm(e)}]`));
  push('```', '', `**Ishikawa (6M)** · efecto: *${md(K.causas.ishikawaEfecto)}*`, '');
  push(tabla(['Categoría', 'Causas'], K.causas.ishikawa.map((g) => [g.categoria, g.causas.join(' · ')])), '');

  push('## 5. Formulación del problema', '');
  push(`- **Problema general (PG):** ${md(K.formulacion.pg)}`);
  K.formulacion.pe.forEach((pe) => push(`- **${pe.id}:** ${md(pe.texto)}`));
  push('');

  push('## 6. Justificación', '');
  push(`- **Práctica:** ${md(K.justificacion.practica)}`, `- **Metodológica:** ${md(K.justificacion.metodologica)}`, `- **Económica:** ${md(K.justificacion.economicaResumen)}`, '');
  push(tabla(['Concepto', 'Cálculo', 'Resultado'], K.justificacion.economica.map((r) => [r.concepto, r.calculo, r.resultado])), '');
  push('- **Ética:**');
  K.justificacion.etica.forEach((t) => push(`  - ${md(t)}`));
  push('');

  push('## 7. Objetivos, hipótesis y matriz de consistencia', '');
  push(`- **Objetivo general (OG):** ${md(K.objetivos.og)}`, `- **Hipótesis general (HG):** ${md(K.objetivos.hg)}`);
  K.objetivos.oe.forEach((o, i) => push(`- **OE${i + 1}:** ${md(o)}`, `  - **HE${i + 1}:** ${md(K.objetivos.he[i])}`));
  if (K.objetivos.escalonada && K.objetivos.escalonada.length) {
    push('', '**Metas escalonadas de regresión**', '');
    push(tabla(['Etapa', 'Casos automatizados', 'Regresión', 'Cálculo'],
      K.objetivos.escalonada.map((m) => [m.etapa, m.automatizacion, m.regresion, m.calculo])));
  }
  push('', `Variables: **VI** = ${md(K.objetivos.vi)} · **VD** = ${md(K.objetivos.vd)}`, '', '**Matriz de consistencia**', '');
  push(tabla(['Nivel', 'Problema', 'Objetivo', 'Hipótesis', 'Variables', 'Indicadores', 'Instrumento'],
    K.objetivos.matriz.map((r) => [r.nivel, r.problema, r.objetivo, r.hipotesis, r.variables, r.indicadores, r.instrumento])), '');

  push('## Pendientes', '');
  K.pendientes.forEach((p) => push(`- [ ] ${md(p)}`));
  push('', `<sub>Estimación de referencia: PERT E = ${md(F.h(C.E))} · σ = ${md(F.h(C.sigma))} · E + 2σ = ${md(F.h(C.E2s))} · capacidad ${K.X.pert.horasSemana} h × ${K.X.pert.semanas} sem = ${md(F.h(C.capacidad, 0))} → ${C.alcanza}.</sub>`, '');
  return L2.join('\n');
}

// ---------------------------------------------------------------- informe interno
function generarRevision(cambios, CASO, R, P, op = {}) {
  const d = CASO.derivados, ok = R.filter((r) => r.ok).length, mal = R.length - ok;
  const out = [];
  out.push(`<!-- GENERADO por ${op.generador || 'docs/asesoria1/scripts/principal/actualizar.js'} — informe INTERNO del equipo (no es para el asesor). -->`, '');
  out.push(`# Revisión de fuentes · ${op.entrega || 'Asesoría 1'}`, '');
  out.push(`> Generado el ${new Date().toLocaleString('es-PE')}. Generación anterior: ${cambios.previo ? new Date(cambios.previo).toLocaleString('es-PE') : '—'}.`, '');
  out.push('## 1. Cambios desde la última generación', '');
  out.push(tabla(['Archivo', 'Estado', 'Qué revisar en la Asesoría 1'], cambios.filas.map((f) => [f.archivo, f.estado === 'sin cambios' ? 'sin cambios' : `**${f.estado}**`, f.impacto])), '');
  out.push('## 2. Valores tomados de los documentos del caso', '');
  out.push(tabla(['Valor', 'Tomado de', 'Resultado'], [
    ['Equipo', 'propuesta-caso.md «Alumno»', d.equipo.join(', ') || '—'],
    ['Días de regresión', d.fuenteRegresion || '—', P.lineaBase.regresionDiasManual != null ? `${P.lineaBase.regresionDiasManual} (manual; propuesta dice ${d.regresionDias ?? '—'})` : String(d.regresionDias ?? '—')],
    ['Agentes IA', 'propuesta-caso.md «Agente IA que imagino»', d.agentes.join(' · ') || '—'],
    ['Riesgos', 'riesgos.md', `${CASO.riesgos.length} (${CASO.riesgos.filter((r) => r.tipo === 'proyecto').length} de proyecto, ${CASO.riesgos.filter((r) => r.tipo === 'producto').length} de producto)`],
    ['Actividades WBS / hitos', 'wbs.md', `${CASO.wbs.actividades.length} filas · ${CASO.wbs.hitos.length} hitos`],
  ]), '');
  out.push(`## 3. Control de consistencia (${ok} ✔ · ${mal} ⚠)`, '');
  const orden = [...R].sort((a, b) => a.ok - b.ok);
  out.push(tabla(['', 'Fuente', 'Regla', 'Detalle', 'Secciones'], orden.map((r) => [r.ok ? '✔' : '⚠', r.fuente, r.regla, r.detalle, r.secciones])), '');
  return out.join('\n');
}

// ---------------------------------------------------------------- main
const envolverJS = (nombre, obj, origen) => `/* ARCHIVO GENERADO por docs/asesoria1/scripts/principal/actualizar.js desde ${origen} — no editar a mano. */
(function (root) {
  const ${nombre} = ${JSON.stringify(obj, null, 2).replace(/\n/g, '\n  ')};
  if (typeof module === 'object' && module.exports) module.exports = ${nombre};
  else root.${nombre} = ${nombre};
})(typeof globalThis !== 'undefined' ? globalThis : this);
`;

// Lee todas las fuentes de caso/ (la Asesoría 2 la reutiliza)
function leerFuentes() {
  const { entradas: X, control } = extraerEntradas(L.leerLibro(XLSX));
  const caso = leerCaso();
  const derivados = derivar(caso.docs);
  const CASO = {
    leido: new Date().toISOString().slice(0, 10),
    archivos: caso.archivos,
    documentos: Object.fromEntries(caso.archivos.map((f) => [f, { titulo: caso.docs[f].titulo, secciones: caso.docs[f].secciones.map((s) => s.titulo), tablas: caso.docs[f].tablas.length }])),
    derivados: { equipo: derivados.equipo, regresionDias: derivados.regresionDias, fuenteRegresion: derivados.fuenteRegresion,
      fuenteProblema: derivados.fuenteProblema, fuenteFlujos: derivados.fuenteFlujos, agentes: derivados.agentes, problema: derivados.problema,
      sinAutomatizacion: derivados.sinAutomatizacion, sinIA: derivados.sinIA, camposPropuesta: derivados.camposPropuesta, planSecciones: derivados.planSecciones },
    riesgos: derivados.riesgos,
    wbs: derivados.wbs,
  };
  return { X, control, caso, CASO };
}

function main() {
  // 1. leer fuentes
  const { X, control, caso, CASO } = leerFuentes();

  // 2. construir contenido
  const MOD = { datos: PROYECTO_DATOS, calculos: path.join(SECUNDARIO, 'calculos.js'), contenido: path.join(SECUNDARIO, 'contenido.js') };
  Object.values(MOD).forEach((m) => delete require.cache[require.resolve(m)]);
  const P0 = require(MOD.datos);
  const CALC = require(MOD.calculos);
  if (CASO.derivados.regresionDias == null && P0.lineaBase.regresionDiasManual == null) {
    throw new Error('No se encontró «regresión ... N días» en caso/propuesta-caso.md («Problema de calidad»). Corrige el texto o define lineaBase.regresionDiasManual en caso/proyecto-datos.js.');
  }
  const XA = fs.existsSync(FOTO_E1) ? JSON.parse(fs.readFileSync(FOTO_E1, 'utf8')).entradas : null;
  if (!XA) console.warn(`⚠ Falta ${rel(FOTO_E1)}: la tabla de correcciones sale sin el «antes» de las cifras.`);
  const K = require(MOD.contenido).construir(P0, X, CALC, CASO, XA);
  const C = K.C;

  // 3. cambios y controles
  const actuales = huellas(caso);
  const cambios = compararHuellas(actuales);
  const R = controles(K, X, CASO, caso.textos, caso.docs, CALC);

  // 4. escribir salidas
  Object.values(SALIDA).forEach((f) => fs.mkdirSync(path.dirname(f), { recursive: true }));
  fs.writeFileSync(SALIDA.excel, envolverJS('EXCEL', X, 'caso/Plan_Estimacion_QA.xlsx'), 'utf8');
  fs.writeFileSync(SALIDA.caso, envolverJS('CASO', CASO, 'caso/*.md'), 'utf8');
  if (XA) fs.writeFileSync(SALIDA.fotoE1, envolverJS('EXCEL_E1', XA, 'revision/excel-asesoria1-E1.json'), 'utf8');
  fs.writeFileSync(SALIDA.md, generarMarkdown(K, CALC, { correcciones: true }), 'utf8');
  fs.writeFileSync(SALIDA.revision, generarRevision(cambios, CASO, R, K.P), 'utf8');
  fs.writeFileSync(SALIDA.huellas, JSON.stringify({ generado: new Date().toISOString(), archivos: actuales }, null, 2) + '\n', 'utf8');

  // 5. resumen en consola
  const cerca = (a, b) => typeof b !== 'number' || Math.abs(a - b) < 0.01;
  console.log(`✔ Fuentes: Excel (${X.pert.actividades.length} actividades PERT) + ${caso.archivos.length} documentos .md en caso/`);
  for (const s of Object.values(SALIDA)) console.log('✔ Generado:', rel(s));
  [['PERT E (B27)', C.E, control.E], ['PERT σ (B28)', C.sigma, control.sigma], ['Esfuerzo total (B20)', C.esfuerzoTotal, control.esfuerzo],
    ['Re-test (B11)', C.hRetest, control.retest], ['SPI (B10)', C.vg.spi, control.spi]]
    .forEach(([n, a, b]) => console.log(cerca(a, b) ? '  ✔' : '  ⚠ NO coincide', 'Excel', n, '→', +a.toFixed(4)));
  const cambiados = cambios.filas.filter((f) => !['sin cambios', 'primera lectura'].includes(f.estado));
  if (cambiados.length) {
    console.log('\nCambios desde la última generación (revisar):');
    cambiados.forEach((f) => console.log(`  • ${f.archivo} [${f.estado}] → ${f.impacto}`));
  } else console.log(cambios.previo ? '\nSin cambios en las fuentes desde la última generación.' : '\nPrimera generación: se guardaron las huellas de las fuentes.');
  const mal = R.filter((r) => !r.ok);
  console.log(`\nControl de consistencia: ${R.length - mal.length} ✔ · ${mal.length} ⚠`);
  mal.forEach((r) => console.log(`  ⚠ [${r.fuente}] ${r.regla}: ${r.detalle}`));
  console.log(`\nDetalle en ${rel(SALIDA.revision)}`);
}

module.exports = { BASE, CASO_DIR, SECUNDARIO, XLSX, PROYECTO_DATOS, L, extraerEntradas, leerFuentes, huellas, compararHuellas,
  controles, generarMarkdown, generarRevision, envolverJS };

if (require.main === module) {
  try { main(); } catch (err) { console.error('✖', err.message); process.exit(1); }
}
