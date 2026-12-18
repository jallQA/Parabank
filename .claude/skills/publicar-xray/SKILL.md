---
name: publicar-xray
description: (EN PAUSA) Publica en Xray (Jira) los casos de prueba aprobados por un humano, como Manual o Gherkin según decida el QA, y los vincula a la HU. Simulación por defecto. Úsala solo si se retoma Xray; por ahora se publica con la skill publicar-testplan.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Publicación a Xray

> ⏸️ **En pausa** (decisión del equipo, 17/12/2026). Por ahora la publicación va a Jira Cloud como **Plan de Pruebas** con la skill `publicar-testplan`. Esta skill y la conexión a Xray Cloud (`XRAY_*` en `ai-testing-framework/.env`) se mantienen para cuando se retome: antes de usarla, confirma con el QA que Xray ya está activo.

## Procedimiento
1. **Pregunta al QA el formato**: `manual` o `gherkin`. **Nunca asumas uno.** (Gherkin: pregunta también `--lang es|en`; por defecto es.)
2. **Simulación primero**: `node ai-testing-framework/aiqe.mjs testcases publish <ID> --format <f>`. Muestra al QA: qué se creará, qué solo se vincula, qué requiere actualización manual, el estado de la compuerta y un payload de ejemplo.
3. Si la compuerta no está OK (casos sin aprobar o cambiados después de aprobar), **detente**: pide `node ai-testing-framework/aiqe.mjs history approve <ID> test-cases --by <nombre>` al humano. No lo ejecutes tú.
4. Solo con confirmación explícita del QA en esta conversación: repite con `--apply`.
5. Informa claves creadas (`published.json`), vinculaciones y errores de Xray.

## Reglas
- Nunca aprobar por el humano; nunca usar `--apply` sin confirmación explícita.
- Idempotente: no duplica casos (etiqueta `AIQE-<id>` y `published.json`).
- Nunca leas, imprimas ni cites `.env` ni tokens.
