# Política de uso de IA · ParaBank (web + API)

> Fuentes: `CLAUDE.md`, `plan.md` («Uso de IA»), `riesgos.md` (RP7, RP8, RP9), `proyecto-datos.js`. Lo que no consta en ellas está marcado **SUPUESTO** (propuesta a validar por el equipo).
> Dueño de la política: JLL (dueño de RP8 y RP9). Cumplimiento: ambos integrantes.

## 1. Herramientas

| Herramienta | Uso | Costo |
| :---- | :---- | :---- |
| IA en la nube: Claude / Gemini | Los 4 agentes de la sección 2 | SUPUESTO: 2 licencias Google AI Pro × S/ 73,99/mes = **S/ 147,98/mes** (precio oficial en soles, consultado el 03/12/2026). Referencia: Claude Pro USD 20/mes por usuario. |

## 2. Usos permitidos (agentes)

| Agente | Entrada | Salida | Revisa |
| :---- | :---- | :---- | :---- |
| Evaluador de requerimientos | Historias de usuario de los 3 flujos | Observaciones de ambigüedad y testabilidad | El integrante que no lo generó |
| Generador de casos | HU + criterios de aceptación | Casos de prueba (meta: 60) | El integrante que no lo generó |
| Automatizador de casos | Casos aprobados | Scripts Playwright + TypeScript | El integrante que no lo generó |
| Analizador de defectos | Reportes de Playwright / GitHub Actions (solo datos sintéticos) | Clasificación y causa probable de fallos | El integrante que no lo generó |

## 3. Datos: qué se puede y qué no se puede pasar a la IA

| Se puede | No se puede |
| :---- | :---- |
| HU, casos, código del repositorio, reportes de ejecución con **datos sintéticos** (Faker), URLs públicas de ParaBank | Datos reales de clientes · credenciales, tokens o el contenido de GitHub Secrets / `.env` · datos personales de los integrantes |

## 4. Revisión humana obligatoria

- Todo artefacto generado por IA lo revisa **el otro integrante** antes de entrar al repositorio (regla de `plan.md` y respuesta a RP7/RP9).
- Checklist de revisión: (a) el caso se traza a una HU; (b) el resultado esperado es verificable; (c) los selectores, endpoints y aserciones existen de verdad en ParaBank; (d) no hay datos reales ni secretos.
- Métrica I5: casos de IA aceptados / casos generados por IA × 100 ≥ **80 %** (SUPUESTO, `proyecto-datos.js`). Si se rechaza más del 20 %, se revisan los prompts (alerta temprana de RP9).

## 5. Trazabilidad (SUPUESTO)

- La descripción de cada pull request indica qué partes generó la IA y con qué herramienta.
- Los prompts que producen artefactos reutilizables se guardan en el repositorio junto al artefacto.

## 6. Incidentes (SUPUESTO)

Si un dato real o un secreto llega a un prompt o al repositorio: (1) se rota la credencial; (2) se elimina del historial; (3) se registra en `riesgos.md` (RP8) con la fecha y la acción tomada.
