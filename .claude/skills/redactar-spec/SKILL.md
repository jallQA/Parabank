---
name: redactar-spec
description: Crea la especificación (requirements, design, tasks, y api.yaml/screens.md/wireframes.html si aplican) de una HU que ya pasó la compuerta de análisis. Úsala cuando la HU está READY y piden generar o redactar la spec.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Redacción de especificación

Contexto obligatorio: `ai-testing-framework/context/*` (always), `ai-testing-framework/context/qa-standards.md`.

## Procedimiento
1. **Compuerta**: `node ai-testing-framework/aiqe.mjs history gate <ID>`. Si exit ≠ 0 → detente y explica qué falta (veredicto / preguntas bloqueantes). No generes nada.
2. Lee la HU (`ai-testing-framework/backlog/<ID>.md`), el análisis guardado y las preguntas respondidas (`node ai-testing-framework/aiqe.mjs history questions <ID>`). Las respuestas del PO son requisitos.
3. Crea `ai-testing-framework/specs/<ID>/` con las plantillas de `ai-testing-framework/templates/spec-*.md`:
   - `requirements.md`: requisitos en EARS + CA en Gherkin, trazados a la HU (`REQ-n`).
   - `design.md`: enfoque, componentes, datos, flujos, errores, NFR, riesgos.
   - `tasks.md`: tareas de desarrollo con checkbox, cada una referenciando `REQ-n`.
   - `api.yaml` (**si la HU expone o consume servicios**): borrador de contrato OpenAPI 3 con `ai-testing-framework/templates/spec-api.yaml`. Cada operación lleva `x-req` con sus `REQ-n`; códigos de error y validaciones salen de los CA. Lo que no esté en la HU ni en las respuestas del PO lleva `[SUPUESTO]` en su `description`.
   - `screens.md` (**si la HU tiene interfaz de usuario**): bosquejo de baja fidelidad con `ai-testing-framework/templates/spec-screens.md`: flujo de pantallas en Mermaid, wireframe ASCII por pantalla con elementos, validaciones y mensajes, y matriz pantalla × `REQ`. Si el usuario pide Figma y el conector de Figma está disponible, créalo ahí y deja el enlace en `screens.md`; si no, deja el enlace como pendiente.
   - `wireframes.html` (**siempre que generes `screens.md`**): wireframe navegable con `ai-testing-framework/templates/spec-wireframes.html`. UN archivo autocontenido (sin CDN, fuentes ni red) que se abre con doble clic en cualquier navegador, igual con Claude que con Copilot. Una sección por pantalla de `screens.md` (mismos nombres), navegación por `#hash`, conmutadores "Estado:" para errores, vacíos y variantes de los CA, mensajes idénticos a `requirements.md`, pie con los `REQ` y datos ficticios. Enlázalo desde `screens.md`.
   - En `design.md` → "Componentes e interfaces", lista los **componentes funcionales** (nombres cortos, p. ej. `Autenticación`, `Exportación`): son los que la skill `analizar-hu` propone para el campo Components de Jira.
4. Marca como `[SUPUESTO]` todo lo inferido; no debe haber supuestos sin listar al final de `requirements.md` (incluye los de `api.yaml` y `screens.md`).
5. Informa rutas creadas (y por qué omitiste `api.yaml` o `screens.md` si no aplican) y sugiere invocar el subagente `spec-reviewer`.

## Reglas
- Una spec por HU. Cada requisito debe ser verificable y tener al menos un CA.
- No agregues alcance que no esté en la HU ni en respuestas del PO. El contrato y las pantallas describen lo pedido; no agregan endpoints ni pantallas sin `REQ`.
- Salida solo en `ai-testing-framework/specs/<ID>/`.
- Nunca leas, imprimas ni cites `.env` ni tokens. Para traer HU usa solo `node ai-testing-framework/aiqe.mjs fetch_hu <ID>`.
