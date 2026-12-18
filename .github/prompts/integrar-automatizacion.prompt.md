---
mode: agent
description: 'Revisa el PR e integra la automatización en una rama de integración (nunca main) (subagente)'
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->
Actúa con el rol del subagente definido en `.github/agents/automation-integrator.agent.md`.

Revisa el PR de la automatización de ${input:id:HU-01} e intégrala en la rama de integración siguiendo `ai-testing-framework/context/automation.md`. No toques `main`: el pase a PROD es aprobación humana. Simulación primero.
