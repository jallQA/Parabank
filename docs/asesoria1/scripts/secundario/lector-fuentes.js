/* =====================================================================
 * LECTOR DE FUENTES (sin dependencias, reutilizable por otras asesorías)
 *   leerLibro(ruta.xlsx)  -> { hoja: { A1: valor, ... } }
 *   leerMarkdown(texto)   -> { titulo, secciones[], tablas[{seccion, cabecera, filas[{col: valor}]}] }
 *   limpiar(md)           -> texto sin **, *, `
 *   numeroEs("147,25")    -> 147.25
 *   huella(texto)         -> sha1 (ignora CRLF/LF)
 * ===================================================================== */
const fs = require('fs');
const zlib = require('zlib');
const crypto = require('crypto');

// ---------------------------------------------------------------- xlsx (zip + XML)
function leerZip(archivo) {
  const buf = fs.readFileSync(archivo);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error(`${archivo}: no es un .xlsx válido`);
  const total = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const entradas = {};
  for (let n = 0; n < total; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error(`${archivo}: zip corrupto`);
    const metodo = buf.readUInt16LE(p + 10), tam = buf.readUInt32LE(p + 20);
    const lNombre = buf.readUInt16LE(p + 28), lExtra = buf.readUInt16LE(p + 30), lCom = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const nombre = buf.toString('utf8', p + 46, p + 46 + lNombre);
    entradas[nombre] = () => {
      const ini = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
      const datos = buf.subarray(ini, ini + tam);
      return (metodo === 8 ? zlib.inflateRawSync(datos) : datos).toString('utf8');
    };
    p += 46 + lNombre + lExtra + lCom;
  }
  return entradas;
}

const desescapar = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, '&');

function leerLibro(archivo) {
  const z = leerZip(archivo);
  const textos = (z['xl/sharedStrings.xml'] ? z['xl/sharedStrings.xml']() : '')
    .split(/<si>/).slice(1)
    .map((si) => [...si.split('</si>')[0].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((m) => desescapar(m[1])).join(''));
  const rels = {};
  for (const m of z['xl/_rels/workbook.xml.rels']().matchAll(/<Relationship\b[^>]*>/g)) {
    const id = /Id="([^"]+)"/.exec(m[0])[1], t = /Target="([^"]+)"/.exec(m[0])[1];
    rels[id] = 'xl/' + t.replace(/^\/?xl\//, '');
  }
  const hojas = {};
  for (const m of z['xl/workbook.xml']().matchAll(/<sheet\b[^>]*>/g)) {
    const nombre = desescapar(/name="([^"]+)"/.exec(m[0])[1]);
    const rid = /r:id="([^"]+)"/.exec(m[0])[1];
    const celdas = {};
    for (const c of z[rels[rid]]().matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const ref = /\br="([A-Z]+\d+)"/.exec(c[1])[1];
      const tipo = (/\bt="([^"]+)"/.exec(c[1]) || [])[1];
      const cuerpo = c[2] || '';
      const v = /<v>([\s\S]*?)<\/v>/.exec(cuerpo);
      let valor = null;
      if (tipo === 's' && v) valor = textos[+v[1]];
      else if (tipo === 'inlineStr') valor = [...cuerpo.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x) => desescapar(x[1])).join('');
      else if (tipo === 'str' && v) valor = desescapar(v[1]);
      else if (tipo === 'b' && v) valor = v[1] === '1';
      else if (v) valor = Number(v[1]);
      celdas[ref] = valor;
    }
    hojas[nombre] = celdas;
  }
  return hojas;
}

// ---------------------------------------------------------------- markdown
const limpiar = (s) => String(s ?? '')
  .replace(/\*\*|__/g, '')
  .replace(/(^|[^*\w])\*([^*\n]+)\*/g, '$1$2')
  .replace(/`/g, '')
  .replace(/\s+/g, ' ')
  .trim();

function celdas(linea) {
  let s = linea.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((x) => x.replace(/\\\|/g, '|').trim());
}

function leerMarkdown(texto) {
  const lineas = String(texto).replace(/\r\n?/g, '\n').split('\n');
  const doc = { titulo: null, secciones: [], tablas: [] };
  let seccion = null;
  for (let i = 0; i < lineas.length; i++) {
    const l = lineas[i];
    const h = /^(#{1,6})\s+(.*)$/.exec(l);
    if (h) {
      const s = { nivel: h[1].length, titulo: limpiar(h[2]), linea: i + 1 };
      if (s.nivel === 1 && !doc.titulo) doc.titulo = s.titulo;
      doc.secciones.push(s);
      seccion = s.titulo;
      continue;
    }
    if (/^\s*\|/.test(l) && i + 1 < lineas.length && /^\s*\|?\s*:?-{2,}/.test(lineas[i + 1])) {
      const cabecera = celdas(l).map(limpiar);
      const filas = [];
      let j = i + 2;
      for (; j < lineas.length && /^\s*\|/.test(lineas[j]); j++) {
        const c = celdas(lineas[j]);
        const fila = {};
        cabecera.forEach((k, n) => { fila[k || `col${n + 1}`] = (c[n] ?? '').trim(); });
        filas.push(fila);
      }
      doc.tablas.push({ seccion, linea: i + 1, cabecera, filas });
      i = j - 1;
    }
  }
  return doc;
}

function numeroEs(s) {
  const t = limpiar(s).replace(/[\s ]/g, '').replace(/[^\d,.\-−]/g, '').replace('−', '-');
  if (!t) return null;
  const n = Number(t.replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}

const huella = (texto) => crypto.createHash('sha1').update(String(texto).replace(/\r\n?/g, '\n')).digest('hex').slice(0, 12);

module.exports = { leerLibro, leerMarkdown, limpiar, numeroEs, huella };
