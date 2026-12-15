#!/usr/bin/env node
/* =====================================================================
 * EXPORTAR PDF · Formato UTEC del Proyecto Final (documento acumulado)
 *   uso:  node docs/asesoria2/scripts/principal/exportar-pdf.js
 *         (o desde docs/asesoria2:  npm run pdf)
 *   opción: --sin-actualizar  no corre antes actualizar.js
 *
 * Capítulo I corregido + Capítulo II · Marco teórico, con el MISMO contenido que asesoria2.md.
 * Reutiliza (sin copiarlo) el maquetado de docs/asesoria1/scripts/principal/exportar-pdf.js:
 * portada, índice, Capítulo I, referencias y anexo; aquí solo se arma el Capítulo II.
 * Las tablas del Capítulo II siguen la numeración del Capítulo I.
 *
 * Salidas:
 *   entregables/Proyecto_Final_AI_Powered_QE_ParaBank.pdf   entregable (para el asesor)
 *   revision/proyecto-final.generado.html                    HTML intermedio (interno)
 * ===================================================================== */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const BASE = path.resolve(__dirname, '..', '..'); // docs/asesoria2
const A2 = require(path.join(__dirname, 'actualizar.js'));
const PDF1 = require(path.join(A2.ASESORIA1, 'scripts', 'principal', 'exportar-pdf.js')); // maquetado UTEC (solo lectura)
const SALIDA = {
  pdf: path.join(BASE, 'entregables', 'Proyecto_Final_AI_Powered_QE_ParaBank.pdf'),
  html: path.join(BASE, 'revision', 'proyecto-final.generado.html'),
};

const INDICE_CAP2 = [
  { t: 'Capítulo II · Marco teórico', n: 0 },
  { t: '2.1 Antecedentes', n: 1 },
  { t: '2.1.1 Antecedentes internacionales', n: 2 },
  { t: '2.1.2 Antecedentes nacionales y latinoamericanos', n: 2 },
  { t: '2.2 Bases teóricas', n: 1 },
  { t: '2.2.1 Variable independiente', n: 2 },
  { t: '2.2.2 Variable dependiente', n: 2 },
  { t: '2.3 Definición de términos', n: 1 },
];

const CSS_CAP2 = `
.toc.n2 { padding-left: 28pt; }
h1.cap2 { break-before: page; }
h4 { font-size: 10.5pt; color: #127a8c; margin: 9pt 0 3pt; font-style: italic; break-after: avoid; }
p.def { font-style: italic; color: #555; }
.c-ant { font-size: 8pt; } .c-ant td:nth-child(1) { width: 15%; } .c-ant td:nth-child(6) { width: 25%; } .c-ant td:nth-child(7) { width: 7%; }
.c-bases { font-size: 8pt; } .c-bases td:nth-child(1) { width: 6%; } .c-bases td:nth-child(2) { width: 21%; } .c-bases td:nth-child(4), .c-bases td:nth-child(5) { width: 8%; } .c-bases td:nth-child(6) { width: 21%; }
.term { margin: 0 0 5pt; }
`;

// Capítulo II en HTML; nt() continúa la numeración de tablas del Capítulo I
function capituloII(K2, { nt, tabla, esc, negrita }) {
  const A = K2.antecedentes, B = K2.bases, T = K2.terminos;
  const nAnt = nt();
  const tAnt = tabla(nAnt, 'Síntesis de los antecedentes', ['Antecedente', 'Ámbito', 'Tipo', 'Temas', 'Herramientas', 'Resultado principal', 'OE'],
    A.tabla.map((t) => [`<strong>${esc(t.antecedente)}</strong>`, esc(t.ambito), esc(t.tipo), esc(t.temas), esc(t.herramientas), esc(t.resultado), esc(t.oe)]), 'c-ant');
  const bloque = (v, tit, def) => `<h3>${tit}</h3>
<p class="def">${esc(def)}</p>
${B[v].map((b) => `<h4>${esc(b.titulo)}</h4>\n${b.parrafos.map((x) => `<p>${negrita(x)}</p>`).join('\n')}`).join('\n')}`;
  const nBas = nt();
  const tBas = tabla(nBas, 'Bases teóricas por variable, objetivo e indicador', ['Var.', 'Base teórica', 'Concepto clave', 'OE', 'Indicadores', 'Fuentes'],
    B.tabla.map((t) => [`<strong>${esc(t.variable)}</strong>`, esc(t.base), esc(t.concepto), esc(t.oe), esc(t.indicadores), esc(t.fuentes)]), 'c-bases');
  const html = `<h1 class="cap2">Capítulo II · Marco teórico</h1>

<h2>2.1 Antecedentes</h2>
<p>${negrita(A.intro)}</p>
<h3>2.1.1 Antecedentes internacionales</h3>
${A.internacionales.map((a) => `<p>${negrita(a.parrafo)}</p>`).join('\n')}
<h3>2.1.2 Antecedentes nacionales y latinoamericanos</h3>
${A.nacionales.map((a) => `<p>${negrita(a.parrafo)}</p>`).join('\n')}
<p>La Tabla ${nAnt} resume los antecedentes por tema, herramienta, resultado y objetivo específico (OE) relacionado.</p>
${tAnt}
<p class="nota">Temas: ${A.temas.map((t) => `<strong>${esc(t.id)}</strong> ${esc(t.nombre)}`).join(' · ')}.</p>
<p>${negrita(A.sintesis)}</p>

<h2>2.2 Bases teóricas</h2>
<p>${negrita(B.intro)}</p>
${bloque('VI', '2.2.1 Variable independiente', B.vi)}
${bloque('VD', '2.2.2 Variable dependiente', B.vd)}
<p>La Tabla ${nBas} relaciona cada base teórica con su variable, los objetivos específicos y los indicadores del Capítulo I.</p>
${tBas}

<h2>2.3 Definición de términos</h2>
<p>${negrita(T.intro)}</p>
${T.lista.map((t) => `<p class="term"><strong>${esc(t.termino)}.</strong> ${negrita(t.definicion)}${t.nota ? ' ' + negrita(t.nota) : ''}</p>`).join('\n')}`;
  return { html, referencias: K2.referencias, css: CSS_CAP2 };
}

function main() {
  if (!process.argv.includes('--sin-actualizar')) {
    console.log('1/3 Actualizando datos (Capítulo I desde docs/asesoria1 y Capítulo II desde docs/asesoria2/caso) ...');
    execFileSync(process.execPath, [path.join(__dirname, 'actualizar.js')], { stdio: 'inherit' });
  }
  const { X, CALC, K1, K2 } = A2.construirTodo();
  const op = { indiceExtra: INDICE_CAP2, capitulos: (ctx) => capituloII(K2, ctx) };
  const navegador = PDF1.buscarNavegador();
  const tmp = path.join(os.tmpdir(), `proyecto-final-a2-${process.pid}.pdf`);
  fs.mkdirSync(path.dirname(SALIDA.html), { recursive: true });

  console.log('2/3 Primera pasada (ubicar páginas del índice) ...');
  fs.writeFileSync(SALIDA.html, PDF1.armarHtml(K1, X, CALC, null, op), 'utf8');
  PDF1.imprimir(navegador, SALIDA.html, tmp);
  const paginas = PDF1.paginasDelEsquema(tmp);
  fs.rmSync(tmp, { force: true });
  if (!paginas) console.warn('   Aviso: no se pudo leer el esquema del PDF; el índice queda sin números de página.');

  console.log('3/3 Generando el PDF final ...');
  fs.writeFileSync(SALIDA.html, PDF1.armarHtml(K1, X, CALC, paginas, op), 'utf8');
  PDF1.imprimir(navegador, SALIDA.html, SALIDA.pdf);

  const rel = (p) => path.relative(process.cwd(), p).replace(/\\/g, '/');
  console.log(`\nListo: ${rel(SALIDA.pdf)} (${Math.round(fs.statSync(SALIDA.pdf).size / 1024)} KB)`);
  if (paginas) {
    const faltan = INDICE_CAP2.filter((e) => !paginas[PDF1.normalizar(e.t)]).map((e) => e.t);
    console.log('Índice: ' + Object.entries(paginas).map(([t, p]) => `${t} → ${p}`).join(' | '));
    if (faltan.length) console.warn('   Aviso: sin número de página en el índice: ' + faltan.join(' · '));
  }
}

if (require.main === module) {
  try { main(); } catch (e) { console.error('ERROR: ' + e.message); process.exit(1); }
}
