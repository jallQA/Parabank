---
name: performance-k6
description: Genera, verifica y ejecuta las pruebas de performance de ParaBank con k6 (TypeScript) en ai-testing-framework/performance (config, lib y escenarios por HU), con umbrales trazados a cada HU, dashboard de k6 y resultados en Allure. Úsala cuando automation.md marca un caso con nivel Performance o pidan pruebas de carga, estrés, picos o resistencia.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Performance con k6

Lee **`ai-testing-framework/context/performance.md`**: es la especificación (estructura, peticiones reales de ParaBank, protecciones, contrato con `scripts/run.mjs` y particularidades de k6 v2.4). Insumos: la HU refinada (`ai-testing-framework/backlog/<ID>.md`, traída de Jira), `ai-testing-framework/specs/<ID>/qa-strategy.md` (riesgos y objetivos no funcionales) y `ai-testing-framework/testcases/<ID>/automation.md` (casos con nivel Performance).

## Procedimiento
1. **Compuerta**: `node ai-testing-framework/aiqe.mjs history gate <ID> --for publish` y propuesta de `automation.md` aceptada. Si no, detente: la performance se genera sobre HU refinadas y casos aprobados.
2. **Objetivos**: busca en la estrategia los objetivos de tiempo de respuesta, errores y concurrencia. Si no existen, usa los valores SUPUESTO de la especificación y dilo claramente. No inventes valores nuevos sin marcarlos SUPUESTO.
3. **Genera o completa** en `ai-testing-framework/performance/` lo que falte, siguiendo la especificación:
   - Primera vez: `config/` (ambientes, perfiles, umbrales), `lib/` (cliente-parabank, flujos, datos, escenario, resumen) y `escenarios/`.
   - Por HU: la operación en `lib/cliente-parabank.ts` (checks + tags `{flujo, hu, operacion}` + `name` fijo), la función en `lib/flujos.ts`, `escenarios/<flujo>.ts` (con `crearEscenario`), su peso en `escenarios/recorrido-cliente.ts` y su p(95) en `config/umbrales.ts`.
   - Usa los textos, rutas y campos que fija la HU refinada; si difieren de la especificación, gana la HU y actualiza `context/performance.md`.
   - Incluye **siempre** las protecciones (sitio público: solo smoke, sin registro) y el `handleSummary` con el contrato de `resumen.json`.
4. **Verifica sin carga**: en `ai-testing-framework/performance/`, `npm run verificar` (tipos + `k6 inspect` de todos los escenarios × perfiles + protecciones). Debe terminar en ✔.
5. **Ejecuta solo con autorización del QA**, empezando por `npm run escenario -- <flujo> --perfil smoke` contra la réplica local (avisa que el `setup` restaura su BD; si el QA usa su réplica en el 8080, ofrécele una instancia aislada en otros puertos). Perfiles con carga: solo réplica (`dev`).
6. **Interpreta**: tabla de umbrales (✔/✘ con valor medido), errores y checks fallidos por operación; separa causas del script de problemas de la aplicación (tiempos o errores reales → posible defecto, con evidencia del dashboard).
7. **Registra** en `ai-testing-framework/testcases/<ID>/performance.md`: escenario, perfil, ambiente, fecha, valores medidos por umbral, veredicto, ruta del dashboard y, si el equipo lo acuerda, la propuesta de umbral definitivo para la estrategia.
8. **Entrega**: archivos generados, comandos ejecutados con su resultado real, `npm run reporte` (Allure) y pendientes (umbrales a validar).

## Reglas
- Nunca desactives las protecciones del sitio público ni ejecutes carga contra él.
- No cambies umbrales para "hacer pasar" una prueba; un umbral nuevo se acuerda con el equipo y se marca SUPUESTO hasta validarse.
- No modifiques `scripts/run.mjs` ni el contrato de `resumen.json` sin actualizar `context/performance.md`.
- Solo datos sintéticos; nunca leas ni imprimas `.env`. No hagas commit ni push sin pedido del QA.
