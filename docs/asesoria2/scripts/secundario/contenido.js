/* =====================================================================
 * CONTENIDO DEL CAPÍTULO II · MARCO TEÓRICO
 * construir(MARCO, K1, CALC) -> textos de 2.1, 2.2 y 2.3 + referencias + datos para los controles.
 *   MARCO = caso/marco-teorico-datos.js
 *   K1    = contenido del Capítulo I, armado con docs/asesoria1/scripts/secundario/contenido.js
 *           (de ahí salen las variables, los OE, los indicadores y las cifras del proyecto)
 *   CALC  = docs/asesoria1/scripts/secundario/calculos.js (formato de números)
 * Un solo contenido para tres salidas: asesoria2.md, el PDF y presentacion.html.
 * Marcado permitido en los textos: **negrita**.
 * ===================================================================== */
(function (root) {
  const unirY = (a) => (a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]);
  const mayus = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const ORDEN_TEMA = { T1: 1, T2: 2, T3: 3 };

  // Cifras del Capítulo I disponibles como {{clave}} en los textos
  function cifras(K1, CALC) {
    const { num, pct, h } = CALC.fmt;
    const { P, C, X } = K1;
    const agentes = P.agentes.map((a) => a.nombre.charAt(0).toLowerCase() + a.nombre.slice(1));
    return {
      casos: String(C.casos), casosAuto: String(C.casosAuto), pctAuto: pct(C.pctAuto, 0),
      redReg: pct(C.redReg), dias: num(P.lineaBase.regresionDias), diasMeta: num(C.diasMeta, 1),
      redDiseno: pct(C.redDiseno), hDisenoSinIA: h(C.hDisenoSinIA), hDisenoIA: h(C.hDisenoIA),
      nFlujos: String(P.flujos.length), dre: pct(X.defectos.dre, 0), aceptacionIA: pct(P.supuestos.aceptacionIA.valor, 0),
      nAgentes: String(agentes.length), agentes: unirY(agentes),
    };
  }

  function construir(M, K1, CALC) {
    const { num } = CALC.fmt;
    const D = cifras(K1, CALC);
    const REF = Object.fromEntries(M.referencias.map((r) => [r.id, r]));
    const usadas = new Set(), faltan = [];

    // {{clave}} -> cifra · {c:id,id} -> (Autor, año; ...) · {n:id} -> Autor (año)
    function texto(s) {
      return String(s)
        .replace(/\{\{(\w+)\}\}/g, (m, k) => (k in D ? D[k] : (faltan.push(m), m)))
        .replace(/\{([cn]):([\w,-]+)\}/g, (m, tipo, ids) => {
          const rs = ids.split(',').map((id) => { const r = REF[id.trim()]; if (!r) faltan.push(m); else usadas.add(r.id); return r; }).filter(Boolean);
          if (!rs.length) return m;
          return tipo === 'n' ? rs.map((r) => `${r.narrativa} (${r.anio})`).join('; ') : `(${rs.map((r) => `${r.cita}, ${r.anio}`).join('; ')})`;
        });
    }
    const oeTexto = (id) => K1.objetivos.oe[Number(id.replace('OE', '')) - 1];
    const indNombre = (id) => (K1.lineaBase.metricas.find((m) => m.id === id) || {}).indicador;

    // ---------- 2.1 Antecedentes ----------
    const ants = M.antecedentes.map((a) => {
      const r = REF[a.ref] || {};
      if (r.id) usadas.add(r.id);
      const relacion = mayus(texto(a.relacion));
      return {
        id: a.id, ambito: a.ambito, ref: a.ref, autor: r.narrativa, anio: r.anio, cita: r.id ? `${r.cita}, ${r.anio}` : '—',
        tipo: a.tipo, pais: a.pais, temas: a.temas, herramientas: a.herramientas, usaIA: !!a.usaIA, reduccionTiempo: a.reduccionTiempo ?? null,
        objetivo: texto(a.objetivo), metodologia: texto(a.metodologia), resultados: texto(a.resultados), relacion, resumen: texto(a.resumen),
        variables: a.variables, oe: a.oe, indicadores: a.indicadores, verificacion: a.verificacion, url: r.url,
        parrafo: `${r.narrativa} (${r.anio}), ${texto(a.contexto)} ${texto(a.objetivo)} ${texto(a.metodologia)} ${texto(a.resultados)} **Relación con el proyecto:** ${relacion}`,
      };
    });
    const internacionales = ants.filter((a) => a.ambito === 'internacional');
    const nacionales = ants.filter((a) => a.ambito !== 'internacional');
    const temaNombre = Object.fromEntries(M.temas.map((t) => [t.id, t.nombre]));

    const introAnt = `Se revisaron antecedentes publicados entre ${M.periodo.desde} y ${M.periodo.hasta} sobre tres temas: ${unirY(M.temas.map((t) => `(${t.id}) ${t.nombre.charAt(0).toLowerCase() + t.nombre.slice(1)}`))}. Se seleccionaron ${ants.length}: ${internacionales.length} internacionales y ${nacionales.length} nacionales o latinoamericanos, entre tesis y artículos.`;

    const conRed = ants.filter((a) => a.reduccionTiempo != null);
    const reds = conRed.map((a) => a.reduccionTiempo);
    const conIA = ants.filter((a) => a.usaIA);
    const tiene = (a, re) => a.herramientas.some((x) => re.test(x));
    const brecha = {
      playwrightYActions: ants.filter((a) => tiene(a, /playwright/i) && tiene(a, /github actions/i)).map((a) => a.id),
      iaEnBanca: ants.filter((a) => a.usaIA && a.temas.includes('T3') && tiene(a, /playwright/i)).map((a) => a.id),
    };
    const citaVarias = (lista) => texto(`{c:${[...lista].sort((a, b) => a.cita.localeCompare(b.cita, 'es')).map((a) => a.ref).join(',')}}`);
    const sintesis = `Los ${ants.length} antecedentes coinciden en que la automatización de pruebas, sobre todo cuando se ejecuta en integración continua, reduce el tiempo de prueba: los que reportan un porcentaje lo ubican entre ${num(Math.min(...reds))} % y ${num(Math.max(...reds))} % ${citaVarias(conRed)}, por encima de la meta 1 del proyecto (−${D.redReg} en la regresión). Los estudios que usan IA ${citaVarias(conIA)} muestran que un LLM acelera el diseño de casos, pero que lo generado necesita revisión. Ninguno combina en un mismo trabajo Playwright, GitHub Actions y un agente de IA aplicado a los flujos críticos de banca digital; esa es la brecha que aborda este proyecto.`;

    const tablaAnt = ants.map((a) => ({
      antecedente: `${a.autor} (${a.anio})`, ambito: `${a.ambito === 'internacional' ? 'Internacional' : 'Nacional / LatAm'} · ${a.pais}`, tipo: a.tipo,
      temas: a.temas.join(', '), herramientas: a.herramientas.join(', '), resultado: a.resumen, oe: a.oe.join(', '),
    }));

    // ---------- 2.2 Bases teóricas ----------
    // Fuentes de una base en formato APA: mismo autor agrupado y años en orden («s. f.» primero)
    function agrupar(ids) {
      const g = new Map();
      ids.map((id) => REF[id]).filter(Boolean).forEach((r) => { if (!g.has(r.cita)) g.set(r.cita, []); g.get(r.cita).push(r.anio); });
      const k = (a) => a.replace(/^s\. f\./, '0000');
      return [...g.entries()].sort((a, b) => a[0].localeCompare(b[0], 'es'))
        .map(([c, an]) => `${c}, ${an.sort((x, y) => k(x).localeCompare(k(y))).join(', ')}`);
    }
    const bases = M.bases.map((b) => {
      const parrafos = b.parrafos.map(texto);
      const fuentes = [...new Set(b.parrafos.join(' ').match(/\{[cn]:[\w,-]+\}/g) || [])]
        .flatMap((t) => t.replace(/^\{[cn]:|\}$/g, '').split(',')).filter((id, i, a) => a.indexOf(id) === i);
      return { id: b.id, variable: b.variable, titulo: b.titulo, parrafos, concepto: texto(b.concepto), oe: b.oe, indicadores: b.indicadores,
        fuentes: agrupar(fuentes) };
    });
    const vi = K1.objetivos.vi, vd = K1.objetivos.vd;
    const introBases = `Las bases teóricas se organizan según las variables del Capítulo I: la variable independiente (VI), «${vi}», y la variable dependiente (VD), «${vd}». Se apoyan en los programas de certificación del International Software Testing Qualifications Board (ISTQB), en normas ISO/IEC y en la documentación oficial de las herramientas del proyecto.`;
    const tablaBases = bases.map((b) => ({ variable: b.variable, base: b.titulo, concepto: b.concepto, oe: b.oe.join(', '), indicadores: b.indicadores.join(', '), fuentes: b.fuentes.join('; ') }));

    // ---------- 2.3 Definición de términos ----------
    const terminos = M.terminos.map((t) => ({ termino: t.termino, istqb: t.istqb, operacional: !!t.operacional, definicion: texto(t.definicion), nota: t.nota ? texto(t.nota) : '' }))
      .sort((a, b) => a.termino.localeCompare(b.termino, 'es'));
    const introTerminos = `Las definiciones provienen del glosario del ISTQB en su versión en español ${texto('{c:istqb-glosario}')}, salvo la de cobertura automatizada, que es una definición operacional del equipo basada en ese glosario.`;

    // ---------- Referencias (solo las citadas, APA 7, orden alfabético; «s. f.» antes que las fechadas) ----------
    const clave = (r) => r.apa.replace(/\(s\. f\./g, '(0000');
    const referencias = M.referencias.filter((r) => usadas.has(r.id)).sort((a, b) => clave(a).localeCompare(clave(b), 'es'))
      .map((r) => ({ id: r.id, apa: r.apa, url: r.url, verificacion: r.verificacion }));

    return {
      entrega: M.entrega, actualizado: M.actualizado,
      proyecto: { redRegPct: K1.C.redReg * 100, redRegTxt: D.redReg, nFlujos: K1.P.flujos.length, agentes: K1.P.agentes.map((x) => x.nombre) },
      antecedentes: { intro: introAnt, internacionales, nacionales, sintesis, tabla: tablaAnt, temas: M.temas, temaNombre },
      bases: { intro: introBases, vi, vd, VI: bases.filter((b) => b.variable === 'VI'), VD: bases.filter((b) => b.variable === 'VD'), tabla: tablaBases },
      terminos: { intro: introTerminos, lista: terminos },
      referencias,
      trazabilidad: { oe: K1.objetivos.oe.map((t, i) => ({ id: `OE${i + 1}`, texto: t })), indicadores: K1.lineaBase.metricas.map((m) => ({ id: m.id, nombre: m.indicador })) },
      control: { usadas: [...usadas], faltan, brecha, reducciones: reds, oeTexto, indNombre },
    };
  }

  const API = { construir, cifras };
  if (typeof module === 'object' && module.exports) module.exports = API;
  else root.CONTENIDO_MARCO = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
