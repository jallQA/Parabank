# Refinamiento de casos · HU-01 (APQ-11)

Registro de las rondas de refinamiento con el QA (agente `test-case-refiner`). La fuente de verdad es `cases.json`; `cases.md` se regenera con `testcases markdown HU-01`.

## Ronda 1 · 17/12/2026 · QA: jallQA

Punto de partida: 79 casos aprobados (test-cases, jallQA, 17/12/2026 21:06). Resultado: **76 casos** (3 bajas por fusión o duplicado). La aprobación de test-cases caduca con estos cambios.

| # | Caso | Campo | Antes | Después | Motivo dado por el QA |
|---|---|---|---|---|---|
| R1-01 | TC-HU01-CA13-03 | title | Después de cerrar sesión, la página de registro vuelve a mostrar el formulario (ConSesión → SinSesión) | Después de cerrar sesión, vuelve a mostrarse la opción "Register" (ConSesión → SinSesión) | Tras cerrar sesión solo vuelve a mostrarse la opción "Register" |
| R1-01 | TC-HU01-CA13-03 | given | existe el cliente (creado por API) · inicié sesión con él (HU-02) y cerré sesión | existe el cliente (creado por API) · inicié sesión con él (HU-02) | Ídem |
| R1-01 | TC-HU01-CA13-03 | when | abro la página de registro | cierro sesión con "Log Out" | Ídem |
| R1-01 | TC-HU01-CA13-03 | then | se muestra el formulario de registro con sus 11 campos y el botón "Register" | el panel lateral vuelve a mostrar el formulario de login con la opción "Register" · ya no se muestra el menú "Account Services" | Ídem |
| R1-02 | TC-HU01-CA07-01 | title, req, given, when, then, data | Username ya registrado (igual) muestra "This username already exists."; REQ-6, REQ-8; conservación genérica | Username ya registrado (igual) muestra "This username already exists." y conserva los 9 campos de texto con las contraseñas vacías; REQ-6, REQ-8; conservación campo por campo con espacios en Address, City y Phone # (contenido del antiguo CA08-01) | Fusionar duplicados (misma causa y mismos datos que CA08-01) y que el título cubra ambos escenarios |
| R1-02 | TC-HU01-CA08-01 | (baja) | Tras el error de Username existente se conservan los 9 campos de texto y se vacían las contraseñas | Eliminado: fusionado en CA07-01 | Ídem |
| R1-03 | TC-HU01-CA17-09 | title, given, when, then | La inyección SQL en el registro no altera la base de datos (precondición: registro con First Name SQL) | First Name con inyección SQL se guarda y muestra como texto y no altera la base de datos; el registro con First Name SQL pasa al `when` y se comprueba el texto literal en el panel (contenido del antiguo CA17-02) | Fusionar duplicados (la precondición de CA17-09 era CA17-02) y que el título cubra ambos escenarios |
| R1-03 | TC-HU01-CA17-02 | (baja) | First Name con inyección SQL se guarda y muestra como texto | Eliminado: fusionado en CA17-09 | Ídem |
| R1-04 | TC-HU01-RN12-02 | (baja) | API: contraseña de 1 carácter se acepta porque la API no exige mínimo | Eliminado: misma clase de equivalencia que RN12-01 (contraseña corta no vacía) | Quitar duplicado |

Se mantiene **TC-HU01-CA09-01** (único caso de REQ-12): se solapa con RN02-06 en el flujo, pero cada uno verifica una regla distinta.

Sin cambios en reglas de negocio ni en la spec. Diferencia menor con `qa-strategy.md` (REQ-11): el estado sin sesión se comprueba por la opción "Register", no por el formulario de la página de registro. Cobertura: los 20 REQ siguen con al menos un caso (`testcases validate HU-01`: válido).
