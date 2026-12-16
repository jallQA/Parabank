#!/usr/bin/env node
/* =====================================================================
 * EXPORTAR PDF · Formato UTEC del Proyecto Final (Capítulo I)
 *   uso:  node docs/asesoria1/scripts/principal/exportar-pdf.js
 *         (o desde docs/asesoria1:  npm run pdf)
 *   opción: --sin-actualizar  no corre antes actualizar.js
 *
 * 1. Corre actualizar.js (para que el PDF use las fuentes de caso/ al día).
 * 2. Arma el documento con el MISMO contenido que asesoria1.md
 *    (scripts/secundario/contenido.js): portada, índice, 1.1 – 1.8,
 *    referencias y anexo (matriz de consistencia). Sin cifras escritas a mano.
 * 3. Lo imprime con Chrome / Edge sin ventana, en dos pasadas: la 1.ª lee del
 *    esquema (marcadores) del PDF en qué página cae cada título, y la 2.ª
 *    escribe esos números en el índice.
 *
 * Reutilización (Asesoría 2): exporta armarHtml y las utilidades de impresión. La opción
 *   «capitulos» de armarHtml agrega capítulos después del Capítulo I (índice, HTML, tablas
 *   numeradas y referencias); sin esa opción la salida es la del Capítulo I.
 *
 * Salidas:
 *   entregables/Proyecto_Final_AI_Powered_QE_ParaBank.pdf   entregable (para el asesor)
 *   revision/proyecto-final.generado.html                    HTML intermedio (interno)
 * ===================================================================== */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

const BASE = path.resolve(__dirname, '..', '..'); // docs/asesoria1
const SECUNDARIO = path.join(BASE, 'scripts', 'secundario');
const MOD = {
  excel: path.join(SECUNDARIO, 'generados', 'excel.generado.js'),
  caso: path.join(SECUNDARIO, 'generados', 'caso.generado.js'),
  datos: path.join(BASE, 'caso', 'proyecto-datos.js'),
  calculos: path.join(SECUNDARIO, 'calculos.js'),
  contenido: path.join(SECUNDARIO, 'contenido.js'),
};
const FOTO_E1 = path.join(BASE, 'revision', 'excel-asesoria1-E1.json'); // «antes» de las correcciones
const SALIDA = {
  pdf: path.join(BASE, 'entregables', 'Proyecto_Final_AI_Powered_QE_ParaBank.pdf'),
  html: path.join(BASE, 'revision', 'proyecto-final.generado.html'),
};

// ---------------------------------------------------------------- utilidades de texto
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const negrita = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const sinPunto = (s) => String(s).replace(/[.\s]+$/, '');
const unirY = (a) => (a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]);
const normalizar = (s) => String(s).normalize('NFC').replace(/\s+/g, ' ').trim();
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'setiembre', 'octubre', 'noviembre', 'diciembre'];
const fechaLarga = (iso) => { const [a, m, d] = iso.split('-').map(Number); return `${d} de ${MESES[m - 1]} de ${a}`; };

// El asesor no ve rutas de archivos ni celdas: se nombran los documentos del equipo.
function fuente(s) {
  return negrita(String(s ?? '')
    .replace(/(?:caso\/)?propuesta-caso\.md(?:,\s*«[^»]*»)?/g, 'Propuesta del caso del equipo')
    .replace(/(?:caso\/)?plan\.md(?:,\s*«[^»]*»)?/g, 'Plan de pruebas del equipo')
    .replace(/\s*\(Excel [A-Z]+\d+\)/g, '')
    .replace(/,\s*Excel [A-Z]+\d+/g, '')
    .replace(/Excel «([^»]+)»(?:\s+[A-Z]+\d+)?/g, 'Plan de estimación QA, hoja «$1»'));
}

// ---------------------------------------------------------------- Chrome / Edge
function buscarNavegador() {
  const c = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const r = c.find((p) => fs.existsSync(p));
  if (!r) throw new Error('No se encontró Chrome ni Edge. Indique la ruta con la variable CHROME_PATH.');
  return r;
}

function imprimir(navegador, html, pdf) {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'pdf-perfil-'));
  try {
    execFileSync(navegador, [
      '--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      `--user-data-dir=${perfil}`, '--no-pdf-header-footer', '--generate-pdf-document-outline',
      `--print-to-pdf=${pdf}`, pathToFileURL(html).href,
    ], { stdio: 'pipe', timeout: 120000 });
  } finally {
    fs.rmSync(perfil, { recursive: true, force: true });
  }
  if (!fs.existsSync(pdf) || fs.statSync(pdf).size === 0) throw new Error('El navegador no generó el PDF.');
}

// Lee los marcadores (esquema) del PDF: título -> número de página.
function paginasDelEsquema(pdf) {
  const s = fs.readFileSync(pdf).toString('latin1');
  const objs = new Map();
  for (const m of s.matchAll(/(\d+) 0 obj([\s\S]*?)endobj/g)) objs.set(+m[1], m[2]);
  const raiz = (s.match(/\/Root (\d+) 0 R/) || [])[1];
  const pags = raiz && (objs.get(+raiz) || '').match(/\/Pages (\d+) 0 R/);
  if (!pags) return null;
  const orden = [];
  (function recorrer(id) {
    const o = objs.get(id) || '';
    if (/\/Type\s*\/Pages\b/.test(o)) {
      for (const k of ((o.match(/\/Kids\s*\[([^\]]*)\]/) || [])[1] || '').matchAll(/(\d+) 0 R/g)) recorrer(+k[1]);
    } else orden.push(id);
  })(+pags[1]);
  const decodificar = (raw) => {
    let b;
    if (raw[0] === '<') b = Buffer.from(raw.slice(1, -1).replace(/\s/g, ''), 'hex');
    else {
      const t = raw.slice(1, -1), out = [];
      for (let i = 0; i < t.length; i++) {
        if (t[i] !== '\\') { out.push(t.charCodeAt(i)); continue; }
        const n = t[++i];
        if (/[0-7]/.test(n)) { let o = n; while (o.length < 3 && /[0-7]/.test(t[i + 1])) o += t[++i]; out.push(parseInt(o, 8)); }
        else out.push(({ n: 10, r: 13, t: 9, b: 8, f: 12 })[n] ?? n.charCodeAt(0));
      }
      b = Buffer.from(out);
    }
    if (b[0] === 0xfe && b[1] === 0xff) { const le = Buffer.alloc(b.length - 2); for (let i = 2; i + 1 < b.length; i += 2) { le[i - 2] = b[i + 1]; le[i - 1] = b[i]; } return le.toString('utf16le'); }
    return b.toString('latin1');
  };
  const mapa = {};
  for (const o of objs.values()) {
    const t = o.match(/\/Title\s*(\((?:\\.|[^\\)])*\)|<[0-9A-Fa-f\s]*>)/);
    const d = o.match(/\/Dest\s*\[\s*(\d+) 0 R/);
    if (!t || !d) continue;
    const p = orden.indexOf(+d[1]);
    if (p >= 0) mapa[normalizar(decodificar(t[1]))] = p + 1;
  }
  return Object.keys(mapa).length ? mapa : null;
}

// ---------------------------------------------------------------- documento
function tabla(n, titulo, cabeceras, filas, clase = '') {
  return `<p class="tabla-num">Tabla ${n}</p><p class="tabla-tit">${esc(titulo)}</p>
<table class="${clase}"><thead><tr>${cabeceras.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
<tbody>${filas.map((f) => `<tr>${f.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n')}</tbody></table>`;
}
const lista = (items, clase = '') => `<ul class="${clase}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

function armarHtml(K, X, CALC, paginas, op = {}) {
  const { P, C } = K;
  const { num, h } = CALC.fmt;
  const por = P.portada, del = P.delimitacion;
  const equipo = (P.equipo || []).map((e) => (typeof e === 'string' ? e : e.nombre)).filter(Boolean);
  const flujos = P.flujos.map((f) => f.nombre);
  const agentes = P.agentes.map((a) => a.nombre.charAt(0).toLowerCase() + a.nombre.slice(1));

  // Índice (los números de página llegan en la 2.ª pasada)
  const hayCorr = !!(K.correcciones && K.correcciones.length);
  const indice = [
    ...(hayCorr ? [{ t: 'Correcciones aplicadas al Capítulo I', n: 0 }] : []),
    { t: 'Capítulo I · Realidad problemática', n: 0 },
    { t: '1.1 Descripción de la realidad problemática', n: 1 },
    { t: '1.2 Evidencias y línea base', n: 1 },
    { t: '1.3 Causas y consecuencias', n: 1 },
    { t: '1.4 Formulación del problema', n: 1 },
    { t: '1.5 Justificación', n: 1 },
    { t: '1.6 Delimitación y viabilidad', n: 1 },
    { t: '1.7 Objetivos', n: 1 },
    { t: '1.8 Hipótesis', n: 1 },
    ...((op.indiceExtra) || []),
    { t: 'Referencias', n: 0 },
    { t: 'Anexo · Matriz de consistencia', n: 0 },
  ];
  const pag = (t) => (paginas && paginas[normalizar(t)]) || '';
  const htmlIndice = indice.map((e) => `<div class="toc n${e.n}"><span>${esc(e.t)}</span><i></i><b>${pag(e.t)}</b></div>`).join('\n');

  // Tablas numeradas en orden de aparición
  let nTabla = 0;
  const nt = () => ++nTabla;

  // Correcciones aplicadas al Capítulo I
  const tCorr = !hayCorr ? '' : tabla(nt(), 'Correcciones aplicadas al Capítulo I', ['Obs.', 'Sección', 'Qué cambió', 'Antes (entrega de la Asesoría 1)', 'Ahora (corregido)'],
    K.correcciones.map((c) => [`<strong>${esc(c.id)}</strong>`, esc(c.seccion), esc(c.cambio), esc(c.antes), `<strong>${esc(c.despues)}</strong>`]), 'c-corr');
  const correcciones = !hayCorr ? '' : `<section class="correcciones">
<h1>Correcciones aplicadas al Capítulo I</h1>
<p>Observaciones del asesor a la entrega de la Asesoría 1 y cambios realizados en este documento:</p>
${lista((P.correcciones || []).map((o) => `<strong>${esc(o.id)}.</strong> ${esc(o.observacion)}`))}
${tCorr}
</section>`;

  // 1.1
  const realidad = K.realidad.niveles.map((nv) => `<h3>${esc(nv.nivel)}</h3>` + lista(nv.puntos.map((p) =>
    `<strong>${esc(p.prefijo || '')}${num(p.valor, p.dec)}${esc(p.sufijo || '')}</strong> ${esc(p.texto)} (${esc(p.ref.replace(/(?:caso\/)?propuesta-caso\.md.*$/, 'propuesta del caso del equipo'))}).`))).join('\n');
  const propuesta = `Con este propósito se propone un agente de IA para QA que cumple ${agentes.length} funciones —${esc(unirY(agentes))}— junto con la automatización de los casos en Playwright + TypeScript ejecutada en GitHub Actions. Todo lo que genera la IA pasa por revisión humana antes de usarse.`;

  // 1.2
  const nLB = nt();
  const t1 = tabla(nLB, `Línea base del proceso de pruebas de ParaBank (pre-test)`, ['Indicador', 'Valor actual', 'Fuente', 'Periodo'],
    K.lineaBase.filas.map((f) => [`<strong>${esc(f.dato)}</strong>`, esc(f.valor), fuente(f.fuente), esc(f.periodo)]), 'c-lb');
  const nInd = nt();
  const t2 = tabla(nInd, 'Indicadores de resultado: línea base, meta y cálculo', ['ID', 'Indicador', 'Línea base', 'Meta', 'Cálculo', 'Instrumento'],
    K.lineaBase.metricas.map((m) => [`<strong>${m.id}</strong>`, esc(m.indicador), esc(m.baseTxt), esc(m.metaTxt), fuente(m.calculo), esc(m.instrumento)]), 'c-ind');

  // 1.3
  const t3 = tabla(nt(), 'Causas, problema central y efectos (árbol de problemas)', ['Causas', 'Problema central', 'Efectos'],
    [[lista(K.causas.causas.map(esc)), `<strong>${esc(K.causas.problema)}</strong>`, lista(K.causas.efectos.map(esc))]], 'c-arbol');
  const t4 = tabla(nt(), `Diagrama de Ishikawa (6M) del efecto «${K.causas.ishikawaEfecto}»`, ['Categoría', 'Causas'],
    K.causas.ishikawa.map((c) => [`<strong>${esc(c.categoria)}</strong>`, esc(c.causas.join(' · '))]), 'c-ishi');

  // 1.5
  const J = K.justificacion;
  const t5 = tabla(nt(), 'Justificación económica', ['Concepto', 'Cálculo', 'Resultado'],
    J.economica.map((e) => [esc(e.concepto.replace(/,\s*Excel [A-Z]+\d+/, '')), fuente(e.calculo), `<strong>${esc(e.resultado)}</strong>`]), 'c-eco');

  // 1.6 (la viabilidad en horas sale del Excel y del PERT)
  const T = del.temporal;
  const hSem = X.pert.horasSemana, sem = X.pert.semanas;
  const delimitacion = lista([
    `<strong>Espacial:</strong> ${esc(del.espacial)} Flujos críticos: ${esc(flujos.map((f, i) => `(${i + 1}) ${f.charAt(0).toLowerCase() + f.slice(1)}`).join('; '))}.`,
    `<strong>Temporal:</strong> línea base (pre-test): ${esc(T.lineaBase)}; intervención: ${esc(T.inicio)} – ${esc(T.fin)} (${sem} semanas, ${T.diasLaborables} días laborables); post-test: medición de los indicadores I1 – I5 al cierre de la intervención, antes de la entrega final del ${esc(T.entregaFinal)}.`,
    `<strong>Conceptual:</strong> entran ${esc(del.conceptualEntra)}. Quedan fuera: ${esc(del.conceptualFuera)}.`,
    `<strong>Viabilidad:</strong> ${esc(del.viabilidad)}. Capacidad del equipo: ${hSem} h/semana (${equipo.length} integrantes) × ${sem} semanas = ${num(C.capacidad)} h, frente a un esfuerzo estimado PERT E + 2σ = ${h(C.E2s)} (E = ${h(C.E)}, σ = ${h(C.sigma)}); margen ${h(C.capacidad - C.E2s)}.`,
  ], 'izq');

  // 1.4, 1.7, 1.8
  const F = K.formulacion, O = K.objetivos;
  const tEsc = !(O.escalonada && O.escalonada.length) ? '' : tabla(nt(), 'Metas escalonadas de regresión', ['Etapa', 'Casos automatizados', 'Regresión', 'Cálculo'],
    O.escalonada.map((m) => [`<strong>${esc(m.etapa)}</strong>`, esc(m.automatizacion), `<strong>${esc(m.regresion)}</strong>`, esc(m.calculo)]), 'c-esc');
  const ol = (pref, items) => `<ol class="ids">${items.map((t, i) => `<li><strong>${pref}${i + 1}:</strong> ${negrita(t)}</li>`).join('')}</ol>`;

  // Capítulos adicionales (Asesoría 2): sus tablas siguen la numeración del Capítulo I
  const extra = op.capitulos ? op.capitulos({ nt, tabla, lista, esc, negrita }) : { html: '', referencias: [], css: '' };

  // Referencias (APA 7, orden alfabético)
  // (APA: del mismo autor, las obras «s. f.» van antes que las fechadas)
  const claveRef = (r) => r.apa.replace(/\(s\. f\./g, '(0000');
  const refs = [...K.realidad.referencias, ...(extra.referencias || [])].sort((a, b) => claveRef(a).localeCompare(claveRef(b), 'es'))
    .map((r) => `<p class="ref">${esc(r.apa)} <a href="${esc(r.url)}">${esc(r.url)}</a></p>`).join('\n');

  // Anexo
  const t6 = tabla(nt(), 'Matriz de consistencia', ['Nivel', 'Problema', 'Objetivo', 'Hipótesis', 'Variables', 'Indicadores', 'Instrumento'],
    O.matriz.map((m) => [`<strong>${esc(m.nivel)}</strong>`, esc(m.problema), esc(m.objetivo), negrita(m.hipotesis), esc(m.variables), esc(m.indicadores), esc(m.instrumento)]), 'c-matriz');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>${esc(C.tituloTexto)}</title>
<style>
@page {
  size: A4; margin: 26mm 22mm 22mm 22mm;
  @top-left { content: "UTEC Posgrado"; font-family: Arial, Helvetica, sans-serif; font-size: 12pt; font-weight: 700; color: #1d1d1b; vertical-align: bottom; padding-bottom: 5mm; }
  @top-right { content: "AI Powered Quality Engineering · Proyecto Final"; font-family: Arial, Helvetica, sans-serif; font-size: 8pt; color: #7a7a7a; vertical-align: bottom; padding-bottom: 5mm; }
  @bottom-right { content: counter(page); font-family: Arial, Helvetica, sans-serif; font-size: 8.5pt; color: #7a7a7a; }
}
@page :first { @top-left { content: none; } @top-right { content: none; } @bottom-right { content: none; } }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; -webkit-text-size-adjust: none; text-size-adjust: none; }
body { margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 10.5pt; line-height: 1.42; color: #2b2b2b; }
p, li { text-align: justify; hyphens: auto; }
p { margin: 0 0 6pt; }
a { color: #127a8c; text-decoration: none; word-break: break-all; }
strong { font-weight: 700; }

/* Portada */
.portada { height: 248mm; display: flex; flex-direction: column; break-after: page; }
.marca { font-size: 26pt; color: #1d1d1b; letter-spacing: -.3pt; margin-top: 6mm; }
.marca b { font-weight: 800; }
.marca span { font-weight: 300; }
.programa { margin-top: 42mm; color: #127a8c; font-weight: 700; font-size: 12pt; }
.curso { font-size: 18pt; font-weight: 700; color: #4d4d4d; margin-top: 2pt; padding-bottom: 6pt; border-bottom: 3px solid #00d8f0; text-transform: uppercase; }
.datos { margin-top: auto; margin-bottom: 40mm; font-size: 11pt; color: #4d4d4d; }
.datos p { margin: 0 0 3pt; text-align: left; }
.datos strong { color: #333; }

/* Índice */
.indice { break-after: page; }
.indice .tit { font-size: 18pt; font-weight: 700; color: #4d4d4d; margin: 0 0 10pt; }
.toc { display: flex; align-items: baseline; gap: 4pt; margin: 0 0 4pt; }
.toc.n1 { padding-left: 14pt; }
.toc i { flex: 1; border-bottom: 1.2px dotted #555; transform: translateY(-3pt); }
.toc b { font-weight: 400; min-width: 12pt; text-align: right; }

/* Títulos */
h1 { font-size: 17pt; color: #4d4d4d; margin: 0 0 10pt; padding-bottom: 4pt; border-bottom: 3px solid #00d8f0; break-after: avoid; }

h2 { font-size: 12.5pt; color: #127a8c; margin: 14pt 0 5pt; break-after: avoid; }
h3 { font-size: 10.5pt; color: #2b2b2b; margin: 8pt 0 2pt; break-after: avoid; }
.referencias { break-inside: avoid; }
.anexo { margin-top: 16pt; }
ul.izq li { text-align: left; }

/* Listas */
ul, ol { margin: 0 0 6pt; padding-left: 18pt; }
li { margin: 0 0 3pt; }
ol.ids { list-style: none; padding-left: 10pt; }

/* Tablas (formato APA, cabecera celeste del formato UTEC) */
.tabla-num { font-weight: 700; margin: 10pt 0 0; break-after: avoid; }
.tabla-tit { font-style: italic; margin: 0 0 4pt; break-after: avoid; }
table { width: 100%; border-collapse: collapse; font-size: 8.8pt; line-height: 1.3; margin: 0 0 8pt; }
thead { display: table-header-group; }
th { background: #00e1ff; color: #14303a; text-align: left; font-weight: 700; padding: 4pt 6pt; border: 1px solid #00c9e4; }
td { padding: 4pt 6pt; border: 1px solid #d6d6d6; vertical-align: top; }
td p, td li { text-align: left; }
tr { break-inside: avoid; }
td ul { margin: 0; padding-left: 12pt; }
.c-lb td:nth-child(1) { width: 27%; } .c-lb td:nth-child(2) { width: 18%; }
.c-ind td:nth-child(1) { width: 6%; } .c-ind td:nth-child(5) { width: 32%; }
.c-arbol td { width: 33.3%; } .c-arbol td:nth-child(2) { vertical-align: middle; text-align: center; }
.c-ishi td:nth-child(1) { width: 24%; }
.c-eco td:nth-child(1) { width: 34%; } .c-eco td:nth-child(3) { width: 24%; }
.c-matriz { font-size: 7.5pt; line-height: 1.22; }
.c-corr { font-size: 8.5pt; } .c-corr td:nth-child(1) { width: 6%; } .c-corr td:nth-child(2) { width: 9%; }
.c-esc { font-size: 9pt; } .c-esc td:nth-child(1) { width: 24%; } .c-esc td:nth-child(4) { width: 42%; }
section.correcciones { break-after: page; }
.c-matriz td, .c-matriz th { padding: 3pt 4pt; }
.nota { font-size: 9pt; color: #555; }
.ref { padding-left: 24pt; text-indent: -24pt; text-align: left; margin-bottom: 5pt; }
${extra.css || ''}</style>
</head>
<body>

<section class="portada">
  <div class="marca"><b>UTEC</b> <span>Posgrado</span></div>
  <div class="programa">PROGRAMA</div>
  <div class="curso">${esc(por.programa)}</div>
  <div class="datos">
    <p><strong>Título:</strong> ${esc(C.tituloTexto)}</p>
    <p><strong>Autores:</strong> ${esc(unirY(equipo))}</p>
    <p><strong>Área y organización:</strong> ${esc(por.area)}</p>
    <p><strong>Sistema bajo prueba:</strong> ${esc(P.sistema.nombre)} (${esc(P.sistema.descripcion)}), tipo web y API</p>
    <p><strong>Docente asesor:</strong> ${esc(por.docenteAsesor || 'PENDIENTE')}</p>
    <p><strong>Lugar y fecha:</strong> ${esc(por.lugar)}, ${esc(fechaLarga(por.fecha))}</p>
  </div>
</section>

<section class="indice">
  <div class="tit">Contenido</div>
${htmlIndice}
</section>

${correcciones}

<h1>Capítulo I · Realidad problemática</h1>

<h2>1.1 Descripción de la realidad problemática</h2>
${realidad}
<p>${negrita(K.realidad.sintesis)}</p>
<p>${propuesta}</p>

<h2>1.2 Evidencias y línea base</h2>
<p>La línea base describe el proceso actual de pruebas de los ${flujos.length} flujos críticos; las cifras de esfuerzo provienen del plan de estimación del equipo. Los indicadores de la Tabla ${nInd} permiten comparar el antes (pre-test) y el después (post-test) de la intervención.</p>
${t1}
${t2}
<p class="nota">${esc(K.lineaBase.nota)} SUPUESTO: valor propuesto por el equipo, a validar durante la intervención.</p>

<h2>1.3 Causas y consecuencias</h2>
${t3}
<p>El diagrama de Ishikawa ordena las causas por categoría (6M):</p>
${t4}

<h2>1.4 Formulación del problema</h2>
<p><strong>Problema general:</strong> ${esc(F.pg)}</p>
<p><strong>Problemas específicos:</strong></p>
${ol('PE', F.pe.map((p) => p.texto))}

<h2>1.5 Justificación</h2>
<p><strong>Práctica:</strong> ${negrita(J.practica)}</p>
<p><strong>Metodológica:</strong> ${negrita(J.metodologica)}</p>
<p><strong>Económica:</strong> ${negrita(J.economicaResumen)}</p>
${t5}
<p><strong>Social y ética:</strong></p>
${lista(J.etica.map(esc))}

<h2>1.6 Delimitación y viabilidad</h2>
${delimitacion}

<h2>1.7 Objetivos</h2>
<p><strong>Objetivo general:</strong> ${esc(O.og)}</p>
<p><strong>Objetivos específicos:</strong></p>
${ol('OE', O.oe)}
${tEsc ? `<p>La meta del proyecto es conservadora; la reducción a la meta final se plantea de forma escalonada, después del proyecto:</p>\n${tEsc}` : ''}

<h2>1.8 Hipótesis</h2>
<p><strong>Hipótesis general:</strong> ${negrita(O.hg)}</p>
<p><strong>Hipótesis específicas:</strong></p>
${ol('HE', O.he)}
<p><strong>Variables:</strong></p>
${lista([`<strong>Variable independiente (VI):</strong> ${esc(O.vi)}.`, `<strong>Variable dependiente (VD):</strong> ${esc(O.vd)}.`])}${extra.html ? '\n' + extra.html : ''}

<section class="referencias">
<h1>Referencias</h1>
${refs}
</section>

<section class="anexo">
<h1>Anexo · Matriz de consistencia</h1>
${t6}
</section>

</body>
</html>
`;
}

// ---------------------------------------------------------------- principal
function main() {
  if (!process.argv.includes('--sin-actualizar')) {
    console.log('1/3 Actualizando datos desde caso/ ...');
    execFileSync(process.execPath, [path.join(__dirname, 'actualizar.js')], { stdio: 'inherit' });
  }
  for (const m of Object.values(MOD)) delete require.cache[require.resolve(m)];
  const X = require(MOD.excel), CASO = require(MOD.caso), P0 = require(MOD.datos), CALC = require(MOD.calculos);
  const XA = fs.existsSync(FOTO_E1) ? JSON.parse(fs.readFileSync(FOTO_E1, 'utf8')).entradas : null;
  const K = require(MOD.contenido).construir(P0, X, CALC, CASO, XA);
  if (!P0.portada || !P0.delimitacion) throw new Error('Faltan «portada» o «delimitacion» en caso/proyecto-datos.js');

  const navegador = buscarNavegador();
  const tmp = path.join(os.tmpdir(), `proyecto-final-${process.pid}.pdf`);

  console.log('2/3 Primera pasada (ubicar páginas del índice) ...');
  fs.writeFileSync(SALIDA.html, armarHtml(K, X, CALC, null), 'utf8');
  imprimir(navegador, SALIDA.html, tmp);
  const paginas = paginasDelEsquema(tmp);
  fs.rmSync(tmp, { force: true });
  if (!paginas) console.warn('   Aviso: no se pudo leer el esquema del PDF; el índice queda sin números de página.');

  console.log('3/3 Generando el PDF final ...');
  fs.writeFileSync(SALIDA.html, armarHtml(K, X, CALC, paginas), 'utf8');
  imprimir(navegador, SALIDA.html, SALIDA.pdf);

  const rel = (p) => path.relative(process.cwd(), p).replace(/\\/g, '/');
  console.log(`\nListo: ${rel(SALIDA.pdf)} (${Math.round(fs.statSync(SALIDA.pdf).size / 1024)} KB)`);
  if (paginas) console.log('Índice: ' + Object.entries(paginas).map(([t, p]) => `${t} → ${p}`).join(' | '));
}

module.exports = { BASE, MOD, FOTO_E1, esc, negrita, normalizar, fechaLarga, tabla, lista, armarHtml, buscarNavegador, imprimir, paginasDelEsquema };

if (require.main === module) {
  try { main(); } catch (e) { console.error('ERROR: ' + e.message); process.exit(1); }
}
