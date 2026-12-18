# Revisión de especificación · HU-01

> Registro de cliente en la banca digital · Jira APQ-11 · Revisor: subagente `spec-reviewer` (independiente) · Fecha: 17/12/2026 · **Iteración 2 de 2** (última; si quedaran fallas u observaciones mayores, se escala al QA Lead).
> Fuentes contrastadas: `backlog/HU-01.md` (versión 5 del historial, READY; aún no publicada en Jira), respuestas del PO Q1–Q23 (`history/HU-01/meta.json`), `history/HU-01/v005.analysis.md`, `context/qa-standards.md`, `context/hu-quality-criteria.md`, `context/product.md`, `context/tech.md`, `context/performance.md`. La réplica (`replica-web/api/src/services/customerService.js`, `replica-web/web/src/validators/registerValidator.js`) se leyó solo para contrastar las «Observaciones de la réplica» de `design.md`; no es fuente de requisitos.

## Estado de los hallazgos de la iteración 1

| # | Severidad original | Estado | Evidencia |
|---|---|---|---|
| H-01 | Mayor | **Resuelto** | `screens.md` → P1 tiene ahora dos estados: el Estado A (errores de formulario, sin "This username already exists.") y el Estado B (Username existente con el resto válido). La fila «Mensajes» y `tasks.md` 1.3 dicen que el mensaje de Username solo aparece si el resto es válido. En `wireframes.html`, el estado `dupplus` no muestra el mensaje de Username. |
| H-02 | Mayor | **Resuelto** | Q22 cerró la dependencia. `design.md` → «Visión general» punto 2 y el párrafo siguiente: la API aplica RN-04 completa y es el único punto de unicidad para ambos canales. Coinciden el nodo C del diagrama, `tasks.md` 4.1, R-2 y `api.yaml` (descripción de la operación y del `409`). |
| H-03 | Mayor | **Resuelto** | Q20 corregida. `design.md` → «Observaciones de la réplica»: el recorte en la API figura como «Indiferente (Q20)». `requirements.md` → «Fuera de alcance» recoge el recorte indiferente. El nuevo REQ-20 cubre «En la API no aplica RN-08» y tiene la tarea 9.4. |
| H-04 | Menor | **Resuelto** | SE-2 admite el valor recortado (coherente con RN-02 y con la réplica, `registerValidator.js` línea 46). `design.md` lo registra como «Coincide (SE-2)» y la tarea 5 es coherente con su «(verificar)». |
| H-05 | Menor | **Resuelto** | `design.md` → «Observaciones de la réplica», fila «El validador no muestra "Passwords did not match." si Password o Confirm está vacío» → REQ-19. Confirmado en `registerValidator.js` línea 57. |
| H-06 | Menor | **Resuelto** | Q23 = b). El nuevo REQ-19 cubre ambos sentidos con un esquema y lo reflejan `design.md` («Manejo de errores»), `screens.md`, `wireframes.html` (estados `pwdempty` y `cfempty`) y `tasks.md` 3.2. |
| H-07 | Menor | **Resuelto** (queda un detalle menor) | REQ-5 / CA-10: «veo un mensaje no vacío en el elemento de error de Password», con el selector `#customer.password.errors`. Es verificable. No se adoptó la exclusión «y no es "Password is required."», pero no afecta la verificabilidad. |
| H-08 | Menor | **Resuelto** | REQ-13 / CA-17 tiene ahora resultados observables: texto literal, ningún diálogo y un registro posterior sin errores (SE-12). Ver el detalle de redacción en N-04. |
| H-09 | Menor | **Resuelto** | Nuevo REQ-18 (EARS ubicuo + esquema) y tarea 1.4. El ítem de «Fuera de alcance» quedó como «Reglas de formato … y longitudes máximas (REQ-18 verifica que no existan)». |
| H-10 | Menor | **Resuelto** | REQ-11 usa «Mientras…, cuando…»; REQ-2 y REQ-4 tienen ahora una sola frase EARS (el caso combinado pasó a REQ-19); REQ-7 dice «mostrar solo esos mensajes, sin…»; todos los bloques llevan `# language: es`. |
| H-11 | Menor | **Resuelto** | El diagrama de `design.md` empieza en `GET register.htm` para la rama de sesión; el POST va después del formulario. |
| H-12 | Menor | **Resuelto** | El diagrama de `screens.md` tiene `P2 -->|"Log Out"| Login · HU-02 -->|CA-09| P3`, y P1 lista REQ-1 en el encabezado y en la matriz. Ver el detalle nuevo de P2 en N-05. |
| H-13 | Menor | **Resuelto** | `api.yaml` → `409` con `[SUPUESTO SE-6] formato del mensaje`. |
| H-14 | Menor | **Resuelto** | `requirements.md` → NFR, última fila, y `design.md` → «Seguridad / NFR»: auditoría/logs y compatibilidad figuran como «no definidos en la HU». |
| H-15 | Menor | **Resuelto** | Los supuestos usan el prefijo `SE-n` y el encabezado de `requirements.md` aclara que no deben confundirse con los `S-nn` del análisis. Queda una referencia antigua en `wireframes.html` (N-06). |

**Resumen:** 15 de 15 resueltos (3 mayores y 12 menores).

## Tabla de verificación

| Criterio | Resultado | Comentario |
|---|---|---|
| Completitud | OK | Las RN-01 a RN-12 de la v5, CA-01 a CA-17, P-01 a P-06, «Fuera de alcance», «Referencia para pruebas» y Q1–Q23 tienen REQ o ítem de alcance. Por respuesta: Q23 → REQ-19; Q22 → REQ-6, REQ-15 y REQ-20; Q20 → REQ-20 y «Fuera de alcance»; Q8 (decisión del equipo) → REQ-9; Q16 → REQ-5; Q5 y Q17 → REQ-6. |
| Consistencia | OK | `requirements`, `design`, `tasks`, `api.yaml`, `screens` y `wireframes` coinciden en la unicidad según RN-04 en ambos canales, la API sin mínimo de contraseña, la doble validación de REQ-19 y el orden de validación (REQ-7). Las «Observaciones de la réplica» coinciden con el código (`customerService.js` línea 77, comparación exacta; `registerValidator.js` líneas 46 y 57). |
| Testabilidad | OK | Todos los REQ (1 a 20) tienen CA en Gherkin con resultados observables. CA-10 depende del texto literal (Q15), pero tiene selector y criterio verificable. |
| Trazabilidad | Observación (menor) | Tareas → REQ → RN/CA/Q completas (los 20 REQ tienen tarea), `x-req` en la operación y matriz pantalla × REQ. Quedan detalles: la letra de la opción de Q22 no coincide con el texto de la pregunta en el historial (N-01), hay filas de CA-04 duplicadas entre REQ-2 y REQ-19 (N-02) y el encabezado de P2 está incompleto (N-05). |
| Alcance | OK | Nada sin sustento. REQ-18 sale de RN-02 (Q2, Q3) y REQ-20 de RN-12 («no aplica RN-08»). `X-Internal-Key` y `401` están marcados como SE-7. |
| EARS / Gherkin | Observación (menor) | Hay `# language: es`, un máximo de 6 pasos (CA-17 llega justo a 6) y esquemas donde corresponde. Quedan detalles en REQ-19 y en CA-17 (N-03, N-04). |
| NFR y riesgos | OK | NFR-1 a NFR-4 y la fila de no definidos (rendimiento, accesibilidad, auditoría/logs, compatibilidad, performance solo contra la réplica). R-1 a R-3 tienen mitigación; R-2 se actualizó por Q22. |
| Supuestos | OK | SE-1 a SE-13 son razonables y están marcados donde se usan. SE-5 a SE-9 coinciden con la réplica. SE-12 y SE-13 son nuevos y están justificados. |
| Contrato API | OK | OpenAPI 3.0.3 válido (`securitySchemes` referenciado, `not/anyOf` válido, ejemplos YAML bien formados). `x-req: [REQ-6, REQ-14, REQ-15, REQ-16, REQ-20]`; `201`/`400`/`409` coinciden con CA-14 a CA-16 y REQ-20; no hay endpoints sin REQ. Los supuestos (SE-5 a SE-9) están marcados en cada `description`. |
| Pantallas (`screens.md`) | Observación (menor) | Los flujos de los CA están en el diagrama (incluidos CA-09 y CA-13), cada pantalla tiene sus REQ y los mensajes son iguales a los de `requirements.md`. Falta REQ-12 en el encabezado de P2 (N-05). |
| Wireframes (`wireframes.html`) | Observación (menor) | P1–P4 iguales a `screens.md`. Mensajes idénticos. Estados visibles de CA-04 (Password y Confirm), CA-05, CA-06, CA-07, CA-10, CA-11, CA-13 y CA-17. Autocontenido: sin CDN, fuentes ni red; script en línea. Detalles en N-06. |

## Hallazgos nuevos

| # | Severidad | Ubicación | Hallazgo | Corrección sugerida |
|---|---|---|---|---|
| N-01 | Menor | `requirements.md` → «Preguntas abiertas» («P-06 / Q22 se resolvió con la opción a)»); `design.md` → «Riesgos y decisiones», fila «La API aplica RN-04 completa» («Q22 (a)») frente a `history/HU-01/meta.json` → Q22 `text` | En el historial, la **opción a)** de Q22 dice «RN-04 completo aplica solo en la UI» y la **b)** «la API debe aplicar RN-04 completo», pero la respuesta registrada es «Opción a: la API aplica RN-04 completa». El contenido de la respuesta, P-06 de la HU v5 y la spec coinciden en el fondo (la API aplica RN-04 completa). Aun así, quien lea solo la letra contra el texto de la pregunta entenderá lo contrario. | En la spec, citar por contenido y no por letra: «Q22: la API aplica RN-04 completa». Fuera de la spec: el equipo puede corregir el texto de las opciones de Q22 en el historial (o la letra de la respuesta) para que coincidan. |
| N-02 | Menor | `requirements.md` → REQ-2 (CA-04, filas Password y Confirm, y la nota «Las filas Password y Confirm con el otro campo completado…») y REQ-19 (esquema) | Con «completo correctamente el resto», las filas Password y Confirm de CA-04 en REQ-2 son exactamente los dos escenarios de REQ-19. El diseñador de casos puede generar casos duplicados y trazarlos a REQ distintos. | Agregar a la nota de REQ-2: «las filas Password y Confirm se diseñan una sola vez, en REQ-19 (sin duplicar casos)». |
| N-03 | Menor | `requirements.md` → REQ-19, EARS | El EARS no dice «permanecer en la página de registro y no crear el cliente», aunque el CA sí lo verifica («Y no se crea el cliente»). Los demás EARS de error (REQ-2, REQ-4, REQ-6) lo incluyen. | Completar: «…y, además, "Passwords did not match." junto a _Confirm_, y no crear el cliente». |
| N-04 | Menor | `requirements.md` → REQ-13 / CA-17, paso «Y a continuación otro cliente se registra con datos válidos sin errores» | Es una acción dentro del bloque «Entonces» (en Gherkin, un paso = una aserción observable sobre el resultado). Además, el oráculo es débil, como reconoce SE-12: la inyección apunta a una tabla `users` que puede no existir (la réplica usa `customers`), así que un registro posterior exitoso no prueba que la entrada se trató como texto. La evidencia fuerte ya está en los pasos anteriores: el valor se muestra literal. | Reformular como resultado: «Y el registro de un cliente nuevo con datos válidos sigue siendo exitoso», o pasarlo a un escenario propio de regresión de datos. Mantener SE-12 tal como está. |
| N-05 | Menor | `screens.md` → «P2 · Bienvenida», línea **REQ:** («REQ-1, REQ-3, REQ-13») frente a la tabla de P2 (fila Menú → REQ-12), la «Matriz pantalla × requisito» y `wireframes.html` (P2 · REQ-1, REQ-3, REQ-12, REQ-13) | El encabezado de P2 omite REQ-12, que sí figura en la matriz, en la fila «Menú» y en el wireframe. | Agregar REQ-12 al encabezado de P2. |
| N-06 | Menor | `wireframes.html` → comentario inicial («Lo inferido lleva [S-n]») y P2, enlace «Log Out» (`href="#p1"`) | El comentario conserva el prefijo antiguo `S-n` (las marcas visibles ya usan `SE-n`). «Log Out» lleva a P1 (Registro), aunque `screens.md` dice que lleva al login de HU-02. Se entiende como atajo, porque el login está en el panel lateral de P1, pero no está explicado. | Cambiar a `[SE-n]` y aclarar junto al enlace: «→ panel de login de P1 (HU-02)». |
| N-07 | Menor (proceso) | `requirements.md` → encabezado («versión 5 del historial … Jira APQ-11») | La v5 (Q22, Q20 corregida y Q23) todavía no está publicada en Jira, y Jira es la única fuente de las HU (`CLAUDE.md`, decisiones del 17/12/2026). Mientras no se suba, quien consulte APQ-11 verá RN-04, RN-12 y CA-04/CA-15 de la v4, que difieren de la spec. | Publicar la v5 en APQ-11 (simulación de `push_hu` y luego `--apply` con confirmación humana) antes de la aprobación formal o, al menos, antes de `estrategia-qa`. Mientras tanto, dejar constancia de que está pendiente en el encabezado. |

## Lo que está bien (sin cambios)
- Cobertura uno a uno de CA-01 a CA-17, textos en inglés tal cual y montos en formato `$515.50`. La decisión del equipo sobre Q8 está citada en REQ-9 y en «Riesgos y decisiones».
- Las tres observaciones mayores de la iteración 1 se corrigieron sin regresiones: `screens.md` y `wireframes.html` respetan REQ-7 / Q18 en todos los estados; con Q22 la unicidad tiene una sola regla en ambos canales; Q20 quedó reflejada como «indiferente» sin contradicciones.
- Las «Observaciones de la réplica» se ajustan al código y separan bien «candidato a defecto» de «coincide» (REQ-5, REQ-6/REQ-15, REQ-11, REQ-19).
- `api.yaml` es coherente con REQ-20 (contraseña sin mínimo) y con REQ-15 (RN-04 completa en el `409`).
- Datos sintéticos en todos los artefactos (SSN `000-00-0000`, «Calle Ficticia 123», Usernames de prueba, cuenta 13344 marcada SE-11).

## Veredicto
No quedan fallas ni observaciones mayores. Los 15 hallazgos de la iteración 1 están resueltos y los 7 hallazgos nuevos (N-01 a N-07) son menores: de redacción, trazabilidad o proceso. Pueden atenderse en una pasada rápida de `redactar-spec` o arrastrarse a `estrategia-qa` / `disenar-casos` sin bloquear la etapa. Se recomienda especialmente publicar la v5 en Jira (N-07) antes de continuar. La aprobación formal la da un humano con `node ai-testing-framework/aiqe.mjs history approve HU-01 spec --by <nombre>`.

**Veredicto:** APPROVED
