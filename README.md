# Proyecto final · ParaBank (web + API)

QA asistido por IA para 3 flujos críticos de la banca digital de ParaBank: registro de cliente, apertura / creación de cuentas y transferencias entre cuentas del mismo banco. Problema: la ejecución es 100 % manual y la regresión toma 4 días. Equipo: Jean Claude Ezquerra Ferruzo y Javier Loarte Leiva. Contexto completo y decisiones: [CLAUDE.md](CLAUDE.md).

## Mapa del repositorio

| Carpeta | Qué es | Estado (17/12/2026) | Cómo se usa |
| :-- | :-- | :-- | :-- |
| [docs/asesoria1/](docs/asesoria1/) | Capítulo I (problema, objetivos, plan, PERT, riesgos, WBS) y sus correcciones | Entregado el 04/12 (commit `57bec03`); actualizado el 15/12 con la retroalimentación (`7f33c21`) | Fuentes en `caso/` → `npm run actualizar` (y `npm run pdf`) en `docs/asesoria1/` |
| [docs/asesoria2/](docs/asesoria2/) | Asesoría 2: Capítulo II (marco teórico: antecedentes, bases teóricas, términos) y avance de la solución | En curso desde el 15/12 (`048cf09`, `7d133bc`, `76c4433`); guía de lo que se presenta en [Asesoria2.md](docs/asesoria2/Asesoria2.md) | Fuente `caso/marco-teorico-datos.js` → `npm run actualizar` / `npm run pdf` en `docs/asesoria2/` |
| [replica-web/](replica-web/) | Réplica local de ParaBank (Register, Open New Account, Transfer Funds): web `:8080`, API REST `:3000` con OpenAPI, capa de dificultad de UI (niveles 0–3) | Integrada el 15/12 (`b584308`) y corregida el 16/12 (`212c48c`). Su carpeta `e2e/` es solo una prueba de concepto | `cd replica-web && npm install && npm run dev` → <http://localhost:8080/parabank/index.htm> ([README](replica-web/README.md)) |
| Jira Cloud (proyecto APQ) | Historias de usuario de los flujos críticos: HU-01 Registro (APQ-11), HU-02 Sesión (APQ-299), HU-03 Apertura de cuenta (APQ-300), HU-04 Transferencia (APQ-301), con título «Parabank: HU-XX · …» | En Jira desde el 17/12 (borrador para refinamiento). **Única fuente de las HU**: la carpeta `hu/` se retiró el 17/12 (sus convenciones y la Definition of Ready pasaron a `ai-testing-framework/context/hu-quality-criteria.md`) | `node ai-testing-framework/aiqe.mjs jira_hu listar` (mapa) · `fetch_hu HU-XX` (trae la HU) |
| [ai-testing-framework/](ai-testing-framework/) | Agentes de IA para QA (base AGENTQE): análisis de HU, spec, estrategia, casos, automatización web/API/móvil, performance (k6), reporte y publicación en Jira | Implementado el 17/12 (ver abajo) | Desde la raíz: `node ai-testing-framework/aiqe.mjs …` ([README](ai-testing-framework/README.md)) |

Archivos generados en la raíz por el framework (no editar a mano; se regeneran con `node ai-testing-framework/aiqe.mjs sync_agents`): `.claude/skills/`, `.claude/agents/`, `.github/copilot-instructions.md`, `.github/agents/`, `.github/prompts/`, `.github/instructions/`, `.mcp.json` y `.vscode/mcp.json`. La carpeta `.github/workflows/` (GitHub Actions, a futuro) no la toca.

## ai-testing-framework (17/12/2026)

| Parte | Stack | Estado |
| :-- | :-- | :-- |
| Agentes: 15 skills + 3 subagentes (Claude Code y GitHub Copilot) | Markdown; herramientas en Python con lanzador `aiqe.mjs` (Windows y Mac) | Listo; 23 pruebas de las herramientas en verde |
| Web y API | Playwright 1.66 + playwright-bdd 9 (Gherkin de Cucumber) + TypeScript 7 + Page Objects | Listo; verificación contra el sitio público en verde. Sin casos de HU automatizados aún |
| Móvil | Appium java-client 11.1 + Cucumber-JVM 7.34.9 + TestNG 7.12 (Java 17+, Maven) | Esqueleto: compila y ejecuta, sin app |
| Performance | k6 v2.4.0 (TypeScript) por flujo/HU; dashboard de k6 + Allure | Infraestructura lista; los escenarios los genera la skill `performance-k6` tras refinar las HU (especificación validada el 17/12 con un smoke en verde). Umbrales y perfiles: SUPUESTO a validar. Carga solo contra la réplica |
| Reporte | Allure Report 3: unifica web, móvil y performance; captura por cada acción, por paso y video de cada prueba. Se abre servido (`npm run ver`) o como HTML único compartible (`npm run generar:archivo`) | Listo |
| Jira Cloud | Plan de Pruebas con subtareas (estrategia, casos, Resultado) | Activo; conexión verificada el 17/12 (solo lectura). Pendientes: `JIRA_PROJECT` y `JIRA_RESULTADO_FIELD`; ajustar `JIRA_STATUS_INACTIVO` a «En Espera» |
| Xray Cloud | Publicación de casos (Manual / Gherkin) | En pausa (conexión mantenida) |

Relación con los agentes previstos en el caso: evaluador de requerimientos = `analizar-hu` + `spec-reviewer`; generador de casos = `disenar-casos` + `refinar-casos`; automatizador = `automatizar-casos` (web, API, móvil); analizador de defectos = `qa-healer` (separa scripts rotos de defectos reales).

### Trazabilidad

```
Jira APQ «Parabank: HU-xx · …» ─fetch_hu HU-xx─► ai-testing-framework/backlog/HU-xx ─► history/ (análisis, preguntas, aprobaciones)
   └─► specs/HU-xx (REQ) ─► testcases/HU-xx/cases.json (TC-HUxx-CAyy-nn)
         ├─► web/ y movil/ (escenarios con tags @HU-xx @TC-… @<flujo>; mapa en web/flujos.md)
         └─► performance/ (escenario por flujo; tags k6 {flujo, hu}; un umbral por HU)
               └─► Allure (reportes/) y campo Resultado del Plan de Pruebas en Jira
```

## Pendientes

| Tema | Pendiente | Dueño |
| :-- | :-- | :-- |
| Jira Cloud | En `ai-testing-framework/.env`: definir `JIRA_PROJECT` (será APQ) y `JIRA_RESULTADO_FIELD` cuando se tengan, y cambiar `JIRA_STATUS_INACTIVO` a «En Espera»; luego `node ai-testing-framework/aiqe.mjs verificar_jira`. En los tickets: corregir «Flujo crítico» (el `1.` se volvió `#`) y alinear Prioridad (Medium en el campo, «Alta» en la descripción) | Equipo |
| Performance | Generar los escenarios con la skill `performance-k6` cuando las HU estén refinadas; validar umbrales y perfiles (SUPUESTO); instalar k6 ≥ 2.4.0 (local: 1.7.1) | Equipo |
| HU | Refinar HU-01 a HU-04 en Jira (Definition of Ready en `ai-testing-framework/context/hu-quality-criteria.md`) | Equipo |
| Automatización | Recorrer el flujo de agentes por HU y automatizar los casos aceptados (meta: 30 % de los casos, 18/60) | Equipo |
| Móvil | Conseguir la app (.apk / .app); actualizar Node a la última 24 LTS para Appium 4 | Equipo |
| CI | Workflows de GitHub Actions en `.github/workflows/` | A futuro |
| Dudas de la Asesoría 1 (03/12) | Resueltas el 15/12 (ver [CLAUDE.md](CLAUDE.md), «Decisiones»): meta de regresión y feriados. Siguen abiertas: reparto de los casos automatizados entre API y UI; PV, EV y AC reales del valor ganado; origen de valores del Excel («Defectos esperados» y diferencias entre «Esfuerzo de pruebas» y el PERT); experiencia del equipo en Playwright + TypeScript y GitHub Actions (riesgo RP10) | Equipo |

## Si cambia algo

- **Capítulo I** (corrección del asesor): corrige la fuente en `docs/asesoria1/caso/` y ejecuta `npm run actualizar` en `docs/asesoria1/`; revisa `docs/asesoria1/revision/revision.generado.md` y recarga la presentación.
- **Asesoría 2**: corrige `docs/asesoria2/caso/marco-teorico-datos.js` y ejecuta `npm run actualizar` en `docs/asesoria2/`.
- **Una HU**: edítala en Jira y vuelve a traerla (`node ai-testing-framework/aiqe.mjs fetch_hu HU-xx`); el historial detecta el cambio y las aprobaciones ligadas caducan.
- **Un agente o una regla del framework**: edita `ai-testing-framework/skills/`, `agents/` o `context/` y ejecuta `node ai-testing-framework/aiqe.mjs sync_agents`.
