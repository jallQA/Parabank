---
applyTo: "ai-testing-framework/**"
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Flujo de trabajo (orquestación)

**Arquitectura (dic 2026):** un solo **bucle** conduce el flujo cargando la **skill** de cada etapa (el *cómo*) y usando **tools** (`ai-testing-framework/tools/*.py`: compuertas y `--apply` = límites duros, el *qué*). Solo se invocan **subagentes** donde aporta de verdad: revisión independiente con contexto fresco (`spec-reviewer`, `qa-reviewer`, `automation-integrator` para el PR de la automatización) y autocorrección en paralelo con contexto descartable (`qa-healer`). La skill `orquestar-qa` es el conductor.

```
HU (backlog/) ─► [skill analizar-hu] ─► ¿READY y sin preguntas bloqueantes? ──no──► Preguntas al PO ─► HU corregida ─┐
      ▲                                      │ sí                                                                     │
      └──────────────────────────────────────┼─────────────────────────────────────────────────────────────────────┘
                                             ▼
             [skill redactar-spec] ─► [👥 subagente spec-reviewer] ─► 👤 APRUEBA spec
                                                                │
             [skill estrategia-qa] ─► [👥 subagente qa-reviewer: qa-plan] ─► 👤 APRUEBA qa-plan
                                                                │
      catálogo Jira/local ─► [skill disenar-casos] ─► [👥 subagente qa-reviewer: test-cases]
                                                                │
            [skill refinar-casos] (👤 indica diferencias ⇄ ajustes) ─► 👤 APRUEBA test-cases
                                                                │
            [skill estrategia-automatizacion] (manual vs automatizado) ─► 👤 acepta propuesta
                                                                │
      [skill automatizar-casos] (MCP Playwright + automation-web | automation-api; Appium: automation-movil) ─► web/ · movil/ → Allure
                                                                │  falla por cambios en la app
                                [👥 subagente qa-healer] (MCP: diagnostica y autocorrige, separa defectos)
                                                                │
   [skill integrar-automatizacion] + [👥 subagente automation-integrator] (revisa el PR → integra en qa/automation, NUNCA main) ─► 👤 APRUEBA pase a PROD
                                                                │
                           [skill publicar-testplan] (simulación → 👤 confirma → --apply) ─► Jira: Plan de Pruebas
                                                                   (skill publicar-xray en pausa)
```
`backlog/` = `ai-testing-framework/backlog/` (HU-XX.md, traídas de Jira con `fetch_hu HU-XX`).
👤 = aprobación humana registrada con `node ai-testing-framework/aiqe.mjs history approve <ID> <etapa> --by <nombre>`.
👥 = subagente (contexto propio e independiente); el resto son skills que el bucle principal carga.

## Skill vs subagente vs tool (regla práctica)
- **Skill** (`ai-testing-framework/skills/<n>/SKILL.md`): el procedimiento de una etapa. Progressive disclosure: solo su `description` está siempre en contexto; el cuerpo se carga al usarla. Casi todas las etapas son skills.
- **Subagente** (`ai-testing-framework/agents/<n>.md`): se reserva para revisión escéptica e independiente (que el autor no se auto-apruebe) y para autocorrección en paralelo con muchos scripts rotos (contexto descartable).
- **Tool** (`ai-testing-framework/tools/*.py` + MCP Playwright): acciones y **límites duros**. Las compuertas (`node ai-testing-framework/aiqe.mjs history gate`), las aprobaciones (`approve`) y los `--apply` son tools: no se saltan desde una skill.

## Publicación en Jira (Plan de Pruebas) — reemplaza a Xray por ahora
En vez de Xray, la skill `publicar-testplan` publica en Jira con `node ai-testing-framework/aiqe.mjs testplan` (simulación por defecto; `--apply` solo con confirmación humana). Nombres de tipos, estados y campos en `ai-testing-framework/.env` (`ai-testing-framework/.env.example`, sección *Jira Plan de Pruebas*). Jira Cloud.
- **Plan de Pruebas** (issue, ya configurado en Jira): se crea cuando el plan está aprobado (`qa-plan` vigente).
- **Estrategia de pruebas** (subtarea del Plan): pasa a **Listo** al aprobarse el plan (`qa-plan`).
- **Casos de prueba** (una subtarea por caso, dentro del Plan): nacen **En curso**; pasan a **Listo** cuando los aprueban los tres amigos y el revisor da conformidad (etapa `test-cases`: `qa-reviewer = APPROVED` + `node ai-testing-framework/aiqe.mjs history approve <ID> test-cases`). Un caso que no se usará → **Inactivo** (`"active": false` en `cases.json`).
- **Resultado** (campo de la subtarea del caso): **Exitoso** si la ejecución (manual o automatizada) pasa, **Fallido** si no da el resultado esperado (`node ai-testing-framework/aiqe.mjs testplan result <ID> <caso> exitoso|fallido`). Las ejecuciones manuales y las automatizadas (web/API con Playwright y móvil con Appium, vía `automatizar-casos`/`qa-healer`; evidencia en el reporte Allure) se reflejan ahí.
La skill `publicar-xray` queda **en pausa** (decisión del equipo, 17/12/2026); la conexión a Xray Cloud se mantiene configurada para cuando se retome.

## HU final en Jira
Solo para HU que ya existen en Jira. El ID sigue siendo HU-XX: `push_hu HU-04` resuelve la clave (APQ-301) por el título «Parabank: HU-04 · …». Una HU sin ticket en Jira no se sube: el equipo la crea con ese título y se trae con `fetch_hu HU-XX`. Cerrado el análisis (READY, sin bloqueantes), la skill `analizar-hu` redacta la versión final en `ai-testing-framework/backlog/<ID>.md`, la registra con `node ai-testing-framework/aiqe.mjs history save` y la sube a la descripción de Jira con `node ai-testing-framework/aiqe.mjs push_hu <ID>` (simulación) y `--apply` solo con confirmación humana. Se sube lo que hay en la sección `## Descripción`, en formato wiki de Jira, y los componentes de la línea `**Componentes:**` (solo los que ya existen en el proyecto; `node ai-testing-framework/aiqe.mjs push_hu <ID> --list-components` los lista). Los componentes que aún no existen se suben como etiqueta provisional `comp-<nombre>` hasta que un admin los cree (`node ai-testing-framework/aiqe.mjs push_hu <ID> --suggest-header "A, B"` arma ambas líneas).

## Diseño en la spec
Además de `requirements`, `design` y `tasks`, la skill `redactar-spec` genera cuando aplica:
- `api.yaml`: borrador de contrato OpenAPI 3, si la HU expone o consume servicios.
- `screens.md`: flujo de pantallas (Mermaid) y wireframes de baja fidelidad, si la HU tiene interfaz. Figma es opcional (requiere el conector de Figma).
- `wireframes.html`: junto con `screens.md`, wireframe navegable autocontenido; se abre con doble clic en cualquier navegador (funciona igual con Claude Code o GitHub Copilot, sin cuentas ni conectores).
Todos entran en la revisión y en la aprobación de la etapa `spec`: si cambian, la aprobación caduca.

## Compuertas (las aplica `node ai-testing-framework/aiqe.mjs history gate <ID> --for <etapa>`)
| Etapa | Requiere | Salida |
|---|---|---|
| `spec` | análisis READY y 0 preguntas bloqueantes | `ai-testing-framework/specs/<ID>/{requirements,design,tasks}.md`, `api.yaml`, `screens.md` y `wireframes.html` si aplican, `review.md` |
| `qa-plan` | `spec` aprobada y vigente | `ai-testing-framework/specs/<ID>/qa-strategy.md`, `qa-review.md` |
| `test-cases` | `qa-plan` aprobada y vigente | `ai-testing-framework/testcases/<ID>/cases.json`, `cases.md`, `review.md` |
| (automatización) | `test-cases` aprobada y vigente (`gate --for publish`) | `ai-testing-framework/testcases/<ID>/automation.md` (propuesta, no se aprueba formalmente) |
| `publish` | `test-cases` aprobada y vigente | Jira: `ai-testing-framework/testcases/<ID>/published-jira.json` · Xray (en pausa): `published.json` |

**Una aprobación caduca** si cambia la HU o cambia el artefacto aprobado: hay que revisar y aprobar de nuevo. Eso impide publicar casos distintos a los que el QA revisó.

## Invocación (ejemplos)
- "Orquesta la HU HU-04" / "flujo completo" → skill `orquestar-qa`
- "Trae las HU de Jira" → `node ai-testing-framework/aiqe.mjs fetch_hu HU-01 HU-02 HU-03 HU-04` · "Analiza la HU HU-04" → skill `analizar-hu`
- "Genera la spec" → skill `redactar-spec` · "Revisa la spec" → subagente `spec-reviewer`
- "Define la estrategia de QA" → skill `estrategia-qa` · "Revisa el plan de QA" → subagente `qa-reviewer` (qa-plan)
- "Diseña los casos y la data" → skill `disenar-casos` · "Revisa los casos" → subagente `qa-reviewer` (test-cases)
- "Ajustemos los casos" → skill `refinar-casos` (pregunta casos con diferencias, dónde corregir y pide aprobación)
- "¿Qué automatizamos?" → skill `estrategia-automatizacion` (genera `ai-testing-framework/testcases/<ID>/automation.md`)
- "Automatiza los casos" → skill `automatizar-casos` (pregunta web/api/móvil; usa `automation-web`/`automation-api`/`automation-movil`; frameworks en `ai-testing-framework/context/automation.md` y `automation-movil.md`)
- "Prueba de performance / carga de HU-04" → skill `performance-k6` (k6; solo smoke en el sitio público)
- "Corrige los scripts que fallan" → subagente `qa-healer` (`ai-testing-framework/testcases/<ID>/healing.md`)
- "Revisa el PR e integra la automatización" → skill `integrar-automatizacion` con el subagente `automation-integrator` (revisión independiente del PR; integra en `qa/automation` —nunca `main`— y registra `ai-testing-framework/testcases/<ID>/integration.md`; el pase a PROD es aprobación humana)
- "Publica el Plan de Pruebas en Jira" → skill `publicar-testplan` (Plan + subtareas de estrategia y casos; estados En curso/Listo/Inactivo; campo Resultado)
- "Publica los casos en Xray" → skill `publicar-xray` (**en pausa**; solo si se retoma Xray)
- Ni las skills ni los subagentes aprueban por el humano ni publican sin su confirmación.
