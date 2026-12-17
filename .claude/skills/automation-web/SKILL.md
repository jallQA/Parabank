---
name: automation-web
description: Automatiza casos de prueba de interfaz web (UI/E2E) con Playwright + playwright-bdd siguiendo el Page Object Model del framework base. Úsala cuando automation.md marca un caso con nivel UI/E2E.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Automatización Web (Playwright + BDD + POM)

Lee `ai-testing-framework/context/automation.md` (ruta y convenciones). Insumos: `ai-testing-framework/testcases/<ID>/cases.json`, `ai-testing-framework/testcases/<ID>/automation.md` (solo casos `Automatizar` con nivel UI/E2E), `ai-testing-framework/specs/<ID>/screens.md` y `wireframes.html` si existen.

## Pasos
1. **Identifica el flujo** de cada caso (`registro`, `autenticacion`, `cuentas`, `transferencias`) y **explora lo existente**: `ai-testing-framework/web/flujos.md`, `tests/flows/`, `tests/pages/`, `tests/steps/`, `tests/fixtures/fixture.ts`. Reutiliza pasos con el mismo texto; no dupliques definiciones (playwright-bdd falla si un paso está definido dos veces).
2. **Page Object** `tests/pages/<pantalla>.page.ts`:
   - `export class <Pantalla>Page extends BasePage`, `constructor(page: Page) { super(page); }`.
   - URL con `` `${environment.baseUrl}/ruta` ``.
   - Secciones `// ---------- Localizadores ----------` (métodos **privados**), `// ---------- Navegación ----------`, `// ---------- Acciones ----------`, `// ---------- Validaciones ----------`.
   - Localizadores por accesibilidad: `getByRole`, `getByLabel`, `getByText`; `locator('#id')` solo si no hay alternativa. Nada de XPath frágil.
   - **Acciones solo con los helpers de `BasePage`**: `this.ir(ruta)`, `this.clic(loc, 'descripción')`, `this.escribir(loc, texto, 'descripción', { sensible: true } si es contraseña)`, `this.seleccionar(…)`, `this.marcar(…)`. Así cada acción queda en Allure con su captura (y el video de la prueba). Nunca `locator.click()`/`fill()` directos. La descripción va en español y nombra el elemento como en pantalla (p. ej. `'el botón "Transfer"'`).
   - Validaciones con `expect` web-first (`toBeVisible`, `toHaveText`…); **no** uses `waitForTimeout`.
   - Si la UI aún no existe, toma nombres de `screens.md` y marca los localizadores con `// TODO: confirmar localizador`.
3. **Flow** (si el caso recorre varias páginas o el recorrido se repite): `tests/flows/<flujo>.flow.ts`, `extends BaseFlow`, instancia las páginas que necesita y expone acciones de negocio (`iniciarSesion(usuario, clave)`, `transferirEntreCuentas(origen, destino, monto)`); sin localizadores.
4. **Fixture**: registra página y flow en las secciones `Pages` / `Flows` de `tests/fixtures/fixture.ts` (camelCase: `<pantalla>Page`, `<flujo>Flow`).
5. **Feature** `tests/features/<flujo>/<funcionalidad>.feature` (si ya existe, **agrega** los escenarios ahí), en español (`# language: es`): `Antecedentes` para la navegación común; un `Escenario` (o `Esquema del escenario` con `Ejemplos` desde `data`) por caso, con `@<flujo> @web` en la línea de `Característica` y `@<HU> @TC-…` + `@smoke`/`@regresion` en cada escenario. Los textos de ParaBank van tal cual en pantalla (inglés) y entre comillas.
6. **Steps** `tests/steps/<flujo>.steps.ts` (reutiliza los existentes): `import { Given, When, Then } from '../fixtures/fixture';`. Redáctalos genéricos y parametrizados para que otras HU los reutilicen; solo orquestan flows/pages.
7. **Actualiza** `ai-testing-framework/web/flujos.md` (flujo, feature, flow/steps, pages, HU).
8. **Verifica** (en `ai-testing-framework/web/`): `npm run verificar` (`tsc --noEmit` + `bddgen`: detecta pasos faltantes o duplicados). Ejecuta `npm run test:tags -- "@<HU> and @web"` **solo si el QA lo autoriza** (usa el ambiente configurado: `--env dev` réplica local, `--env qa` sitio público). El resultado queda en Allure (`npm run reporte`).

## Modo mock (sin URL de la aplicación)
En ParaBank casi nunca hace falta: existen la réplica local (`replica-web/`) y el sitio público. Úsalo solo si el QA lo pide o confirma que la pantalla aún no existe en ningún ambiente. Sirve para dejar el script listo y ensayado; **no valida la aplicación**.
1. **Genera el mock** en `ai-testing-framework/web/.mock/<ID>/index.html` (ignorado por git): una página autocontenida (sin CDN ni red) basada en `ai-testing-framework/specs/<ID>/wireframes.html` y `screens.md`, con los mismos textos, roles y etiquetas accesibles, y que simula en JS las reglas de `requirements.md` y las respuestas de `api.yaml` (éxito, validaciones y errores). Data de prueba desde `cases.json`; sin datos personales reales. Navegación por hash (`#/login`, `#/busqueda`…) para que las rutas de los Page Objects existan.
2. **Ejecuta** con el script del framework, que levanta un servidor estático local, ejecuta y lo apaga (Windows, Mac y Linux; nunca edites `.env*`): en `ai-testing-framework/web/`, `npm run test:mock -- <ID>`. Para explorar con el MCP mientras escribes, el mismo script acepta `--puerto <n>`.
3. **Explora el mock con el MCP**, escribe pages/flows/steps/features en `tests/` (eso sí se queda) y marca cada localizador con `// TODO: confirmar en app real`.
4. **Ejecuta** `npm run test:mock -- <ID>` y reporta el resultado real.
5. **Revisión del QA antes de limpiar**: deja el mock en `ai-testing-framework/web/.mock/<ID>/`. Entrega al QA los comandos para que vea la ejecución él mismo (en `ai-testing-framework/web/`):
   ```
   npm run test:mock -- <ID> --headed                                # toda la HU, con navegador visible
   npm run test:mock -- <ID> --tags "@TC-HUxx-CAyy-nn" --headed      # un caso
   ```
   **No borres nada hasta que el QA confirme.** Con su confirmación: **limpieza obligatoria**: borra `ai-testing-framework/web/.mock/<ID>/` y ejecuta `npm run limpiar` (en `ai-testing-framework/web/`), y confirma que no quedó nada.
6. En `automation-impl.md` marca esos casos como **"validado contra mock — pendiente app real"**. Casos que dependen del backend real (correo enviado, hash en BD, datos de servicios externos) quedan **pendientes**, no se simulan como aprobados. Cuando exista la URL, `qa-healer` re-ejecuta contra la app real y ajusta localizadores.
