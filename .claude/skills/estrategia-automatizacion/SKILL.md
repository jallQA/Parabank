---
name: estrategia-automatizacion
description: Propone qué casos de prueba aprobados se ejecutan manualmente y cuáles se automatizan (y en qué nivel), con justificación, para que el QA decida antes de automatizar/publicar. Úsala cuando pregunten qué automatizar o pidan la estrategia de automatización.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Estrategia de automatización (manual vs automatizado)

Contexto: `ai-testing-framework/specs/<ID>/qa-strategy.md` (riesgos, niveles, regresión), `ai-testing-framework/specs/<ID>/api.yaml` y `screens.md` si existen, `ai-testing-framework/testcases/<ID>/cases.json`.

## Procedimiento
1. **Compuerta**: `node ai-testing-framework/aiqe.mjs history gate <ID> --for publish` (casos aprobados y vigentes). Si falla, detente y sugiere la skill `refinar-casos` o la aprobación pendiente.
2. **Evalúa cada caso** con estos criterios (puntúa 0–2 cada uno):
   | Criterio | Favorece automatizar si… |
   |---|---|
   | Repetibilidad / regresión | se ejecutará en cada release o es smoke |
   | Estabilidad | la regla y la pantalla/contrato no van a cambiar pronto |
   | Determinismo del resultado | el `then` es verificable por máquina (código, campo, mensaje exacto) |
   | Data | la data es preparable/sintética y reutilizable |
   | Riesgo / prioridad | High o cubre riesgo alto de la estrategia |
   | Costo | existe nivel barato (API/servicio) o reutiliza automatización existente |
   Favorece **manual**: validación visual/UX, exploratorio, usabilidad, accesibilidad subjetiva, integraciones sin ambiente estable, ejecución única, costo de automatizar > beneficio.
3. **Propón por caso**: `Automatizar` (nivel: **API**, **UI/E2E web**, **UI móvil** o **Performance** — este último para casos no funcionales de tiempo de respuesta, concurrencia o estabilidad, con la skill `performance-k6`; prefiere API si verifica el `then`; UI móvil solo si la HU aplica al canal móvil, y mientras no exista la app márcalo `Manual ahora → automatizar luego` con motivo "pendiente app móvil"; QA no automatiza nivel Unit: si un caso solo sería verificable con prueba unitaria, propónlo Manual o "Manual ahora → automatizar luego" con la nota "cobertura unitaria a cargo de desarrollo"), `Manual`, o `Manual ahora → automatizar luego` (con motivo). Marca candidatos a **smoke** y **regresión**.
4. Escribe `ai-testing-framework/testcases/<ID>/automation.md`: resumen (totales y % por decisión y nivel), tabla `ID | título | prioridad | decisión | nivel | smoke/regresión | puntaje | justificación`, y riesgos/precondiciones (data, ambientes, mocks).
5. **Pregunta al QA** si acepta la propuesta o qué casos cambia; ajusta `automation.md` según su respuesta. Si no tienes su respuesta, entrega la propuesta y deja la pregunta planteada.
6. Al aceptar: sugiere la skill `automatizar-casos` para implementar los casos `Automatizar` (UI/E2E web → skill `automation-web`, API → skill `automation-api`, UI móvil → skill `automation-movil`, Performance → skill `performance-k6`) y la skill `publicar-testplan` para publicar en Jira.

## Reglas
- **No modifiques `cases.json`** (caducaría la aprobación). Tu salida es solo `automation.md`.
- No decides por el QA: es una propuesta justificada. No publiques en Xray/Jira. Nunca leas ni imprimas `.env`.
