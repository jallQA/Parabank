# Automatización web y API (ParaBank)

Playwright 1.66 + **playwright-bdd** 9 (Gherkin y expresiones de Cucumber) + TypeScript 7 + Page Object Model, organizado **por flujos de negocio**; la trazabilidad con las HU se lleva con **tags**. Reporte **Allure**. Lo llenan la skill `automatizar-casos` y el subagente `qa-healer` (convenciones en `../context/automation.md`).

> ¿Por qué playwright-bdd y no el ejecutor de Cucumber (`@cucumber/cucumber`)? Usa los mismos componentes oficiales de Cucumber (Gherkin y expresiones de pasos) pero ejecuta con el runner de Playwright: se conservan fixtures, paralelismo, trace viewer y el MCP `playwright-test` que usan los agentes.

## Estructura
```
tests/
├── features/<flujo>/*.feature      Escenarios Gherkin (español) por funcionalidad, no por HU
├── steps/<flujo>.steps.ts          Steps reutilizables; llaman a flows o pages
├── flows/<flujo>.flow.ts           Acciones de negocio que combinan varias páginas
├── pages/<pantalla>.page.ts        Page Objects (extienden BasePage); pages/common = compartidos
├── api/clients · api/types         Clientes de API (extienden BaseClient) y tipos
├── fixtures/fixture.ts             Registro de pages, flows y clientes
└── support/                        environment (ambientes), evidencia por paso
scripts/run.mjs                     Ejecución por HU/flujo/tags (Windows, Mac y Linux)
scripts/test-mock.mjs               Modo mock (servidor estático local, sin dependencias)
.features-gen/                      GENERADO por bddgen (no editar, no versionar)
```

## Uso
Desde esta carpeta (`ai-testing-framework/web/`), o desde la raíz con `npm --prefix ai-testing-framework/web run <script>`:
```
npm install
npx playwright install chromium
cp .env.example .env.dev            # Windows PowerShell: Copy-Item .env.example .env.dev
npm run test:framework              # verifica el framework (página de inicio de ParaBank)
npm test                            # todo
npm run test:hu -- HU-04            # una HU
npm run test:flujo -- transferencias
npm run test:tags -- "@HU-04 and @smoke"
npm run test:web | test:api | test:smoke | test:regresion
npm run test:hu -- HU-04 --env qa --headed   # sitio público, con navegador visible
npm run verificar                   # tsc --noEmit + bddgen, sin ejecutar
npm run reporte                     # reporte Allure unificado (web + móvil)
```
Ambientes: `dev` = réplica local (`replica-web/`, levantar con `npm run dev` allí) · `qa` = sitio público de Parasoft.

## Variables de entorno
En `.env.<ambiente>` de esta carpeta (no versionado; plantilla en `.env.example`). Para la réplica local (`.env.dev`):
```
BASE_URL=http://localhost:8080/parabank
API_BASE_URL=http://localhost:3000/parabank/services/bank
INTERNAL_API_KEY=<la misma clave con la que corre tu API de la réplica>
```
`INTERNAL_API_KEY` se envía en la cabecera `X-Internal-Key`; si no coincide con la de la API, todas las llamadas responden 401. Una variable definida en la línea de comandos tiene prioridad sobre el archivo.

## Tags
- En la línea de `Característica`: `@<flujo> @web` o `@<flujo> @api` (los heredan todos los escenarios).
- En cada escenario: `@<HU> @TC-HUxx-CAyy-nn` y `@smoke` / `@regresion`.

## Reportes
- **Evidencia**: cada acción (navegar, clic, escribir, seleccionar) aparece como sub-paso con su captura, cada paso Gherkin con la captura de su estado final, y cada prueba con su **video**. Se ajusta con `EVIDENCIA=acciones|pasos|fallos` y `VIDEO=on|retain-on-failure|on-first-retry|off` (ver `.env.example`). Los Page Objects deben usar los helpers de `BasePage`.
- **Allure** (principal): resultados en `../reportes/allure-results/web/` (se vacían al inicio de cada ejecución; `--conservar-resultados` para acumular). `npm run reporte` genera el reporte unificado; ábrelo con `npm --prefix ../reportes run abrir` (servido) o genera un HTML único con `npm --prefix ../reportes run generar:archivo` (doble clic). Abrir `allure-report/index.html` con doble clic no carga capturas ni videos.
- Playwright HTML (traces para depurar): `npx playwright show-report`.
- `reports/cucumber.json`: resultados por escenario para registrar el campo Resultado en Jira (`testplan result`).
