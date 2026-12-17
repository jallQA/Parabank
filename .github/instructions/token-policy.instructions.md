---
applyTo: "ai-testing-framework/**"
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Política de ahorro de tokens (historial primero)

**Antes de cualquier análisis de HU, ejecutar:**

```bash
node ai-testing-framework/aiqe.mjs history lookup ai-testing-framework/backlog/<ID>.md
```

| `status` | Significado | Qué hacer |
|----------|-------------|-----------|
| `HIT` | Misma HU (normalizada) ya analizada | Mostrar el análisis guardado (`analysis`). **No** re-analizar. Listar preguntas abiertas. |
| `CHANGED` | La HU cambió respecto a la última versión | Analizar **solo el `diff`**. Tratar `answered_questions` como resueltas: no volver a preguntarlas. Reutilizar hallazgos previos que el diff no toque. |
| `NEW` | Primera vez | Análisis completo. |

## Reglas
1. Tras analizar: `node ai-testing-framework/aiqe.mjs history save` (versión + análisis + veredicto) y `node ai-testing-framework/aiqe.mjs history ask` (preguntas; el CLI descarta duplicadas).
2. Cuando el PO responde: `node ai-testing-framework/aiqe.mjs history answer <ID> <Qn> "<texto>"` — nunca solo en chat.
3. No releer archivos que ya están en contexto; citar rutas en vez de pegar contenido.
4. Los agentes 2–4 leen el **análisis guardado**, no re-derivan la HU.
5. Normalización: el hash ignora mayúsculas y espacios; cambios de forma no invalidan la caché.
