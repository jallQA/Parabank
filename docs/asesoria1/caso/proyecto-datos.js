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
    actualizado: '2026-12-03',
    curso: 'AI Powered Quality Engineering · UTEC Posgrado',
    entrega: 'Asesoría 1',
    // equipo -> caso/propuesta-caso.md «Alumno»

    // Portada del formato UTEC del Proyecto Final (PDF: scripts/principal/exportar-pdf.js)
    portada: {
      programa: 'AI Powered Quality Engineering',
      area: 'Banca digital · ParaBank (caso de estudio)', // propuesta-caso.md «Área / empresa»
      docenteAsesor: 'Jorge Paz', // confirmado por el equipo el 04/12/2026
      lugar: 'Lima',
      fecha: '2026-12-04', // entrega E1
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
    ],
    notaReferencias: 'Verificar cada cifra en la fuente original antes de entregar (el 68 % proviene de la nota de prensa del WQR).',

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
    pendientesExtra: [
      'Reparto de los 30 casos automatizados entre API y UI.',
      'Meta de regresión: el equipo apunta a ≤ 1 día; con 50 % de automatización el cálculo da 2,1 días (para 1 día hay que automatizar ≥ 47 de 60 casos).',
    ],
  };

  if (typeof module === 'object' && module.exports) module.exports = PROYECTO;
  else root.PROYECTO = PROYECTO;
})(typeof globalThis !== 'undefined' ? globalThis : this);
