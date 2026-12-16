/* =====================================================================
 * CONTENIDO DE LA ASESORÍA 1 (textos con cifras calculadas)
 * construir(PROYECTO, EXCEL, CALCULOS, CASO, EXCEL_ANTERIOR) -> correcciones + secciones 1..7 + pendientes.
 *   EXCEL_ANTERIOR (opcional) = revision/excel-asesoria1-E1.json, foto del Excel entregado, para el «antes» de las correcciones.
 *   CASO = scripts/secundario/generados/caso.generado.js (lo extraído de caso/*.md)
 * Un solo contenido para dos salidas: asesoria1.md y presentacion.html.
 * Marcado permitido en los textos: **negrita**.
 * ===================================================================== */
(function (root) {
  // Une los datos manuales con los que vienen de los documentos del caso.
  function aplicarCaso(P0, CASO) {
    const P = JSON.parse(JSON.stringify(P0));
    const d = (CASO && CASO.derivados) || {};
    const lb = P.lineaBase;
    P.equipo = d.equipo && d.equipo.length ? d.equipo : (P.equipo || []);
    P.agentes = (d.agentes && d.agentes.length ? d.agentes : (P.agentes || []).map((a) => a.nombre || a))
      .map((nombre, i) => ({ id: 'A' + (i + 1), nombre }));
    if (lb.regresionDiasManual != null) {
      lb.regresionDias = lb.regresionDiasManual;
      lb.regresionFuente = 'Valor indicado por el equipo (pendiente de reflejar en la propuesta)';
    } else {
      lb.regresionDias = d.regresionDias ?? null;
      lb.regresionFuente = d.fuenteRegresion || 'caso/propuesta-caso.md';
    }
    lb.fuenteProblema = d.fuenteProblema || 'caso/propuesta-caso.md';
    P.fuenteFlujos = d.fuenteFlujos || 'caso/plan.md';
    return P;
  }

  // Agentes que responden a cada problema específico (por palabra clave, no por orden)
  const CLAVES_PE = { PE1: /generador|evaluador/i, PE2: /automatizador/i, PE3: /analizador/i };

  function construir(P0, X, CALC, CASO, XA) {
    const P = aplicarCaso(P0, CASO);
    const C = CALC.calcular(P, X);
    const { num, pct, h, dinero } = CALC.fmt;
    const $ = (x) => dinero(P, x);
    const e = X.esfuerzo, d = X.defectos, lb = P.lineaBase, sup = P.supuestos;
    const nFlujos = P.flujos.length;
    const dias = lb.regresionDias;
    const diasMetaTxt = num(C.diasMeta, 1);

    // ---------- 1. Título ----------
    const titulo = {
      texto: C.tituloTexto,
      palabras: C.tituloPalabras,
      max: P.titulo.maxPalabras,
      ok: C.tituloPalabras <= P.titulo.maxPalabras,
      partes: P.titulo.partes,
      criterio: 'Pone primero el problema (reducir el tiempo de pruebas) y deja la tecnología como medio; responde qué, dónde y con qué.',
    };

    // ---------- 2. Realidad problemática ----------
    const organizacion = {
      nivel: 'Organización (ParaBank)',
      puntos: [
        { valor: 100 - lb.automatizacionPct, dec: 0, sufijo: ' %', ref: lb.fuenteProblema,
          texto: `de los ${C.casos} casos de prueba de los ${nFlujos} flujos críticos se ejecuta manualmente` },
        { valor: dias, dec: 0, sufijo: ' días', ref: lb.regresionFuente,
          texto: 'dura cada ciclo de regresión' },
        { valor: lb.automatizacionPct, dec: 0, sufijo: ' %', ref: lb.fuenteProblema,
          texto: /^ningun/i.test(lb.usoIA)
            ? 'de automatización y sin uso de IA en el proceso de pruebas'
            : `de automatización; uso de IA en el proceso: ${lb.usoIA}` },
      ],
    };
    // Síntesis: si existen los datos L1 (CEPAL) y L2 (BID) de la corrección C2, se usa la versión ampliada.
    function sintesisRealidad() {
      const pts = P.realidad.flatMap((n) => n.puntos);
      const L1 = pts.find((p) => p.id === 'L1'), L2 = pts.find((p) => p.id === 'L2');
      const cierre = `los ${nFlujos} flujos críticos dependen de una **regresión manual de ${dias} días**, lo que retrasa las salidas y deja pasar defectos.`;
      if (!L1 || !L2) return `El canal digital ya concentra la operación bancaria y la industria usa IA para acelerar sus pruebas; en ParaBank, en cambio, ${cierre}`;
      return `El canal digital ya concentra la operación bancaria y la industria usa IA para acelerar sus pruebas, pero en la región la adopción efectiva es baja (${num(L1.valor, L1.dec)} % de empresas frente a ${num(L1.ocde, 2)} % en la OCDE) y pocas obtienen resultados (${num(L2.reditos, 0)} %). En Perú, las barreras más citadas son la falta de estrategia, de talento y de presupuesto. ParaBank refleja ese patrón: sin estrategia de automatización ni uso de IA, ${cierre}`;
    }
    const realidad = {
      niveles: [...P.realidad, organizacion],
      sintesis: sintesisRealidad(),
      referencias: P.referencias,
      nota: P.notaReferencias,
    };

    // ---------- 3. Evidencias, línea base y métricas ----------
    const filas = [
      { dato: 'Tiempo de regresión', valor: `${dias} días`, fuente: lb.regresionFuente, periodo: lb.regresionPeriodo || 'PENDIENTE' },
      { dato: 'Flujos críticos', valor: String(nFlujos), fuente: P.fuenteFlujos, periodo: '—' },
      { dato: 'Historias de usuario (HU) en el alcance', valor: String(e.hu), fuente: 'Excel «Esfuerzo de pruebas» B3', periodo: '—' },
      { dato: 'Casos de prueba', valor: `${e.hu} × ${e.casosPorHu} = ${C.casos}`, fuente: 'Excel «Esfuerzo de pruebas» B12', periodo: '—' },
      { dato: '% de casos automatizados', valor: `${lb.automatizacionPct} %`, fuente: lb.fuenteProblema, periodo: '—' },
      { dato: 'Diseño de casos sin IA', valor: `${C.casos} × ${sup.minDisenoSinIA.valor} min = ${h(C.hDisenoSinIA)}`, fuente: sup.minDisenoSinIA.fuente, periodo: '—' },
      { dato: 'Ejecución manual de 1 ciclo', valor: `${C.casos} × ${e.minEjecManual} min = ${h(C.hRegBase)}`, fuente: 'Excel «Esfuerzo de pruebas» B8', periodo: '—' },
      { dato: 'Defectos esperados', valor: `${num(d.puntos)} pts × ${num(d.tasa)} = ${num(C.defTotal, 1)}`, fuente: 'Excel «Defectos esperados» B8', periodo: '—' },
      { dato: 'Costo por hora', valor: $(C.costo), fuente: P.costoHora.fuente, periodo: '—' },
    ];
    const metricas = [
      { id: 'I1', indicador: 'Tiempo de diseño de casos', unidad: 'h', direccion: 'bajar',
        base: C.hDisenoSinIA, meta: C.hDisenoIA,
        baseTxt: h(C.hDisenoSinIA), metaTxt: `${h(C.hDisenoIA)} (−${pct(C.redDiseno)})`,
        calculo: `${C.casos} × ${e.minDiseno} min ÷ 60 = ${h(C.hDisenoIA)}; reducción (${num(C.hDisenoSinIA)} − ${num(C.hDisenoIA)}) / ${num(C.hDisenoSinIA)} = ${pct(C.redDiseno)}`,
        instrumento: 'Hoja de tiempos + checklist de revisión' },
      { id: 'I2', indicador: 'Tiempo del ciclo de regresión', unidad: 'días', direccion: 'bajar',
        base: dias, meta: C.diasMeta,
        baseTxt: `${dias} días (${h(C.hRegBase)} de esfuerzo)`, metaTxt: `≤ ${diasMetaTxt} días (−${pct(C.redReg)})`,
        calculo: `${C.casosManual} manuales × ${e.minEjecManual} min ÷ 60 + corrida en CI ${h(sup.horasCorridaCI.valor)} (SUPUESTO) = ${h(C.hRegMeta)}; reducción (${num(C.hRegBase)} − ${num(C.hRegMeta)}) / ${num(C.hRegBase)} = ${pct(C.redReg)}; en días ${dias} × ${num(C.hRegMeta)} / ${num(C.hRegBase)} = ${num(C.diasMeta, 2)}`,
        instrumento: 'Reportes de Playwright / GitHub Actions + hoja de tiempos' },
      { id: 'I3', indicador: 'Cobertura automatizada', unidad: '%', direccion: 'subir',
        base: lb.automatizacionPct / 100, meta: C.pctAuto,
        baseTxt: `${lb.automatizacionPct} %`, metaTxt: `${pct(C.pctAuto, 0)} (${C.casosAuto}/${C.casos})`,
        calculo: `${C.casos} × ${pct(e.pctAutomatizar, 0)} = ${C.casosAuto} casos (Excel B14)`,
        instrumento: 'Reporte de Playwright' },
      { id: 'I4', indicador: 'Eficiencia de detección (DRE)', unidad: '%', direccion: 'subir',
        base: null, meta: d.dre,
        baseTxt: 'sin dato', metaTxt: `≥ ${pct(d.dre, 0)}`,
        calculo: `defectos antes de producción / defectos totales × 100; esperado ${num(C.defAntes, 1)} de ${num(C.defTotal, 1)} (escape ${num(C.defEscape, 1)})`,
        instrumento: 'Registro de defectos' },
      { id: 'I5', indicador: 'Casos de IA aceptados en revisión', unidad: '%', direccion: 'subir',
        base: null, meta: sup.aceptacionIA.valor,
        baseTxt: 'sin dato', metaTxt: `≥ ${pct(sup.aceptacionIA.valor, 0)} (SUPUESTO)`,
        calculo: 'casos aceptados / casos generados por IA × 100',
        instrumento: 'Checklist de revisión' },
    ];
    const lineaBase = {
      filas, metricas,
      nota: `Un ciclo manual de ${h(C.hRegBase)} repartido en ${dias} días implica ${h(C.hPorDiaImplicito)} de regresión por día. La meta en días es proporcional, así que no depende de ese dato.`
        + (lb.regresionPeriodo ? '' : ` Falta indicar de qué regresión(es) salen los ${dias} días (periodo).`),
    };

    // ---------- 4. Causas y consecuencias ----------
    const causas = {
      problema: `Proceso de pruebas manual y lento en los flujos críticos de ParaBank`,
      causas: [`Ejecución ${100 - lb.automatizacionPct} % manual de los ${C.casos} casos`, ...P.arbol.causas],
      efectos: [`Regresión de ${dias} días por ciclo`, ...P.arbol.efectos],
      ishikawaEfecto: `Regresión manual de ${dias} días`,
      ishikawa: P.ishikawa,
    };

    // ---------- 5. Formulación del problema ----------
    const formulacion = {
      pg: `¿En qué medida la implementación de un agente de IA, con automatización en Playwright + TypeScript, reduce el tiempo de diseño y ejecución de pruebas en los flujos críticos de banca digital de ParaBank?`,
      pe: [
        { id: 'PE1', indicadores: ['I1', 'I5'],
          texto: '¿En qué medida el agente generador de casos y evaluador de requerimientos reduce el tiempo de diseño de casos de prueba?' },
        { id: 'PE2', indicadores: ['I2', 'I3'],
          texto: '¿En qué medida la automatización de casos con Playwright y GitHub Actions reduce el tiempo del ciclo de regresión?' },
        { id: 'PE3', indicadores: ['I4'],
          texto: '¿En qué medida el agente analizador de defectos mejora la eficiencia de detección de defectos (DRE) antes de producción?' },
      ],
    };

    formulacion.pe.forEach((pe) => { pe.agentes = P.agentes.filter((a) => CLAVES_PE[pe.id].test(a.nombre)).map((a) => a.nombre); });

    // ---------- 6. Justificación ----------
    const economica = [
      { concepto: 'Costo por hora', calculo: P.costoHora.fuente, resultado: $(C.costo) },
      { concepto: 'Ahorro por ciclo de regresión', calculo: `(${num(C.hRegBase)} − ${num(C.hRegMeta)}) h × ${$(C.costo)}`, resultado: `${h(C.ahorroCicloH)} = ${$(C.ahorroCicloS)}` },
      { concepto: 'Ahorro en diseño de casos (una vez)', calculo: `(${num(C.hDisenoSinIA)} − ${num(C.hDisenoIA)}) h × ${$(C.costo)}`, resultado: `${h(C.ahorroDisenoH)} = ${$(C.ahorroDisenoS)}` },
      { concepto: 'Inversión en automatización (PERT)', calculo: `${num(C.invPertH)} h × ${$(C.costo)}`, resultado: $(C.invPertS) },
      { concepto: 'Punto de equilibrio (PERT)', calculo: `${num(C.invPertH)} / ${num(C.ahorroCicloH)} = ${num(C.equilibrioPert, 1)}`, resultado: `${C.ciclosEquilibrioPert} ciclos de regresión` },
      { concepto: 'Inversión en automatización (paramétrica, Excel B15)', calculo: `${num(C.invParamH)} h × ${$(C.costo)}`, resultado: $(C.invParamS) },
      { concepto: 'Punto de equilibrio (paramétrica)', calculo: `${num(C.invParamH)} / ${num(C.ahorroCicloH)} = ${num(C.equilibrioParam, 1)}`, resultado: `${C.ciclosEquilibrioParam} ciclos de regresión` },
      { concepto: 'Costo del proyecto (PERT)', calculo: `E = ${h(C.E)} · E + 2σ = ${h(C.E2s)}`, resultado: `${$(C.costoProyectoE)} – ${$(C.costoProyectoE2s)}` },
      { concepto: 'Ahorro anual', calculo: sup.ciclosRegresionAnio == null ? 'falta la frecuencia de regresión' : `${num(C.ahorroCicloH)} h × ${sup.ciclosRegresionAnio} ciclos`, resultado: C.ahorroAnualS == null ? 'PENDIENTE' : $(C.ahorroAnualS) },
    ];
    const justificacion = {
      practica: `Deja una suite reutilizable de **${C.casos} casos** (${C.casosAuto} automatizados en CI) para los ${nFlujos} flujos críticos y un agente de IA aplicable a nuevos flujos; reduce la dependencia de la ejecución manual.`,
      metodologica: 'Propone un proceso replicable —la IA genera, una persona revisa, Playwright automatiza y GitHub Actions ejecuta— medido con indicadores (I1–I5) y controlado con PERT y valor ganado (SPI / CPI).',
      economicaResumen: `Cada ciclo de regresión ahorra **${h(C.ahorroCicloH)} = ${$(C.ahorroCicloS)}**; la inversión en automatización se recupera en **${C.ciclosEquilibrioPert} ciclos** (PERT) o ${C.ciclosEquilibrioParam} (paramétrica).`,
      economica,
      etica: [
        'Solo datos sintéticos; nunca datos reales de clientes, en línea con la Ley N.° 29733 de Protección de Datos Personales.',
        'Ningún secreto en el repositorio ni en los prompts (se usan GitHub Secrets).',
        'Revisión humana obligatoria de todo lo que genere la IA; el uso de IA se declara en cada entregable.',
        'Uso responsable del ambiente público: sin pruebas de carga ni de seguridad intrusivas.',
      ],
    };

    // ---------- 7. Objetivos, hipótesis y matriz de consistencia ----------
    const og = `Reducir el tiempo de diseño y ejecución de pruebas de los ${nFlujos} flujos críticos de banca digital de ParaBank mediante un agente de IA con automatización en Playwright + TypeScript.`;
    const hg = `La implementación del agente de IA con automatización reduce el tiempo de regresión en al menos **${pct(C.redReg)}** (de ${dias} a ≤ ${diasMetaTxt} días) y el de diseño en al menos **${pct(C.redDiseno)}**.`;
    const oe = [
      `Reducir el tiempo de diseño de casos de ${h(C.hDisenoSinIA)} a ${h(C.hDisenoIA)} (−${pct(C.redDiseno)}).`,
      `Automatizar el ${pct(C.pctAuto, 0)} de los casos (${C.casosAuto}/${C.casos}) y reducir la regresión de ${dias} a ≤ ${diasMetaTxt} días.`,
      `Alcanzar una eficiencia de detección de defectos (DRE) ≥ ${pct(d.dre, 0)}.`,
    ];
    const he = [
      `El generador de casos reduce el tiempo de diseño en al menos ${pct(C.redDiseno)}, con ≥ ${pct(sup.aceptacionIA.valor, 0)} de casos aceptados en revisión.`,
      `Con ${C.casosAuto} de ${C.casos} casos ejecutados en CI, el ciclo de regresión baja al menos ${pct(C.redReg)}.`,
      `El analizador de defectos permite alcanzar una DRE ≥ ${pct(d.dre, 0)} (${num(C.defAntes, 1)} de ${num(C.defTotal, 1)} defectos esperados).`,
    ];
    const ind = (ids) => ids.map((i) => `${i} ${metricas.find((m) => m.id === i).indicador}`).join(' · ');
    const instr = (ids) => [...new Set(ids.map((i) => metricas.find((m) => m.id === i).instrumento))].join(' · ');
    const matriz = [
      { nivel: 'General', problema: formulacion.pg, objetivo: og, hipotesis: hg,
        variables: 'VI: agente de IA + automatización · VD: eficiencia del proceso de pruebas', indicadores: 'I1 – I5',
        instrumento: 'Hoja de tiempos · reportes de CI · registro de defectos' },
      ...formulacion.pe.map((pe, i) => ({
        nivel: pe.id.replace('PE', 'Específico '), problema: pe.texto, objetivo: oe[i], hipotesis: he[i],
        variables: pe.agentes.length ? pe.agentes.join(' + ') : 'PENDIENTE: agente no definido en la propuesta',
        indicadores: ind(pe.indicadores), instrumento: instr(pe.indicadores),
      })),
    ];
    // Metas escalonadas de regresión: meta 1 = este proyecto (Excel), meta final = posterior al proyecto
    const F2 = C.final;
    const escalonada = !F2 ? [] : [
      { etapa: 'Meta 1 · este proyecto (conservadora)', automatizacion: `${pct(C.pctAuto, 0)} (${C.casosAuto}/${C.casos})`,
        regresion: `≤ ${diasMetaTxt} días (−${pct(C.redReg)})`,
        calculo: `${C.casosManual} manuales × ${e.minEjecManual} min ÷ 60 + ${h(sup.horasCorridaCI.valor)} de CI = ${h(C.hRegMeta)}; ${dias} × ${num(C.hRegMeta)} / ${num(C.hRegBase)} = ${num(C.diasMeta, 2)} días` },
      { etapa: 'Meta final (posterior al proyecto)', automatizacion: `≥ ${pct(F2.pctAutoMin, 0)} (${F2.autoMin}/${C.casos})`,
        regresion: `≤ ${num(F2.dias)} día${F2.dias === 1 ? '' : 's'} (−${pct(F2.red)})`,
        calculo: `${num(F2.dias)} día = ${num(C.hRegBase)} / ${dias} × ${num(F2.dias)} = ${h(F2.hFinal)}; manuales ≤ (${num(F2.hFinal)} − ${num(sup.horasCorridaCI.valor)}) × 60 / ${e.minEjecManual} = ${num(((F2.hFinal - sup.horasCorridaCI.valor) * 60) / e.minEjecManual, 1)} → ${F2.manualMax}; automatizados ≥ ${C.casos} − ${F2.manualMax} = ${F2.autoMin}` },
    ];
    const objetivos = {
      og, hg, oe, he, matriz, escalonada,
      vi: 'Agente de IA para QA (generador, automatizador, analizador de defectos, evaluador de requerimientos) + automatización Playwright / TypeScript en CI',
      vd: 'Eficiencia del proceso de pruebas: tiempo de diseño, tiempo de regresión, cobertura automatizada y DRE',
    };

    // ---------- Pendientes (se arman solos a partir de los null) ----------
    const pendientes = [`Reparto de los ${C.casosAuto} casos automatizados entre API y UI.`];
    if (!lb.regresionPeriodo) pendientes.push(`Fuente y periodo de los ${dias} días de regresión: ¿una regresión concreta o un promedio?, ¿de qué fechas?`);
    if (sup.ciclosRegresionAnio == null) pendientes.push('Cuántas regresiones se hacen al año (para el ahorro anual).');
    if (sup.costoIAMensual == null) pendientes.push('Costo mensual de la IA en la nube (para el costo neto).');
    if (!titulo.ok) pendientes.push(`El título tiene ${titulo.palabras} palabras (máximo ${titulo.max}).`);
    pendientes.push(...P.pendientesExtra);

    // ---------- Correcciones aplicadas al Capítulo I (retroalimentación de la Asesoría 1) ----------
    const correcciones = [];
    const obs = (id) => (P.correcciones || []).find((c) => c.id === id);
    if (obs('C1') && XA) {
      const A = CALC.calcular(P, XA);
      const o = obs('C1');
      const fila = (seccion, cambio, antes, despues) => correcciones.push({ id: o.id, observacion: o.observacion, seccion, cambio, antes, despues });
      fila('3 · 7', 'I1 · OE1 · HE1: tiempo de diseño de casos', `${h(A.hDisenoIA)} (−${pct(A.redDiseno)}); ${XA.esfuerzo.minDiseno} min por caso`, `${h(C.hDisenoIA)} (−${pct(C.redDiseno)}); ${e.minDiseno} min por caso`);
      fila('3 · 7', 'I3 · OE2: casos automatizados', `${pct(A.pctAuto, 0)} (${A.casosAuto}/${A.casos})`, `${pct(C.pctAuto, 0)} (${C.casosAuto}/${C.casos})`);
      fila('3 · 7', 'I2 · OE2 · HE2 · HG: tiempo de regresión', `≤ ${num(A.diasMeta, 1)} días (−${pct(A.redReg)})`, `≤ ${diasMetaTxt} días (−${pct(C.redReg)})`);
      if (F2) fila('7', 'Meta progresiva de regresión', `≤ ${num(F2.dias)} día como pendiente sin plazo`, `Meta final escalonada, posterior al proyecto: ≤ ${num(F2.dias)} día (≥ ${F2.autoMin}/${C.casos} automatizados)`);
      fila('6', 'Ahorro por ciclo de regresión', `${h(A.ahorroCicloH)} = ${$(A.ahorroCicloH * C.costo)}`, `${h(C.ahorroCicloH)} = ${$(C.ahorroCicloS)}`);
      fila('6', 'Punto de equilibrio (PERT / paramétrica)', `${A.ciclosEquilibrioPert} / ${A.ciclosEquilibrioParam} ciclos`, `${C.ciclosEquilibrioPert} / ${C.ciclosEquilibrioParam} ciclos`);
      if (C.ahorroAnualS != null) fila('6', 'Ahorro anual', $(A.ahorroAnualH * C.costo), $(C.ahorroAnualS));
    }
    if (obs('C2')) {
      const o = obs('C2');
      const nuevos = P.realidad.filter((n) => n.correccion === 'C2');
      correcciones.push({ id: o.id, observacion: o.observacion, seccion: o.secciones, cambio: 'Impactos y barreras de la IA y la automatización en los equipos de calidad',
        antes: 'Solo una barrera global (falta de estrategia de automatización)',
        despues: nuevos.length ? `Nuevos bloques «${nuevos.map((n) => n.nivel).join('» y «')}» (${nuevos.reduce((s, n) => s + n.puntos.length, 0)} datos con fuente) y síntesis ampliada` : 'PENDIENTE: fuentes en revisión' });
    }

    return { P, X, C, titulo, realidad, lineaBase, causas, formulacion, justificacion, objetivos, pendientes, correcciones };
  }

  const API = { construir, aplicarCaso, CLAVES_PE };
  if (typeof module === 'object' && module.exports) module.exports = API;
  else root.CONTENIDO = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
