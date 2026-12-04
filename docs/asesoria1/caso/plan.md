# One-page test plan · ParaBank (web + API)

> Fuentes: `CLAUDE.md`, `propuesta-caso.md`, `Plan_Estimacion_QA.xlsx`. Lo que no consta en ellas está marcado **{PENDIENTE}** (dato por confirmar) o **SUPUESTO** (propuesta a validar por el equipo).

| Sección | Contenido |
| :---- | :---- |
| **Alcance** | **Entra:** 3 flujos críticos, en web (UI) y API: (1) Registro en banca digital, (2) Apertura / creación de cuentas, (3) Transacciones bancarias: transferencias entre cuentas del mismo banco (confirmado 03/12/2026). 3 HU · 60 casos (ver cálculo abajo). Diseño, automatización, ejecución, gestión de defectos, re-test y regresión. Perfiles de usuario: cliente nuevo y cliente registrado. **Pruebas de performance** (incluidas el 03/12/2026): medición de tiempos de respuesta de la API de los 3 flujos con **baja concurrencia**, sin pruebas de carga ni de estrés porque el ambiente es público y compartido; 12,33 h en el PERT (SUPUESTO, ver `wbs.md` 4.4). · **No entra:** otros módulos de ParaBank fuera de los 3 flujos; perfil administrador; pruebas de carga/estrés, seguridad y visual (no están estimadas en el PERT); datos reales de clientes. |
| **Riesgos** | Ver `riesgos.md` (probabilidad × impacto). Riesgo de calidad residual del Excel: ~2,4 defectos podrían escapar (ver Métricas). |
| **Enfoque** | Ver detalle abajo: niveles **API + UI** con Playwright + TypeScript, ejecución en GitHub Actions. **30 casos automatizados (50 %) / 30 manuales (50 %)**. |
| **Ambientes y datos** | Ambiente de pruebas de la propuesta: https://parabank.parasoft.com/parabank/openaccount.htm (página del flujo de apertura de cuentas, sin autorización). URL base web: https://parabank.parasoft.com/parabank/ · Documentación de la API: https://parabank.parasoft.com/parabank/api-docs/index.html (Swagger UI; responde al 03/12/2026). La ruta base de los servicios se toma del Swagger al automatizar la API (3.1.2): `/parabank/services/bank` responde 404 en su raíz · Ejecución CI: **GitHub Actions con Chromium** (runner `ubuntu-latest`, SUPUESTO) · Cuentas de prueba: **ambas modalidades**: cuentas creadas en cada ejecución (cliente nuevo) y cuentas fijas precreadas con datos sintéticos (cliente registrado; credenciales en GitHub Secrets). · Datos: **solo sintéticos**, generados por el equipo con **Faker** (`@faker-js/faker`, elección provisional, puede cambiar); sin secretos en el repositorio. |
| **Criterios** | Entrada · Salida · Suspensión: ver tabla abajo (medibles). |
| **Roles y calendario** | Reparto equitativo (detalle por actividad en `wbs.md`): **Jean Claude Ezquerra Ferruzo (JCE)** → análisis y plan, diseño de Registro y de Cuentas, automatización UI, ejecución de Registro, scripts de performance, re-test y regresión (81,33 h). **Javier Loarte Leiva (JLL)** → estrategia QE, datos de prueba, diseño de Transacciones, automatización API, ejecución de Cuentas y Transacciones, gestión de defectos, ejecución de performance, coordinación e informe (78,25 h). Aprobación del test plan: ambos integrantes, después de las correcciones del asesor. Hitos (reprogramados el 03/12/2026): E1 04/12/2026 · E2 15/12/2026 · E3 29/12/2026 · E4 06/01/2027 · Final 13/01/2027. Capacidad: 32 h/sem del equipo (16 h c/u) × 6 semanas (07/12/2026 → 15/01/2027) = 192 h ≥ E + 2σ = 173,08 h → alcanza, con 18,92 h de margen. |
| **Métricas** | 5 métricas con fórmula y decisión: ver tabla abajo. |
| **Uso de IA** | IA en la nube (Claude / Gemini) para: generación de casos, automatización de scripts, análisis de defectos y evaluación de requerimientos. Control: todo artefacto generado por IA lo revisa un integrante antes de entrar al repositorio; a la IA solo se le pasan datos sintéticos. Detalle en `politica-ia.md`. |

## Estimación base (hoja «Esfuerzo de pruebas»)

| Concepto | Cálculo | Resultado |
| :---- | :---- | :---- |
| Total de casos | 3 HU × 20 casos/HU | **60 casos** |
| Diseño (con IA + revisión) | 60 × 10 min = 600 min | 10 h |
| Automatización | 60 × 50 % = 30 casos × 90 min = 2 700 min | 45 h |
| Ejecución manual | 30 casos × 20 min × 2 ciclos = 1 200 min | 20 h |
| Subtotal | 10 + 45 + 20 | 75 h |
| Retrabajo | 75 × 20 % | 15 h |
| **Esfuerzo de pruebas** | 75 + 15 | **90 h** |
| Re-test de defectos (hoja «Defectos esperados») | 21,6 defectos × 1,5 h | 32,4 h |
| **Total pruebas + re-test** | 90 + 32,4 | **122,4 h** |
| Contraste PERT del proyecto completo | E = 159,58 h · E + 2σ = 173,1 h | incluye plan, estrategia, performance, informe y coordinación |

## Enfoque: qué se automatiza y qué queda manual

Regla del Excel: se automatiza el 50 % de los casos, priorizados por **riesgo y repetición**. El reparto por flujo es SUPUESTO (10 + 10 por flujo, 20 casos por HU).

| Nivel | Se automatiza (30 casos · Playwright + TS · CI) | Queda manual (30 casos · 2 ciclos) |
| :---- | :---- | :---- |
| **API** | Casos que se repiten en cada regresión y no dependen de la UI: creación de cliente / cuenta, consulta de saldo, transferencias, validaciones de respuesta y de errores (datos inválidos, saldo insuficiente). También para preparar datos de las pruebas UI. | — |
| **UI (E2E)** | Caminos felices de los 3 flujos de punta a punta: registro → login → apertura de cuenta → transacción. Validaciones negativas críticas de formularios (campos obligatorios, duplicados). Suite de **smoke** para la entrada a cada ciclo. | Casos de baja repetición o cambio frecuente, exploratorias por flujo, mensajes y usabilidad de pantallas, y la primera ejecución de casos nuevos antes de decidir automatizarlos. |
| **Otros** | — | Verificación de defectos (re-test) cuando el caso no está automatizado; revisión humana de casos generados por IA. |

Distribución exacta API vs UI dentro de los 30 automatizados: {PENDIENTE: aún no definida por el equipo (03/12/2026)}.

Meta de tiempo de regresión: **≤ 1 día** (hoy 4 días; meta del equipo, 03/12/2026). Con los parámetros actuales del Excel (50 % automatizado) el cálculo da 2,1 días: 30 manuales × 20 min ÷ 60 + 0,5 h de CI = 10,5 h, y 4 × 10,5 / 20 = 2,1. Para llegar a 1 día (4 días = 20 h → 1 día = 5 h) hay que bajar a ≤ (5 − 0,5) × 60 / 20 = 13,5 → 13 casos manuales, es decir, automatizar ≥ 47 de 60 casos (78 %). {PENDIENTE: subir el % de automatización del Excel (B6) o mantener 2,1 días como meta calculada}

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
| | Casos automatizados estables en CI | 30 / 30 verdes en 3 corridas seguidas | SUPUESTO |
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
