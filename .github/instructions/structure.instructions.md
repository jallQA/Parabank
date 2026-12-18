---
applyTo: "ai-testing-framework/**"
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Estructura del framework (`ai-testing-framework/`, se usa desde la raíz del repo)

```
ai-testing-framework/
  aiqe.mjs               Lanzador multiplataforma de las tools: node ai-testing-framework/aiqe.mjs <herramienta> …
  skills/                FUENTE ÚNICA (editable) del *cómo* de cada etapa (SKILL.md): analizar-hu, redactar-spec,
                         estrategia-qa, disenar-casos, refinar-casos, estrategia-automatizacion, automatizar-casos,
                         automation-web, automation-api, automation-movil, performance-k6, integrar-automatizacion, publicar-testplan,
                         publicar-xray (en pausa), orquestar-qa (conductor). Solo su `description` está siempre en contexto.
  agents/                FUENTE ÚNICA de los subagentes: spec-reviewer, qa-reviewer (revisión independiente) y qa-healer
  context/               Contexto persistente: producto, flujo, políticas, criterios, estándares, automatización (web, móvil) y performance
  templates/             Plantillas de HU, análisis, spec (incl. contrato API y pantallas), plan QA y casos
  tools/                 history · fetch_hu · push_hu · jira_hu · verificar_jira · testcases · testplan · techniques · net · env · sync_agents
                         (el *qué* y los límites duros: compuertas, aprobaciones y --apply son tools, no se saltan desde una skill)
  tests/                 Pruebas de las tools (node ai-testing-framework/aiqe.mjs test)
  backlog/               HU de entrada, siempre HU-XX.md, traídas de Jira (título «Parabank: HU-XX · …») con fetch_hu
  history/<ID>/          Caché: meta.json, vNNN.hu.md, vNNN.analysis.md, preguntas/respuestas y aprobaciones
  specs/<ID>/            requirements · design · tasks · api.yaml · screens.md · wireframes.html · review · qa-strategy · qa-review
  testcases/<ID>/        cases.json · cases.md (vista generada) · review.md · automation.md · automation-impl.md · healing.md ·
                         integration.md · performance.md · published-jira.json
  web/                   Automatización web y API: Playwright + playwright-bdd (Cucumber) + TypeScript + POM (context/automation.md)
  movil/                 Automatización móvil: Appium + Cucumber + TestNG, Java/Maven — esqueleto (context/automation-movil.md)
  performance/           Performance: k6 v2.4+ (TypeScript), dashboard de k6 + Allure (context/performance.md)
  reportes/              Allure Report 3: allure-results/{web,movil,performance} → allure-report (unificado)
  .env / .env.example    Credenciales Jira Cloud / Xray Cloud / Azure DevOps (solo .env.example se versiona)
  CLAUDE.framework.md    GENERADO: guía para Claude Code (la importa el CLAUDE.md de la raíz)

Raíz del repositorio (GENERADOS por sync_agents, no editar a mano):
  .claude/skills/ · .claude/agents/                              Claude Code
  .github/copilot-instructions.md · agents/ · prompts/ · instructions/   GitHub Copilot (.github/workflows/ no se toca)
  .mcp.json · .vscode/mcp.json                                   MCP de Playwright (playwright-test)
```

## Reglas
- Se editan `skills/`, `agents/` y `context/`; lo generado (`.claude/`, `.github/` salvo `workflows/`, `.mcp.json`, `.vscode/mcp.json`, `CLAUDE.framework.md`) no se toca a mano: `node ai-testing-framework/aiqe.mjs sync_agents`.
- Una skill/subagente escribe solo en sus carpetas de salida (ver cada archivo).
- Nunca editar `history/` a mano: usar `node ai-testing-framework/aiqe.mjs history`.
- Cada etapa solo inicia si `node ai-testing-framework/aiqe.mjs history gate <ID> --for <etapa>` devuelve exit 0 (ver `workflow.md`).
- Decidir **skill vs subagente vs tool**: procedimiento → skill; revisión independiente o paralelo descartable → subagente; acción o límite duro → tool (ver `workflow.md`).
- Las HU viven en Jira (proyecto APQ); el framework las trae con `fetch_hu` y no las edita allí sin confirmación (`push_hu --apply`). `replica-web/` y `docs/` quedan fuera del framework.
