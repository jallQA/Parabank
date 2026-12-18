---
name: analizar-hu
description: Analiza una Historia de Usuario (detecta ambigüedades, propone ejemplos de criterios de aceptación y genera preguntas para el PO) consultando primero el historial para no gastar tokens. Úsala cuando pidan analizar una HU, revisar su calidad o preparar preguntas para el PO.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Análisis de HU

Contexto obligatorio: `ai-testing-framework/context/token-policy.md`, `ai-testing-framework/context/hu-quality-criteria.md`, `ai-testing-framework/context/qa-standards.md`.

## Origen de la HU
- **Convención en Jira**: cada HU de ParaBank tiene el título «Parabank: HU-XX · Texto». El ID del framework es siempre **HU-XX** (archivo `ai-testing-framework/backlog/HU-XX.md`, casos `TC-HUXX-…`, tags `@HU-XX`, historial); la clave de Jira (p. ej. APQ-301) se usa solo para hablar con Jira y queda en la línea `**Fuente:**` del archivo. Mapa: `node ai-testing-framework/aiqe.mjs jira_hu listar`.
- **Traer de Jira** (fuente principal desde el 17/12/2026: HU-01 = APQ-11, HU-02 = APQ-299, HU-03 = APQ-300, HU-04 = APQ-301): `node ai-testing-framework/aiqe.mjs fetch_hu HU-04` (o por clave: `fetch_hu APQ-301`) → `ai-testing-framework/backlog/HU-04.md`.
- **Jira es la única fuente** de las HU (la carpeta `hu/` se retiró el 17/12/2026). Una HU nueva se crea primero en Jira con el título «Parabank: HU-XX · Texto» y luego se trae con `fetch_hu`.
- `push_hu` acepta `HU-XX` (resuelve la clave por el título); si la HU aún no está en Jira, no se usa.

## Procedimiento
1. **Historial primero**: `node ai-testing-framework/aiqe.mjs history lookup ai-testing-framework/backlog/<ID>.md`
   - `HIT` → entrega el análisis guardado y las preguntas abiertas. FIN.
   - `CHANGED` → analiza solo el `diff`; no repitas preguntas respondidas.
   - `NEW` → análisis completo.
2. Evalúa INVEST y el checklist de ambigüedad. Cita la frase exacta de la HU en cada hallazgo.
3. Propón **ejemplos de criterios de aceptación** en Gherkin (feliz, validación, límite, error, permisos). Márcalos como *propuesta*, no como definitivos.
4. Redacta **preguntas para el PO**: concretas, una idea por pregunta, con opciones de respuesta cuando sea posible, marcando `blocking: true/false`.
5. Emite veredicto: `READY | NEEDS_CLARIFICATION | NOT_READY`.
6. Persistir (en este orden):
   - Escribe el informe con `ai-testing-framework/templates/analysis-report.md` en un archivo temporal.
   - `node ai-testing-framework/aiqe.mjs history save <ID> --hu ai-testing-framework/backlog/<ID>.md --analysis <tmp> --verdict <V>`
   - Escribe preguntas en JSON `[{"text": "...", "blocking": true}]` y `node ai-testing-framework/aiqe.mjs history ask <ID> --file <json>`
7. Responde al usuario con: veredicto, top hallazgos, preguntas para el PO (listas para copiar) y siguiente paso.

## HU final → backlog y Jira (solo tras decisión humana y si la HU ya está en Jira)
Cuando el humano da por cerrada la HU (veredicto READY, preguntas del PO respondidas). Si la HU aún no tiene ticket en Jira, no hay subida: entrega al QA la versión final para que el equipo la cree en Jira con el título «Parabank: HU-XX · Texto».
1. Redacta la **versión final** en `ai-testing-framework/backlog/<ID>.md`: actualiza la sección `## Descripción` (historia + criterios de aceptación acordados) en **formato wiki de Jira** (`h2.`, `*negrita*`, `* viñetas`, `{code}`), porque se sube tal cual. Del encabezado solo puedes cambiar la línea `**Componentes:**`; el resto de metadatos no se toca.
   - **Componentes**: propónlos a partir de la HU y, si existe, de `ai-testing-framework/specs/<ID>/design.md` ("Componentes e interfaces"). Crúzalos con los del proyecto: `node ai-testing-framework/aiqe.mjs push_hu <ID> --list-components`. Muestra al humano cuáles existen y cuáles faltan. Tras su confirmación, genera las líneas con `node ai-testing-framework/aiqe.mjs push_hu <ID> --suggest-header "A, B, C"` y cópialas tal cual al encabezado: los que existen van a `**Componentes:**` y los que no, como etiqueta provisional `comp-<nombre>` en `**Etiquetas:**` (se conservan las etiquetas que ya tenía). Los componentes no se crean: se informan para que un admin de Jira los cree; cuando existan, vuelve a ejecutar `--suggest-header`, que los pasa a Components y quita su etiqueta provisional.
2. Re-registra esa versión: `node ai-testing-framework/aiqe.mjs history save <ID> --hu ai-testing-framework/backlog/<ID>.md --analysis <tmp> --verdict READY`.
3. Simulación: `node ai-testing-framework/aiqe.mjs push_hu <ID>` y muestra el diff al humano.
4. Solo con confirmación explícita en esta conversación: `node ai-testing-framework/aiqe.mjs push_hu <ID> --apply` (guarda respaldo en `ai-testing-framework/history/<ID>/jira-prev-*.md`). Verifica con `node ai-testing-framework/aiqe.mjs fetch_hu <ID>` → `(sin cambios)`.

## Reglas
- Nunca uses `node ai-testing-framework/aiqe.mjs push_hu --apply` sin confirmación explícita del humano.
- No inventes reglas de negocio: lo no dicho es una pregunta, no un supuesto.
- No generes la spec; eso es de la skill `redactar-spec`.
- Si el usuario trae respuestas del PO: regístralas con `node ai-testing-framework/aiqe.mjs history answer` y reanaliza solo lo afectado.
- Salida solo en `ai-testing-framework/history/` (vía CLI).
- Nunca leas, imprimas ni cites `.env` ni tokens. Para traer HU usa solo `node ai-testing-framework/aiqe.mjs fetch_hu <ID>`.
