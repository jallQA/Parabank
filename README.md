# Proyecto final · ParaBank (web + API)

QA asistido por IA para 3 flujos críticos: registro de cliente en banca digital web, apertura / creación de cuentas y transferencias entre cuentas del mismo banco.

## Estado (03/12/2026)

| | Detalle |
| :-- | :-- |
| **Qué se hizo** | Asesoría 1 completa (7 puntos): [asesoria1.md](docs/asesoria1/entregables/asesoria1.md) y [presentación interactiva](docs/asesoria1/entregables/presentacion.html). Todo se genera desde las fuentes de [docs/asesoria1/caso/](docs/asesoria1/caso/). El script principal `actualizar.js` toma datos de los documentos (equipo, agentes, días de regresión, riesgos), detecta qué fuente cambió y qué secciones revisar, y comprueba la consistencia entre el Excel, `plan.md`, `wbs.md` y `riesgos.md` (39 controles). |
| **Qué falta** | Confirmar los pendientes, verificar las citas en su fuente original y aplicar las correcciones del asesor. La Asesoría 2 ([docs/asesoria2/Asesoria2.md](docs/asesoria2/Asesoria2.md)) todavía no se inicia. |
| **Dudas** | 1) Fuente y periodo de los «4 días» de regresión · 2) Cuántas regresiones hay al año y cuánto cuesta la IA (para el ahorro anual neto) · 3) Ventana de planificación: 4 semanas (Excel B32) u 11 · 4) La hoja «Valor ganado» usa BAC = 45 h (horas de automatización) en lugar de las 147,25 h del PERT: ¿el control de avance es solo de la automatización? |
| **Hecho con IA** | Claude (Claude Code) hizo, con revisión del equipo: la búsqueda de citas, la redacción de los 7 puntos, las fórmulas, el lector de fuentes, el script de actualización y la presentación. Decisiones del equipo: el enfoque del título, el alcance de los 3 flujos, el costo de S/ 45 por hora, los 3 problemas específicos y los datos del Excel. Autoría de `plan.md`, `wbs.md` y `riesgos.md`: a confirmar por el equipo. |

## Estructura

```
docs/asesoria1/
  caso/                        FUENTES: lo único que se corrige (equipo o asesor)
    Plan_Estimacion_QA.xlsx · propuesta-caso.md · plan.md · riesgos.md · wbs.md (y cualquier .md nuevo)
    proyecto-datos.js          lo que no está en los documentos: título, citas, Ishikawa, costo por hora, supuestos
  scripts/
    principal/actualizar.js    único comando que se ejecuta
    secundario/                lo usa el principal: lector-fuentes.js · calculos.js · contenido.js
      generados/               no editar: excel.generado.js · caso.generado.js
  entregables/                 para el asesor: asesoria1.md (generado) · presentacion.html
  revision/                    interno: revision.generado.md (cambios y consistencia) · fuentes.generado.json
  package.json                 npm run actualizar
docs/asesoria2/                próxima asesoría (sin iniciar)
```

## Si cambia algo (por ejemplo, una corrección del asesor)

1. Corrige la fuente en `docs/asesoria1/caso/` (un documento o `proyecto-datos.js`).
2. Ejecuta `node docs/asesoria1/scripts/principal/actualizar.js`, o `npm run actualizar` desde `docs/asesoria1/` (Node 18 o superior, sin dependencias).
3. Lee lo que muestra la consola o `docs/asesoria1/revision/revision.generado.md`: qué fuentes cambiaron, qué secciones revisar y qué documentos quedaron inconsistentes.
4. Abre o recarga `docs/asesoria1/entregables/presentacion.html`.
