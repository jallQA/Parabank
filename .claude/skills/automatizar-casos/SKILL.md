---
name: automatizar-casos
description: Automatiza los casos marcados como automatizables y aceptados por el QA, en web/API (Playwright + Cucumber vía playwright-bdd, explorando la app con el MCP de Playwright) o en móvil (Appium + Cucumber + TestNG). Decide nivel (UI/E2E web, API o UI móvil) y aplica la skill automation-web, automation-api o automation-movil. Úsala cuando pidan automatizar los casos aprobados.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Automatización (web, API y móvil)

Contexto: `ai-testing-framework/context/automation.md` (web/API y convenciones comunes) y `ai-testing-framework/context/automation-movil.md` (móvil). Skills de implementación: `automation-web` (UI/E2E web), `automation-api` (API) y `automation-movil` (UI móvil).

## Procedimiento
1. **Compuerta**: `node ai-testing-framework/aiqe.mjs history gate <ID> --for publish` y que exista `ai-testing-framework/testcases/<ID>/automation.md` aceptado por el QA. Si no, detente y sugiere la skill `estrategia-automatizacion`.
2. **Selecciona** de `automation.md` los casos `Automatizar`, asigna a cada uno su **flujo de negocio** (consulta `ai-testing-framework/web/flujos.md`: reutiliza si ya existe) y agrúpalos por nivel:
   - UI/E2E web → skill **automation-web**.
   - API → skill **automation-api**.
   - UI móvil → skill **automation-movil** (hoy el framework móvil es un **esqueleto sin app**: si no hay `.apk`/`.app`, los casos móviles quedan **pendientes de app** y no se escriben steps que no puedan ejecutarse; avísalo al QA).
3. **Pregunta al QA** antes de escribir: qué tecnología (web, api, móvil o varias) y qué casos automatizar en esta ronda (por defecto: todos los aceptados, smoke primero). Si no tienes esa respuesta, devuelve la pregunta sin escribir nada.
4. **Explora la aplicación con el MCP de Playwright** (servidor `playwright-test`, ver `.mcp.json` en la raíz) antes de escribir código web:
   - `generator_setup_page` / `browser_navigate` al `BASE_URL` del ambiente (réplica local `http://localhost:8080/parabank` o sitio público) y recorre el flujo del caso con `browser_click`, `browser_type`, `browser_select_option`…
   - Obtén cada localizador real con `browser_snapshot` y `browser_generate_locator` (prefiere los de rol/label). No inventes localizadores; si la pantalla aún no existe, usa `screens.md` y marca `// TODO: confirmar localizador`.
   - Confirma los resultados esperados con `browser_verify_*` y, para API, observa las llamadas reales con `browser_network_requests` (rutas, payloads, códigos) y contrástalas con `api.yaml`.
   - **Sin ambiente**: ofrece al QA el **modo mock** de la skill `automation-web`. Los casos de API no se automatizan contra un mock: quedan pendientes de la URL real.
   - Si el MCP no está disponible, dilo al QA (debe aprobar el servidor en `/mcp`; requiere `npm install` en `ai-testing-framework/web/`) y no adivines localizadores.
5. **Organiza por flujo, no por HU** (ver `ai-testing-framework/context/automation.md`): escenarios nuevos se agregan a la característica del flujo; pages/screens, flows y steps se reutilizan; la HU se traza con tags. Los flujos web y móvil usan **los mismos nombres**.
   **Lee la skill** elegida (`automation-web`, `automation-api` o `automation-movil`) y síguela paso a paso, usando lo descubierto con el MCP.
6. **Ejecuta** con `test_run` del MCP o con los scripts del framework (`npm run test:tags -- "@<ID> and @web"` en `ai-testing-framework/web/`; `mvn test -Dcucumber.filter.tags="@<ID> and @movil"` en `ai-testing-framework/movil/`) solo con autorización del QA; si un script web falla por localizadores o sincronización, pasa al subagente `qa-healer`.
7. **Trazabilidad**: escribe `ai-testing-framework/testcases/<ID>/automation-impl.md` con `TC | nivel | flujo | característica | escenario | flow/page/screen/cliente | estado (implementado / validado contra mock — pendiente app real / pendiente app móvil / TODO localizador / pendiente variable)`.
8. **Entrega**: archivos creados/modificados, verificaciones ejecutadas (`npm run verificar`; en móvil `mvn -q test-compile`) con su resultado real, variables de entorno que el QA debe agregar, el comando para ejecutar y el del reporte Allure unificado (`npm --prefix ai-testing-framework/reportes run ver`).

## Reglas
- No modifiques `cases.json` ni `automation.md`. No automatices casos marcados `Manual`.
- Respeta el estilo del framework (POM / Screen Objects, español, fixtures); reutiliza antes de crear.
- No hagas commit ni push sin pedido explícito del QA.
- Ejecutar pruebas contra un ambiente solo con autorización del QA. Solo datos sintéticos.
- Nunca leas, imprimas ni edites `.env*` ni `movil.properties`.
