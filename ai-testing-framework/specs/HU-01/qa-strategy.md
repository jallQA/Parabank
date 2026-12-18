# Estrategia y plan de pruebas · HU-01

**Spec aprobada:** sí (jallQA, 17/12/2026 20:08; revisión `spec-reviewer` APPROVED, iteración 2) · **Fecha:** 17/12/2026
**HU:** Registro de cliente en la banca digital · Jira APQ-11 (versión 5, publicada) · **Flujo:** `registro` · **Requisitos:** REQ-1 a REQ-20 (`requirements.md`)
**Iteración 2 tras `qa-review.md`** (iteración 1: H-01 a H-11; iteración 2: N-01 a N-07). Tercera revisión autorizada por el QA Lead como excepción (17/12/2026): APPROVED; se aplicaron después sus observaciones M-01 a M-05 (aclaraciones de §4, §7 y §8). Respuestas del PO: Q1–Q24 (Q24, derivada de H-01: con Password vacío o solo espacios sale solo "Password is required.").

## 1. Alcance
**Dentro:**
- Pantalla de registro `/parabank/register.htm`: campos obligatorios y opcional (REQ-2, REQ-17), texto libre (REQ-18), recorte de espacios (REQ-3), contraseñas (REQ-4, REQ-5, REQ-19), unicidad y orden de validación del _Username_ (REQ-6, REQ-7), conservación de datos (REQ-8), sesión iniciada (REQ-11).
- Resultado del registro: bienvenida e inicio de sesión (REQ-1), cuenta CHECKING $515.50 (REQ-9), SSN repetido (REQ-10), credenciales que permiten ingresar (REQ-12).
- API interna `POST /parabank/services/bank/customers`: 201 sin contraseña, 409 según RN-04, 400 por campo faltante, sin mínimo de contraseña (REQ-6 en la API, REQ-14, REQ-15, REQ-16, REQ-20) y validación de la respuesta contra `api.yaml`.
- Seguridad acordada: inyección y caracteres especiales como texto (REQ-13), contraseña que no se repinta ni se devuelve (NFR-1).

**Fuera (y por qué):**
| Fuera | Motivo |
|---|---|
| Términos y condiciones, rol administrador, recuperación de contraseña, enmascarado de contraseña | Fuera de alcance de la HU (Q10, Q21) |
| Formatos de SSN/Zip/Phone y longitudes máximas como reglas de rechazo | No existen (Q2, Q3); REQ-18 solo verifica que se aceptan |
| Detalle del inicio y cierre de sesión | Es HU-02; aquí solo se usa como paso (REQ-3, REQ-11, REQ-12) |
| Pruebas unitarias | El QA automatiza solo API y UI (`context/automation.md`); las unitarias son del desarrollo |
| Accesibilidad, compatibilidad de navegadores y auditoría/logs | No definidas en la HU; la ejecución usa Chromium |
| Móvil | No hay app (esqueleto en `movil/`) |
| Rendimiento del flujo `registro` | La HU no define objetivos; se ejecuta en la corrida conjunta de `performance-k6` con todas las HU (decisión del equipo, 17/12/2026) |
| Recorte de espacios de la API (salvo Username) | Indiferente para el PO (Q20) |
| `401` sin la cabecera interna (SE-7) y formato del cuerpo de error de la API (SE-6) | Son supuestos observados en la réplica, no requisitos: se usan como dato de diseño, pero no se verifican como resultado esperado |

**Catálogo de casos publicados** (`testplan catalog HU-01 --text registro`, `jira_status: ok`): 12 subtareas en APQ coinciden con «registro», pero pertenecen a otros planes (accesos de docentes, cupones, auditoría), no a ParaBank. **No hay casos reutilizables**: todos los casos de HU-01 serán nuevos. Con «register» y «Username» no hubo coincidencias. `disenar-casos` lo vuelve a consultar con `testcases catalog`.

## 2. Riesgos
Escala: probabilidad e impacto Alta = 3 · Media = 2 · Baja = 1; prioridad = P × I. Ordenados de mayor a menor prioridad.

| # | Riesgo | Prob. | Impacto | P×I | Mitigación / prueba |
|---|---|---|---|---|---|
| R-1 | Reglas nuevas no implementadas: mínimo de contraseña (REQ-5), Username sin mayúsculas (REQ-6, REQ-15), sin formulario con sesión (REQ-11), mensajes combinados (REQ-19). La lectura del código de la réplica ya lo sugiere (`design.md`) | 3 | 3 | 9 | Ejecutar esos casos en la primera ronda (QA-6); registrar defectos con evidencia; regresión tras la corrección (QA-13) |
| R-2 | Unicidad distinta entre pantalla y API (duplicados «Juan»/«juan») | 2 | 3 | 6 | Casos cruzados: cliente previo creado por API y registro por pantalla con variante, y viceversa (REQ-6, REQ-15) |
| R-4 | Datos compartidos en el sitio público: Username existente o BD reiniciada entre pasos | 2 | 2 | 4 | Username único por ejecución; flujos largos (REQ-9, REQ-12) y precondiciones en la réplica con Reset DB |
| R-6 | Dependencia del login de HU-02 para REQ-3, REQ-11 y REQ-12, y para la comprobación por pantalla en el sitio público (§4) | 2 | 2 | 4 | Usar el login como paso; si falla por HU-02, se reporta en HU-02 y no se duplica |
| R-8 | La API interna exige `X-Internal-Key` (SE-7) y podría no existir en el sitio público | 2 | 2 | 4 | Pruebas de API solo en la réplica; credencial en `web/.env.dev` (no versionado ni impreso); ver Pregunta 1 |
| R-3 | Seguridad: inyección HTML/SQL ejecutada o BD alterada (REQ-13); contraseña expuesta (REQ-14, NFR-1) | 1 | 3 | 3 | Casos de seguridad solo en la réplica (QA-10, confirmado por el equipo); respuesta 201 sin `password` contra `api.yaml` |
| R-5 | Oráculo débil del mensaje de contraseña corta mientras REQ-5 no esté implementado (Q15) | 3 | 1 | 3 | Verificar elemento de error no vacío; fijar el texto en el resultado esperado del caso cuando REQ-5 esté implementado (QA-15) |
| R-7 | El monto inicial de la demo cambia y REQ-9 falla sin defecto de código | 1 | 2 | 2 | Antes de reportar, confirmar la regla con el PO |

## 3. Niveles y tipos de prueba
| Nivel/Tipo | Aplica | Justificación |
|---|---|---|
| Unitaria | No | Responsabilidad del desarrollo; el QA automatiza API y UI |
| API | Sí | RN-12 define el contrato: códigos 201/400/409, unicidad según RN-04 y respuesta sin contraseña (REQ-6, REQ-14, REQ-15, REQ-16, REQ-20); validación de la respuesta con `api.yaml` |
| E2E web (UI) | Sí | Todos los CA de pantalla (REQ-1 a REQ-13, REQ-17 a REQ-19) y los recorridos de `screens.md` (P1 → P2 → P3 → P4, y CA-09 por el login) |
| Funcional exploratoria | Sí | Sesión guiada sobre el formulario para encontrar lo que los CA no cubren (QA-11) |
| Seguridad | Sí (acotada) | Solo lo acordado: inyección como texto (REQ-13), contraseña no repintada ni devuelta (NFR-1, REQ-14) |
| Rendimiento | No (en este plan) | Sin requisito en la HU; el flujo `registro` entra en la ejecución conjunta de `performance-k6` (decisión del equipo) |
| Accesibilidad | No | No definida en la HU |
| Compatibilidad | No | No definida en la HU; se ejecuta en Chromium |
| Auditoría/logs | No | No definida en la HU |
| Usabilidad | Parcial | Mensajes junto a su campo (NFR-3), verificado dentro de los casos E2E |
| Datos | Sí | Datos sintéticos, Username único y precondiciones por API en la réplica |
| Regresión | Sí | Subconjunto `@smoke` y suite `@regresion` del flujo `registro`; se repite tras corregir defectos de R-1 |
| Móvil | No | No hay app |

## 4. Técnicas de diseño por requisito
| REQ | Regla | Técnica (EP/BVA/ST/DT/PAIRWISE) | Motivo |
|---|---|---|---|
| REQ-1 | Registro exitoso | EP | Una clase válida (todos los campos válidos, Username nuevo) |
| REQ-2 | Obligatorios vacíos o con solo espacios | EP | Por campo: clases inválidas «vacío» y «solo espacios»; CA-05 como combinación de todas las inválidas. Filas Password/Confirm: ver tabla de decisión |
| REQ-17 | Phone # opcional | EP | Clase válida «vacío» del campo opcional |
| REQ-18 | Texto libre sin formato ni máximo | EP | Clases válidas atípicas (letras en SSN/Zip, texto en Phone, 255 caracteres); sin BVA porque no hay máximo |
| REQ-3 | Recorte de espacios; contraseña tal cual | EP | Clases «con espacios alrededor» frente a «sin espacios», en texto y en contraseña. Como la contraseña no se recorta, " abcd " y "abcd" son contraseñas distintas |
| REQ-4 | Password ≠ Confirm | DT | Tabla de decisión de contraseñas (abajo); «distinta» incluye la que solo difiere en espacios del inicio o del final (p. ej. Password " abcd ", Confirm "abcd" → "Passwords did not match.", RN-02 + RN-03) |
| REQ-19 | Una contraseña vacía y la otra llena | DT | Tabla de decisión de contraseñas (abajo) |
| REQ-5 | Mínimo 4 caracteres sin espacios alrededor | BVA + EP | Límite inferior 4: valores 3, 4 y 5. Clases de espacios: a ambos lados (" abc ", " abcd "), a un solo lado (" abc", "abcd "), interno ("ab c" = 4, cuenta como carácter porque Q16 solo excluye inicio y fin) |
| REQ-6 | Unicidad sin mayúsculas ni espacios (pantalla) | EP | Clases: igual, solo mayúsculas, con espacios, distinto; precondición creada por API (R-2) |
| REQ-7 | Username al final de la validación | DT | Condiciones: tipo de error de formulario (ninguno / RN-01 obligatorio / RN-03 distintas / RN-08 corta) × Username existe (sí/no). Esperado: con cualquier error de formulario no aparece "This username already exists." |
| REQ-8 | Conservación de datos ante error | EP | Una verificación por causa de error (CA-04 a CA-07, CA-10, CA-11), agregada a esos casos |
| REQ-9 | Cuenta CHECKING $515.50 | EP | Clase única (registro recién hecho) |
| REQ-10 | SSN repetido | EP | Clase válida «SSN ya usado» |
| REQ-11 | Sin formulario con sesión iniciada | ST | Estados sin sesión → con sesión (registro o login) → sin sesión (logout) y la página de registro en cada uno |
| REQ-12 | Credenciales que permiten ingresar | ST | Transición registro → logout → login |
| REQ-13 | Inyección y caracteres especiales como texto | EP | Clases HTML, SQL y Unicode en First Name (CA-17) y, según SE-4, en todos los demás campos de texto: Last Name, Address, City, State, Zip Code, SSN, Phone # y **Username** (se muestra en "Welcome {Username}"). Todos son texto libre (Q2), así que cualquiera puede llevar la carga. Las 3 clases en First Name y Username (se muestran en pantalla); un valor representativo por clase repartido entre los demás campos. En los campos que no se muestran tras el registro (Address, City, State, Zip Code, SSN, Phone #), el texto literal se comprueba con `GET /parabank/services/bank/customers/{id}` en la réplica. Caso aparte para BD intacta |
| REQ-14 | API 201 sin contraseña | EP + contrato | Clase válida; esquema de `api.yaml` (`not required: password`) |
| REQ-15 | API 409 según RN-04 | EP | Mismas clases que REQ-6 |
| REQ-16 | API 400 por campo faltante | EP | Una clase inválida por cada uno de los 9 campos obligatorios |
| REQ-20 | API sin mínimo de contraseña | EP | Clase «contraseña corta no vacía» (p. ej. 1 y 3 caracteres) |

**Tabla de decisión de contraseñas (REQ-2 filas Password/Confirm, REQ-4, REQ-5, REQ-19)**
Clases: «vacío» incluye solo espacios (RN-02) · «corta» = 1 a 3 caracteres sin contar espacios del inicio y del final · «válida» = 4 o más · «igual» = idéntica carácter a carácter · «distinta» = cualquier diferencia, incluidos solo los espacios del inicio o del final (la contraseña se guarda tal cual, RN-02). Todos los mensajes de formulario se muestran a la vez (`design.md`, flujo de error, paso 1). Esperado = mensajes junto a cada campo y ningún otro mensaje de contraseña.

| # | Password | Confirm | Junto a Password | Junto a Confirm | REQ |
|---|---|---|---|---|---|
| 1 | vacío | vacío | "Password is required." | "Password confirmation is required." (sin "Passwords did not match.") | REQ-2, Q24 |
| 2 | vacío | lleno | "Password is required." (sin mensaje de contraseña corta) | "Passwords did not match." | REQ-19, Q24 |
| 3 | corta | vacío | mensaje de contraseña corta | "Password confirmation is required." + "Passwords did not match." | REQ-5, REQ-19 |
| 4 | válida | vacío | — | "Password confirmation is required." + "Passwords did not match." | REQ-19, Q23 |
| 5 | corta | distinta | mensaje de contraseña corta | "Passwords did not match." | REQ-5, REQ-4 |
| 6 | corta | igual | mensaje de contraseña corta | — | REQ-5 |
| 7 | válida | distinta | — | "Passwords did not match." | REQ-4 |
| 8 | válida | igual | — | — (sigue a REQ-6 / REQ-1) | REQ-1, REQ-6 |

PAIRWISE: no aplica. Los campos se validan de forma independiente y la HU no declara interacciones entre ellos.

**Cómo se verifica que el cliente se creó o no se creó** (REQ-2, REQ-4, REQ-5, REQ-6, REQ-7, REQ-14, REQ-15, REQ-16, REQ-19):
- **Réplica:** después del intento, iniciar sesión por la API interna `POST /parabank/services/bank/login` con el **Username y la contraseña exactos del intento**; si Password y Confirm difieren, se usa el valor de **Password**, que es el que la pantalla envía a la API. `200` = existe un cliente con esas credenciales (se creó); `401` = no existe (no se creó). Cuando el caso tiene un cliente previo como precondición (REQ-6, REQ-7, REQ-15), la precondición se crea con una contraseña **p1** y el intento se hace con otra **p2**: así el `401` prueba que el intento no creó un cliente nuevo, y un `200` delata un duplicado (p. ej. «Juan» creado junto a «juan»). El login recorta el Username y lo busca con la misma consulta que el control de unicidad; la comprobación es independiente porque **p2 ≠ p1** (un `200` solo es posible si existe un cliente con p2), no porque la búsqueda sea distinta. Por eso no es circular para REQ-15. Tras corregir RN-04 se vuelve a validar esta comprobación en QA-13. El endpoint de login es interno, como el de registro (`X-Internal-Key`, SE-7), y existe en la réplica (`replica-web/api/src/routes/auth.js`); no figura en `api.yaml` porque no es objeto de esta HU.
- **Sin Username o sin Password en el intento** (vacíos; con solo espacios en Password el login sí sirve, porque no la recorta): CA-05, filas Username, Password y Confirm de REQ-2, filas 1 y 2 de la tabla de decisión, filas `username` y `password` de REQ-16 y REQ-7 cuando el campo vacío es Password. El login responde `400` y no sirve como comprobación. [SUPUESTO] La no creación se da por verificada con el resultado observable del propio caso: en pantalla, sigo en la página de registro y no aparece "Welcome"; en la API, el `400` de REQ-16. En el sitio público rige el mismo SUPUESTO.
- **Sitio público:** comprobación por pantalla con el login de HU-02 y las credenciales del intento (Username y Password no vacíos): si falla, no se creó. Para confirmar que sí se creó, primero se **cierra sesión** (el registro exitoso la deja iniciada) y luego sirve REQ-12 o un nuevo registro con el mismo Username, que debe mostrar "This username already exists.".

## 5. Criterios de entrada y salida
**Entrada:**
- Spec aprobada y vigente (✔) y este plan aprobado (`history approve HU-01 qa-plan`).
- Réplica local levantada en nivel de UI 0 (web `:8080`, API `:3000`) y BD restaurada (Reset DB).
- Framework web instalado (`npm --prefix ai-testing-framework/web install`, Chromium) y `web/.env.dev` con las variables que pida el framework, incluida la clave interna de la API (la crea el QA; no se versiona).
- Datos sintéticos definidos por caso (QA-4).
- Login de HU-02 disponible para REQ-3, REQ-11 y REQ-12 y para la comprobación por pantalla en el sitio público; login de la API interna disponible en la réplica para la comprobación de §4.

**Severidad de defectos:**
| Severidad | Criterio |
|---|---|
| Crítico | Impide registrarse o compromete la seguridad (contraseña expuesta, inyección ejecutada, BD alterada) |
| Alto | Una regla de negocio no se cumple (p. ej. R-1: mínimo de contraseña, unicidad sin mayúsculas, formulario con sesión) o se crea un cliente que no debía crearse |
| Medio | Mensaje incorrecto, faltante o en el campo equivocado, sin efecto en los datos |
| Bajo | Texto o presentación menor |

**Salida:**
- 100 % de los casos activos de `cases.json` ejecutados (los `"active": false` no cuentan), con resultado registrado (Exitoso/Fallido) en el Plan de Pruebas de Jira, y los 20 REQ cubiertos.
- 0 defectos críticos y altos abiertos (DoD-QA). Cualquier excepción requiere la aceptación formal del PO registrada en Jira y se declara como **desviación de la DoD-QA** en el informe (QA-14).
- Defectos medios y bajos abiertos solo con aceptación del PO registrada en Jira.
- Casos `@smoke` aprobados.
- Regresión `@regresion` en verde después de corregir los defectos (QA-13), salvo los casos vinculados a defectos aceptados por el PO sin corrección, que quedan Fallidos y declarados en el informe (QA-14).
- Evidencia en Allure (captura por acción y video) de cada ejecución automatizada; evidencia manual adjunta en Jira.
- Texto del mensaje de contraseña corta fijado en el resultado esperado del caso cuando REQ-5 esté implementado (QA-15). Si el PO acepta el defecto de REQ-5 sin corrección, el caso queda Fallido con el defecto vinculado y este punto se declara no aplicable.
- El rendimiento no es criterio de salida (va en la ejecución conjunta).

## 6. Ambientes y datos
| Ambiente | URL | Uso en HU-01 |
|---|---|---|
| dev · réplica local | `http://localhost:8080/parabank` (web) y `http://localhost:3000/parabank/services/bank` (API) | **Principal**: todos los casos. Obligatorio para API, seguridad (inyección, confirmado), precondiciones y comprobación por login de la API (§4), y flujos largos |
| qa · sitio público | `https://parabank.parasoft.com/parabank` | Solo E2E `@smoke` de registro (REQ-1, REQ-2, REQ-9) con Username único y verificación por pantalla. Sin inyección, sin API y sin rendimiento con registro (política del proyecto) |

**Datos** (solo sintéticos):
- _Username_ único por ejecución: prefijo `hu01_`, marca de tiempo y contador.
- SSN `000-00-0000`; nombres, dirección y teléfono ficticios; contraseñas de prueba sin valor real.
- Precondiciones («existe un cliente con el Username {u}», «SSN ya usado») creadas por API en la réplica o por pantalla en el sitio público.
- Restaurar la BD (Reset DB) antes de cada ejecución en la réplica.
- Navegador: Chromium.

## 7. Plan de actividades
Responsables sugeridos: JCE (Jean Claude Ezquerra Ferruzo), JLL (Javier Loarte Leiva), en reparto equitativo.

| ID | Actividad | REQ | Esfuerzo | Responsable | Estado |
|---|---|---|---|---|---|
| QA-1 | Preparación: réplica en nivel 0, Reset DB, `web/.env.dev`, generador de Username único y de contraseñas p1/p2, comprobación por login de la API (§4) | Todos | M | JLL | [ ] |
| QA-2 | Diseño de casos E2E de pantalla (`disenar-casos`) | REQ-1–REQ-13, REQ-17–REQ-19 | L | JCE | [ ] |
| QA-3 | Diseño de casos de API y validación de la respuesta con `api.yaml` | REQ-6, REQ-14–REQ-16, REQ-20 | M | JLL | [ ] |
| QA-4 | Datos de prueba y tabla de decisión de contraseñas | REQ-2, REQ-4, REQ-5, REQ-19 | S | JCE | [ ] |
| QA-5 | Revisión de casos (`qa-reviewer`, `refinar-casos`) y aprobación humana | Todos | S | JCE + JLL | [ ] |
| QA-6 | Primera ejecución en la réplica: priorizar R-1 y registrar defectos con su severidad | Todos | M | JCE | [ ] |
| QA-7 | Ejecución `@smoke` en el sitio público | REQ-1, REQ-2, REQ-9 | S | JLL | [ ] |
| QA-8 | Estrategia de automatización (`estrategia-automatizacion`) y automatización E2E (`automation-web`) de los casos que esa estrategia proponga y el QA acepte | Por definir en `automation.md` | L | JLL | [ ] |
| QA-9 | Automatización de API (`automation-api`) con validación de esquema | REQ-6, REQ-14–REQ-16, REQ-20 | M | JCE | [ ] |
| QA-10 | Seguridad acordada: inyección HTML/SQL/Unicode en los campos de texto y contraseña no expuesta (solo réplica, confirmado) | REQ-13, REQ-14, REQ-8 (NFR-1) | S | JCE | [ ] |
| QA-11 | Sesión exploratoria guiada sobre el formulario de registro | Todos | S | JLL | [ ] |
| QA-12 | Fuera de este plan: el rendimiento del flujo `registro` va en la ejecución conjunta de `performance-k6` (decisión del equipo) | — | — | — | n/a |
| QA-13 | Regresión `@regresion` tras correcciones de defectos | Todos | M | JCE | [ ] |
| QA-14 | Reporte: Allure, resultados en el Plan de Pruebas (`testplan result`, simulación y luego `--apply` con confirmación), informe de defectos y desviaciones de la DoD-QA | Todos | S | JLL | [ ] |
| QA-15 | Cuando REQ-5 esté implementado: fijar el texto del mensaje de contraseña corta en el resultado esperado del caso (`cases.json`), regenerar `cases.md`, nueva revisión `qa-reviewer` (test-cases) y aprobación humana (la anterior caduca), actualizar el texto esperado en la automatización y, si los casos ya están publicados, volver a publicarlos en el Plan de Pruebas con `publicar-testplan` (simulación y `--apply` con confirmación) | REQ-5 | S | JCE | [ ] |

## 8. Trazabilidad
QA-8 no se asigna REQ por REQ: cubre los casos que `estrategia-automatizacion` proponga automatizar y el QA acepte (`testcases/HU-01/automation.md`), sobre los REQ de pantalla.

| REQ | Técnica | Actividades |
|---|---|---|
| REQ-1 | EP | QA-2, QA-6, QA-7, QA-13 |
| REQ-2 | EP + DT (filas Password/Confirm) | QA-2, QA-4, QA-6, QA-7, QA-13 |
| REQ-3 | EP | QA-2, QA-6, QA-13 |
| REQ-4 | DT | QA-2, QA-4, QA-6, QA-13 |
| REQ-5 | BVA + EP | QA-2, QA-4, QA-6, QA-13, QA-15 |
| REQ-6 | EP | QA-2, QA-3, QA-6, QA-9, QA-13 |
| REQ-7 | DT | QA-2, QA-6, QA-13 |
| REQ-8 | EP | QA-2, QA-6, QA-10, QA-13 |
| REQ-9 | EP | QA-2, QA-6, QA-7, QA-13 |
| REQ-10 | EP | QA-2, QA-6, QA-13 |
| REQ-11 | ST | QA-2, QA-6, QA-13 |
| REQ-12 | ST | QA-2, QA-6, QA-13 |
| REQ-13 | EP | QA-2, QA-6, QA-10, QA-13 |
| REQ-14 | EP + contrato | QA-3, QA-6, QA-9, QA-10, QA-13 |
| REQ-15 | EP | QA-3, QA-6, QA-9, QA-13 |
| REQ-16 | EP | QA-3, QA-6, QA-9, QA-13 |
| REQ-17 | EP | QA-2, QA-6, QA-13 |
| REQ-18 | EP | QA-2, QA-6, QA-13 |
| REQ-19 | DT | QA-2, QA-4, QA-6, QA-13 |
| REQ-20 | EP | QA-3, QA-6, QA-9, QA-13 |
| Todos | — | QA-1, QA-5, QA-8 (según `automation.md`), QA-11, QA-14 |

## 9. Preguntas abiertas
1. **API en el sitio público (abierta, no bloqueante):** ¿el sitio público expone `POST /parabank/services/bank/customers`? Mientras no se confirme, las pruebas de API y la comprobación por login de la API se ejecutan solo en la réplica (R-8).

**Resueltas por el equipo (17/12/2026):**
2. Inyección solo en la réplica: **confirmado** (QA-10, R-3).
3. Texto del mensaje de contraseña corta (Q15): se fija en el **resultado esperado del caso** (`cases.json`), no en `requirements.md`; reemplaza la tarea 11 de `tasks.md` (QA-15).
4. Rendimiento del flujo `registro`: va en la **ejecución conjunta** de `performance-k6`; QA-12 queda fuera de este plan.
5. Q24 (H-01): con Password vacío o con solo espacios sale solo "Password is required." (tabla de decisión, filas 1 y 2). Conviene llevarlo al texto de la HU en el próximo refinamiento; no cambia REQ-2, que ya lo espera así.
