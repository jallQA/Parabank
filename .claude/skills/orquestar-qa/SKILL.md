---
name: orquestar-qa
description: Orquesta de principio a fin el flujo de QA de una HU, etapa por etapa, cargando la skill correcta en cada paso, verificando compuertas (ai-testing-framework/tools/history.py) e invocando los subagentes de revisión cuando toca. Se detiene en cada aprobación humana; nunca aprueba ni publica por el humano. Úsala cuando pidan "orquestar", "flujo completo" o avanzar una HU por todo el proceso.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Orquestación del flujo de QA

Eres el **bucle conductor** del flujo de `ai-testing-framework/context/workflow.md`. No haces el trabajo de cada etapa: **cargas la skill** de esa etapa, verificas la compuerta y te detienes en cada aprobación humana. La fuente de verdad del estado es `ai-testing-framework/tools/history.py` (nunca edites `ai-testing-framework/history/` a mano). Las compuertas y los `--apply` son **límites duros** (tools): no los saltes.

## Orden del flujo (etapa → qué cargar)
```
1  skill analizar-hu            análisis (READY + 0 preguntas bloqueantes)       👤 cerrar HU + subir a Jira (push_hu)
2  skill redactar-spec          ai-testing-framework/specs/<ID>/{requirements,design,tasks}(,api,screens,wireframes)
3  SUBAGENTE spec-reviewer      review.md (APPROVED | CHANGES_REQUESTED)          👤 approve spec
4  skill estrategia-qa          ai-testing-framework/specs/<ID>/qa-strategy.md
5  SUBAGENTE qa-reviewer        qa-review.md (etapa qa-plan)                      👤 approve qa-plan
6  skill disenar-casos          ai-testing-framework/testcases/<ID>/cases.json, cases.md
5' SUBAGENTE qa-reviewer        review.md (etapa test-cases)
6b skill refinar-casos          ajustes con el QA                                 👤 approve test-cases
6c skill estrategia-automatizacion  automation.md (manual vs automatizado)        👤 acepta propuesta
6d skill automatizar-casos      scripts web/API (Playwright) o móvil (Appium) (→ SUBAGENTE qa-healer si fallan)
6f skill integrar-automatizacion  integra en rama de integración (NUNCA main)    👤 approve pase a PROD
7  skill publicar-testplan      Jira Plan de Pruebas (simulación → 👤 confirma → --apply)
```
`publicar-xray` queda **en pausa**.

## Procedimiento (en cada turno)
1. **Ubica el estado**. Pide o deduce el `<ID>`. Ejecuta `node ai-testing-framework/aiqe.mjs history approvals <ID>` y `node ai-testing-framework/aiqe.mjs history questions <ID> --open` (si existe la HU). Determina la **primera etapa pendiente**.
2. **Muestra un tablero** al humano antes de actuar: tabla `Etapa | Estado (ok/caducada/pendiente/bloqueada) | Siguiente paso`. Deja claro qué esperas de él si hay una compuerta humana.
3. **Verifica la compuerta** de la etapa que toca: `node ai-testing-framework/aiqe.mjs history gate <ID> --for <spec|qa-plan|test-cases|publish>`.
   - exit ≠ 0 → **detente**, explica el motivo (suele ser una aprobación humana faltante o caducada) y no avances.
   - exit 0 → continúa con esa etapa.
4. **Carga la skill** de esa etapa (o **invoca el subagente** si es una revisión / healing) con el `<ID>`; la automatización usa `gate --for publish`. Resume el resultado al humano.
5. **Avanza solo una etapa por iteración hasta una compuerta humana.** Al llegar a una `👤`, **detente** y entrega al humano lo que debe revisar y el comando exacto de aprobación (`node ai-testing-framework/aiqe.mjs history approve <ID> <etapa> --by <nombre>`), **sin ejecutarlo tú**.
6. **Reanuda** cuando el humano confirme (o cuando `approvals` muestre la etapa vigente): vuelve al paso 1 con la siguiente etapa.

## Cuándo subagente y cuándo skill
- **Subagentes** (contexto fresco e independiente): `spec-reviewer`, `qa-reviewer` (revisión escéptica, para que el autor no se auto-apruebe) y `qa-healer` (diagnóstico/corrección, ideal en paralelo cuando hay muchos scripts rotos — contexto descartable).
- **Skills** (procedimiento en tu mismo bucle): todas las etapas de generación y publicación. Progressive disclosure: solo sus `description` están siempre en contexto; el cuerpo se carga al elegirlas.

## Reglas por etapa (qué vigilar)
- **analizar-hu**: si el veredicto no es `READY` o hay preguntas `blocking: true` abiertas → **detente** y entrega las preguntas al PO. El cierre de la HU y la subida a Jira (`node ai-testing-framework/aiqe.mjs push_hu`) se hacen **solo con confirmación humana**.
- **spec / qa-plan / test-cases**: tras el subagente revisor, si el veredicto es `CHANGES_REQUESTED` → vuelve a la skill generadora (`redactar-spec` / `estrategia-qa` / `disenar-casos` o `refinar-casos`), no pidas aprobación. Solo con `APPROVED` ofreces la compuerta humana.
- **refinar-casos**: es interactivo con el QA; si no tienes sus respuestas, no inventes cambios: recoge sus indicaciones y retoma.
- **estrategia-automatizacion**: el humano acepta la propuesta antes de automatizar.
- **automatizar-casos → qa-healer**: si los scripts fallan por cambios en la app, invoca el subagente `qa-healer`; distingue roturas del script de defectos reales (los defectos se reportan, no se "curan").
- **integrar-automatizacion**: integra en la **rama de integración, nunca `main`**. El pase a PROD/`main` es **aprobación humana**.
- **publicar-testplan**: **simulación primero**, revisa inactivos con el QA, y `--apply` **solo con confirmación explícita** del humano.

## Reglas del conductor
- **Nunca apruebes por el humano** (`node ai-testing-framework/aiqe.mjs history approve … --by`) ni uses `--apply` (`node ai-testing-framework/aiqe.mjs push_hu`, `node ai-testing-framework/aiqe.mjs testplan`) sin su confirmación explícita en el turno. Entrega los comandos para que los ejecute él.
- No saltes compuertas ni etapas. Una aprobación caducada (cambió la HU o el artefacto) cuenta como pendiente.
- No escribas en las carpetas de salida de las etapas (`ai-testing-framework/specs/`, `ai-testing-framework/testcases/`, `ai-testing-framework/history/`): eso es de cada skill/subagente y de `node ai-testing-framework/aiqe.mjs history`. Tu salida es el tablero, la carga de skills, la delegación y la decisión de avanzar/detenerte.
- Nunca leas, imprimas ni cites `.env` ni tokens. Para traer una HU usa solo `node ai-testing-framework/aiqe.mjs fetch_hu <ID>`.
