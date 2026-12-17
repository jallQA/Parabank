<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->
# ai-testing-framework (agentes de QA)

Framework de agentes de QA (base: AGENTQE / AIQE) adaptado a **ParaBank** (web + API hoy; móvil en esqueleto). Responde siempre en español. Las reglas del `CLAUDE.md` de la raíz (proyecto, datos sintéticos, forma de trabajo) tienen prioridad.

- Todo se ejecuta **desde la raíz del repositorio**. Herramientas Python con el lanzador multiplataforma: `node ai-testing-framework/aiqe.mjs <herramienta> …` (Windows, Mac y Linux).
- Arquitectura: **un bucle** orquesta **skills** (el *cómo* de cada etapa, en `ai-testing-framework/skills/`) y **tools** (`ai-testing-framework/tools/*.py`, el *qué* y los límites duros: compuertas y `--apply`), e invoca **subagentes** solo para revisión independiente (`spec-reviewer`, `qa-reviewer`) y autocorrección en paralelo (`qa-healer`). La skill `orquestar-qa` conduce el flujo.
- Flujo (skills salvo donde diga *subagente*): `analizar-hu` → `redactar-spec` → *subagente* `spec-reviewer` → `estrategia-qa` → *subagente* `qa-reviewer` → `disenar-casos` → *subagente* `qa-reviewer` → `refinar-casos` → `estrategia-automatizacion` → `automatizar-casos` (web/API: `automation-web`/`automation-api`; móvil: `automation-movil`; performance: `performance-k6`; → *subagente* `qa-healer` si fallan) → `integrar-automatizacion` → `publicar-testplan`, con aprobación humana entre etapas (`history approve`). `integrar-automatizacion` integra en una rama de integración, nunca en `main`. `publicar-testplan` publica en Jira Cloud un **Plan de Pruebas**; `publicar-xray` queda **en pausa**. Detalle en `ai-testing-framework/context/workflow.md`.
- Nunca apruebes en nombre del humano ni uses `--apply` al publicar sin su confirmación.
- Conexión con Jira (solo lectura): `node ai-testing-framework/aiqe.mjs verificar_jira`.
- HU de entrada: en Jira (proyecto APQ) con título «Parabank: HU-XX · Texto» → `node ai-testing-framework/aiqe.mjs fetch_hu HU-XX` (→ `ai-testing-framework/backlog/HU-XX.md`; el ID siempre es HU-XX y la clave de Jira se resuelve con `jira_hu`). Jira es la única fuente de las HU. Credenciales en `ai-testing-framework/.env` (**nunca** leas, imprimas ni pegues `.env`).
- **Antes de analizar** una HU: `node ai-testing-framework/aiqe.mjs history lookup ai-testing-framework/backlog/<ID>.md` y sigue `ai-testing-framework/context/token-policy.md`.
- Criterios y estándares al analizar/especificar: `ai-testing-framework/context/hu-quality-criteria.md`, `ai-testing-framework/context/qa-standards.md`.
- Fuente de verdad: `ai-testing-framework/skills/`, `ai-testing-framework/agents/` y `ai-testing-framework/context/`. Tras editarlos: `node ai-testing-framework/aiqe.mjs sync_agents`.
- Skills en `.claude/skills/`; subagentes en `.claude/agents/` (raíz del repo).
