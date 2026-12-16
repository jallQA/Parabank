<!-- GENERADO por docs/asesoria1/scripts/principal/actualizar.js — informe INTERNO del equipo (no es para el asesor). -->

# Revisión de fuentes · Asesoría 1

> Generado el 15/12/2026, 2:41:58 p. m.. Generación anterior: 15/12/2026, 2:41:34 p. m..

## 1. Cambios desde la última generación

| Archivo | Estado | Qué revisar en la Asesoría 1 |
| :-- | :-- | :-- |
| Plan_Estimacion_QA.xlsx | sin cambios | 3 Métricas · 6 Justificación económica · 7 Objetivos e hipótesis |
| plan.md | sin cambios | 3 Línea base (flujos) · controles de casos, automatización, esfuerzo, re-test y DRE (3, 6, 7) |
| politica-ia.md | sin cambios | Documento nuevo: todavía no alimenta ninguna sección; revisar si debe hacerlo |
| propuesta-caso.md | sin cambios | Portada (equipo) · 2 Realidad (organización) · 3 Línea base · 4 Causas · 5 y 7 (agentes por problema) |
| proyecto-datos.js | sin cambios | Título, citas, causas, costo por hora y supuestos (todas las secciones) |
| riesgos.md | sin cambios | 4 Causas (Ishikawa ↔ riesgos) |
| wbs.md | sin cambios | Controles de E, E + 2σ y horas de automatización (6 Justificación económica) |

## 2. Valores tomados de los documentos del caso

| Valor | Tomado de | Resultado |
| :-- | :-- | :-- |
| Equipo | propuesta-caso.md «Alumno» | Jean Claude Ezquerra Ferruzo, Javier Loarte Leiva |
| Días de regresión | propuesta-caso.md, «Problema de calidad que quiero resolver» | 4 |
| Agentes IA | propuesta-caso.md «Agente IA que imagino» | Generador de casos · Automatizador de casos de pruebas · Analizador de defectos · Evaluador de requerimientos |
| Riesgos | riesgos.md | 15 (10 de proyecto, 5 de producto) |
| Actividades WBS / hitos | wbs.md | 31 filas · 5 hitos |

## 3. Control de consistencia (44 ✔ · 0 ⚠)

|  | Fuente | Regla | Detalle | Secciones |
| :-- | :-- | :-- | :-- | :-- |
| ✔ | propuesta-caso.md | Equipo (fila «Alumno») | Jean Claude Ezquerra Ferruzo, Javier Loarte Leiva | Portada |
| ✔ | propuesta-caso.md | Días de regresión en «Problema de calidad» | 4 días | 2, 3, 4, 7 |
| ✔ | propuesta-caso.md | Agentes IA («Agente IA que imagino») | Generador de casos · Automatizador de casos de pruebas · Analizador de defectos · Evaluador de requerimientos | 5, 7 |
| ✔ | propuesta-caso.md | Agente que responde PE1 | Generador de casos + Evaluador de requerimientos | 5, 7 |
| ✔ | propuesta-caso.md | Agente que responde PE2 | Automatizador de casos de pruebas | 5, 7 |
| ✔ | propuesta-caso.md | Agente que responde PE3 | Analizador de defectos | 5, 7 |
| ✔ | propuesta-caso.md | Línea base «0 % automatización» respaldada por el texto | Ej.: ejecucion de casos de pruebas son manual donde la regresion toma 4 dias. No existe automatizacion, Tampoco se trabaja con IA | 2, 3 |
| ✔ | propuesta-caso.md | Línea base «sin IA» respaldada por el texto | Ej.: ejecucion de casos de pruebas son manual donde la regresion toma 4 dias. No existe automatizacion, Tampoco se trabaja con IA | 2, 3 |
| ✔ | Plan_Estimacion_QA.xlsx | N.° de flujos = HU del Excel (B3) | 3 flujos · 3 HU | 3 |
| ✔ | Plan_Estimacion_QA.xlsx | Una actividad «Diseño de casos» por flujo en el PERT | 3 actividades de diseño | 3, 6 |
| ✔ | plan.md | N.° de flujos críticos | plan.md dice 3; datos tienen 3 | 3 |
| ✔ | plan.md | «Alcance» menciona el flujo F1 («registro») | Registro de cliente en banca digital web | 3, 4 |
| ✔ | plan.md | «Alcance» menciona el flujo F2 («apertura») | Apertura / creación de cuentas | 3, 4 |
| ✔ | plan.md | «Alcance» menciona el flujo F3 («transferencias») | Transferencias entre cuentas del mismo banco | 3, 4 |
| ✔ | plan.md | HU en «Alcance» | 1 mención(es) = 3 | 3 |
| ✔ | plan.md | Casos en «Alcance» | 1 mención(es) = 60 | 3, 6 |
| ✔ | plan.md | Casos automatizados en «Enfoque» | 1 mención(es) = 18 | 3, 7 |
| ✔ | plan.md | Meta DRE en criterios | 1 mención(es) = 90 | 3, 7 |
| ✔ | plan.md | Estimación: total de casos | 60 | 3, 6 |
| ✔ | plan.md | Estimación: horas de diseño | 14 | 3 |
| ✔ | plan.md | Estimación: horas de automatización | 27 | 6 |
| ✔ | plan.md | Estimación: horas de ejecución manual | 28 | 6 |
| ✔ | plan.md | Estimación: esfuerzo de pruebas | 82,8 | 6 |
| ✔ | plan.md | Estimación: horas de re-test | 32,4 | 6 |
| ✔ | plan.md | Estimación: total pruebas + re-test | 115,2 | 6 |
| ✔ | plan.md | Meta de I1 en «Indicadores del Capítulo I» | 14 | 3, 7 |
| ✔ | plan.md | Meta de I2 en «Indicadores del Capítulo I» | 2,9 | 3, 7 |
| ✔ | plan.md | Meta de I3 en «Indicadores del Capítulo I» | 30 | 3, 7 |
| ✔ | plan.md | Meta de I4 en «Indicadores del Capítulo I» | 90 | 3, 7 |
| ✔ | plan.md | Meta de I5 en «Indicadores del Capítulo I» | 80 | 3, 7 |
| ✔ | wbs.md | Actividades nivel 3 = actividades del PERT | 18 en WBS · 18 en Excel | 6 |
| ✔ | wbs.md | Suma de E (nivel 3) = PERT E del Excel | WBS 159,58 h · Excel 159,58 h | 6 |
| ✔ | wbs.md | Cuadre de E | 1 mención(es) = 159,58 | 6 |
| ✔ | wbs.md | E + 2σ | 1 mención(es) = 173,08 | 6 |
| ✔ | riesgos.md | E + 2σ citado | 1 mención(es) = 173,1 | 6 |
| ✔ | riesgos.md | Re-test citado | 1 mención(es) = 32,4 | 6 |
| ✔ | riesgos.md | Riesgo RD2 relacionado con «Método» | Abierto · P×I 12 | 4 |
| ✔ | riesgos.md | Riesgo RP7 relacionado con «Mano de obra» | Abierto · P×I 12 | 4 |
| ✔ | riesgos.md | Riesgo RP10 relacionado con «Mano de obra» | Abierto · P×I 9 | 4 |
| ✔ | riesgos.md | Riesgo RD5 relacionado con «Materiales / datos» | Abierto · P×I 9 | 4 |
| ✔ | riesgos.md | Riesgo RP6 relacionado con «Materiales / datos» | Abierto · P×I 12 | 4 |
| ✔ | riesgos.md | Riesgo RP4 relacionado con «Medición» | Abierto · P×I 12 | 4 |
| ✔ | riesgos.md | Riesgo RP1 relacionado con «Medio ambiente» | Abierto · P×I 16 | 4 |
| ✔ | proyecto-datos.js | Título ≤ máximo de palabras | 19/20 | 1 |
