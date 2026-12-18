# Revisión de casos de prueba · HU-01 (etapa `test-cases`)

**Revisor:** subagente `qa-reviewer` · **Fecha:** 17/12/2026 · **Iteración:** 4, una revisión acotada después de la ronda 1 de refinamiento con el QA (`refinement.md`, R1-01 a R1-04).
**Antecedentes:** en la iteración 1 se pidieron cambios (R-01 a R-15) y en la 2 se pidieron otros (N-01 a N-03). La iteración 3 aprobó con R-15 como informativo y O-01 como opcional. El equipo aprobó test-cases (jallQA, 17/12/2026 21:06). Esa aprobación caduca con el refinamiento.
**Revisado:** `testcases/HU-01/cases.json` (76 casos, todos con `reuse.decision = "new"`) y `cases.md`, regenerado a partir de él.
**Alcance:** solo TC-HU01-CA13-03, TC-HU01-CA07-01, TC-HU01-CA17-09 y las tres bajas (CA08-01, CA17-02 y RN12-02). El resto de los casos no se volvió a revisar. Fuentes contrastadas: `backlog/HU-01.md`, `specs/HU-01/requirements.md`, `screens.md` y `qa-strategy.md` (§4: comprobación de creación con p1/p2 y login por API 200/401).

**Veredicto:** APPROVED

Motivo: los cuatro cambios son correctos y verificables, y no dejan ningún REQ sin cubrir. Las bajas no pierden intención. El nuevo CA13-03 deja una brecha frente al plan de REQ-11 (N4-01, Baja). No bloquea, porque la regla de REQ-11 sigue cubierta por CA13-01 y CA13-02, y el QA declaró la diferencia en `refinement.md`. Este veredicto es la recomendación del revisor: la aprobación formal es humana.

## Comprobaciones ejecutadas

- `node ai-testing-framework/aiqe.mjs testcases validate HU-01` → `{"valid": true, "errors": []}`.
- `cases.json`: 76 casos y 76 IDs únicos. Los 20 REQ (REQ-1 a REQ-20) tienen al menos un caso. En lo que toca a esta revisión: REQ-8 tiene 5 casos (CA04-01, CA06-01, CA10-01, CA07-01 y CA11-01), REQ-11 tiene 3 (CA13-01 a CA13-03), REQ-13 tiene 8 (CA17-01, CA17-03 a CA17-09) y REQ-20 tiene 1 (RN12-01).
- `cases.md`: tiene los mismos 76 IDs que `cases.json`. Todos los títulos, los textos de `given`, `when` y `then`, y los valores de `data` aparecen en el `.md` (0 diferencias).
- Referencias a los IDs dados de baja (búsqueda en todo el repo): no quedan referencias colgantes. Solo aparecen menciones históricas intencionales: `technique_rationale` de REQ-8 en `cases.json` y en `cases.md` («fusionado con el antiguo CA08-01») y `refinement.md`. No hay referencias en `specs/`, en `history/`, en `web/` (features o steps) ni en otros archivos.

## Estado de los cambios del refinamiento (ronda 1)

| # | Caso | Estado | Evidencia y comprobación |
|---|---|---|---|
| R1-01 | TC-HU01-CA13-03 | **Correcto, con brecha frente al plan (N4-01)** | `given`: cliente "hu01_ca13_03_{ts}" / "Clave123" creado por API y sesión iniciada (HU-02). `when`: «cierro sesión con "Log Out"». `then`: el panel lateral vuelve a mostrar el login con la opción "Register" y ya no se muestra "Account Services". El título coincide con el `then` y con la transición ConSesión → SinSesión. Coincide con `screens.md`: P2 lleva a Login con "Log Out", y en P2 "Account Services" reemplaza al login. Es verificable en la réplica. No crea ningún cliente en el intento, así que no aplica la comprobación de §4. El cambio refleja la decisión del QA. |
| R1-02 | TC-HU01-CA07-01 (baja: CA08-01) | **Correcto** | El título cubre los dos escenarios: el mensaje de Username existente y la conservación de los 9 campos con las contraseñas vacías. §4 se aplica bien: el cliente previo se crea por API con p1 "Previa123", el intento usa p2 "Intento456" y el login por API con el Username y la contraseña del intento debe dar 401. Si diera 200, delataría un duplicado. REQ-8 se comprueba campo por campo: los 9 campos de texto (First Name, Last Name, Address, City, State, Zip Code, Phone #, SSN y Username) se nombran uno por uno, con SE-2 para los valores recortados, y Password y Confirm deben aparecer vacíos. Hay coherencia entre el `when` y `data`: Address " Calle Ficticia 123 ", City "  Lima  " y Phone " 999000111 " llevan espacios alrededor, y `confirm` es igual a `password`, así que el único error es el Username. También se comprueba que no se inició sesión. |
| R1-03 | TC-HU01-CA17-09 (baja: CA17-02) | **Correcto** | El título cubre los dos escenarios: el texto literal y la BD intacta. El registro con First Name SQL pasó al `when`. El primer `then` comprueba el texto literal "Welcome Robert'); DROP TABLE users;-- Prueba" en el panel y que no se abre ningún diálogo, como pide el CA-17 de REQ-13 y `screens.md` (P2, panel lateral). El segundo `then` cumple SE-12: el segundo registro es exitoso, con el título y el mensaje exactos. El tercer `then` es el login por API del primer cliente → 200, que confirma que el primer registro se creó y que la BD sigue intacta. `data` es coherente: `firstName_previo`, `username_previo` y `password_previo` corresponden al primer registro, y el último coincide con la contraseña del tercer `then`. El caso conserva el ambiente réplica (QA-10) y las etiquetas `registro` y `seguridad`. Ver N4-02 (Info). |
| R1-04 | TC-HU01-RN12-02 (baja) | **Correcto** | REQ-20 es EP con la clase única «contraseña corta no vacía». RN12-01 ("abc", 3 caracteres) la representa: espera 201 y luego login por API → 200. El "1 y 3 caracteres" de `qa-strategy.md` §4 viene con «p. ej.», así que es un ejemplo y no exige dos casos. Ver N4-03 (Info). |

## Comprobación de las intenciones de las bajas

- **REQ-8 (CA08-01):** la conservación campo por campo tras el error de Username existente sigue en CA07-01, con los 9 campos nombrados y las contraseñas vacías. La causa CA-07 sigue representada en REQ-8, como pide §4: una verificación por causa de error.
- **REQ-13 (CA17-02):** la clase SQL en First Name sigue en CA17-09, con la comprobación del texto literal en el panel y sin diálogos. Ahora va junto con la de BD intacta (SE-12), como indica la estrategia: «Caso aparte para BD intacta». No se perdió ninguna de las tres clases (HTML, SQL y Unicode) en First Name.
- **REQ-20 (RN12-02):** sigue cubierto por RN12-01.
- **Referencias colgantes:** no hay (ver «Comprobaciones ejecutadas»).

## Hallazgos nuevos

Severidad: Alta = bloquea la verificación o falta cobertura de un REQ · Media = la regla del plan está mal aplicada o el oráculo no sirve en algún ambiente · Baja = claridad, consistencia o robustez, o una brecha menor frente al plan con el REQ cubierto · Info = no cambia el resultado del caso.

No hay hallazgos que bloqueen.

| ID | Severidad | Caso | Hallazgo | Corrección sugerida |
|---|---|---|---|---|
| N4-01 | Baja | TC-HU01-CA13-03 (REQ-11) | La técnica ST de `qa-strategy.md` §4 para REQ-11 pide abrir «la página de registro en cada uno» de los estados, incluido el estado sin sesión al que se llega por logout. Por decisión del QA, el nuevo CA13-03 solo comprueba que vuelve la opción "Register" en el panel de login. Brecha: ningún caso abre la página de registro después de cerrar sesión. Por eso no se detectaría un defecto en el que el formulario siga oculto aunque ya no haya sesión, por ejemplo porque RN-10 queda atado a una cookie o a la caché y no al estado de la sesión. Los demás casos de pantalla parten de la página de registro sin sesión, pero en un estado inicial y no tras un logout. Además, el `then` «ya no se muestra "Account Services"» comprueba el resultado del propio logout, y la estrategia (§1, fuera de alcance) deja ese detalle a HU-02. No es Media porque la regla de REQ-11 (EARS y CA-13: sin formulario con sesión) sigue cubierta en sus dos rutas de entrada, CA13-01 por registro y CA13-02 por login, y porque la diferencia está declarada en `refinement.md`. | Sin cambiar el caso, para respetar la decisión del QA: dejar constancia de la desviación en el plan, de una de dos formas. (a) Ajustar la fila REQ-11 de `qa-strategy.md` §4: «… → sin sesión (logout): vuelve la opción "Register"». Esto se hace con la skill `estrategia-qa` y la aprobación humana correspondiente. (b) Aceptar la desviación de forma explícita en la nota de `history approve HU-01 test-cases`. |
| N4-02 | Info (opcional) | TC-HU01-CA17-09 | Reemplaza a O-01. El primer registro ahora está en el `when`, pero su contraseña no se nombra ahí («y el resto de datos válidos»); solo está en `data.password_previo` = "Clave123". Además, el sufijo `_previo` ya no describe una precondición. El caso se puede ejecutar sin ambigüedad, porque `data` y el tercer `then` coinciden. | Opcional, en una próxima pasada: agregar «con contraseña "Clave123"» al primer `when` o renombrar `*_previo` (por ejemplo `*_1`). No hace falta otra revisión. |
| N4-03 | Info | TC-HU01-RN12-01 (REQ-20) | Tras la baja de RN12-02 queda un solo valor de la clase (3 caracteres). Ya no se ejecuta el extremo de 1 carácter que la estrategia cita como ejemplo. Es suficiente para EP. | Ninguna obligatoria. Si se quiere alinear el texto, quitar «1 y» del ejemplo de REQ-20 en `qa-strategy.md` §4 en la misma pasada que N4-01 (a). |
| N4-04 | Info | TC-HU01-CA13-03 | `data.confirm` no se usa: el cliente se crea por API y el caso no envía el formulario. CA13-02 sigue el mismo patrón, aunque queda fuera del alcance de esta revisión. No afecta la ejecución. | Opcional: quitar `confirm` de `data` en CA13-03 (y en CA13-02) para que `data` refleje solo lo que se usa. |

## Hallazgos abiertos de iteraciones anteriores

| ID | Severidad | Estado | Nota |
|---|---|---|---|
| R-15 | Info | **Informativo (sigue abierto)** | No cambia los casos ni bloquea. Antes de publicar, repetir `node ai-testing-framework/aiqe.mjs testplan catalog HU-01 --text registro register` y revisar la consulta de `testcases catalog`, que usa `issuetype = "Test"` y `linkedIssues("HU-01")`, no APQ-11. |
| O-01 | Info | Reemplazado por N4-02 | El `given` al que se refería ya no existe tras R1-03. |
| R-13, R-14 | Baja | Históricos (resueltos en la iteración 2) | Mencionaban CA08-01 y RN12-02, hoy dados de baja. Su contenido sigue vigente en CA07-01 y RN12-01. |

## Próximo paso

La aprobación formal la da el equipo con `node ai-testing-framework/aiqe.mjs history approve HU-01 test-cases --by <nombre>`, ya que la aprobación anterior caducó con el refinamiento. Si se elige la opción (b) de N4-01, conviene registrar la aceptación en la nota de esa aprobación. Antes de publicar, cerrar R-15 repitiendo `testplan catalog HU-01 --text registro register`.
