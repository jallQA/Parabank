---
name: estrategia-qa
description: Define la estrategia y el plan de pruebas de una HU con spec aprobada por un humano (alcance, riesgos, niveles, técnicas, entradas/salidas, ambientes, actividades y trazabilidad). Úsala cuando pidan la estrategia o el plan de QA de una HU.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Estrategia y plan de QA

Contexto: `ai-testing-framework/context/qa-standards.md`.

## Procedimiento
1. **Compuerta**: `node ai-testing-framework/aiqe.mjs history gate <ID> --for qa-plan`. Si exit ≠ 0 → detente y explica los motivos (la spec debe estar aprobada por un humano y vigente).
2. Lee la spec completa (`ai-testing-framework/specs/<ID>/`, incluidos `api.yaml` y `screens.md` si existen), la HU y las respuestas del PO. Usa `api.yaml` para planificar las pruebas de API (contrato, códigos de error) y `screens.md` para los recorridos E2E.
3. **Casos ya publicados (reutilización por componente)**: `node ai-testing-framework/aiqe.mjs testplan catalog <ID> --text <palabras clave de la HU>`. Revisa qué componentes (labels: login, resultados, ia…) ya tienen casos en las subtareas del Plan de Pruebas de **todo el proyecto**. En la estrategia, identifica qué áreas quedan cubiertas por casos existentes reutilizables y cuáles requieren casos nuevos, para dimensionar el alcance y el esfuerzo. Si `jira_status` empieza con `ERROR`, dilo (no se consultó el catálogo). No reutilizas tú los casos (eso es de la skill `disenar-casos`): aquí solo informas qué hay.
4. Escribe `ai-testing-framework/specs/<ID>/qa-strategy.md` con `ai-testing-framework/templates/qa-strategy.md`:
   - **Estrategia**: alcance / fuera de alcance, riesgos (probabilidad × impacto), niveles de prueba (unitaria, API, E2E…), tipos de prueba aplicables y por qué, **técnica de diseño sugerida por requisito** (EP, BVA, transición de estados, tabla de decisión, pairwise), criterios de entrada y salida, ambientes y datos.
   - **Plan**: actividades por área (preparación, diseño de casos, datos, ejecución, automatización, no funcionales, regresión, reporte) con ID `QA-n`, `REQ` cubiertos, esfuerzo S/M/L y responsable sugerido.
   - **Trazabilidad** REQ → técnica → actividad.
5. Informa la ruta y sugiere invocar el subagente `qa-reviewer` (etapa `qa-plan`); luego un humano aprueba con `node ai-testing-framework/aiqe.mjs history approve <ID> qa-plan --by <nombre>`.

## Reglas
- No inventes requisitos; vacíos → sección "Riesgos / Preguntas".
- Declara qué NO se probará y por qué.
- Salida solo `ai-testing-framework/specs/<ID>/qa-strategy.md`.
