# WBS y cronograma · ParaBank (web + API)

> Fuentes: `Plan_Estimacion_QA.xlsx` (hoja «PERT proyecto»: E = (O+4M+P)/6), `CLAUDE.md`, `plan.md`. Lo que no consta en ellas está marcado **SUPUESTO** o **{PENDIENTE}**.
> Las horas E son las del Excel. Las 18 actividades del Excel son las hojas del nivel 3: las 16 originales y las 2 de performance (filas 20–21, agregadas el 03/12/2026 con O/M/P SUPUESTO, ver S7). Los niveles 1 y 2 son agrupaciones y suman sus hijos.

## Supuestos del cálculo

| # | Supuesto | Por qué |
| :---- | :---- | :---- |
| S1 | **32 h/sem = total del equipo** (2 personas × 16 h = 3,2 h/día c/u, lun–vie). Equipo = 6,4 h/día laborable. | Confirmado por el equipo (03/12/2026). |
| S2 | Inicio **mar 24/11/2026** (1.1.1, antes de la ventana de capacidad de S3, que se mantiene). Sin feriados: 08/12, 25/12 y 01/01 se tratan como laborables. | Decisión del equipo (15/12/2026): no se consideran feriados en el proceso; la ventana de capacidad no cambia (S3). |
| S3 | Ventana de capacidad: **6 semanas, del 07/12/2026 al 15/01/2027** (30 días lab. × 6,4 h = 192 h). Empieza después de E1 (04/12). | Excel B32 = 6; confirmado por el equipo (03/12/2026). |
| S4 | Dependencias (el Excel no las trae): plan → estrategia → {diseño ×3, datos} → {automatización UI, API} → ejecución ×3 → defectos → re-test → regresión → informe. Performance: scripts tras la automatización API → ejecución de performance → informe. La ejecución espera a la automatización porque `plan.md` exige «smoke automatizado pasa» como criterio de entrada. | Lógica de proceso + criterios de `plan.md`. |
| S5 | Entregable de cada hito: E1 = análisis y plan · E2 = diseño de casos + datos · E3 = automatización · E4 = ejecución, defectos, re-test y performance · Final = regresión + informe. | Confirmado por el equipo (03/12/2026); performance se agregó a E4. |
| S6 | Cada actividad la hace **una persona** (columna «Resp.»); dos personas en paralelo. Reparto equitativo: **JCE 81,33 h · JLL 78,25 h** (diferencia 3,08 h). 1.2.1 (coordinación) es esfuerzo continuo. | Reparto pedido por el equipo (03/12/2026); se eligió el que termina antes. |
| S7 | **Performance** = tiempos de respuesta de la API de los 3 flujos con baja concurrencia (sin carga ni estrés: el ambiente es público y compartido). 4.4.1: O 4 · M 8 · P 12 h (≈ 2,7 h por flujo para escenario + script con medición). 4.4.2: O 2 · M 4 · P 8 h (corridas cortas por flujo + análisis). | SUPUESTO: sin histórico; validar con las horas reales de 4.4.1. |

JCE = Jean Claude Ezquerra Ferruzo · JLL = Javier Loarte Leiva.

## WBS hasta nivel 3

| Código | Paquete de trabajo / actividad | E (h) | Resp. | Inicio | Fin | Depende de | Hito | ¿Ruta crítica? |
| :---- | :---- | ----: | :---- | :---- | :---- | :---- | :---- | :---- |
| **1** | **Gestión del proyecto** | **20,08** | | 24/11/2026 | 13/01/2027 | — | | Sí |
| **1.1** | **Planificación y estrategia** | **13,00** | | 24/11/2026 | 08/12/2026 | — | | **Sí** |
| 1.1.1 | Análisis y plan del proyecto | 7,00 | JCE | 24/11/2026 | 04/12/2026 | — | **E1** | **Sí** |
| 1.1.2 | Estrategia QE | 6,00 | JLL | 07/12/2026 | 08/12/2026 | 1.1.1 | | **Sí** |
| **1.2** | **Coordinación y cierre** | **7,08** | | 24/11/2026 | 13/01/2027 | — | | Sí |
| 1.2.1 | Coordinación Dev / Negocio (continua) | 1,08 | JLL | 24/11/2026 | 13/01/2027 | — | | No (esfuerzo continuo) |
| 1.2.2 | Informe y presentación | 6,00 | JLL | 11/01/2027 | 13/01/2027 | 4.3.1, 4.4.2 | **Final** | **Sí** |
| **2** | **Diseño de pruebas** | **26,67** | | 08/12/2026 | 15/12/2026 | 1.1.2 | **E2** | Sí |
| **2.1** | **Diseño de casos** | **18,00** | | 08/12/2026 | 15/12/2026 | 1.1.2 | | No ⚠ (ver nota 2) |
| 2.1.1 | Diseño: Registro en banca digital | 6,00 | JCE | 08/12/2026 | 10/12/2026 | 1.1.2 | | No · holgura 2,67 h (0,8 d) |
| 2.1.2 | Diseño: Creación de cuentas | 6,00 | JCE | 10/12/2026 | 14/12/2026 | 1.1.2 | | No · holgura 2,67 h (0,8 d) |
| 2.1.3 | Diseño: Transacciones | 6,00 | JLL | 11/12/2026 | 15/12/2026 | 1.1.2 | | No · holgura 2,67 h (0,8 d) |
| **2.2** | **Datos de prueba** | **8,67** | | 08/12/2026 | 11/12/2026 | 1.1.2 | | **Sí** |
| 2.2.1 | Generación de datos (sintéticos, Faker) | 8,67 | JLL | 08/12/2026 | 11/12/2026 | 1.1.2 | | **Sí** |
| **3** | **Automatización** | **65,33** | | 15/12/2026 | 29/12/2026 | 2.1, 2.2 | **E3** | Sí |
| **3.1** | **Scripts Playwright + TypeScript** | **65,33** | | 15/12/2026 | 29/12/2026 | 2.1, 2.2 | | **Sí** |
| 3.1.1 | Automatización UI | 33,33 | JCE | 15/12/2026 | 29/12/2026 | 2.1.1–2.1.3, 2.2.1 | | **Sí** |
| 3.1.2 | Automatización API | 32,00 | JLL | 15/12/2026 | 29/12/2026 | 2.1.1–2.1.3, 2.2.1 | | No · holgura 1,33 h (0,4 d) |
| **4** | **Ejecución, defectos, regresión y performance** | **47,50** | | 29/12/2026 | 11/01/2027 | 3.1 | | Sí |
| **4.1** | **Ejecución de casos** | **18,00** | | 29/12/2026 | 04/01/2027 | 3.1 | | **Sí** |
| 4.1.1 | Ejecución: Registro en banca digital | 6,00 | JCE | 29/12/2026 | 31/12/2026 | 3.1.1, 3.1.2 | | **Sí** |
| 4.1.2 | Ejecución: Creación de cuentas | 6,00 | JLL | 31/12/2026 | 04/01/2027 | 3.1.1, 3.1.2 | | **Sí** |
| 4.1.3 | Ejecución: Transacciones | 6,00 | JLL | 29/12/2026 | 31/12/2026 | 3.1.1, 3.1.2 | | **Sí** |
| **4.2** | **Defectos y re-test** | **5,17** | | 04/01/2027 | 06/01/2027 | 4.1 | | **Sí** |
| 4.2.1 | Registro y gestión de defectos | 2,17 | JLL | 04/01/2027 | 05/01/2027 | 4.1.1–4.1.3 | | **Sí** |
| 4.2.2 | Re-test | 3,00 | JCE | 05/01/2027 | 06/01/2027 | 4.2.1 | **E4** | **Sí** |
| **4.3** | **Regresión** | **12,00** | | 06/01/2027 | 11/01/2027 | 4.2 | | **Sí** |
| 4.3.1 | Regresión | 12,00 | JCE | 06/01/2027 | 11/01/2027 | 4.2.2 | | **Sí** |
| **4.4** | **Performance (tiempos de respuesta, baja concurrencia)** | **12,33** | | 31/12/2026 | 06/01/2027 | 3.1.2 | **E4** | No |
| 4.4.1 | Performance: escenarios y scripts | 8,00 | JCE | 31/12/2026 | 05/01/2027 | 3.1.2 | | No · holgura 12,17 h (3,8 d) |
| 4.4.2 | Performance: ejecución y análisis | 4,33 | JLL | 05/01/2027 | 06/01/2027 | 4.4.1 | | No · holgura 12,17 h (3,8 d) |

Cuadre de E: 20,08 + 26,67 + 65,33 + 47,50 = **159,58 h** (= B27 del Excel ✔).

Carga por persona: JCE = 7,00 + 6,00 + 6,00 + 33,33 + 6,00 + 8,00 + 3,00 + 12,00 = **81,33 h** · JLL = 6,00 + 1,08 + 6,00 + 6,00 + 8,67 + 32,00 + 6,00 + 6,00 + 2,17 + 4,33 = **78,25 h** · total 159,58 h ✔.

**Notas**
1. Las fechas salen de asignar cada actividad a su responsable (3,2 h/día c/u) respetando las dependencias, con 1.1.1 entregado el **04/12/2026** (E1 reprogramado). Un día laborable = 6,4 h del equipo. «Inicio/Fin» es el día laborable en que arranca/termina la tarea (varias comparten día).
2. 2.1.x tienen 2,67 h de holgura lógica, pero con solo 2 personas los tres diseños y 2.2.1 compiten por recurso: 2.1.3 (JLL, después de 2.2.1) es el último en terminar (15/12) y fija el arranque de la automatización. En la práctica, **no hay colchón entre 1.1.1 y 3.1**.
3. 4.1.2 lo hace JLL para equilibrar cargas; por eso 4.2.1 espera hasta el 04/01.
4. Los códigos 1.2.1 y 1.2.2 quedan bajo «Coordinación y cierre» aunque sus fechas estén en extremos opuestos del proyecto.

## Ruta crítica

**1.1.1 → 1.1.2 → 2.2.1 → 3.1.1 → {4.1.1, 4.1.2, 4.1.3} → 4.2.1 → 4.2.2 → 4.3.1 → 1.2.2**

Cálculo (CPM, una persona por tarea a 3,2 h/día):

| Tramo | Horas |
| :---- | ----: |
| 1.1.1 + 1.1.2 | 7,00 + 6,00 = 13,00 |
| 2.2.1 (más largo que los diseños: 8,67 > 6,00) | 8,67 |
| 3.1.1 (más largo que la API: 33,33 > 32,00) | 33,33 |
| 4.1.x (empatan, 6,00 c/u) | 6,00 |
| 4.2.1 + 4.2.2 + 4.3.1 + 1.2.2 | 2,17 + 3,00 + 12,00 + 6,00 = 23,17 |
| **Longitud de la ruta crítica** | **84,17 h = 26,3 días lab. (5,3 sem)** |

Performance no está en la ruta crítica. Desde el inicio de 3.1, la cadena crítica suma 33,33 + 6,00 + 2,17 + 3,00 + 12,00 = 56,50 h y la de performance 32,00 + 8,00 + 4,33 = 44,33 h, así que performance tiene una holgura de 56,50 − 44,33 = **12,17 h (3,8 d)**.

Con recursos reales y E1 el 04/12, el proyecto termina el **13/01/2027**. Son 36,86 días lab. desde el 24/11, o 27,86 desde el inicio de la ventana (07/12). Frente al CPM desde el 04/12 (77,17 h = 24,12 d), el lastre por tener solo 2 personas es de 3,74 d.

## Hitos

| Hito | Fecha | Entregable (S5) | E acumulada requerida | Capacidad acumulada a la fecha¹ | Holgura de capacidad | Fin en cronograma | Holgura calendario |
| :---- | :---- | :---- | ----: | ----: | ----: | :---- | :---- |
| E1 | 04/12/2026 | 1.1.1 | 7,00 h | 9 d × 6,4 = 57,6 h | +50,60 h | 04/12/2026 | 0 d (reprogramado; antes 23/11) |
| E2 | 15/12/2026 | 1.1 + 2 | 39,67 h | 16 d × 6,4 = 102,4 h | +62,73 h | 15/12/2026 | 0 d (antes 04/12) |
| E3 | 29/12/2026 | 3 | 105,00 h | 26 d × 6,4 = 166,4 h | +61,40 h | 29/12/2026 | 0 d (antes 18/12) |
| E4 | 06/01/2027 | 4.1 + 4.2 + 4.4 | 140,50 h | 32 d × 6,4 = 204,8 h | +64,30 h | 06/01/2027 | 0 d (antes 22/01) |
| Final | 13/01/2027 | todo | 159,58 h | 37 d × 6,4 = 236,8 h | +77,22 h | 13/01/2027 | **+2,1 d lab.** frente al cierre de la ventana (15/01; antes 13/02) |

¹ Días laborables (lun–vie) del 24/11/2026 a la fecha del hito, × 6,4 h. Incluye los 9 días hasta el 04/12, en los que solo avanzó 1.1.1; por eso la holgura de capacidad parece amplia aunque el calendario esté justo.

**Lectura**
- Los hitos se fijaron en la fecha de fin de su entregable en el cronograma, por eso su holgura de calendario es 0 d. El único margen es el del **Final**: 2,1 d lab. hasta el 15/01.
- **Feriados**: no se consideran en el proceso (decisión del equipo, 15/12/2026). 08/12, 25/12 y 01/01 se trabajan como días laborables, así que el margen del Final (2,1 d lab.) se mantiene.
- **3.1.1 (33,33 h, JCE) es la tarea que más pesa**: cualquier atraso ahí mueve E3, E4 y el Final.

## Holgura frente a capacidad

**Total E (h):** 159,58 · σ = √Σσ² = 6,75 · E + 2σ = 159,58 + 13,50 = **173,08 h**

| Escenario | Cálculo capacidad | Capacidad (h) | Holgura vs E (159,58) | Holgura vs E+2σ (173,08) | Uso de capacidad | ¿Alcanza? |
| :---- | :---- | ----: | ----: | ----: | ----: | :---- |
| **6 semanas** (Excel B32, S3, vigente) | 32 × 6 | **192** | **+32,42 h** | **+18,92 h** | 159,58 / 192 = 83,1 % | **Sí, con margen** |
| 4 semanas (anterior) | 32 × 4 | 128 | −31,58 h | −45,08 h | 159,58 / 128 = 124,7 % | No |

- Semanas mínimas necesarias: 159,58 / 32 = **4,99 sem** (esperado) · 173,08 / 32 = **5,41 sem** (con 2σ). Con 6 semanas cierra.
- El margen de 18,92 h frente a E + 2σ equivale a 18,92 / 6,4 = 3,0 días lab. del equipo.

**Total E (h):** 159,58 · **Capacidad (h):** 192 (6 sem × 32 h) · **Holgura:** +32,42 h (+18,92 h frente a E + 2σ) · **Fin del cronograma:** 13/01/2027, 2,1 días lab. antes del cierre de la ventana (15/01/2027)

## Observaciones a revisar

1. **Re-test subestimado en el PERT**: 3 h (fila 16) contra 21,6 defectos × 1,5 h = **32,4 h** en la hoja «Defectos esperados» (cifra tomada de `plan.md`, no recalculada aquí). Si se usa 32,4 h: E = 159,58 − 3 + 32,4 = **188,98 h**. Todavía entra en 192 h (holgura 3,02 h), pero no con 2σ. Como 4.2.2 está en la ruta crítica, el cronograma se alargaría ≈ 29,4 / 3,2 = 9,2 días lab. (fin ≈ 26/01/2027, fuera de la ventana). **Decisión del equipo (15/12/2026):** el PERT mantiene 3 h; las 32,4 h quedan como escenario pesimista, cubierto por RP4.
2. **Hitos reprogramados (03/12/2026)** para la ventana de 6 semanas: E1 23/11 → 04/12 · E2 04/12 → 15/12 · E3 18/12 → 29/12 · E4 22/01 → 06/01 · Final 13/02 → 13/01.
3. **Performance** entra con estimación SUPUESTO (S7). **Seguridad** sigue fuera de la estimación; si entra, hay que estimarla y añadirla al WBS.
4. **Regresión con 30 % automatizado (meta 1)**: un ciclo de regresión necesita 42 × 20 ÷ 60 + 0,5 = 14,5 h y 4.3.1 tiene E = 12 h. Se cubre sin cambiar el PERT (decisión del equipo, 15/12/2026): 4.1 (18 h) ejecuta el ciclo 1, que necesita 42 × 20 ÷ 60 + 0,5 = 14,5 h, y le sobran 3,5 h; en total 4.1 + 4.3 = 18 + 12 = 30 h ≥ 2 ciclos × 14,5 h = 29 h (Excel «Esfuerzo de pruebas» B9 = 2 ciclos).
5. **Automatización (3.1)**: se mantienen 65,33 h frente a las 27 h paramétricas de la hoja «Esfuerzo de pruebas» (18 × 90 min) (decisión del equipo, 15/12/2026). Además de los scripts, incluye el costo fijo de framework, page objects, datos y CI, que no baja al automatizar menos casos. Equivale a ≈ 218 min por caso (65,33 × 60 / 18); la alerta de RP10 se mide contra 3.1, no contra los 90 min por caso.
6. **Diseño (2.1 = 18 h) frente a I1 (14 h)**: 2.1 incluye la evaluación de requerimientos con el agente evaluador, la generación con IA, la revisión cruzada y el checklist; I1 mide solo el tiempo de diseño de los casos (60 × 14 min ÷ 60 = 14 h). Confirmado por el equipo (15/12/2026).
