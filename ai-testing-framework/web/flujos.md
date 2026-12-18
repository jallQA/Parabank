# Mapa de flujos automatizados (web, API y móvil)

Lo mantienen la skill `automatizar-casos` y el subagente `qa-healer`. Antes de automatizar, búscalo aquí para reutilizar. Los flujos web y móvil usan los mismos nombres.

| Flujo (tag) | HU | Característica(s) web/API | Flow / steps (web) | Pages / clientes (web) | Móvil (screens / steps) |
|---|---|---|---|---|---|
| framework (`@framework`) | — (verificación del framework) | `tests/features/framework/verificacion.feature` | — · `tests/steps/framework.steps.ts` | `InicioPage` | `movil/…/features/framework/verificacion.feature` (`@pendiente`) |
| registro (`@registro`) | HU-01 | `tests/features/registro/registro.feature` (`@web`, 19 casos) · `registro.api.feature` (`@api`, 14 casos) | `RegistroFlow` (`tests/flows/registro.flow.ts`) · `tests/steps/registro.steps.ts`, `registro.api.steps.ts` | `RegistroPage`, `PanelLateralPage` y `ErrorPage` (comunes), `ResumenCuentasPage`, `ActividadCuentaPage` · `ClientesClient` (`/customers`, `/login`) | pendiente app |
| autenticacion (`@autenticacion`) | HU-02 | pendiente | pendiente (reutilizar los pasos de login de `registro.steps.ts`: «inicio sesión con el Username … y la contraseña …») | `InicioPage` (formulario "Customer Login"), `PanelLateralPage.iniciarSesion/cerrarSesion` | pendiente app |
| cuentas (`@cuentas`) | HU-03 | pendiente | pendiente | `ResumenCuentasPage`, `ActividadCuentaPage` (creadas en HU-01) | pendiente app |
| transferencias (`@transferencias`) | HU-04 | pendiente | pendiente | pendiente | pendiente app |

Notas:
- `@framework` no es un caso de HU: solo comprueba que bddgen, Playwright, el ambiente y Allure funcionan (`npm run test:framework`).
- Precondición común de HU-03 y HU-04: sesión iniciada (flujo `autenticacion`). Reutiliza su paso en lugar de repetir el login.
- Precondiciones de datos reutilizables (HU-01): «que me registré con el Username … y la contraseña …» (pantalla) y «que existe un cliente con el Username … y la contraseña … creado por API» (`ClientesClient`, requiere `API_BASE_URL` e `INTERNAL_API_KEY`). `{ts}` en los datos = sufijo único por escenario (`tests/support/contexto.ts`).
