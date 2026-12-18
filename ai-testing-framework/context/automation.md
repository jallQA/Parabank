---
load: manual
---

# Framework de automatización (web y API)

- **Ruta**: `ai-testing-framework/web/` (único framework web/API del proyecto). Móvil: `ai-testing-framework/movil/` (ver `ai-testing-framework/context/automation-movil.md`). La suite de `replica-web/e2e/` es solo una prueba de concepto de la réplica: **no** se usa ni se modifica.
- **Comandos**: todos desde la raíz con `npm --prefix ai-testing-framework/web run <script>`, o dentro de `ai-testing-framework/web/` con `npm run <script>` / `npx …`. Funcionan igual en Windows, Mac y Linux (no usar `HU=… npm …`, que solo sirve en bash).
- **Dependencias** (una vez): `npm --prefix ai-testing-framework/web install` y `npx --prefix ai-testing-framework/web playwright install chromium`.
- **Variables de entorno**: plantilla `ai-testing-framework/web/.env.example`; el QA crea `.env.dev` (réplica local, `http://localhost:8080/parabank`) y/o `.env.qa` (sitio público `https://parabank.parasoft.com/parabank`). No se versionan. Ambiente con `--env qa` (por defecto `dev`).
- **Stack**: Playwright `@playwright/test` 1.66 + `playwright-bdd` 9 (Gherkin y expresiones de Cucumber → `.features-gen/`), TypeScript 7, POM, reporte **Allure** (`allure-playwright`, resultados en `ai-testing-framework/reportes/allure-results/web/`).
- **Organización: por flujos de negocio, no por HU.** Un flujo se reutiliza entre HU; la HU se traza con tags. Flujos de ParaBank: `registro` (HU-01), `autenticacion` (HU-02), `cuentas` (HU-03, apertura), `transferencias` (HU-04).
  | Capa | Carpeta (en `ai-testing-framework/web/`) | Se organiza por |
  |---|---|---|
  | Features | `tests/features/<flujo>/*.feature` | Funcionalidad/flujo; escenarios de varias HU conviven |
  | Steps | `tests/steps/<flujo>.steps.ts` | Flujo; `import { Given, When, Then } from '../fixtures/fixture'`; solo orquestan |
  | Flows | `tests/flows/<flujo>.flow.ts` (extienden `BaseFlow`) | Acción de negocio que combina varias páginas; sin localizadores |
  | Pages | `tests/pages/<pantalla>.page.ts` (extienden `BasePage`); compartidas en `pages/common/` | Pantalla/componente |
  | API | `tests/api/clients/<recurso>.client.ts` (extienden `BaseClient`), `tests/api/types/` | Recurso |
  | Fixtures | `tests/fixtures/fixture.ts` | Registro de pages, flows y clientes (secciones) |
  | Soporte | `tests/support/` | `environment.ts`, evidencia por paso (`not @api`) |
  | Mapa | `ai-testing-framework/web/flujos.md` | Flujo → feature → flow/steps → pages/clientes → HU |
- **MCP de Playwright**: servidor `playwright-test` declarado en `.mcp.json` (Claude Code) y `.vscode/mcp.json` (Copilot), ambos en la raíz y generados por `sync_agents`. Se ejecuta con `node ai-testing-framework/web/node_modules/@playwright/test/cli.js run-test-mcp-server -c ai-testing-framework/web/playwright.config.ts`. Sirve para explorar la app y obtener localizadores reales (`automatizar-casos`) y para depurar/autocorregir (`qa-healer`).
- **Ejecución** (en `ai-testing-framework/web/`):
  ```
  npm test                                  todo
  npm run test:hu -- HU-04                  una HU (@HU-04)
  npm run test:flujo -- transferencias      un flujo
  npm run test:tags -- "@HU-04 and @smoke"  expresión libre
  npm run test:web | test:api | test:smoke | test:regresion | test:framework
  npm run test:hu -- HU-04 --env qa --headed
  npm run verificar                         tsc --noEmit + bddgen (sin ejecutar)
  npm run reporte                           reporte Allure unificado (web + móvil)
  ```
- `.features-gen/` lo genera `bddgen`: no se edita ni se versiona; el código fuente está en `tests/`.
- **Evidencia en Allure** (web y móvil, mismas variables):
  - Cada **acción** (navegar, clic, escribir, seleccionar, marcar) es un sub-paso del paso Gherkin con su **captura**; además hay una captura del estado al final de cada paso y el **video** de la prueba (`.webm` en web, `.mp4` en móvil).
  - Por eso los Page Objects **no** llaman `locator.click()/fill()/selectOption()` directo: usan los helpers de `BasePage` (`ir`, `clic`, `escribir`, `seleccionar`, `marcar`); en móvil, `tocar`/`escribir` de `BaseScreen`. Las contraseñas se escriben con `{ sensible: true }` para que no aparezcan en el nombre del paso.
  - Variables: `EVIDENCIA` = `acciones` (por defecto) | `pasos` | `fallos`; `VIDEO` = `on` (por defecto) | `retain-on-failure` | `on-first-retry` (solo web) | `off`; `ALLURE_DETALLE=1` muestra los pasos internos de Playwright. En CI conviene `VIDEO=retain-on-failure` para no inflar el reporte.
  - Ver el reporte: `npm --prefix ai-testing-framework/reportes run ver` (generado y servido). Para compartir o abrir con doble clic: `run generar:archivo` → `reportes/allure-report-archivo/index.html` (todo incrustado). Nunca indiques abrir `allure-report/index.html` con doble clic: Allure 3 carga datos y adjuntos con `fetch`, que el navegador bloquea en `file://`.
- **Resultados para Jira**: cada ejecución deja `ai-testing-framework/web/reports/cucumber.json` (por escenario y tags `@TC-…`). El resultado se registra en el Plan de Pruebas de Jira con `node ai-testing-framework/aiqe.mjs testplan result <ID> <caso> exitoso|fallido` (simulación; `--apply` con confirmación). Xray está en pausa.
- **Nunca** leas, imprimas ni edites `.env*` del framework: si falta una variable, pídesela al QA indicando el nombre.

## Integración y ramas (git) — estándar de configuración
Lo aplica la skill `integrar-automatizacion` tras confirmar la automatización; la revisión independiente del PR y la integración las hace el subagente **`automation-integrator`** (`ai-testing-framework/agents/automation-integrator.md`). Las ramas y el PR son de **este** repositorio.
- **Nunca se integra en `main`.** `main` representa **PROD**: solo se promueve a `main` con **aprobación humana explícita del pase a PROD**.
- **Rama de integración**: `qa/automation` (o `develop` si el equipo ya la usa). Acumula las automatizaciones ya revisadas a la espera del pase a PROD; se crea desde `main` si no existe.
- **Rama de trabajo por entrega**: `automation/<ID>` (p. ej. `automation/HU-04`), creada **desde la rama de integración**. Allí viven los cambios de `automatizar-casos`/`qa-healer` de esa ronda.
- **PR**: de `automation/<ID>` → **rama de integración** (nunca a `main`). Título `test(automation): <ID> <resumen>`; el cuerpo lista casos automatizados (TC), flujos tocados, verificaciones (`tsc`, `bddgen`, `mvn test-compile` si hay móvil, ejecución) con su resultado y la trazabilidad a la HU.
- **Commits**: Conventional Commits en español (`test(automation): …`); solo archivos de `ai-testing-framework/web/` y `ai-testing-framework/movil/` (nunca `.env*`, `movil.properties`, `node_modules/`, `.features-gen/`, `target/` ni apps). Terminan con la línea de atribución configurada para el repositorio.
- **Simulación por defecto**: primero se muestra el plan (ramas, archivos, PR) y solo se crea/commitea/mergea con **confirmación explícita del QA**. El merge a la rama de integración puede hacerlo el QA o el agente (con confirmación); el merge a `main`/PROD **nunca** lo hace el agente.
- **CI (futuro)**: GitHub Actions en `.github/workflows/` de la raíz (aún no creado). `sync_agents` no toca esa carpeta.

### Datos de configuración del repositorio (17/12/2026)
| Dato | Valor |
|---|---|
| Repositorio | GitHub `jallQA/Parabank`, remoto `origin` |
| PROD | `main`. Nunca es destino de commits, merges ni PR del agente |
| Rama de integración | `qa/automation`. **Aún no existe**: se crea desde `main` en la primera integración (HU-01) |
| Rama de trabajo | `automation/<ID>` desde `qa/automation`: `automation/HU-01`, `automation/HU-02`, `automation/HU-03`, `automation/HU-04` |
| PR | `automation/<ID>` → `qa/automation`; título `test(automation): <ID> <resumen>` |
| Apertura del PR | La CLI `gh` no está instalada en el equipo de trabajo: tras el `push`, el PR se abre en `https://github.com/jallQA/Parabank/compare/qa/automation...automation/<ID>?expand=1`. Si se instala `gh`: `gh pr create --base qa/automation --head automation/<ID>` |
| Revisión del PR | Subagente `automation-integrator`, con el veredicto APPROVED / CHANGES_REQUESTED y los criterios C-1 a C-9 |
| Merge a `qa/automation` | Lo hace el QA, o el agente con confirmación explícita y aparte |
| Pase a PROD (`qa/automation` → `main`) | Solo con aprobación humana explícita; el agente nunca lo ejecuta. Aprueba: **Javier Loarte Leiva o Jean Claude Ezquerra Ferruzo** (cualquiera de los dos; decisión del equipo del 18/12/2026). El merge a `main` lo hace quien aprueba, por PR |
| Registro | `ai-testing-framework/testcases/<ID>/integration.md`, con el estado «en integración — pendiente aprobación del pase a PROD» |
| Protección de ramas en GitHub | Pendiente: proteger `main` y `qa/automation` (merge solo por PR) cuando el equipo lo decida |

## Convenciones comunes (web, API y móvil)
- Tags: en la línea de la característica `@<flujo> @web`, `@<flujo> @api` o `@<flujo> @movil` (se heredan); en cada escenario `@<HU>` (p. ej. `@HU-04`), `@TC-HUxx-CAyy-nn` (p. ej. `@TC-HU04-CA02-01`) y `@smoke` / `@regresion` según `automation.md`.
- Archivos web: `features/<flujo>/<funcionalidad>.feature`; API: `features/<flujo>/<funcionalidad>.api.feature`.
- Gherkin en español (`# language: es`: `Característica`, `Escenario`, `Dado/Cuando/Entonces`), como los CA de las HU. Los textos que muestra ParaBank se escriben **tal cual en pantalla (en inglés)** y entre comillas.
- Niveles: QA automatiza solo **API**, **UI/E2E web** y **UI móvil** (no Unit).
- **Reutiliza antes de crear**: consulta `ai-testing-framework/web/flujos.md` y busca (grep) pages, flows y steps existentes; si el flujo existe, agrega los escenarios de la nueva HU a su feature (con sus tags) en lugar de crear otro.
- Un cambio en una pantalla se corrige una sola vez en su Page Object (o Screen Object en móvil).
- Un escenario = un caso `TC-…`; el nombre del escenario es el `title` del caso; `given/when/then` del caso se traducen a pasos reutilizables.
- Data desde `cases.json` (`data`): en `Ejemplos` o tablas; **solo datos sintéticos**, nunca datos reales de clientes. Antes de ejecutar contra la réplica, restaurar la data semilla (botón **Reset DB** de Admin o `npm run db:reset` en `replica-web/`).
