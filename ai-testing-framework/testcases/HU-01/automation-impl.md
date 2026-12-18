# Implementación de la automatización · HU-01 (APQ-11)

Casos «Automatizar» de `automation.md` (alternativa B, decisión del QA del 17/12/2026): **33 casos** (19 UI/E2E web + 14 API). Framework: `ai-testing-framework/web/` (Playwright + playwright-bdd, POM por flujo). Ronda 1: 17/12/2026.

- **Localizadores**: tomados del código de la réplica (`replica-web/web/views/register.ejs`, `register-success.ejs`, `partials/leftPanel.ejs`, `overview.ejs`, `activity.ejs`) por indicación del QA, en lugar de explorar con el MCP de Playwright (no conectado en la sesión). API: rutas y validaciones de `replica-web/api/src/routes/{customers,auth}.js` y `specs/HU-01/api.yaml`.
- **Ambiente**: réplica local (`--env dev`). Los pasos de comprobación de creación cambian a verificación por pantalla con `--env qa` (sitio público), pero esta ronda se implementó y se validará sobre la réplica.
- **Verificaciones**: `tsc --noEmit` → 0 errores; `bddgen` → OK; `playwright test --list --grep @HU-01` → 33 pruebas en 2 archivos; los 33 tags `@TC-HU01-…` presentes. **Ejecutado** contra la réplica el 17/12/2026: 27 pasan y 6 fallan; los 6 son los fallos esperados por defectos de la réplica (ver «Ejecución 17/12/2026»).

| TC | Nivel | Flujo | Característica | Escenario | Flow / page / cliente | Estado |
|---|---|---|---|---|---|---|
| TC-HU01-CA01-01 | UI/E2E web | registro | `registro/registro.feature` | Registro exitoso con todos los campos válidos inicia la sesión | `RegistroPage`, `PanelLateralPage`, `ClientesClient` | pasa |
| TC-HU01-CA04-01 | UI/E2E web | registro | `registro/registro.feature` | First Name vacío muestra "First name is required." | `RegistroPage`, `ClientesClient` | pasa |
| TC-HU01-CA04-15 | UI/E2E web | registro | `registro/registro.feature` | Username vacío muestra "Username is required." | `RegistroPage` | pasa |
| TC-HU01-CA04-17 | UI/E2E web | registro | `registro/registro.feature` | Password y Confirm vacíos muestran solo sus mensajes de obligatorio (fila 1) | `RegistroPage` | pasa |
| TC-HU01-CA04-19 | UI/E2E web | registro | `registro/registro.feature` | Password vacío con Confirm completado muestra dos mensajes (fila 2) | `RegistroPage` | falla (defecto R-1, REQ-19): no aparece "Passwords did not match." en Confirm |
| TC-HU01-CA04-20 | UI/E2E web | registro | `registro/registro.feature` | Confirm vacío con Password completado muestra dos mensajes (fila 4) | `RegistroPage`, `ClientesClient` | falla (defecto R-1, REQ-19): Confirm muestra solo "Password confirmation is required." |
| TC-HU01-CA05-01 | UI/E2E web | registro | `registro/registro.feature` | Formulario vacío muestra a la vez los 10 mensajes de obligatorio | `RegistroPage` | pasa |
| TC-HU01-CA06-01 | UI/E2E web | registro | `registro/registro.feature` | Contraseñas distintas muestran "Passwords did not match." (fila 7) | `RegistroPage`, `ClientesClient` | pasa |
| TC-HU01-CA10-01 | UI/E2E web | registro | `registro/registro.feature` | Contraseña "abc" se rechaza: 3 caracteres, justo debajo del mínimo | `RegistroPage`, `ClientesClient` | falla (defecto R-1, REQ-5): "abc" se acepta, sin mensaje en Password · texto pendiente de QA-15 |
| TC-HU01-CA10-02 | UI/E2E web | registro | `registro/registro.feature` | Contraseña "abcd" se acepta: 4 caracteres, el mínimo (esquema, fila 1) | `RegistroPage` | pasa |
| TC-HU01-CA10-03 | UI/E2E web | registro | `registro/registro.feature` | Contraseña "abcde" se acepta: 5 caracteres, justo sobre el mínimo (esquema, fila 2) | `RegistroPage` | pasa |
| TC-HU01-CA07-01 | UI/E2E web | registro | `registro/registro.feature` | Username ya registrado (igual) muestra "This username already exists." y conserva los 9 campos de texto con las contraseñas vacías | `ClientesClient` (precondición p1), `RegistroPage`, `PanelLateralPage` | pasa |
| TC-HU01-CA07-02 | UI/E2E web | registro | `registro/registro.feature` | Username ya registrado (solo difiere en mayúsculas) muestra "This username already exists." | `ClientesClient` (precondición p1), `RegistroPage`, `PanelLateralPage` | falla (defecto R-1, REQ-6): Username en mayúsculas se acepta, sin mensaje |
| TC-HU01-CA11-01 | UI/E2E web | registro | `registro/registro.feature` | Username repetido con Confirm distinto (RN-03): no aparece el mensaje de Username | `ClientesClient` (precondición p1), `RegistroPage`, `PanelLateralPage` | pasa |
| TC-HU01-CA02-01 | UI/E2E web | registro | `registro/registro.feature` | La cuenta inicial es una única CHECKING con $515.50 y sin movimientos | `RegistroFlow`, `PanelLateralPage`, `ResumenCuentasPage`, `ActividadCuentaPage` | pasa |
| TC-HU01-CA13-01 | UI/E2E web | registro | `registro/registro.feature` | Tras registrarme, la página de registro no muestra el formulario (SinSesión → ConSesión) | `RegistroFlow`, `RegistroPage` | falla (defecto R-1, REQ-11): con sesión iniciada se muestra `#customerForm` |
| TC-HU01-CA09-01 | UI/E2E web | registro | `registro/registro.feature` | Las credenciales del registro permiten ingresar después de cerrar sesión | `RegistroFlow`, `PanelLateralPage`, `ResumenCuentasPage`, `ActividadCuentaPage` | pasa |
| TC-HU01-CA17-01 | UI/E2E web | registro | `registro/registro.feature` | First Name con inyección HTML se guarda y muestra como texto | `RegistroPage`, `PanelLateralPage`, fixture `dialogos` | pasa |
| TC-HU01-CA17-09 | UI/E2E web | registro | `registro/registro.feature` | First Name con inyección SQL se guarda y muestra como texto y no altera la base de datos | `RegistroPage`, `PanelLateralPage`, fixture `dialogos`, `ClientesClient` | pasa |
| TC-HU01-CA14-01 | API | registro | `registro/registro.api.feature` | API: registro exitoso responde 201 sin devolver la contraseña | `ClientesClient` | pasa |
| TC-HU01-CA15-01 | API | registro | `registro/registro.api.feature` | API: Username existente (igual) responde 409 | `ClientesClient` | pasa |
| TC-HU01-CA15-02 | API (precondición por UI) | registro | `registro/registro.api.feature` | API: Username existente (solo difiere en mayúsculas) responde 409 | `RegistroFlow` (precondición), `ClientesClient` | falla (defecto R-1/R-2, REQ-15): la API responde 201 en lugar de 409 |
| TC-HU01-CA15-03 | API (precondición por UI) | registro | `registro/registro.api.feature` | API: Username existente (con espacios al inicio y al final) responde 409 | `RegistroFlow` (precondición), `ClientesClient` | pasa |
| TC-HU01-CA16-01 | API | registro | `registro/registro.api.feature` | API: falta firstName responde 400 (esquema) | `ClientesClient` | pasa |
| TC-HU01-CA16-02 | API | registro | `registro/registro.api.feature` | API: falta lastName responde 400 (esquema) | `ClientesClient` | pasa |
| TC-HU01-CA16-03 | API | registro | `registro/registro.api.feature` | API: falta address.street responde 400 (esquema) | `ClientesClient` | pasa |
| TC-HU01-CA16-04 | API | registro | `registro/registro.api.feature` | API: falta address.city responde 400 (esquema) | `ClientesClient` | pasa |
| TC-HU01-CA16-05 | API | registro | `registro/registro.api.feature` | API: falta address.state responde 400 (esquema) | `ClientesClient` | pasa |
| TC-HU01-CA16-06 | API | registro | `registro/registro.api.feature` | API: falta address.zipCode responde 400 (esquema) | `ClientesClient` | pasa |
| TC-HU01-CA16-07 | API | registro | `registro/registro.api.feature` | API: falta ssn responde 400 (esquema) | `ClientesClient` | pasa |
| TC-HU01-CA16-08 | API | registro | `registro/registro.api.feature` | API: falta username responde 400 (esquema, SUPUESTO §4) | `ClientesClient` | pasa |
| TC-HU01-CA16-09 | API | registro | `registro/registro.api.feature` | API: falta password responde 400 (esquema, SUPUESTO §4) | `ClientesClient` | pasa |
| TC-HU01-RN12-01 | API | registro | `registro/registro.api.feature` | API: contraseña de 3 caracteres se acepta porque la API no exige mínimo | `ClientesClient` | pasa |

**Fallos esperados** (lectura del código de la réplica, riesgo R-1 de `qa-strategy.md`; confirmados en la ejecución del 17/12/2026): CA04-19, CA04-20, CA10-01, CA07-02, CA13-01 y CA15-02. No se marcan `skip`: se reportan como defectos con evidencia de Allure y se repiten en la regresión (QA-13).

**Agrupación aplicada**: se usó *Esquema del escenario* solo donde los resultados esperados son idénticos (CA10-02/03, CA16-01 a 07, CA16-08/09). El resto va como escenario individual porque sus `then` difieren, aunque `automation.md` los agrupe por tema. CA15-03 va aparte porque las celdas de `Ejemplos` recortan los espacios del Username.

## Variables que debe agregar el QA

En `ai-testing-framework/web/.env.dev` (no versionado; el agente no lo lee ni lo edita):

| Variable | Valor para la réplica local |
|---|---|
| `BASE_URL` | `http://localhost:8080/parabank` |
| `API_BASE_URL` | `http://localhost:3000/parabank/services/bank` |
| `INTERNAL_API_KEY` | el mismo valor de `INTERNAL_API_KEY` con el que corre la API de la réplica (cabecera `X-Internal-Key`) |

## Ejecución (con autorización del QA, en `ai-testing-framework/web/`)

```
npm --prefix ../../replica-web run db:seed         # data semilla (db:reset falla si la API está levantada)
npm run test:hu -- HU-01                           # los 33 casos
npm run test:tags -- "@HU-01 and @web"             # solo UI
npm run test:tags -- "@HU-01 and @api"             # solo API
npm run test:tags -- "@TC-HU01-CA01-01" --headed   # un caso con navegador visible
npm run reporte                                    # Allure unificado
```

## Ejecución 17/12/2026 (réplica local, `--env dev`, autorizada por el QA)

| Corrida | Resultado | Causa |
|---|---|---|
| 1 | 33 fallan | Entorno: faltaba el navegador de Playwright (`chromium-headless-shell` 1259). Se instaló con `npx playwright install chromium` |
| 2 | 10 pasan · 23 fallan | Entorno: la API respondió **401** a todas las llamadas porque `INTERNAL_API_KEY` en `web/.env.dev` no coincide con la clave con la que corre la API (se comprobó con `GET /customers/12212`: 200 con la clave de desarrollo documentada en `replica-web/README.md`, 401 sin ella). Afecta a los 14 casos API y a los 5 UI que crean precondiciones o verifican por API (CA01-01, CA07-01, CA07-02, CA11-01, CA17-09) |
| 3 | **27 pasan · 6 fallan** (1,1 min, 4 workers) | Con `INTERNAL_API_KEY` pasada por la línea de comandos (`dotenv` no sobrescribe variables del proceso). Los 6 fallos son los esperados (R-1) |
| 4 | **27 pasan · 6 fallan** (44,5 s, 4 workers) | Con `web/.env.dev` corregido por el QA, sin variables en la línea de comandos: ninguna respuesta 401. Mismos 6 fallos esperados (R-1) |
| 5 | **27 pasan · 6 fallan** (1,4 min) | 18/12/2026, tras corregir H-2 (revisión de `automation-integrator`): la ruta `--env qa` de «no quedó creado» valida el rechazo con `ErrorPage` («Error!» / «The username and password could not be verified.») y el panel sin sesión. Probada contra la réplica con `ENV=qa`: CA04-01 y CA06-01 pasan por la ruta nueva. Sin cambios en dev: mismos 6 fallos esperados |

Totales de la corrida 3: UI/E2E web 19 → 14 pasan y 5 fallan (CA04-19, CA04-20, CA10-01, CA07-02, CA13-01) · API 14 → 13 pasan y 1 falla (CA15-02) · total 33 → 27 pasan (14 + 13) y 6 fallan (5 + 1).

- **Roturas del script**: ninguna. Los 6 fallos se deben a diferencias entre la réplica y la spec aprobada, no a localizadores ni a sincronización: no hace falta `qa-healer`.
- **Defectos a reportar** (con la evidencia de Allure: captura por acción, video, request y response): REQ-5 (mínimo de contraseña), REQ-6 y REQ-15 (Username sin distinguir mayúsculas, en UI y API), REQ-11 (formulario visible con sesión) y REQ-19 (falta el mensaje de no coincidencia cuando una contraseña está vacía).
- **Clave de la API**: el QA corrigió `INTERNAL_API_KEY` en `web/.env.dev` (corrida 4); `npm run test:hu -- HU-01` funciona sin pasar variables por la línea de comandos.
- **Datos**: los usuarios creados son sintéticos (`hu01_<caso>_<marca de tiempo>`); restaurar con `db:seed` antes de cada regresión.
