/* ARCHIVO GENERADO por docs/asesoria1/scripts/principal/actualizar.js desde caso/*.md — no editar a mano. */
(function (root) {
  const CASO = {
    "leido": "2026-12-03",
    "archivos": [
      "plan.md",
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
          "Métricas"
        ],
        "tablas": 5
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
        "Alcance": "Entra: 3 flujos críticos, en web (UI) y API: (1) Registro en banca digital, (2) Apertura / creación de cuentas, (3) Transacciones bancarias: transferencias entre cuentas del mismo banco (confirmado 03/12/2026). 3 HU · 60 casos (ver cálculo abajo). Diseño, automatización, ejecución, gestión de defectos, re-test y regresión. · No entra: otros módulos de ParaBank fuera de los 3 flujos; pruebas de performance, seguridad y visual (no están estimadas en el PERT) {PENDIENTE: confirmar exclusión de performance, mencionada en riesgos.md}; datos reales de clientes.",
        "Riesgos (top 10)": "Ver riesgos.md (probabilidad × impacto). Riesgo de calidad residual del Excel: ~2,4 defectos podrían escapar (ver Métricas).",
        "Enfoque": "Ver detalle abajo: niveles API + UI con Playwright + TypeScript, ejecución en GitHub Actions. 30 casos automatizados (50 %) / 30 manuales (50 %).",
        "Ambientes y datos": "Ambiente de pruebas de la propuesta: https://parabank.parasoft.com/parabank/openaccount.htm (página del flujo de apertura de cuentas, sin autorización). URL base web: {PENDIENTE} · URL base / documentación de la API: {PENDIENTE} · Ambiente de ejecución CI (runner, navegadores): {PENDIENTE} · Cuentas de prueba: {PENDIENTE}, se crean con datos sintéticos vía el flujo de registro. · Datos: solo sintéticos, generados por el equipo; sin secretos en el repositorio (usar GitHub Secrets) {PENDIENTE: herramienta de generación}.",
        "Criterios": "Entrada · Salida · Suspensión: ver tabla abajo (medibles).",
        "Roles y calendario": "Jean Claude Ezquerra Ferruzo → {PENDIENTE: responsabilidad} · Javier Loarte Leiva → {PENDIENTE: responsabilidad}. Hitos: E1 23/11 · E2 04/12 · E3 18/12 · E4 22/01 · Final 13/02/2027. Capacidad: 32 h/sem {PENDIENTE: ¿equipo o por persona?} × {PENDIENTE: ventana 4 / 11 / 12 semanas}.",
        "Métricas": "5 métricas con fórmula y decisión: ver tabla abajo.",
        "Uso de IA": "IA en la nube (Claude / Gemini) para: generación de casos, automatización de scripts, análisis de defectos y evaluación de requerimientos. Control: todo artefacto generado por IA lo revisa un integrante antes de entrar al repositorio; a la IA solo se le pasan datos sintéticos. Detalle en politica-ia.md {PENDIENTE: archivo aún no existe}."
      }
    },
    "riesgos": [
      {
        "id": "RP1",
        "tipo": "proyecto",
        "descripcion": "Ambiente público de ParaBank, compartido y sin SLA → caídas, lentitud o datos alterados por otros usuarios → bloqueos y pruebas no repetibles, días perdidos. (Depende del caso: confirmar si hay otro ambiente o instancia propia.)",
        "p": 4,
        "i": 4,
        "pxi": 16,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RP2",
        "tipo": "proyecto",
        "descripcion": "Capacidad y ventana sin confirmar (32 h equipo vs. por persona; 4 vs. 11 vs. 12 semanas) → plan basado en una cifra equivocada → con 4 sem: 128 h < 160,3 h (E+2σ), no alcanza; con 11 sem sobran 191,7 h. (Depende del caso.)",
        "p": 4,
        "i": 4,
        "pxi": 16,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RP3",
        "tipo": "proyecto",
        "descripcion": "Hitos ajustados → E1 (23/11) anterior al inicio; E2 con holgura 0 d y E3 con −1 d lab. en wbs.md → entregas tardías o apuro que baja la calidad. (Depende del caso.)",
        "p": 4,
        "i": 4,
        "pxi": 16,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RP5",
        "tipo": "proyecto",
        "descripcion": "Alcance parcialmente cerrado → transacciones ya acotadas a transferencias entre cuentas del mismo banco (03/12/2026), pero performance y seguridad aparecen en el contexto pero no están en el PERT → trabajo no estimado y alcance creciente → sobrecosto o criterios incumplidos. (Depende del caso.)",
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
        "descripcion": "Estimación optimista → Re-test = 3 h en el PERT frente a 32,4 h en «Defectos esperados» (21,6 × 1,5 h); automatización 65,3 h PERT vs. 45 h paramétrica → E real mayor (176,65 h con 32,4 h) y la ruta crítica se alarga ≈ 9,2 d. (Depende del caso.)",
        "p": 4,
        "i": 3,
        "pxi": 12,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RP6",
        "tipo": "proyecto",
        "descripcion": "Datos del caso sin resolver → URL base web, URL/documentación de la API, cuentas de prueba, herramienta de datos, aprobación del test plan están {PENDIENTE} → no se puede automatizar ni ejecutar → bloqueo de 3.1 y 4.1. (Depende del caso.)",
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
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RP10",
        "tipo": "proyecto",
        "descripcion": "Curva de aprendizaje de Playwright + TypeScript y de CI en GitHub Actions → automatización más lenta que los 90 min/caso del Excel → 3.1 se alarga (65,3 h). (Depende de la experiencia del equipo: confirmar.)",
        "p": 3,
        "i": 3,
        "pxi": 9,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RD1",
        "tipo": "producto",
        "descripcion": "Transacciones sin validación robusta de negocio (monto, saldo insuficiente, doble envío) → transferencia incorrecta, duplicada o con saldo inconsistente → pérdida de integridad financiera, defecto crítico. (Depende del caso: confirmar tipos de transacción.)",
        "p": 3,
        "i": 5,
        "pxi": 15,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RD2",
        "tipo": "producto",
        "descripcion": "Cobertura insuficiente (solo 50 % automatizado, 30 casos manuales en 2 ciclos) → defectos escapan a regresión → el DRE queda bajo 90 % (el Excel espera 2,4 escapes de 24). (Depende del caso.)",
        "p": 3,
        "i": 4,
        "pxi": 12,
        "dueno": "JCE",
        "estado": "Abierto"
      },
      {
        "id": "RD3",
        "tipo": "producto",
        "descripcion": "UI y API poco estables o sin contrato documentado → pruebas intermitentes (flaky) o rotas por cambios no avisados → falsos fallos, tasa de fallos > 30 % y pérdida de confianza en la suite. (Depende del caso: API sin documentación {PENDIENTE}.)",
        "p": 4,
        "i": 3,
        "pxi": 12,
        "dueno": "JLL",
        "estado": "Abierto"
      },
      {
        "id": "RD4",
        "tipo": "producto",
        "descripcion": "Control de acceso y entradas no validadas (cuentas de otro cliente, inyección, XSS) → exposición de datos de clientes → riesgo de seguridad alto, hoy fuera del alcance estimado. (Depende del caso: confirmar exclusión.)",
        "p": 2,
        "i": 5,
        "pxi": 10,
        "dueno": "JCE",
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
          "nombre": "Generación de datos (sintéticos)",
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
          "nombre": "Ejecución, defectos y regresión",
          "E": 35.17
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
        }
      ],
      "hitos": [
        {
          "hito": "E1",
          "fecha": "23/11/2026",
          "entregable": "1.1.1"
        },
        {
          "hito": "E2",
          "fecha": "04/12/2026",
          "entregable": "1.1 + 2"
        },
        {
          "hito": "E3",
          "fecha": "18/12/2026",
          "entregable": "3"
        },
        {
          "hito": "E4",
          "fecha": "22/01/2027",
          "entregable": "4.1 + 4.2"
        },
        {
          "hito": "Final",
          "fecha": "13/02/2027",
          "entregable": "todo"
        }
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = CASO;
  else root.CASO = CASO;
})(typeof globalThis !== 'undefined' ? globalThis : this);
