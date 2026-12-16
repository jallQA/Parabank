/* ARCHIVO GENERADO por docs/asesoria1/scripts/principal/actualizar.js desde caso/*.md — no editar a mano. */
(function (root) {
  const CASO = {
    "leido": "2026-12-15",
    "archivos": [
      "plan.md",
      "politica-ia.md",
      "propuesta-caso.md",
      "riesgos.md",
      "wbs.md"
    ],
    "documentos": {
      "plan.md": {
        "titulo": "One-page test plan · ParaBank (web + API)",
        "secciones": [
          "One-page test plan · ParaBank (web + API)",
          "Estimación base (hoja «Esfuerzo de pruebas»)",
          "Enfoque: qué se automatiza y qué queda manual",
          "Criterios medibles",
          "Métricas",
          "Indicadores del Capítulo I (I1–I5)"
        ],
        "tablas": 6
      },
      "politica-ia.md": {
        "titulo": "Política de uso de IA · ParaBank (web + API)",
        "secciones": [
          "Política de uso de IA · ParaBank (web + API)",
          "1. Herramientas",
          "2. Usos permitidos (agentes)",
          "3. Datos: qué se puede y qué no se puede pasar a la IA",
          "4. Revisión humana obligatoria",
          "5. Trazabilidad (SUPUESTO)",
          "6. Incidentes (SUPUESTO)"
        ],
        "tablas": 3
      },
      "propuesta-caso.md": {
        "titulo": "Propuesta del caso del proyecto final (1 página) · entrega 16/11",
        "secciones": [
          "Propuesta del caso del proyecto final (1 página) · entrega 16/11"
        ],
        "tablas": 1
      },
      "riesgos.md": {
        "titulo": "Registro de riesgos · ParaBank (web + API)",
        "secciones": [
          "Registro de riesgos · ParaBank (web + API)",
          "Riesgos de PROYECTO (10)",
          "Riesgos de PRODUCTO (5)",
          "Resumen"
        ],
        "tablas": 3
      },
      "wbs.md": {
        "titulo": "WBS y cronograma · ParaBank (web + API)",
        "secciones": [
          "WBS y cronograma · ParaBank (web + API)",
          "Supuestos del cálculo",
          "WBS hasta nivel 3",
          "Ruta crítica",
          "Hitos",
          "Holgura frente a capacidad",
          "Observaciones a revisar"
        ],
        "tablas": 5
      }
    },
    "derivados": {
      "equipo": [
        "Jean Claude Ezquerra Ferruzo",
        "Javier Loarte Leiva"
      ],
      "regresionDias": 4,
      "fuenteRegresion": "propuesta-caso.md, «Problema de calidad que quiero resolver»",
      "fuenteProblema": "propuesta-caso.md, «Problema de calidad que quiero resolver»",
      "fuenteFlujos": "plan.md, «Alcance»",
      "agentes": [
        "Generador de casos",
        "Automatizador de casos de pruebas",
        "Analizador de defectos",
        "Evaluador de requerimientos"
      ],
      "problema": "Ej.: ejecucion de casos de pruebas son manual donde la regresion toma 4 dias. No existe automatizacion, Tampoco se trabaja con IA",
      "sinAutomatizacion": true,
      "sinIA": true,
      "camposPropuesta": {
        "Alumno": "Jean Claude Ezquerra Ferruzo , Javier Loarte Leiva",
        "Área / empresa (puede anonimizarse)": "Parabank",
        "Opción": "Parabank website",
        "Sistema bajo prueba": "Parabank , web y API",
        "Problema de calidad que quiero resolver": "Ej.: ejecucion de casos de pruebas son manual donde la regresion toma 4 dias. No existe automatizacion, Tampoco se trabaja con IA",
        "2-3 flujos críticos que cubriré": "Registro en canales digitales, Apertura de cuentas y transacciones bancarias",
        "Acceso": "Ambiente de pruebas disponible. URL: https://parabank.parasoft.com/parabank/openaccount.htm",
        "Permisos": "No se requiere autorización",
        "Datos": "Genero datos sintéticos",
        "IA permitida": "Nube (Claude/Gemini)",
        "Agente IA que imagino": "Generador de casos / Automatizador de casos de pruebas / analizador de defectos / evaluador de requerimientos",
        "Valor esperado": "Reduccion de tiempo en diseño, generacion y ejecucion de casos de prueba"
      },
      "planSecciones": {
        "Alcance": "Entra: 3 flujos críticos, en web (UI) y API: (1) Registro en banca digital, (2) Apertura / creación de cuentas, (3) Transacciones bancarias: transferencias entre cuentas del mismo banco (confirmado 03/12/2026). 3 HU · 60 casos (ver cálculo abajo). Diseño, automatización, ejecución, gestión de defectos, re-test y regresión. Perfiles de usuario: cliente nuevo y cliente registrado. Pruebas de performance (incluidas el 03/12/2026): medición de tiempos de respuesta de la API de los 3 flujos con baja concurrencia, sin pruebas de carga ni de estrés porque el ambiente es público y compartido; 12,33 h en el PERT (SUPUESTO, ver wbs.md 4.4). · No entra: otros módulos de ParaBank fuera de los 3 flujos; perfil administrador; pruebas de carga/estrés, seguridad y visual (no están estimadas en el PERT); datos reales de clientes.",
        "Riesgos": "Ver riesgos.md (probabilidad × impacto). Riesgo de calidad residual del Excel: ~2,4 defectos podrían escapar (ver Métricas).",
        "Enfoque": "Ver detalle abajo: niveles API + UI con Playwright + TypeScript, ejecución en GitHub Actions. 18 casos automatizados (30 %) / 42 manuales (70 %) (meta conservadora corregida tras la Asesoría 1).",
        "Ambientes y datos": "Ambiente de pruebas de la propuesta: https://parabank.parasoft.com/parabank/openaccount.htm (página del flujo de apertura de cuentas, sin autorización). URL base web: https://parabank.parasoft.com/parabank/ · Documentación de la API: https://parabank.parasoft.com/parabank/api-docs/index.html (Swagger UI; responde al 03/12/2026). La ruta base de los servicios se toma del Swagger al automatizar la API (3.1.2): /parabank/services/bank responde 404 en su raíz · Ejecución CI: GitHub Actions con Chromium (runner ubuntu-latest, SUPUESTO) · Cuentas de prueba: ambas modalidades: cuentas creadas en cada ejecución (cliente nuevo) y cuentas fijas precreadas con datos sintéticos (cliente registrado; credenciales en GitHub Secrets). · Datos: solo sintéticos, generados por el equipo con Faker (@faker-js/faker, elección provisional, puede cambiar); sin secretos en el repositorio.",
        "Criterios": "Entrada · Salida · Suspensión: ver tabla abajo (medibles).",
        "Roles y calendario": "Reparto equitativo (detalle por actividad en wbs.md): Jean Claude Ezquerra Ferruzo (JCE) → análisis y plan, diseño de Registro y de Cuentas, automatización UI, ejecución de Registro, scripts de performance, re-test y regresión (81,33 h). Javier Loarte Leiva (JLL) → estrategia QE, datos de prueba, diseño de Transacciones, automatización API, ejecución de Cuentas y Transacciones, gestión de defectos, ejecución de performance, coordinación e informe (78,25 h). Aprobación del test plan: ambos integrantes, después de las correcciones del asesor. Hitos (reprogramados el 03/12/2026): E1 04/12/2026 · E2 15/12/2026 · E3 29/12/2026 · E4 06/01/2027 · Final 13/01/2027. Capacidad: 32 h/sem del equipo (16 h c/u) × 6 semanas (07/12/2026 → 15/01/2027) = 192 h ≥ E + 2σ = 173,08 h → alcanza, con 18,92 h de margen.",
        "Métricas": "5 métricas con fórmula y decisión: ver tabla abajo.",
        "Uso de IA": "IA en la nube (Claude / Gemini) para: generación de casos, automatización de scripts, análisis de defectos y evaluación de requerimientos. Control: todo artefacto generado por IA lo revisa un integrante antes de entrar al repositorio; a la IA solo se le pasan datos sintéticos. Detalle en politica-ia.md."
      }
    },
    "riesgos": [
      {
        "id": "RP1",
        "tipo": "proyecto",
        "descripcion": "Ambiente público de ParaBank, compartido y sin SLA → caídas, lentitud o datos alterados por otros usuarios → bloqueos y pruebas no repetibles, días perdidos. (Depende del caso: no hay ambiente local ni instancia propia, confirmado por el equipo el 03/12/2026.)",
        "p": 4,
        "i": 4,
        "pxi": 16,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RP2",
        "tipo": "proyecto",
        "descripcion": "Capacidad justa (confirmado 03/12: 32 h/sem del equipo × 6 semanas = 192 h) → 192 h ≥ 173,1 h (E+2σ), con solo 18,92 h de margen; si el re-test real se acerca a 32,4 h, E sube a 188,98 h y el margen casi desaparece → no se completa el alcance en la ventana. (Depende del caso.)",
        "p": 4,
        "i": 4,
        "pxi": 16,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RP3",
        "tipo": "proyecto",
        "descripcion": "Hitos ajustados → E1 se entrega el 04/12 (estaba al 23/11) y desplaza el resto; el cronograma termina el 13/01/2027 con solo 2,1 d lab. de holgura frente al cierre de la ventana (15/01); los feriados (08/12, 25/12, 01/01) se trabajan como días laborables (decisión del equipo, 15/12/2026) → entregas tardías o apuro que baja la calidad. (Depende del caso.)",
        "p": 4,
        "i": 4,
        "pxi": 16,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RP5",
        "tipo": "proyecto",
        "descripcion": "Alcance ampliado → performance se incluyó el 03/12/2026 (12,33 h estimadas como SUPUESTO, sin histórico) y la seguridad sigue fuera → la estimación de performance puede quedarse corta o crecer hacia pruebas de carga que el ambiente público no admite → sobrecosto o criterios incumplidos. (Depende del caso.)",
        "p": 3,
        "i": 4,
        "pxi": 12,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RP7",
        "tipo": "proyecto",
        "descripcion": "(GENÉRICO) Solo 2 personas → enfermedad, otros cursos o trabajo → cada persona es punto único de falla → atraso directo en la ruta crítica.",
        "p": 3,
        "i": 4,
        "pxi": 12,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RP4",
        "tipo": "proyecto",
        "descripcion": "Estimación optimista → Re-test = 3 h en el PERT frente a 32,4 h en «Defectos esperados» (21,6 × 1,5 h); automatización 65,3 h PERT vs. 27 h paramétrica (18 casos × 90 min) → E real mayor (188,98 h con 32,4 h) y la ruta crítica se alarga ≈ 9,2 d. (Depende del caso.)",
        "p": 4,
        "i": 3,
        "pxi": 12,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RP6",
        "tipo": "proyecto",
        "descripcion": "Datos del caso casi cerrados (03/12/2026: URL web, documentación de la API, CI con Chromium, cuentas y Faker provisional) → quedan la ruta base de la API (por tomar del Swagger), el reparto API/UI de los 18 automatizados y la aprobación del test plan (ambos integrantes, después de las correcciones del asesor) → si no se cierran antes del 15/12, se bloquean 3.1 y 4.1. (Depende del caso.)",
        "p": 4,
        "i": 3,
        "pxi": 12,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RP8",
        "tipo": "proyecto",
        "descripcion": "(GENÉRICO) Datos reales o secretos (credenciales, tokens) llegan al repositorio o a la IA en la nube → fuga o incumplimiento de la política de datos → sanción académica/legal y pérdida de confianza.",
        "p": 2,
        "i": 5,
        "pxi": 10,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RP9",
        "tipo": "proyecto",
        "descripcion": "(GENÉRICO) Artefactos generados por IA con errores (casos incorrectos, selectores o aserciones inventadas) → pasan a la suite sin revisión → retrabajo y falsos positivos/negativos.",
        "p": 3,
        "i": 3,
        "pxi": 9,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RP10",
        "tipo": "proyecto",
        "descripcion": "Curva de aprendizaje de Playwright + TypeScript y de CI en GitHub Actions → automatización más lenta que lo planificado en 3.1 del PERT (65,3 h para 18 casos ≈ 218 min/caso, con framework, page objects y CI; los 90 min/caso del Excel son solo la parte variable) → 3.1 se alarga. (Depende de la experiencia del equipo {PENDIENTE: nivel de experiencia de cada integrante en Playwright + TypeScript y GitHub Actions}.)",
        "p": 3,
        "i": 3,
        "pxi": 9,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RD1",
        "tipo": "producto",
        "descripcion": "Transacciones sin validación robusta de negocio (monto, saldo insuficiente, doble envío) → transferencia incorrecta, duplicada o con saldo inconsistente → pérdida de integridad financiera, defecto crítico. (Depende del caso: transacciones acotadas a transferencias entre cuentas del mismo banco, confirmado por el equipo el 03/12/2026.)",
        "p": 3,
        "i": 5,
        "pxi": 15,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RD2",
        "tipo": "producto",
        "descripcion": "Cobertura insuficiente (solo 30 % automatizado, 42 casos manuales en 2 ciclos) → defectos escapan a regresión → el DRE queda bajo 90 % (el Excel espera 2,4 escapes de 24). (Depende del caso.)",
        "p": 3,
        "i": 4,
        "pxi": 12,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RD3",
        "tipo": "producto",
        "descripcion": "UI y API poco estables o sin contrato documentado → pruebas intermitentes (flaky) o rotas por cambios no avisados → falsos fallos, tasa de fallos > 30 % y pérdida de confianza en la suite. (Depende del caso: la API tiene documentación Swagger en /parabank/api-docs, pero sin contrato versionado.)",
        "p": 4,
        "i": 3,
        "pxi": 12,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RD4",
        "tipo": "producto",
        "descripcion": "Control de acceso y entradas no validadas (cuentas de otro cliente, inyección, XSS) → exposición de datos de clientes → riesgo de seguridad alto, hoy fuera del alcance estimado. (Depende del caso: exclusión confirmada en plan.md, «No entra», 03/12/2026.)",
        "p": 2,
        "i": 5,
        "pxi": 10,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RD5",
        "tipo": "producto",
        "descripcion": "Registro y apertura de cuentas con validaciones de formulario y unicidad débiles → duplicados o datos inválidos aceptados, y colisión de usuarios en el ambiente compartido → cuentas inconsistentes y pruebas que fallan por datos de otros. (Depende del caso.)",
        "p": 3,
        "i": 3,
        "pxi": 9,
        "dueno": "JCE",
        "estado": "Abierto"
      }
    ],
    "wbs": {
      "actividades": [
        {
          "codigo": "1",
          "nombre": "Gestión del proyecto",
          "E": 20.08
        },
        {
          "codigo": "1.1",
          "nombre": "Planificación y estrategia",
          "E": 13
        },
        {
          "codigo": "1.1.1",
          "nombre": "Análisis y plan del proyecto",
          "E": 7
        },
        {
          "codigo": "1.1.2",
          "nombre": "Estrategia QE",
          "E": 6
        },
        {
          "codigo": "1.2",
          "nombre": "Coordinación y cierre",
          "E": 7.08
        },
        {
          "codigo": "1.2.1",
          "nombre": "Coordinación Dev / Negocio (continua)",
          "E": 1.08
        },
        {
          "codigo": "1.2.2",
          "nombre": "Informe y presentación",
          "E": 6
        },
        {
          "codigo": "2",
          "nombre": "Diseño de pruebas",
          "E": 26.67
        },
        {
          "codigo": "2.1",
          "nombre": "Diseño de casos",
          "E": 18
        },
        {
          "codigo": "2.1.1",
          "nombre": "Diseño: Registro en banca digital",
          "E": 6
        },
        {
          "codigo": "2.1.2",
          "nombre": "Diseño: Creación de cuentas",
          "E": 6
        },
        {
          "codigo": "2.1.3",
          "nombre": "Diseño: Transacciones",
          "E": 6
        },
        {
          "codigo": "2.2",
          "nombre": "Datos de prueba",
          "E": 8.67
        },
        {
          "codigo": "2.2.1",
          "nombre": "Generación de datos (sintéticos, Faker)",
          "E": 8.67
        },
        {
          "codigo": "3",
          "nombre": "Automatización",
          "E": 65.33
        },
        {
          "codigo": "3.1",
          "nombre": "Scripts Playwright + TypeScript",
          "E": 65.33
        },
        {
          "codigo": "3.1.1",
          "nombre": "Automatización UI",
          "E": 33.33
        },
        {
          "codigo": "3.1.2",
          "nombre": "Automatización API",
          "E": 32
        },
        {
          "codigo": "4",
          "nombre": "Ejecución, defectos, regresión y performance",
          "E": 47.5
        },
        {
          "codigo": "4.1",
          "nombre": "Ejecución de casos",
          "E": 18
        },
        {
          "codigo": "4.1.1",
          "nombre": "Ejecución: Registro en banca digital",
          "E": 6
        },
        {
          "codigo": "4.1.2",
          "nombre": "Ejecución: Creación de cuentas",
          "E": 6
        },
        {
          "codigo": "4.1.3",
          "nombre": "Ejecución: Transacciones",
          "E": 6
        },
        {
          "codigo": "4.2",
          "nombre": "Defectos y re-test",
          "E": 5.17
        },
        {
          "codigo": "4.2.1",
          "nombre": "Registro y gestión de defectos",
          "E": 2.17
        },
        {
          "codigo": "4.2.2",
          "nombre": "Re-test",
          "E": 3
        },
        {
          "codigo": "4.3",
          "nombre": "Regresión",
          "E": 12
        },
        {
          "codigo": "4.3.1",
          "nombre": "Regresión",
          "E": 12
        },
        {
          "codigo": "4.4",
          "nombre": "Performance (tiempos de respuesta, baja concurrencia)",
          "E": 12.33
        },
        {
          "codigo": "4.4.1",
          "nombre": "Performance: escenarios y scripts",
          "E": 8
        },
        {
          "codigo": "4.4.2",
          "nombre": "Performance: ejecución y análisis",
          "E": 4.33
        }
      ],
      "hitos": [
        {
          "hito": "E1",
          "fecha": "04/12/2026",
          "entregable": "1.1.1"
        },
        {
          "hito": "E2",
          "fecha": "15/12/2026",
          "entregable": "1.1 + 2"
        },
        {
          "hito": "E3",
          "fecha": "29/12/2026",
          "entregable": "3"
        },
        {
          "hito": "E4",
          "fecha": "06/01/2027",
          "entregable": "4.1 + 4.2 + 4.4"
        },
        {
          "hito": "Final",
          "fecha": "13/01/2027",
          "entregable": "todo"
        }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = CASO;
  else root.CASO = CASO;
})(typeof globalThis !== 'undefined' ? globalThis : this);
