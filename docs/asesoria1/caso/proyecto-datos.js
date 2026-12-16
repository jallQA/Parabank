/* =====================================================================
 * DATOS DEL PROYECTO QUE SE EDITAN A MANO
 * ---------------------------------------------------------------------
 * Aquí va SOLO lo que no está en los documentos del caso. Lo demás se
 * lee de los otros archivos de esta carpeta (caso/) al correr:
 *     node docs/asesoria1/scripts/principal/actualizar.js
 *   - Plan_Estimacion_QA.xlsx -> PERT, esfuerzo, defectos, valor ganado
 *   - propuesta-caso.md       -> equipo, agentes, días de regresión
 *   - riesgos.md              -> riesgos (se validan contra el Ishikawa)
 *   - plan.md, wbs.md         -> controles de consistencia
 * Tras editar este archivo o el caso, correr el comando y recargar
 * entregables/presentacion.html. valor null = PENDIENTE.
 * ===================================================================== */
(function (root) {
  const PROYECTO = {
    actualizado: '2026-12-15',
    curso: 'AI Powered Quality Engineering · UTEC Posgrado',
    entrega: 'Asesoría 1',
    // equipo -> caso/propuesta-caso.md «Alumno»

    // Portada del formato UTEC del Proyecto Final (PDF: scripts/principal/exportar-pdf.js)
    portada: {
      programa: 'AI Powered Quality Engineering',
      area: 'Banca digital · ParaBank (caso de estudio)', // propuesta-caso.md «Área / empresa»
      docenteAsesor: 'Jorge Paz', // confirmado por el equipo el 04/12/2026
      lugar: 'Lima',
      fecha: '2026-12-04', // entrega E1 (la Asesoría 2 usa su propia fecha)
    },

    // 1.6 Delimitación y viabilidad (fuentes: plan.md «Alcance» y CLAUDE.md; la viabilidad en horas se calcula del Excel)
    delimitacion: {
      espacial: 'Sistema ParaBank, ambiente público de pruebas (https://parabank.parasoft.com/parabank/), en web y API, con los perfiles cliente nuevo y cliente registrado (el perfil administrador queda fuera).',
      temporal: {
        lineaBase: 'situación al 03/12/2026 (un ciclo de regresión completo, dato del equipo)',
        inicio: '07/12/2026', fin: '15/01/2027', diasLaborables: 30,
        entregaFinal: '13/01/2027',
      },
      conceptualEntra: 'pruebas funcionales de UI (E2E) y de API de los flujos críticos, automatización con Playwright + TypeScript ejecutada en GitHub Actions y medición de tiempos de respuesta de la API con baja concurrencia',
      conceptualFuera: 'pruebas de carga y estrés, de seguridad y visuales; otros módulos de ParaBank; datos reales de clientes',
      viabilidad: 'ambiente público sin autorización requerida, datos sintéticos generados por el equipo e IA en la nube (Claude / Gemini)',
    },

    sistema: {
      nombre: 'ParaBank',
      descripcion: 'banco demo de Parasoft',
      tipo: 'web + API',
      url: 'https://parabank.parasoft.com/parabank/',
    },

    // Título: se arma uniendo las partes. rol = qué / dónde / con qué.
    titulo: {
      maxPalabras: 20,
      partes: [
        { texto: 'Reducción del tiempo de pruebas', rol: 'qué' },
        { texto: 'en los flujos críticos de banca digital de ParaBank', rol: 'dónde' },
        { texto: 'mediante un agente de IA', rol: 'con qué' },
      ],
      // Registro interno: NO se publica en el .md ni en la presentación.
      alternativasDescartadas: [
        'Reducción del tiempo de diseño y ejecución de pruebas en los flujos críticos de ParaBank con un agente de IA',
        'Agente de IA y Playwright para reducir el tiempo de pruebas de regresión en los flujos críticos de ParaBank',
      ],
    },

    flujos: [
      { id: 'F1', nombre: 'Registro de cliente en banca digital web' },
      { id: 'F2', nombre: 'Apertura / creación de cuentas' },
      { id: 'F3', nombre: 'Transferencias entre cuentas del mismo banco' },
    ],

    // agentes -> caso/propuesta-caso.md «Agente IA que imagino» (separados por « / »)

    stack: 'Playwright + TypeScript · GitHub Actions · IA en la nube (Claude / Gemini)',

    // Costo por hora del equipo (cambia aquí y se recalcula toda la justificación económica)
    costoHora: { valor: 45, moneda: 'S/', fuente: 'Acuerdo del equipo (03/12/2026)' },

    lineaBase: {
      // días de regresión -> caso/propuesta-caso.md «Problema de calidad» («... regresión toma N días»)
      regresionDiasManual: null, // solo si el asesor pide otra cifra y aún no está en la propuesta (hoy: 4 días, de la propuesta)
      regresionPeriodo: 'Un ciclo de regresión completo (dato del equipo, 03/12/2026)',
      automatizacionPct: 0,
      usoIA: 'Ninguno',
    },

    // Meta escalonada (corrección del asesor, Asesoría 1 → 2; decidida por el equipo el 15/12/2026):
    //   meta 1 = la del Excel (B5 = 14 min, B6 = 30 %), meta final = regresión en N días (posterior al proyecto).
    metaFinal: { regresionDias: 1, fuente: 'meta del equipo (03/12/2026), posterior al proyecto' },

    // Observaciones del asesor a la Asesoría 1 (se publican en «Correcciones aplicadas al Capítulo I»).
    // El «antes» de las cifras sale de revision/excel-asesoria1-E1.json (foto del Excel entregado el 04/12/2026).
    correcciones: [
      { id: 'C1', observacion: 'Mantener metas de tiempo conservadoras y progresivas: 30 % como primera meta en diseño de casos y en automatización.',
        secciones: '3 · 6 · 7' },
      { id: 'C2', observacion: 'Indicar qué otros impactos genera la integración de IA en los equipos de calidad y los impedimentos reales para que no todos usen automatización o IA.',
        secciones: '2' },
    ],

    supuestos: {
      minDisenoSinIA: { valor: 20, fuente: 'Excel «Esfuerzo de pruebas» C5 («Sin IA suele ser ~20»); referencia de clase' },
      horasCorridaCI: { valor: 0.5, fuente: 'SUPUESTO: duración de una corrida de los casos automatizados en GitHub Actions' },
      aceptacionIA: { valor: 0.8, fuente: 'SUPUESTO: % mínimo de casos generados por IA que pasan la revisión humana' },
      ciclosRegresionAnio: 26, // dato del equipo (03/12/2026): 26 regresiones al año
      // SUPUESTO: 2 licencias Google AI Pro (Gemini), 1 por integrante × S/ 73,99/mes = S/ 147,98
      // (precio en soles de https://gemini.google/subscriptions/, consultado el 03/12/2026).
      // Referencia: Claude Pro = USD 20/mes por usuario (https://claude.com/pricing); no se usa porque falta el tipo de cambio.
      // Decisión del equipo (03/12/2026): este costo NO se descuenta del ahorro anual de la justificación económica.
      costoIAMensual: 147.98,
    },

    // Realidad problemática: niveles global y nacional (la organización se arma con la línea base)
    realidad: [
      {
        nivel: 'Global',
        puntos: [
          { valor: 2.41, dec: 2, prefijo: 'US$ ', sufijo: ' billones', ref: 'Krasner, 2022',
            texto: 'costo estimado del software de mala calidad en EE. UU. en 2022' },
          { valor: 68, dec: 0, sufijo: ' %', ref: 'Capgemini, Sogeti y OpenText, 2024',
            texto: 'de las organizaciones ya usa IA generativa en ingeniería de calidad o tiene hoja de ruta tras un piloto (34 % + 34 %; encuesta a 1 775 profesionales de 33 países)' },
          { valor: 72, dec: 0, sufijo: ' %', ref: 'Capgemini, Sogeti y OpenText, 2024',
            texto: 'reporta una automatización de pruebas más rápida gracias a la IA generativa' },
          { valor: 57, dec: 0, sufijo: ' %', ref: 'Capgemini, Sogeti y OpenText, 2024',
            texto: 'señala la falta de una estrategia integral de automatización como barrera' },
        ],
      },
      {
        nivel: 'Nacional (Perú)',
        puntos: [
          { valor: 72, dec: 0, sufijo: ' %', ref: 'SBS, 2024, con datos de ASBANC',
            texto: 'de las transacciones se hizo por banca móvil e internet en junio de 2024 (570 millones), frente al 13 % (14 millones) de enero de 2019' },
          { valor: 45.8, dec: 1, prefijo: '+', sufijo: ' %', ref: 'BCRP, 2026',
            texto: 'creció el número de pagos digitales por adulto: de 442 en 2024 a 655 en 2025' },
        ],
      },
      // Corrección C2 (observación del asesor, aprobada por el equipo el 15/12/2026). Fuentes verificadas en el
      // original o en el comunicado oficial del emisor. Quedan FUERA: Tricentis Perú (solo notas de prensa),
      // EY AI Pulse 63,3 % (sin informe publicado), Intel/IDC 97,6 % y CCL 14 % (original no ubicado).
      // id L1/L2: los usa la síntesis (contenido.js). Rangos: valor = cota inferior + sufijo con la superior.
      {
        nivel: 'Impactos y barreras de la IA · Latinoamérica', correccion: 'C2',
        puntos: [
          { id: 'L1', valor: 9.06, dec: 2, sufijo: ' %', ocde: 20.21, ref: 'Jung, Katz y Valencia, 2026',
            texto: 'de las empresas usa IA, frente a 20,21 % en los países de la OCDE (2025; estimación para 17 países): una brecha mayor al 100 %' },
          { id: 'L2', valor: 80, dec: 0, prefijo: '~', sufijo: ' %', reditos: 23, ref: 'Cawich, Jiménez Gallardo y Sosa Lagunes, 2026',
            texto: 'de las empresas ya usa herramientas de IA, pero solo el 23 % obtiene réditos económicos y apenas el 6 % aprecia un impacto significativo' },
          { id: 'L3', valor: 26, dec: 0, sufijo: '–38 %', ref: 'Gmyrek, Winkler y Garganta, 2024',
            texto: 'de los empleos está expuesto a la IA generativa; entre el 8 y el 14 % se transformaría con mejora de productividad y entre el 2 y el 5 % está en riesgo de automatización total' },
          { id: 'L4', valor: 17, dec: 0, prefijo: '~', sufijo: ' millones', ref: 'Gmyrek, Winkler y Garganta, 2024',
            texto: 'de empleos —hasta la mitad de los que podrían ganar productividad con IA generativa— están frenados por brechas de acceso digital e infraestructura' },
          { id: 'L5', valor: 75, dec: 0, sufijo: ' %', ref: 'Tricentis, 2025',
            texto: 'de los profesionales de tecnología encuestados no realiza todas las pruebas necesarias y el 70 % de las empresas tuvo retrasos en sus proyectos por esa falta de pruebas (encuesta de 2025, 10 países)' },
        ],
      },
      {
        nivel: 'Impactos y barreras de la IA · Perú', correccion: 'C2',
        puntos: [
          { id: 'P1', valor: 18, dec: 0, sufijo: ' %', ref: 'Deloitte, 2026',
            texto: 'de las empresas señala la falta de una estrategia clara de adopción de IA como principal obstáculo, seguida de la escasez de talento y habilidades técnicas (14 %) y la falta de modelos de gobernanza (14 %)' },
          { id: 'P2', valor: 31, dec: 0, sufijo: ' %', ref: 'Deloitte, 2026',
            texto: 'de las organizaciones señala la disponibilidad de datos de calidad como freno; el 21 %, los presupuestos limitados; el 14 %, el desconocimiento de la tecnología, y otro 14 %, la falta de confianza' },
          { id: 'P3', valor: 53, dec: 0, sufijo: ' %', ref: 'EY Perú, 2026b',
            texto: 'de las brechas para adoptar IA en directorios y alta gerencia se explica por falta de know-how; le siguen los recursos (21 %), la gobernanza y control (14 %) y la resistencia al cambio (12 %)' },
          { id: 'P4', valor: 68, dec: 0, sufijo: ' %', ref: 'EY Perú, 2026a',
            texto: 'de los miembros de directorio y alta gerencia no ha recibido capacitación en IA, aunque el 97 % quiere aprender más y el 78 % afirma que la IA mejora sus decisiones' },
          { id: 'P5', valor: 55, dec: 0, sufijo: ' %', ref: 'Microsoft, 2024',
            texto: 'de las grandes empresas teme no tener las habilidades para trabajar con IA y el 40 % teme perder datos o propiedad intelectual (IDC; 320 organizaciones de Argentina, Chile, Colombia y Perú)' },
        ],
      },
    ],

    referencias: [
      { apa: 'Krasner, H. (2022). The cost of poor software quality in the US: A 2022 report. Consortium for Information & Software Quality (CISQ).',
        url: 'https://www.it-cisq.org/the-cost-of-poor-quality-software-in-the-us-a-2022-report/' },
      { apa: 'Capgemini, Sogeti y OpenText. (2024). World Quality Report 2024-25 (16.ª ed.).',
        url: 'https://opentext.com/resources/world-quality-report-2024-25' },
      { apa: 'Superintendencia de Banca, Seguros y AFP [SBS]. (2024). Boletín institucional n.° 2328.',
        url: 'https://www.sbs.gob.pe/boletin/detalleboletin/idbulletin/2328/trk//coopac' },
      { apa: 'Banco Central de Reserva del Perú [BCRP]. (2026). Reporte del Sistema Nacional de Pagos, marzo 2026.',
        url: 'https://www.bcrp.gob.pe/docs/Publicaciones/reporte-del-sistema-nacional-de-pagos/2026/marzo/rspf-marzo-2026.pdf' },
      // Corrección C2
      { apa: 'Jung, J., Katz, R., & Valencia, R. (2026). Adopción de la inteligencia artificial en empresas de América Latina: análisis comparativo regional e internacional (Documentos de Proyectos LC/TS.2026/122). Comisión Económica para América Latina y el Caribe (CEPAL).',
        url: 'https://repositorio.cepal.org/server/api/core/bitstreams/d1dd72fb-9b5e-4cbe-8c79-18726b55c663/content' },
      { apa: 'Cawich, I., Jiménez Gallardo, M. Á., & Sosa Lagunes, L. (2026, 27 de julio). Inteligencia artificial: ¿motor de productividad o de desigualdad? Blog del BID – Análisis económico. Banco Interamericano de Desarrollo.',
        url: 'https://www.iadb.org/es/blog/analisis-economico/inteligencia-artificial-motor-de-productividad-o-de-desigualdad' },
      { apa: 'Gmyrek, P., Winkler, H., & Garganta, S. (2024). Buffer or bottleneck? Employment exposure to generative AI and the digital divide in Latin America (ILO Working Paper No. 121). Organización Internacional del Trabajo y Banco Mundial.',
        url: 'https://doi.org/10.54394/TFZY7681' },
      { apa: 'Tricentis. (2025, 28 de mayo). Tricentis expands to Latin America to accelerate advancements in AI-powered software testing [Comunicado de prensa].',
        url: 'https://www.tricentis.com/news/tricentis-expands-to-latin-america' },
      { apa: 'Deloitte. (2026). Pulso AI: empresas peruanas en la frontera cognitiva. Estudio de inteligencia artificial y cloud en Perú. Deloitte S-Latam.',
        url: 'https://www.deloitte.com/content/dam/assets-zone4/latam/es/docs/services/consulting/2026/Pulso-AI-empresas-peruanas-en-la-frontera-cognitiva2026.pdf' },
      { apa: 'EY Perú. (2026a, 15 de junio). Empresas en Perú adoptan IA con importantes brechas: 90% sin políticas aprobadas y 66% sin especialistas en el Directorio [Comunicado de prensa].',
        url: 'https://www.ey.com/es_pe/newsroom/2026/06/empresas-adoptan-ia-brechas' },
      { apa: 'EY Perú. (2026b). La IA ya está aquí. ¿Quién la gobierna? Resultados de la encuesta a Directores y Accionistas AI & Boards 2026. EY.',
        url: 'https://www.ey.com/content/dam/ey-unified-site/ey-com/es-pe/campaigns/board-matters/documents/ey-ia-ya-esta-aqui-quien-la-gobierna.pdf' },
      { apa: 'Microsoft. (2024, 15 de mayo). Estudio de Microsoft revela que el 70% de las grandes empresas peruanas incrementará su presupuesto de IA en los próximos dos años [Comunicado de prensa]. Microsoft News Center Latinoamérica.',
        url: 'https://news.microsoft.com/source/latam/company-news-es/estudio-de-microsoft-revela-que-el-70-de-las-grandes-empresas-peruanas-incrementara-su-presupuesto-de-ia-en-los-proximos-dos-anos/' },
    ],
    notaReferencias: 'Verificar cada cifra en la fuente original antes de entregar (el 68 % del WQR proviene de su nota de prensa; los datos de Tricentis, EY 2026a y Microsoft, de comunicados oficiales del emisor).',

    // Árbol de problemas (la 1.ª causa y el 1.er efecto se arman con la línea base)
    arbol: {
      causas: [
        'Sin framework de automatización ni integración continua (CI)',
        'Diseño de casos manual, sin apoyo de IA',
        'Historias de usuario sin evaluación sistemática de requerimientos',
        'Datos de prueba creados a mano',
      ],
      efectos: [
        'Salidas más lentas en el canal digital',
        'Defectos que escapan a producción',
        'Mayor esfuerzo y costo por ciclo de pruebas',
      ],
    },

    // Ishikawa (6M). riesgos = IDs de caso/riesgos.md relacionados (no se publican;
    // actualizar.js avisa si un ID desaparece o se cierra, para revisar la causa).
    ishikawa: [
      { categoria: 'Método', causas: ['Regresión manual completa en cada ciclo', 'Sin priorización por riesgo', 'HU sin evaluación de requerimientos'], riesgos: ['RD2'] },
      { categoria: 'Mano de obra', causas: ['Equipo de 2 personas', 'Curva de aprendizaje en Playwright + TS'], riesgos: ['RP7', 'RP10'] },
      { categoria: 'Máquinas / herramientas', causas: ['Sin framework de automatización', 'Sin CI (GitHub Actions)', 'Sin IA en el proceso'], riesgos: [] },
      { categoria: 'Materiales / datos', causas: ['Datos de prueba manuales', 'Colisión de datos en ambiente compartido'], riesgos: ['RD5', 'RP6'] },
      { categoria: 'Medición', causas: ['Sin histórico de tiempos ni defectos', 'Sin indicador DRE'], riesgos: ['RP4'] },
      { categoria: 'Medio ambiente', causas: ['Ambiente público sin SLA', 'Presión por entregas rápidas'], riesgos: ['RP1'] },
    ],

    // Pendientes adicionales (los valores null de arriba se agregan solos)
    // (el reparto API / UI de los casos automatizados se arma solo en contenido.js)
    pendientesExtra: [],
  };

  if (typeof module === 'object' && module.exports) module.exports = PROYECTO;
  else root.PROYECTO = PROYECTO;
})(typeof globalThis !== 'undefined' ? globalThis : this);
