# One-page test plan · ParaBank (web + API)

> Fuentes: `CLAUDE.md`, `propuesta-caso.md`, `Plan_Estimacion_QA.xlsx`. Lo que no consta en ellas está marcado **{PENDIENTE}** (dato por confirmar) o **SUPUESTO** (propuesta a validar por el equipo).

| Sección | Contenido |
| :---- | :---- |
| **Alcance** | **Entra:** 3 flujos críticos, en web (UI) y API: (1) Registro en banca digital, (2) Apertura / creación de cuentas, (3) Transacciones bancarias: transferencias entre cuentas del mismo banco (confirmado 03/12/2026). 3 HU · 60 casos (ver cálculo abajo). Diseño, automatización, ejecución, gestión de defectos, re-test y regresión. Perfiles de usuario: cliente nuevo y cliente registrado. **Pruebas de performance** (incluidas el 03/12/2026): medición de tiempos de respuesta de la API de los 3 flujos con **baja concurrencia**, sin pruebas de carga ni de estrés porque el ambiente es público y compartido; 12,33 h en el PERT (SUPUESTO, ver `wbs.md` 4.4). · **No entra:** otros módulos de ParaBank fuera de los 3 flujos; perfil administrador; pruebas de carga/estrés, seguridad y visual (no están estimadas en el PERT); datos reales de clientes. |
| **Riesgos** | Ver `riesgos.md` (probabilidad × impacto). Riesgo de calidad residual del Excel: ~2,4 defectos podrían escapar (ver Métricas). |
| **Enfoque** | Ver detalle abajo: niveles **API + UI** con Playwright + TypeScript, ejecución en GitHub Actions. **18 casos automatizados (30 %) / 42 manuales (70 %)** (meta conservadora corregida tras la Asesoría 1). |
| **Ambientes y datos** | Ambiente de pruebas de la propuesta: https://parabank.parasoft.com/parabank/openaccount.htm (página del flujo de apertura de cuentas, sin autorización). URL base web: https://parabank.parasoft.com/parabank/ · Documentación de la API: https://parabank.parasoft.com/parabank/api-docs/index.html (Swagger UI; responde al 03/12/2026). La ruta base de los servicios se toma del Swagger al automatizar la API (3.1.2): `/parabank/services/bank` responde 404 en su raíz · Ejecución CI: **GitHub Actions con Chromium** (runner `ubuntu-latest`, SUPUESTO) · Cuentas de prueba: **ambas modalidades**: cuentas creadas en cada ejecución (cliente nuevo) y cuentas fijas precreadas con datos sintéticos (cliente registrado; credenciales en GitHub Secrets). · Datos: **solo sintéticos**, generados por el equipo con **Faker** (`@faker-js/faker`, elección provisional, puede cambiar); sin secretos en el repositorio. |
| **Criterios** | Entrada · Salida · Suspensión: ver tabla abajo (medibles). |
| **Roles y calendario** | Reparto equitativo (detalle por actividad en `wbs.md`): **Jean Claude Ezquerra Ferruzo (JCE)** → análisis y plan, diseño de Registro y de Cuentas, automatización UI, ejecución de Registro, scripts de performance, re-test y regresión (81,33 h). **Javier Loarte Leiva (JLL)** → estrategia QE, datos de prueba, diseño de Transacciones, automatización API, ejecución de Cuentas y Transacciones, gestión de defectos, ejecución de performance, coordinación e informe (78,25 h). Aprobación del test plan: ambos integrantes, después de las correcciones del asesor. Hitos (reprogramados el 03/12/2026): E1 04/12/2026 · E2 15/12/2026 · E3 29/12/2026 · E4 06/01/2027 · Final 13/01/2027. Capacidad: 32 h/sem del equipo (16 h c/u) × 6 semanas (07/12/2026 → 15/01/2027) = 192 h ≥ E + 2σ = 173,08 h → alcanza, con 18,92 h de margen. |
| **Métricas** | 5 métricas con fórmula y decisión: ver tabla abajo. |
| **Uso de IA** | IA en la nube (Claude / Gemini) para: generación de casos, automatización de scripts, análisis de defectos y evaluación de requerimientos. Control: todo artefacto generado por IA lo revisa un integrante antes de entrar al repositorio; a la IA solo se le pasan datos sintéticos. Detalle en `politica-ia.md`. |

## Estimación base (hoja «Esfuerzo de pruebas»)

| Concepto | Cálculo | Resultado |
| :---- | :---- | :---- |
| Total de casos | 3 HU × 20 casos/HU | **60 casos** |
| Diseño (con IA + revisión) | 60 × 14 min = 840 min | 14 h |
| Automatización | 60 × 30 % = 18 casos × 90 min = 1 620 min | 27 h |
| Ejecución manual | 42 casos × 20 min × 2 ciclos = 1 680 min | 28 h |
| Subtotal | 14 + 27 + 28 | 69 h |
| Retrabajo | 69 × 20 % | 13,8 h |
| **Esfuerzo de pruebas** | 69 + 13,8 | **82,8 h** |
| Re-test de defectos (hoja «Defectos esperados») | 21,6 defectos × 1,5 h | 32,4 h |
| **Total pruebas + re-test** | 82,8 + 32,4 | **115,2 h** |
| Contraste PERT del proyecto completo | E = 159,58 h · E + 2σ = 173,1 h | incluye plan, estrategia, performance, informe y coordinación |

Decisiones del equipo sobre el contraste con el PERT (15/12/2026; detalle en `wbs.md`, observaciones 1, 4, 5 y 6):

- **Automatización:** el PERT (3.1) mantiene **65,33 h** frente a las 27 h paramétricas: además de los scripts (90 min por caso), incluye el costo fijo de framework, page objects, datos y CI. Equivale a ≈ 218 min por caso (65,33 × 60 / 18).
- **Re-test:** el PERT (4.2.2) mantiene 3 h; las 32,4 h de la hoja «Defectos esperados» son el escenario pesimista, cubierto por RP4.
- **Regresión:** 4.3.1 (12 h) no cubre sola un ciclo de 14,5 h, pero 4.1 + 4.3 = 30 h ≥ 2 ciclos × 14,5 h = 29 h.
- **Diseño:** 2.1 del WBS (18 h) incluye la evaluación de requerimientos, la revisión cruzada y el checklist; el indicador I1 mide solo el diseño de los casos (14 h).

## Enfoque: qué se automatiza y qué queda manual

Regla del Excel: se automatiza el 30 % de los casos, priorizados por **riesgo y repetición**. El reparto por flujo es SUPUESTO (6 automatizados + 14 manuales por flujo, 20 casos por HU).

| Nivel | Se automatiza (18 casos · Playwright + TS · CI) | Queda manual (42 casos · 2 ciclos) |
| :---- | :---- | :---- |
| **API** | Casos que se repiten en cada regresión y no dependen de la UI: creación de cliente / cuenta, consulta de saldo, transferencias, validaciones de respuesta y de errores (datos inválidos, saldo insuficiente). También para preparar datos de las pruebas UI. | — |
| **UI (E2E)** | Caminos felices de los 3 flujos de punta a punta: registro → login → apertura de cuenta → transacción. Validaciones negativas críticas de formularios (campos obligatorios, duplicados). Suite de **smoke** para la entrada a cada ciclo. | Casos de baja repetición o cambio frecuente, exploratorias por flujo, mensajes y usabilidad de pantallas, y la primera ejecución de casos nuevos antes de decidir automatizarlos. |
| **Otros** | — | Verificación de defectos (re-test) cuando el caso no está automatizado; revisión humana de casos generados por IA. |

Distribución exacta API vs UI dentro de los 18 automatizados: {PENDIENTE: aún no definida por el equipo (03/12/2026)}.

Meta de tiempo de regresión, escalonada (corrección de la Asesoría 1, decidida por el equipo el 15/12/2026):

- **Meta 1 · este proyecto (conservadora):** automatizar el 30 % (18 de 60). Cálculo: 42 manuales × 20 min ÷ 60 + 0,5 h de CI = 14,5 h, y 4 × 14,5 / 20 = **2,9 días** (−27,5 %).
- **Meta final (posterior al proyecto):** **≤ 1 día** (meta del equipo, 03/12/2026). Para llegar a 1 día (4 días = 20 h → 1 día = 5 h) hay que bajar a ≤ (5 − 0,5) × 60 / 20 = 13,5 → 13 casos manuales, es decir, automatizar ≥ 47 de 60 casos (78 %).

## Criterios medibles

| Tipo | Criterio | Umbral | Origen |
| :---- | :---- | :---- | :---- |
| **Entrada** | Test plan aprobado | Aprobación registrada | `riesgos.md` (hito) |
| | Casos diseñados y revisados | 60 / 60 (100 %) | Excel |
| | Ambiente disponible: smoke automatizado pasa | 100 % de la suite de smoke | SUPUESTO |
| | Datos sintéticos generados para los 3 flujos | 3 / 3 flujos con datos | propuesta |
| **Salida** | Casos ejecutados | 60 / 60 (100 %) | Excel |
| | Casos aprobados | ≥ 95 % | SUPUESTO |
| | Defectos críticos / altos abiertos | 0 | `riesgos.md` (cierre de críticos) |
| | Casos automatizados estables en CI | 18 / 18 verdes en 3 corridas seguidas | SUPUESTO |
| | DRE (eficiencia de detección) | ≥ 90 % | Excel |
| **Suspensión** | Ambiente público no disponible | > 4 h continuas en una jornada de prueba | SUPUESTO |
| | Smoke falla al inicio del ciclo | < 100 % → no se ejecuta el ciclo | SUPUESTO |
| | Defecto bloqueante en un flujo crítico | ≥ 1 → se suspende ese flujo | SUPUESTO |
| | Tasa de fallos de un ciclo | > 30 % de casos fallidos | SUPUESTO |
| | **Reanudación** | Causa corregida y smoke en 100 % | SUPUESTO |

## Métricas

| Métrica | Fórmula | Meta | Decisión asociada |
| :---- | :---- | :---- | :---- |
| Avance de ejecución | casos ejecutados / 60 × 100 | 100 % al cierre del ciclo | < plan semanal → reasignar horas o recortar casos de menor riesgo |
| Tasa de aprobación | casos aprobados / casos ejecutados × 100 | ≥ 95 % (SUPUESTO) | Por debajo → no se cumple la salida; priorizar corrección y re-test |
| Defectos encontrados vs esperados | defectos encontrados / 21,6 | ≈ 1 | Muy por debajo → sospechar de cobertura y revisar casos (Excel) |
| DRE | defectos antes de producción / defectos totales × 100 | ≥ 90 % (Excel: 21,6 de 24; escape esperado 2,4) | Por debajo → reforzar regresión automatizada |
| SPI / CPI (valor ganado) | SPI = EV / PV · CPI = EV / AC | ≥ 1 | < 1 → replanificar; con EAC > BAC recortar alcance. **BAC = E del PERT = 159,58 h** (Excel «Valor ganado» B3). PV planificado por hito (E acumulada de `wbs.md`): E1 7,00 · E2 39,67 · E3 105,00 · E4 140,50 · Final 159,58 h. PV, EV y AC del Excel (32 / 30 / 32 h) son el ejemplo de clase, no datos del proyecto {PENDIENTE: registrar EV y AC reales en cada hito} |

## Indicadores del Capítulo I (I1–I5)

Las métricas de arriba controlan el proceso; estos indicadores miden los objetivos del Capítulo I (mismas fórmulas y metas que la sección 3 y la matriz de consistencia).

| ID | Indicador | Línea base | Meta | Cálculo e instrumento | Decisión asociada |
| :---- | :---- | :---- | :---- | :---- | :---- |
| I1 | Tiempo de diseño de casos | 20 h (60 × 20 min, sin IA) | 14 h | 60 × 14 min ÷ 60 (Excel «Esfuerzo de pruebas» B5). Hoja de tiempos + checklist de revisión. Mide solo el diseño de los casos (ver «Decisiones» arriba). | > 14 h → revisar prompts y plantillas del generador de casos |
| I2 | Tiempo del ciclo de regresión | 4 días (20 h) | ≤ 2,9 días | 42 manuales × 20 min ÷ 60 + 0,5 h de CI = 14,5 h. Se mide en **horas de esfuerzo** y se convierte a días con 5 h/día de la línea base (20 h ÷ 4 días): 14,5 ÷ 5 = 2,9. Reportes de Playwright / GitHub Actions + hoja de tiempos. | > 14,5 h → automatizar primero los casos manuales de mayor repetición |
| I3 | Cobertura automatizada | 0 % | 30 % | 18 de 60 casos (Excel B6). Reporte de Playwright. | Menos de 18 estables en CI → priorizar por riesgo y repetición |
| I4 | Eficiencia de detección (DRE) | sin dato | ≥ 90 % | Defectos antes de producción / defectos totales × 100 (esperado 21,6 de 24). Registro de defectos. | < 90 % → reforzar regresión automatizada |
| I5 | Casos de IA aceptados en revisión | sin dato | ≥ 80 % | Casos aceptados / casos generados por IA × 100 (SUPUESTO, `politica-ia.md`). Checklist de revisión. | < 80 % → revisar prompts (alerta temprana de RP9) |
