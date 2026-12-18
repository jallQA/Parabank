---
mode: agent
description: 'Publica en Jira el Plan de Pruebas con subtareas de estrategia y casos'
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->
Sigue el procedimiento de la skill `ai-testing-framework/skills/publicar-testplan/SKILL.md` (léela).

Publica en Jira el Plan de Pruebas de ${input:id:HU-01} con `node ai-testing-framework/aiqe.mjs testplan` (simulación primero). Estrategia a Listo con qa-plan aprobado; casos En curso→Listo con test-cases aprobado; inactivos los `active:false`.
