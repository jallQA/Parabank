/* =====================================================================
 * CÁLCULOS (fuente única de fórmulas)
 * calcular(PROYECTO, EXCEL) -> todas las cifras derivadas.
 * Lo usan actualizar.js (para el .md) y presentacion.html.
 * Las fórmulas replican las del Excel; no hay cifras escritas a mano.
 * ===================================================================== */
(function (root) {
  const sum = (a) => a.reduce((s, x) => s + x, 0);
  const palabras = (t) => t.trim().split(/\s+/).filter(Boolean).length;

  // ---------- formato (es: coma decimal, espacio de miles) ----------
  function num(n, dec = 2, fijo = false) {
    if (n === null || n === undefined || Number.isNaN(n)) return '—';
    const f = Math.pow(10, dec);
    let r = Math.round(n * f) / f;
    if (Object.is(r, -0)) r = 0;
    let s = fijo ? Math.abs(r).toFixed(dec) : String(Math.abs(r));
    let [ent, frac] = s.split('.');
    if (ent.length > 3) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (r < 0 ? '−' : '') + ent + (frac ? ',' + frac : '');
  }
  const pct = (x, dec = 1) => num(x * 100, dec) + ' %';
  const h = (x, dec = 2) => num(x, dec) + ' h';
  function dinero(P, x) { return P.costoHora.moneda + ' ' + num(x, 2, true); }

  function calcular(P, X) {
    const e = X.esfuerzo, d = X.defectos, ev = X.valorGanado;
    const sup = P.supuestos, lb = P.lineaBase;
    const costo = P.costoHora.valor;

    // --- Esfuerzo de pruebas (hoja «Esfuerzo de pruebas») ---
    const casos = e.hu * e.casosPorHu;
    const casosAuto = Math.round(casos * e.pctAutomatizar);
    const casosManual = casos - casosAuto;
    const hDisenoIA = (casos * e.minDiseno) / 60;
    const hDisenoSinIA = (casos * sup.minDisenoSinIA.valor) / 60;
    const hAutomatizacion = (casosAuto * e.minAutomatizar) / 60;
    const hEjecManual = (casosManual * e.minEjecManual * e.ciclos) / 60;
    const subtotal = hDisenoIA + hAutomatizacion + hEjecManual;
    const retrabajo = subtotal * e.pctRetrabajo;
    const esfuerzoTotal = subtotal + retrabajo;

    // --- Defectos esperados ---
    const defTotal = d.puntos * d.tasa;
    const defAntes = defTotal * d.dre;
    const defEscape = defTotal - defAntes;
    const hRetest = defAntes * d.hRetest;

    // --- PERT ---
    const actividades = X.pert.actividades.map((a) => {
      const E = (a.o + 4 * a.m + a.p) / 6, s = (a.p - a.o) / 6;
      return { ...a, E, s, v: s * s, automatizacion: /automatizaci/i.test(a.actividad) };
    });
    const E = sum(actividades.map((a) => a.E));
    const M = sum(actividades.map((a) => a.m));
    const sigma = Math.sqrt(sum(actividades.map((a) => a.v)));
    const E2s = E + 2 * sigma;
    const capacidad = X.pert.horasSemana * X.pert.semanas;
    const alcanza = capacidad >= E2s ? 'Sí, con margen' : capacidad >= E ? 'Justo: sin margen para riesgos' : 'No: recortar alcance';
    const hAutoPert = sum(actividades.filter((a) => a.automatizacion).map((a) => a.E));

    // --- Regresión: línea base vs meta ---
    const hRegBase = (casos * e.minEjecManual) / 60;                       // 1 ciclo, todo manual
    const hRegMeta = (casosManual * e.minEjecManual) / 60 + sup.horasCorridaCI.valor; // manual restante + CI
    const redReg = 1 - hRegMeta / hRegBase;
    const diasMeta = lb.regresionDias * (hRegMeta / hRegBase);
    const hPorDiaImplicito = hRegBase / lb.regresionDias;
    const redDiseno = 1 - hDisenoIA / hDisenoSinIA;
    const pctAuto = casosAuto / casos;

    // --- Meta final escalonada (posterior al proyecto) ---
    let final = null;
    if (P.metaFinal && P.metaFinal.regresionDias != null) {
      const dF = P.metaFinal.regresionDias;
      const hFinal = (hRegBase / lb.regresionDias) * dF;                       // horas de regresión permitidas
      const manualMax = Math.max(0, Math.floor(((hFinal - sup.horasCorridaCI.valor) * 60) / e.minEjecManual));
      final = { dias: dF, hFinal, manualMax, autoMin: casos - manualMax, pctAutoMin: (casos - manualMax) / casos, red: 1 - dF / lb.regresionDias };
    }

    // --- Economía ---
    const ahorroCicloH = hRegBase - hRegMeta;
    const ahorroDisenoH = hDisenoSinIA - hDisenoIA;
    const invPertH = hAutoPert, invParamH = hAutomatizacion;
    const equilibrioPert = invPertH / ahorroCicloH;
    const equilibrioParam = invParamH / ahorroCicloH;
    const ahorroAnualH = sup.ciclosRegresionAnio == null ? null : ahorroCicloH * sup.ciclosRegresionAnio;

    // --- Valor ganado ---
    const vg = {
      sv: ev.ev - ev.pv, cv: ev.ev - ev.ac,
      spi: ev.pv ? ev.ev / ev.pv : null, cpi: ev.ac ? ev.ev / ev.ac : null,
    };
    vg.eac = vg.cpi ? ev.bac / vg.cpi : null;
    vg.etc = vg.eac == null ? null : vg.eac - ev.ac;
    vg.vac = vg.eac == null ? null : ev.bac - vg.eac;

    // --- Título ---
    const tituloTexto = P.titulo.partes.map((p) => p.texto).join(' ');
    const tituloPalabras = palabras(tituloTexto);

    return {
      costo, casos, casosAuto, casosManual, pctAuto,
      hDisenoIA, hDisenoSinIA, redDiseno, hAutomatizacion, hEjecManual, subtotal, retrabajo, esfuerzoTotal,
      defTotal, defAntes, defEscape, hRetest,
      actividades, E, M, sigma, E2s, capacidad, alcanza, hAutoPert,
      hRegBase, hRegMeta, redReg, diasMeta, hPorDiaImplicito, final,
      ahorroCicloH, ahorroCicloS: ahorroCicloH * costo,
      ahorroDisenoH, ahorroDisenoS: ahorroDisenoH * costo,
      invPertH, invPertS: invPertH * costo, invParamH, invParamS: invParamH * costo,
      equilibrioPert, equilibrioParam,
      ciclosEquilibrioPert: Math.ceil(equilibrioPert), ciclosEquilibrioParam: Math.ceil(equilibrioParam),
      ahorroAnualH, ahorroAnualS: ahorroAnualH == null ? null : ahorroAnualH * costo,
      costoProyectoE: E * costo, costoProyectoE2s: E2s * costo,
      costoPruebas: (esfuerzoTotal + hRetest) * costo,
      vg, tituloTexto, tituloPalabras,
    };
  }

  const API = { calcular, fmt: { num, pct, h, dinero }, palabras };
  if (typeof module === 'object' && module.exports) module.exports = API;
  else root.CALCULOS = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
