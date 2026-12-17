---
name: disenar-casos
description: Diseña casos de prueba y su data a partir de la estrategia aprobada. Consulta antes los casos ya publicados por componente (labels) y decide reutilización, y aplica partición de equivalencia, valores límite, transición de estados, tabla de decisión y pairwise (los cálculos los hace ai-testing-framework/tools/techniques.py). Úsala cuando pidan diseñar casos de prueba o su data.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Diseño de casos de prueba y data

Contexto: `ai-testing-framework/context/qa-standards.md` (técnicas), `ai-testing-framework/context/token-policy.md`. Si existen, usa `ai-testing-framework/specs/<ID>/api.yaml` (campos, tipos, límites y códigos de error para casos de API) y `ai-testing-framework/specs/<ID>/screens.md` (pantallas, elementos y mensajes para casos E2E).

## Procedimiento
1. **Compuerta**: `node ai-testing-framework/aiqe.mjs history gate <ID> --for test-cases` (estrategia aprobada y vigente). Si falla, detente.
2. **Catálogo primero (reutilizar por componente)**:
   - **Subtareas del Plan de Pruebas (Jira, todo el proyecto)**: `node ai-testing-framework/aiqe.mjs testplan catalog <ID> --text <palabras clave de la HU>` (o `--comp <label> ..` para filtrar por componente). Devuelve casos ya publicados agrupados `por_componente` (los labels funcionales: login, resultados, ia…). Esta es la fuente principal de reutilización (Xray está en pausa).
   - **Catálogo local**: `node ai-testing-framework/aiqe.mjs testcases catalog <ID> --no-jira --text <palabras clave>` para casos locales de otras HU.
   - **Compara por componente**: para cada caso que vayas a diseñar, busca en los candidatos del mismo componente uno con la misma intención. Decide `reuse` (ya sirve: registra `reuse.key` con la clave Jira de la subtarea), `update` (sirve con ajustes: marca para actualización manual y registra `reuse.key`) o `new`. Un caso cuyo componente no existe aún es `new`.
   - Si `jira_status` empieza con `ERROR`, **díselo al usuario**: el catálogo de Jira no se consultó y la reutilización puede estar incompleta.
3. **Elige técnica por regla** de la spec y justifícalo en `technique_rationale`:
   | Si la regla trata de… | Técnica |
   |---|---|
   | Rangos / límites numéricos o de fecha | BVA → `node ai-testing-framework/aiqe.mjs techniques bva --min .. --max .. --step ..` |
   | Clases de entrada (tipos, catálogos) | EP → `node ai-testing-framework/aiqe.mjs techniques ep-table --file ..` |
   | Estados y ciclo de vida | ST → `node ai-testing-framework/aiqe.mjs techniques states --file ..` |
   | Varias condiciones que combinan | Tabla de decisión (a mano) |
   | Muchos parámetros independientes | PAIRWISE → `node ai-testing-framework/aiqe.mjs techniques pairwise --file ..` (strength 3 si el riesgo lo justifica) |
   Los cálculos los hacen las herramientas, no tú; tú defines clases, rangos y restricciones. Si ninguna técnica aplica, dilo.
4. **Genera la data** en cada caso (`data`): valores concretos y reproducibles, sin datos personales reales.
5. Escribe `ai-testing-framework/testcases/<ID>/cases.json` con `ai-testing-framework/templates/cases.json`. Cada caso lleva `given/when/then` (sirve para exportar como Manual **o** Gherkin; el formato lo decide el QA al publicar).
6. Valida: `node ai-testing-framework/aiqe.mjs testcases validate <ID>` hasta que pase (incluye cobertura de todos los REQ).
7. Genera la vista legible: `node ai-testing-framework/aiqe.mjs testcases markdown <ID>` → `ai-testing-framework/testcases/<ID>/cases.md` (resumen por técnica, trazabilidad REQ → casos, índice y detalle con data). Regenérala **cada vez** que cambie `cases.json`; nunca la edites a mano.
8. Entrega: resumen por técnica (tómalo de `cases.md`, no lo cuentes a mano), cuántos reutilizados/nuevos y las rutas de `cases.json` y `cases.md`; sugiere el subagente `qa-reviewer` (etapa `test-cases`).

## Reglas
- Un caso = una intención verificable. IDs con la convención del equipo (`ai-testing-framework/context/hu-quality-criteria.md`): `TC-<HU sin guion>-CA<yy>-<nn>`, p. ej. `TC-HU04-CA02-01` (caso 01 del CA-02 de HU-04); si el caso sale de una regla sin CA, `RN<yy>` en lugar de `CA<yy>`. Las preguntas abiertas (P-xx) de la HU **no** generan casos hasta que el equipo decida la regla. `req` obligatorio (trazabilidad).
- `labels` del caso = **componente** (área funcional: login, resultados, busqueda, ia…). Son el eje de comparación/reutilización: ponlos consistentes con los ya usados en el proyecto (los ves en `por_componente` del catálogo) para que casen con casos reutilizables. Al publicar se vuelven `comp-<label>` en la subtarea de Jira.
- No inventes reglas: lo ambiguo va como pregunta, no como caso.
- No subas nada a Xray/Jira: eso es de las skills `publicar-testplan` / `publicar-xray` tras aprobación humana.
- `cases.json` es la fuente de verdad; `cases.md` es una vista generada.
- Salida solo `ai-testing-framework/testcases/<ID>/cases.json` y `ai-testing-framework/testcases/<ID>/cases.md` (y archivos temporales de entrada de técnicas fuera del repo).
- Nunca leas ni imprimas `.env`.
