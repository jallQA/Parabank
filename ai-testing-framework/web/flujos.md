# Mapa de flujos automatizados (web, API y móvil)

Lo mantienen la skill `automatizar-casos` y el subagente `qa-healer`. Antes de automatizar, búscalo aquí para reutilizar. Los flujos web y móvil usan los mismos nombres.

| Flujo (tag) | HU | Característica(s) web/API | Flow / steps (web) | Pages / clientes (web) | Móvil (screens / steps) |
|---|---|---|---|---|---|
| framework (`@framework`) | — (verificación del framework) | `tests/features/framework/verificacion.feature` | — · `tests/steps/framework.steps.ts` | `InicioPage` | `movil/…/features/framework/verificacion.feature` (`@pendiente`) |
| registro (`@registro`) | HU-01 | pendiente | pendiente | pendiente | pendiente app |
| autenticacion (`@autenticacion`) | HU-02 | pendiente | pendiente | `InicioPage` (formulario "Customer Login") | pendiente app |
| cuentas (`@cuentas`) | HU-03 | pendiente | pendiente | pendiente | pendiente app |
| transferencias (`@transferencias`) | HU-04 | pendiente | pendiente | pendiente | pendiente app |

Notas:
- `@framework` no es un caso de HU: solo comprueba que bddgen, Playwright, el ambiente y Allure funcionan (`npm run test:framework`).
- Precondición común de HU-03 y HU-04: sesión iniciada (flujo `autenticacion`). Reutiliza su paso en lugar de repetir el login.
