# Contexto del proyecto final (lo lee Claude en cada sesión)

## Caso

- Sistema bajo prueba: **ParaBank** (banco demo de Parasoft) · tipo **web + API** · ambiente de pruebas público: https://parabank.parasoft.com/parabank/ (sin autorización requerida)
  - Usuarios: **cliente nuevo** y **cliente registrado** (confirmado por el equipo el 03/12/2026; administrador queda fuera)
- Problema de calidad: la ejecución de casos de prueba es **100 % manual** y la **regresión toma 4 días**; no existe automatización ni se usa IA en el proceso.
- Valor esperado: reducir el tiempo de diseño, generación y ejecución de casos de prueba.
- Flujos críticos (3):
  1. Registro en canales digitales (registro de cliente en banca digital)
  2. Apertura / creación de cuentas
  3. Transacciones bancarias: **transferencias entre cuentas del mismo banco** (confirmado por el equipo el 03/12/2026; pagos de facturas y préstamos quedan fuera)
- Agente IA previsto: generador de casos · automatizador de casos · analizador de defectos · evaluador de requerimientos. IA en la nube (Claude/Gemini).
- Modalidad: **grupo de 2** · Integrantes: Jean Claude Ezquerra Ferruzo, Javier Loarte Leiva

## Restricciones

- Horas por semana: **32 h del equipo completo** (16 h c/u; confirmado por el equipo el 03/12/2026; fuente: `docs/asesoria1/caso/Plan_Estimacion_QA.xlsx`, hoja «PERT proyecto», B31)
- Ventana de planificación: **6 semanas, del 07/12/2026 al 15/01/2027** = 30 días laborables (Excel B32 = 6; decidido por el equipo el 03/12/2026, en lugar de recortar alcance). Empieza después de E1 (04/12).
- Estimación vigente (hoja «PERT proyecto», con performance incluida el 03/12/2026):
  - Total esperado PERT E = 159,58 h · σ = √Σσ² = 6,75 h · E + 2σ = 173,08 h
  - Capacidad: 32 h × 6 sem = 192 h → **alcanza** (192 ≥ 173,08), margen 18,92 h frente a E + 2σ
- Costo por hora del equipo: **S/ 45** (acuerdo del equipo, 03/12/2026; puede cambiar → se edita solo en `docs/asesoria1/caso/proyecto-datos.js`)
- Hitos (reprogramados el 03/12/2026 según el cronograma de `docs/asesoria1/caso/wbs.md`): E1 04/12/2026 · E2 15/12/2026 · E3 29/12/2026 · E4 06/01/2027 · Final 13/01/2027 (antes: E1 23/11 · E2 04/12 · E3 18/12 · E4 22/01 · Final 13/02)
- Responsables: reparto equitativo por actividad en `wbs.md` (JCE 81,33 h · JLL 78,25 h); el dueño de cada riesgo es el responsable de la actividad ligada.
- Stack: Playwright + TypeScript con Cucumber (playwright-bdd), reporte Allure, Jira Cloud; performance con k6; móvil a futuro con Appium + Cucumber + TestNG; GitHub Actions a futuro (detalle en «Decisiones del equipo (17/12/2026)»)
- Datos: solo sintéticos o anonimizados (el equipo genera datos sintéticos). Nunca datos reales de clientes ni secretos.

## Decisiones del equipo (15/12/2026, retroalimentación de la Asesoría 1)

- Metas conservadoras (observación C1): automatizar el **30 % de los casos** (18/60, Excel B6) y bajar el diseño **30 %** (14 min por caso, Excel B5). Regresión: meta 1 ≤ 2,9 días (−27,5 %); **meta final escalonada ≤ 1 día**, posterior al proyecto y sin plazo. El diseño no tiene meta final.
- PERT sin cambios: automatización **65,33 h** (incluye el costo fijo de framework, page objects y CI) y re-test **3 h** (las 32,4 h de «Defectos esperados» son el escenario pesimista, RP4). La regresión de 14,5 h por ciclo se cubre con 4.1 + 4.3 = 30 h.
- Feriados: no se consideran (se trabajan como días laborables); la ventana de capacidad no cambia.
- Realidad problemática (observación C2): bloques de impactos y barreras de la IA en Latinoamérica y Perú (10 datos). Tricentis Perú queda fuera (solo notas de prensa).
- El Capítulo I y sus correcciones viven en `docs/asesoria1/`: se regenera `asesoria1.md` (la versión entregada el 04/12 está en el commit 57bec03) y el «antes» de la tabla de correcciones sale de `docs/asesoria1/revision/excel-asesoria1-E1.json`. La portada (PDF y presentación) se mantiene como la entrega original.

## Decisiones del equipo (17/12/2026, framework de agentes de QA)

- Se adopta el framework **AGENTQE** (material del curso, rama `Skills-AGENTQE`, commit `f691c8b`) en `ai-testing-framework/`, reescrito para usarse **desde la raíz** del repo y en Windows y Mac (lanzador `node ai-testing-framework/aiqe.mjs <herramienta>`).
- Web y API: `ai-testing-framework/web/` con Playwright 1.66 + playwright-bdd 9 (Gherkin y expresiones de Cucumber, ejecutado por el runner de Playwright) + TypeScript 7. La suite de `replica-web/e2e/` es solo una prueba de concepto: no se usa; ambas conviven.
- Móvil: `ai-testing-framework/movil/` (Appium java-client 11.1.0 + Cucumber-JVM 7.34.9 + TestNG 7.12.0, Java 17+). **Esqueleto sin app** por ahora. Cucumber queda en 7.34.9 porque en 8.x la integración con TestNG está deprecada.
- Reporte: **Allure Report 3**, unificado para web y móvil (`ai-testing-framework/reportes/`).
- Jira **Cloud** (ya existe el proyecto): se mantienen ambas publicaciones; **Plan de Pruebas en Jira activo** y **Xray en pausa** (conexión mantenida). Credenciales solo en `ai-testing-framework/.env` (no versionado).
- HU: en Jira desde el 17/12/2026 (proyecto APQ), con título «Parabank: HU-XX · Texto»: HU-01 = APQ-11, HU-02 = APQ-299, HU-03 = APQ-300, HU-04 = APQ-301. El ID del framework es siempre HU-XX; la clave de Jira se resuelve por el título (`jira_hu`). Jira es la única fuente de las HU (la carpeta `hu/` se retiró el 17/12/2026). IDs de casos: `TC-HUxx-CAyy-nn`.
- Copilot se mantiene: la configuración se genera para Claude Code y Copilot.
- Evidencia en Allure (web y móvil): captura por cada acción (clic, escritura, navegación), por paso y video de cada prueba (variables `EVIDENCIA` y `VIDEO`).
- Performance: `ai-testing-framework/performance/` con **k6 v2.4.0** (TypeScript), reporte con el **dashboard de k6 + Allure** (sin Grafana). Por ahora solo infraestructura: `config/`, `lib/` y `escenarios/` los genera la skill `performance-k6` cuando las HU estén refinadas (especificación en `ai-testing-framework/context/performance.md`). Umbrales y perfiles son **SUPUESTO a validar** (no hay objetivos definidos). Carga, estrés, picos y resistencia solo contra la réplica local; en el sitio público solo smoke y sin registro.
- GitHub Actions: a futuro (`.github/workflows/`, aún no creado). El PERT no se ajusta por ahora.

## Mapa del repositorio

- `docs/asesoria1/` Capítulo I y sus correcciones · `docs/asesoria2/` Asesoría 2 (en curso desde el 15/12/2026: Capítulo II, marco teórico) · `replica-web/` réplica local de ParaBank (web `:8080`, API `:3000`) · HU-01 a HU-04 en Jira (APQ) · `ai-testing-framework/` agentes de QA y automatización.
- Generados por `node ai-testing-framework/aiqe.mjs sync_agents` (no editar a mano): `.claude/skills/`, `.claude/agents/`, `.github/` (salvo `workflows/`), `.mcp.json`, `.vscode/mcp.json` y `ai-testing-framework/CLAUDE.framework.md`.

## Cómo quiero que trabajes

- Escribe en español, en Markdown, en la carpeta docs/ (una subcarpeta por asesoría: `docs/asesoria1/`, `docs/asesoria2/`, ...). Lo del framework de agentes y la automatización va en `ai-testing-framework/` (sus reglas, abajo).
- Muestra los cálculos. No inventes cifras: si te falta un dato, pregúntalo o márcalo como SUPUESTO.
- Antes de crear o cambiar un archivo, dime qué vas a hacer.
- Orden de cada asesoría: `caso/` (fuentes: Excel, `.md` y `proyecto-datos.js`) → `scripts/principal/` (lo que se ejecuta) → `scripts/secundario/` (librerías y `generados/`) → `entregables/` (para el asesor) y `revision/` (interno).
- Entregables con cifras (`docs/asesoria1/entregables/asesoria1.md` y `presentacion.html`) se generan desde `docs/asesoria1/caso/`. No editar el `.md` a mano: corregir la fuente y correr `node docs/asesoria1/scripts/principal/actualizar.js`; revisar `docs/asesoria1/revision/revision.generado.md` (cambios detectados y controles de consistencia).
- Lo que se muestra al asesor (`.md` y presentación) no lleva material interno: ni alternativas descartadas, ni rutas de archivos, ni instrucciones de actualización.
- Asesoría 2 (`docs/asesoria2/`): reservada **solo para contenido nuevo** (Capítulo II y avance de la solución); el equipo la inició el 15/12/2026. Las correcciones al Capítulo I se hacen en `docs/asesoria1/` (ver «Decisiones»); no se copian fuentes ni librerías a `docs/asesoria2/` (si hace falta, se leen desde `docs/asesoria1/`).
- `README.md` de la raíz: índice trazable del repo (qué hay, estado, pendientes). Actualízalo cuando cambie una carpeta o un hito.

## Framework de agentes de QA

La guía del framework (flujo de skills, compuertas y reglas) se genera desde `ai-testing-framework/` y se importa aquí; las reglas de este archivo tienen prioridad.

@ai-testing-framework/CLAUDE.framework.md
