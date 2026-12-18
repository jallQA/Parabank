# Integración de la automatización · HU-01 (APQ-11)

> Revisión independiente del PR hecha por el subagente `automation-integrator` el 17/12/2026. Integración en git ejecutada el 18/12/2026 con la confirmación explícita del QA (jallQA): opción A, integrar con los 6 casos en rojo, H-1 reescrito fuera del commit, H-2 después de integrar.

**Estado: en integración — pendiente aprobación del pase a PROD.** PR #5 (base), #6 (HU-01) y #7 (corrección H-2) mergeados en `qa/automation` el 18/12/2026 (último merge `5226d88`); `main` sin cambios.

## Datos

| Dato | Valor |
|---|---|
| Fecha de la revisión | 17/12/2026 |
| HU | HU-01 · Jira APQ-11 · «Registro de cliente en la banca digital» |
| Repositorio | GitHub `jallQA/Parabank`, remoto `origin` |
| Rama de la base del framework | `automation-structure` (= `4fb2af8`), con PR propio hacia `qa/automation` (opción A) |
| Rama de integración | `qa/automation`, creada el 18/12/2026 desde `origin/main` (`3b98649`) y publicada en `origin` |
| Rama de trabajo | `automation/HU-01`, creada desde `4fb2af8` y publicada en `origin` (2 commits por delante de `qa/automation`: base + HU-01) |
| Commit | `5a029b1` · `test(automation): HU-01 registro de cliente en la banca digital` (16 archivos, +1176 / −5) |
| PR | #5 `automation-structure` → `qa/automation` (merge `4a787ee`) · #6 `automation/HU-01` → `qa/automation` (merge `a0f4eda`). Mergeados por el QA el 18/12/2026 |
| Pase a PROD (`qa/automation` → `main`) | fuera del alcance del agente: requiere aprobación humana de Javier Loarte Leiva o Jean Claude Ezquerra Ferruzo (cualquiera de los dos; decisión del 18/12/2026) |

## Precondiciones (resultado real)

| Precondición | Resultado |
|---|---|
| `automation-impl.md` con los casos «Automatizar» de `automation.md` | Hay 33 casos en `automation.md` y los 33 están en `automation-impl.md`, ni más ni menos |
| `npm run verificar` (tsc + bddgen) en `web/` | Ejecutado por el revisor el 17/12/2026: **exit 0**, sin errores |
| `playwright test --list --grep @HU-01` | Ejecutado por el revisor: **33 tests en 2 archivos** |
| `mvn test-compile` | No aplica: no hay cambios en `movil/` |
| Ejecución autorizada por el QA (réplica, `--env dev`) | Corrida que está en `reportes/allure-results/web/` (17/12/2026, de 22:27:06 a 22:27:49, hora local): **27 pasan · 6 fallan** |
| Casos en rojo | CA04-19, CA04-20, CA10-01, CA07-02, CA13-01 y CA15-02. Los 6 son **defectos esperados de la aplicación** (R-1: REQ-19, REQ-5, REQ-6, REQ-11, REQ-15), documentados en `automation-impl.md`. **No hay roturas del script** |
| `healing.md` | No existe: no intervino `qa-healer` |
| Defectos abiertos, «pendiente variable», «pendiente app real» | 6 defectos esperados sin reportar en Jira. No hay casos pendientes de variable ni de app. **Pregunta para el QA**: ¿se integra igual? |

**Efecto secundario de la revisión.** Al listar las pruebas con `--list`, los reporters de `playwright.config.ts` escribieron en las salidas. Pasó esto:
- `web/reports/cucumber.json` quedó sobrescrito con `[]`. El contenido anterior no se puede recuperar: el archivo está ignorado por git y no había copia.
- En `reportes/allure-results/web/` aparecieron 33 resultados «skipped». El revisor los eliminó. Quedan los 33 resultados de la corrida real (27 passed · 6 failed).
- `environment.properties` se reescribió con el mismo contenido (`ambiente=dev`).
- El reporte Allure generado a las 22:31 no se tocó.

## Revisión del PR (C-1 a C-9)

**Veredicto: APPROVED.** Ningún hallazgo bloquea la integración en `qa/automation`, con estas condiciones:
- `web/README.md` queda fuera del commit (H-1).
- H-2 se corrige antes de ejecutar `@smoke` con `--env qa` y antes del pase a PROD.

| Criterio | Resultado |
|---|---|
| C-1 Alcance de archivos | Conforme para el conjunto del plan. Los archivos de la automatización son 15 de `web/` más `automation-impl.md`. `web/README.md` se excluye (H-1). Ni `.env*`, ni `reports/`, ni `.features-gen/`, ni `node_modules/`, ni `test-results/` aparecen en `git status`: todos están ignorados (`git check-ignore`) |
| C-2 Organización por flujo | Conforme. Los archivos están en `features/registro/`, `steps/registro*.steps.ts` y `flows/registro.flow.ts`. Hay un page por pantalla (`panel-lateral` en `common/`) y un cliente por recurso (`clientes`). `flujos.md` está actualizado |
| C-3 Reutilización | Conforme, con dos observaciones menores (H-3 y H-4) |
| C-4 Trazabilidad | Conforme. Los 33 tags `@TC-HU01-…` son únicos y cada escenario lleva `@HU-01` y `@regresion`. `@smoke` está solo en CA01-01, CA04-01 y CA02-01, como pide `automation.md`. Las características llevan `@registro @web` y `@registro @api`. Los 33 nombres coinciden con el `title` del caso; en los esquemas se comparó tras sustituir los valores de `Ejemplos` |
| C-5 Fidelidad al caso | Conforme. Todos los `then` de `cases.json` se verifican: ninguna aserción falta ni sobra. Los datos son los de `data` (sintéticos: SSN 000-00-0000, Username `hu01_<caso>_{ts}`) |
| C-6 POM | Conforme en las pages: se usan los helpers de `BasePage`, las contraseñas van con `{ sensible: true }`, los localizadores son métodos privados (por rol, o por id/name con justificación) y no hay XPath. Excepción: H-2 (localizador en el step). Observación menor: H-5 |
| C-7 Sincronización | Conforme en la ruta `dev`: no hay `waitForTimeout` ni `networkidle`, y las aserciones `expect` son web-first. Excepción: H-2, `waitForLoadState()` seguido de una aserción negativa en la ruta `qa` |
| C-8 Seguridad | Conforme. No hay claves, tokens ni URL privadas (solo `localhost` y el sitio público). `INTERNAL_API_KEY` se lee únicamente en `environment.ts`. Los adjuntos de Allure enmascaran la contraseña y no adjuntan cabeceras. `POST /login` de la réplica no devuelve `password` ni `username` (`toCustomer`) |
| C-9 Idioma | Conforme. Las dos características tienen `# language: es` y los nombres están en español. Los textos de ParaBank aparecen tal cual (en inglés) |

### Hallazgos

| ID | Severidad | Archivo:línea | Hallazgo | Corrección sugerida |
|---|---|---|---|---|
| H-1 | Media (C-1) | `ai-testing-framework/web/README.md:18-20` | El único cambio del archivo parece un pegado accidental. Tres líneas de plantilla de `.env` (`BASE_URL`, `API_BASE_URL`, `INTERNAL_API_KEY=<…>`) quedaron unidas a la línea de `scripts/test-mock.mjs`, dentro del árbol de carpetas, y rompen el bloque. No contienen secretos (el valor es un marcador) y no son parte de la automatización | Excluir el archivo del commit (ya está fuera del plan). El QA decide si lo revierte (`git restore`) o si mueve esas líneas a una sección «Variables» bien formada |
| H-2 | Media (C-6, C-7) | `ai-testing-framework/web/tests/steps/registro.steps.ts:205-207` | Rama `--env qa` del paso «el cliente … no quedó creado». Tiene dos problemas: (a) el localizador `page.getByRole('heading', { name: 'Accounts Overview' })` está en el step, fuera del Page Object; (b) `page.waitForLoadState()` seguido de `toHaveCount(0)` es una aserción negativa que puede evaluarse antes de que termine la navegación tras «Log In», y entonces da un falso positivo. Afecta al smoke CA04-01 en el sitio público. No se ejecutó en esta ronda y la ruta `dev` no lo usa | Que `automatizar-casos` lo devuelva con una validación positiva del rechazo en el Page Object. Por ejemplo: el mensaje de error de login que muestra ParaBank (tomado de la pantalla), visible con `expect` web-first, y después la ausencia de "Accounts Overview". Hay que quitar `waitForLoadState`. Corregir antes de ejecutar `@smoke --env qa` |
| H-3 | Baja (C-3) | `ai-testing-framework/web/tests/pages/inicio.page.ts:9-12` / `pages/common/panel-lateral.page.ts:16-20` | Los localizadores del formulario "Customer Login" están duplicados en dos pages. `InicioPage` es del flujo `framework` y es anterior a esta ronda | Cuando se automatice HU-02, que `InicioPage` delegue en `PanelLateralPage` (`flujos.md` ya lo indica). No bloquea |
| H-4 | Baja (C-3) | `ai-testing-framework/web/tests/steps/registro.steps.ts:40-46` | Dos pasos con distinto texto tienen la misma implementación (`registrarYCerrarSesion`) | Es aceptable porque respeta la redacción de `cases.json`. Unificarlos es opcional |
| H-5 | Baja (C-6) | `ai-testing-framework/web/tests/pages/common/panel-lateral.page.ts:14` | La bienvenida se ubica con `p.smallText`, un selector por clase de estilo, sin justificación escrita | Documentar por qué no hay rol ni id, o buscar el texto dentro de `#leftPanel` (`getByText(/^Welcome /)`) |
| H-6 | Informativo (proceso) | — | La base del framework (commit `4fb2af8`, 168 archivos: `web/package.json`, `playwright.config.ts`, `base.page.ts`, `base.client.ts`, `fixture.ts`…) **no está en `main`**: solo está en `origin/automation-structure`. Una rama creada desde `main` con solo los archivos de HU-01 no compila. Además, `main` local (`6816c0a`) va detrás de `origin/main` (`3b98649`) | Resolverlo en el plan de integración (opciones A, B y C). La decisión es del QA |
| H-7 | Informativo (framework, fuera del diff) | `ai-testing-framework/web/playwright.config.ts:46` | Los reporters de Cucumber y Allure escriben también con `--list`. `automation-impl.md` recomienda ese comando como verificación, y quien lo ejecute sobrescribe `reports/cucumber.json` y agrega resultados «skipped» a Allure | Que el equipo desactive esos reporters en modo listado, o que documente que `--list` sobrescribe las salidas |

## Plan de integración (simulación, sin ejecutar)

- **Opción A (recomendada).** Se crea `qa/automation` desde `origin/main`. Se abre un PR de la base del framework, `automation-structure` → `qa/automation`, y el QA lo mergea. `automation/HU-01` se crea desde `4fb2af8` (o desde `origin/qa/automation` ya mergeada) con un único commit de HU-01. Así el diff del PR de HU-01 solo tiene sus 16 archivos.
- **Opción B.** Se crea `qa/automation` directamente en `4fb2af8`, es decir, `origin/main` más la base del framework, sin PR para la base. `automation/HU-01` sale de ella. Es más rápido, pero la base entra a integración sin revisión.
- **Opción C (no recomendada).** Un solo PR `automation/HU-01` que lleva `4fb2af8` y el commit de HU-01, es decir, 168 archivos de la base mezclados en la revisión de HU-01.

Archivos del commit de HU-01 (16, agregados uno por uno, nunca con `git add -A`):

```
ai-testing-framework/web/tests/support/contexto.ts
ai-testing-framework/web/tests/support/environment.ts
ai-testing-framework/web/tests/fixtures/fixture.ts
ai-testing-framework/web/tests/api/types/clientes.types.ts
ai-testing-framework/web/tests/api/clients/clientes.client.ts
ai-testing-framework/web/tests/pages/registro.page.ts
ai-testing-framework/web/tests/pages/common/panel-lateral.page.ts
ai-testing-framework/web/tests/pages/resumen-cuentas.page.ts
ai-testing-framework/web/tests/pages/actividad-cuenta.page.ts
ai-testing-framework/web/tests/flows/registro.flow.ts
ai-testing-framework/web/tests/features/registro/registro.feature
ai-testing-framework/web/tests/features/registro/registro.api.feature
ai-testing-framework/web/tests/steps/registro.steps.ts
ai-testing-framework/web/tests/steps/registro.api.steps.ts
ai-testing-framework/web/flujos.md
ai-testing-framework/testcases/HU-01/automation-impl.md
```

Quedan fuera y siguen sin commitear en el árbol de trabajo:
- `ai-testing-framework/web/README.md` (H-1).
- Los artefactos del flujo: `backlog/HU-01.md`, `history/HU-01/`, `specs/HU-01/` y `testcases/HU-01/{automation.md, cases.json, cases.md, refinement.md, review.md, integration.md}`.
- Los cambios del framework: `agents/`, `skills/`, `context/`, `tools/sync_agents.py`, `README.md` (del framework y de la raíz) y `CLAUDE.framework.md`.
- Los generados por `sync_agents`: `.claude/` y `.github/`.
- `replica-web/package-lock.json`.

Cómo versionar los artefactos del flujo y los cambios del framework lo decide el QA, por ejemplo en un PR aparte. `.env*` y los reportes no aparecen en ninguna lista porque git los ignora.

Mensaje de commit, título y cuerpo del PR, y URL de comparación: los de la respuesta de esta revisión a la sesión principal. URL del PR de HU-01: `https://github.com/jallQA/Parabank/compare/qa/automation...automation/HU-01?expand=1`.

## TC y flujos incluidos

- Flujo `registro`:
  - `registro.feature` (`@registro @web`, 19 casos): CA01-01, CA04-01, CA04-15, CA04-17, CA04-19, CA04-20, CA05-01, CA06-01, CA10-01, CA10-02, CA10-03, CA07-01, CA07-02, CA11-01, CA02-01, CA13-01, CA09-01, CA17-01 y CA17-09.
  - `registro.api.feature` (`@registro @api`, 14 casos): CA14-01, CA15-01, CA15-02, CA15-03, CA16-01 a CA16-09 y RN12-01.
- Defectos esperados (R-1): REQ-5 (CA10-01), REQ-6 (CA07-02), REQ-11 (CA13-01), REQ-15 (CA15-02) y REQ-19 (CA04-19 y CA04-20).

## Pendiente

- PR #5 y #6 mergeados por el QA el 18/12/2026.
- Pase a PROD (`qa/automation` → `main`): pendiente de aprobación de Javier Loarte Leiva o Jean Claude Ezquerra Ferruzo.
- H-2 corregido e integrado el 18/12/2026: rama `automation/HU-01-h2`, commit `43159c1` (`ErrorPage` común + validación positiva del rechazo de login en la ruta qa), PR #7 mergeado en `qa/automation` (merge `5226d88`).
- Fuera de este commit (siguen sin versionar): artefactos del flujo de HU-01, cambios del framework y generados por `sync_agents`, `README.md` de la raíz y `web/README.md` (H-1 reescrito como sección «Variables de entorno»).
- Pase a PROD: el QA registra aquí quién lo aprobó y cuándo.
