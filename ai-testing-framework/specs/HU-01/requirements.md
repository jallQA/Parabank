# Requisitos · HU-01

> Fuente: `backlog/HU-01.md` (versión 5 del historial, READY, 17/12/2026; Jira APQ-11) y respuestas del PO Q1–Q23 (`history questions HU-01`). Q8 fue reemplazada por decisión del equipo (saldo inicial $515.50 es regla de negocio). Sin preguntas abiertas.
> Textos del sistema en inglés, tal cual en pantalla. Montos en formato `$1,234.56`. Supuestos de esta spec: `SE-n` (no confundir con los `S-nn` del análisis).
> Iteración 1 tras `review.md` (hallazgos H-01 a H-15).

## Introducción
Un **cliente nuevo** de ParaBank se registra en la banca digital con sus datos personales y unas credenciales para operar sus cuentas en línea sin ir a una agencia (flujo crítico 1, tag `registro`). El registro exitoso inicia la sesión y crea una cuenta CHECKING con $515.50. La HU cubre la pantalla de registro (`/parabank/register.htm`), la API interna `POST /parabank/services/bank/customers` y dos reglas de seguridad. Es la puerta de entrada de HU-02 (inicio de sesión), HU-03 y HU-04.

Índice: pantalla REQ-1 a REQ-13 y REQ-17 a REQ-19 · API REQ-14 a REQ-16 y REQ-20.

## Requisitos

### REQ-1 · Registro exitoso con inicio de sesión automático
**Historia:** Como cliente nuevo quiero registrarme con mis datos y credenciales para operar mis cuentas en línea sin ir a una agencia.
**EARS:** Cuando un visitante sin sesión envía el formulario de registro con todos los campos obligatorios válidos y un _Username_ que no existe, el sistema deberá crear el cliente, iniciar su sesión y mostrar el título "Welcome {Username}" con el mensaje "Your account was created successfully. You are now logged in.".
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Registro exitoso (CA-01)
  Dado que estoy en la página de registro sin sesión iniciada
  Cuando completo todos los campos obligatorios con datos válidos y un Username que no existe, con Password y Confirm iguales, y presiono "Register"
  Entonces veo el título "Welcome {Username}" y el mensaje "Your account was created successfully. You are now logged in."
  Y el panel lateral muestra "Welcome {First Name} {Last Name}" y el menú "Account Services" en lugar del formulario de login
```
**Origen:** HU (RN-06, CA-01)

### REQ-2 · Campos obligatorios
**EARS:** Si al enviar el formulario un campo obligatorio de RN-01 está vacío o solo contiene espacios, entonces el sistema deberá mostrar su mensaje junto al campo, permanecer en la página de registro y no crear el cliente.
**Criterios de aceptación**
```gherkin
# language: es
Esquema del escenario: Campo obligatorio vacío o con solo espacios (CA-04)
  Dado que estoy en la página de registro
  Cuando dejo vacío, o solo con espacios, el campo <campo> y completo correctamente el resto, y presiono "Register"
  Entonces veo el mensaje <mensaje> junto a ese campo
  Y sigo en la página de registro y no se crea el cliente
  Ejemplos:
    | campo      | mensaje                                |
    | First Name | "First name is required."              |
    | Last Name  | "Last name is required."               |
    | Address    | "Address is required."                 |
    | City       | "City is required."                    |
    | State      | "State is required."                   |
    | Zip Code   | "Zip Code is required."                |
    | SSN        | "Social Security Number is required."  |
    | Username   | "Username is required."                |
    | Password   | "Password is required."                |
    | Confirm    | "Password confirmation is required."   |

Escenario: Formulario vacío (CA-05)
  Dado que estoy en la página de registro
  Cuando presiono "Register" sin completar ningún campo
  Entonces veo a la vez los 10 mensajes de RN-01, cada uno junto a su campo, y no se crea el cliente
```
Las filas Password y Confirm se diseñan aquí con el otro campo **también vacío**; el caso con el otro campo completado (dos mensajes) se diseña una sola vez, en REQ-19, para no duplicar casos.
**Origen:** HU (RN-01, RN-02, CA-04, CA-05)

### REQ-17 · Teléfono opcional
**EARS:** Cuando un visitante sin sesión envía el formulario válido con _Phone #_ vacío, el sistema deberá registrar al cliente igual que en REQ-1.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Teléfono opcional (CA-03)
  Dado que completo todos los campos obligatorios y dejo Phone # vacío
  Cuando presiono "Register"
  Entonces el registro es exitoso, igual que en CA-01
```
**Origen:** HU (RN-01, CA-03)

### REQ-18 · Texto libre, sin formato ni longitud máxima
**EARS:** El sistema deberá aceptar cualquier texto no vacío en SSN, Zip Code y Phone # y cualquier longitud en los campos de texto del formulario.
**Criterios de aceptación**
```gherkin
# language: es
Esquema del escenario: Texto libre sin formato ni longitud máxima (RN-02)
  Dado que estoy en la página de registro sin sesión iniciada
  Cuando completo los datos válidos con <campo> igual a <valor> y presiono "Register"
  Entonces el registro es exitoso, igual que en CA-01
  Ejemplos:
    | campo      | valor                                   |
    | SSN        | "texto-libre"                           |
    | Zip Code   | "ABC"                                   |
    | Phone #    | "n/a"                                   |
    | First Name | un texto de 255 caracteres [SE-13]      |
```
**Origen:** HU (RN-02); Q2 (texto libre), Q3 (sin longitud máxima)

### REQ-3 · Normalización de espacios en la pantalla
**EARS:** Cuando el cliente envía el formulario, el sistema deberá quitar los espacios al inicio y al final de los campos de texto y guardar la contraseña tal cual.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Se quitan los espacios alrededor de los datos de texto (RN-02)
  Dado que estoy en la página de registro sin sesión iniciada
  Cuando me registro con First Name "  Ana  ", Last Name " Pérez " y el resto de datos válidos
  Entonces el panel lateral muestra "Welcome Ana Pérez"

Escenario: La contraseña se guarda tal cual, con sus espacios (RN-02)
  Dado que me registré con Username "{u}" y Password " Clave 1 " y cerré sesión
  Cuando inicio sesión con "{u}" y la contraseña " Clave 1 "
  Entonces ingreso a "Accounts Overview"
```
**Origen:** HU (RN-02) · [SUPUESTO SE-1] el panel muestra los valores ya recortados

### REQ-4 · Contraseñas distintas
**EARS:** Si _Password_ y _Confirm_ tienen valor y no son idénticos, entonces el sistema deberá mostrar "Passwords did not match." junto a _Confirm_ y no crear el cliente.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Contraseñas distintas (CA-06)
  Dado que completo todos los campos obligatorios
  Cuando escribo en Confirm un valor distinto de Password y presiono "Register"
  Entonces veo "Passwords did not match." junto a Confirm y no se crea el cliente
```
**Origen:** HU (RN-03, CA-06)

### REQ-19 · Contraseña o confirmación vacía con la otra completada
**EARS:** Si uno de los campos _Password_ o _Confirm_ está vacío y el otro tiene valor, entonces el sistema deberá mostrar el mensaje de obligatorio del campo vacío y, además, "Passwords did not match." junto a _Confirm_, y no crear el cliente.
**Criterios de aceptación**
```gherkin
# language: es
Esquema del escenario: Una contraseña vacía y la otra completada (CA-04, filas Password y Confirm)
  Dado que estoy en la página de registro
  Cuando completo todos los campos salvo <vacío>, escribo un valor en <lleno> y presiono "Register"
  Entonces veo <mensaje> junto a <vacío>
  Y veo "Passwords did not match." junto a Confirm
  Y no se crea el cliente
  Ejemplos:
    | vacío    | lleno    | mensaje                                |
    | Password | Confirm  | "Password is required."                |
    | Confirm  | Password | "Password confirmation is required."   |
```
**Origen:** HU (RN-01, RN-03, CA-04); Q6, Q23

### REQ-5 · Longitud mínima de la contraseña
**EARS:** Si _Password_ tiene menos de 4 caracteres sin contar los espacios del inicio y del final, entonces el sistema deberá rechazar el registro y mostrar un mensaje de error junto a _Password_.
**Criterios de aceptación**
```gherkin
# language: es
Esquema del escenario: Longitud mínima de la contraseña (CA-10)
  Dado que estoy en la página de registro sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a <password> y presiono "Register"
  Entonces <resultado>
  Ejemplos:
    | password | resultado                                                                                     |
    | "abc"    | veo un mensaje no vacío en el elemento de error de Password y no se crea el cliente           |
    | "abcd"   | el registro es exitoso, igual que en CA-01                                                    |
    | " abc "  | veo un mensaje no vacío en el elemento de error de Password y no se crea el cliente           |
    | " abcd " | el registro es exitoso, igual que en CA-01                                                    |
```
El elemento de error de Password es `#customer.password.errors` (Referencia para pruebas de la HU). El texto literal del mensaje se fija tras la primera ejecución (Q15).
**Origen:** HU (RN-08, CA-10); Q1 (mínimo 4, sin máximo ni complejidad), Q15, Q16

### REQ-6 · Unicidad del Username en la pantalla
**EARS:** Si el _Username_ ingresado coincide con uno existente sin distinguir mayúsculas y sin contar los espacios del inicio y del final, y el resto del formulario es válido, entonces el sistema deberá mostrar "This username already exists." junto a _Username_, no crear el cliente y no iniciar sesión.
**Criterios de aceptación**
```gherkin
# language: es
Esquema del escenario: Username ya registrado (CA-07)
  Dado que existe un cliente con el Username "{u}"
  Cuando intento registrarme con el Username <username> y el resto de datos válidos
  Entonces veo "This username already exists." junto a Username
  Y no se crea un cliente nuevo y no se inicia sesión
  Ejemplos:
    | username             | variante                          |
    | "{u}"                | igual                             |
    | "{u}" en mayúsculas  | solo difiere en mayúsculas        |
    | "  {u}  "            | con espacios al inicio y al final |
```
**Origen:** HU (RN-04, CA-07); Q4, Q5, Q17, Q22

### REQ-7 · Orden de validación: Username al final
**EARS:** Si el formulario tiene errores de RN-01, RN-03 o RN-08, entonces el sistema deberá mostrar solo esos mensajes, sin "This username already exists.", aunque el _Username_ ya exista.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Username repetido junto con otros errores (CA-11)
  Dado que existe un cliente con el Username "{u}"
  Cuando intento registrarme con ese Username y un Confirm distinto de Password
  Entonces veo "Passwords did not match." junto a Confirm y no veo "This username already exists."
  Y no se crea un cliente nuevo y no se inicia sesión
```
**Origen:** HU (RN-07, CA-11); Q7 precisada por Q18

### REQ-8 · Se conservan los datos ante un error
**EARS:** Si el registro falla, entonces el sistema deberá volver a mostrar el formulario con los campos de texto completados y _Password_ y _Confirm_ vacíos, con cada mensaje junto a su campo.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Se conservan los datos ante un error (CA-08)
  Dado que el registro falla por cualquiera de los motivos de CA-04 a CA-07, CA-10 o CA-11
  Cuando se vuelve a mostrar el formulario
  Entonces los campos de texto conservan lo que ingresé y Password y Confirm aparecen vacíos
```
**Origen:** HU (RN-07, CA-08) · [SUPUESTO SE-2] «conservan lo que ingresé» admite el valor ya recortado (RN-02)

### REQ-9 · Cuenta inicial CHECKING con $515.50
**EARS:** Cuando se registra un cliente, el sistema deberá crear automáticamente una única cuenta CHECKING con saldo inicial de $515.50 y sin movimientos.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Cuenta inicial creada (CA-02)
  Dado que acabo de registrarme
  Cuando abro "Accounts Overview"
  Entonces veo una única cuenta con Balance $515.50, Available Amount $515.50 y Total $515.50
  Y al abrir esa cuenta, su tipo es "CHECKING" y su actividad muestra "No transactions found."
```
**Origen:** HU (RN-05, CA-02); decisión del equipo que reemplaza Q8 (17/12/2026)

### REQ-10 · SSN no único
**EARS:** El sistema deberá permitir registrar un cliente con un SSN que ya usa otro cliente.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: SSN repetido permitido (CA-12)
  Dado que existe un cliente registrado con el SSN "000-00-0000"
  Cuando me registro con ese mismo SSN, otro Username y el resto de datos válidos
  Entonces el registro es exitoso, igual que en CA-01
```
**Origen:** HU (RN-09, CA-12); Q9

### REQ-11 · Con sesión iniciada no se muestra el formulario
**EARS:** Mientras el cliente tenga una sesión iniciada, cuando abre la página de registro, el sistema deberá mostrar la página sin el formulario de registro.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Con sesión iniciada no se muestra el formulario (CA-13)
  Dado que inicié sesión como cliente registrado
  Cuando abro la página de registro
  Entonces no se muestra el formulario de registro
```
**Origen:** HU (RN-10, CA-13); Q11 precisada por Q19 · [SUPUESTO SE-3] lo que se muestra en su lugar no se valida

### REQ-12 · Las credenciales creadas permiten ingresar
**EARS:** Cuando un cliente registrado inicia sesión con el _Username_ y la _Password_ con que se registró, el sistema deberá llevarlo a "Accounts Overview" con su cuenta CHECKING.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: Las credenciales creadas permiten ingresar (CA-09)
  Dado que me registré con "{u}" / "{p}" y luego cerré sesión
  Cuando inicio sesión con esas credenciales
  Entonces ingreso a "Accounts Overview" y veo mi cuenta CHECKING
```
**Origen:** HU (CA-09). El detalle del inicio de sesión es de HU-02 (APQ-299); aquí es una sola verificación de extremo a extremo.

### REQ-13 · Caracteres especiales e inyección se guardan como texto
**EARS:** Cuando un campo de texto contiene caracteres especiales o intentos de inyección (SQL o HTML), el sistema deberá guardarlos y mostrarlos como texto literal, sin ejecutarlos.
**Criterios de aceptación**
```gherkin
# language: es
Esquema del escenario: Caracteres especiales e inyección se guardan como texto (CA-17)
  Dado que estoy en la página de registro sin sesión iniciada
  Cuando me registro con First Name <valor> y el resto de datos válidos
  Entonces el registro es exitoso
  Y el panel lateral muestra "Welcome <valor> {Last Name}" con el texto literal
  Y no se abre ningún diálogo del navegador
  Ejemplos:
    | valor                           | tipo                  |
    | <script>alert(1)</script>       | inyección HTML        |
    | Robert'); DROP TABLE users;--   | inyección SQL         |
    | Ñandú Ç-Ü                       | caracteres especiales |

Escenario: La inyección SQL no altera la base de datos (CA-17)
  Dado que me registré con First Name "Robert'); DROP TABLE users;--" y luego cerré sesión
  Cuando registro otro cliente con datos válidos y un Username que no existe
  Entonces el registro es exitoso, igual que en CA-01
```
**Origen:** HU (RN-11, CA-17); Q14 precisada por Q21 (opción a) · [SUPUESTO SE-4] First Name representa a los campos de texto · [SUPUESTO SE-12] que el registro posterior funcione evidencia que la BD no se alteró

### REQ-14 · API: registro de cliente sin devolver la contraseña
**EARS:** Cuando se envía `POST /parabank/services/bank/customers` con todos los campos obligatorios y un _Username_ que no existe, el sistema deberá crear el cliente y responder `201`, sin incluir la contraseña en la respuesta.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: API · registro exitoso sin devolver la contraseña (CA-14)
  Cuando envío POST /parabank/services/bank/customers con datos válidos y un Username que no existe
  Entonces la respuesta tiene código 201
  Y la respuesta no incluye la contraseña
```
**Origen:** HU (RN-12, CA-14); Q13, Q20, Q21 (opción c) · [SUPUESTO SE-5, SE-7, SE-8, SE-9] cuerpo, autenticación interna, respuesta y cuenta inicial (ver `api.yaml`)

### REQ-15 · API: Username existente
**EARS:** Si el _Username_ enviado a la API coincide con uno existente sin distinguir mayúsculas y sin contar los espacios del inicio y del final, entonces el sistema deberá responder `409` y no crear el cliente.
**Criterios de aceptación**
```gherkin
# language: es
Esquema del escenario: API · Username existente (CA-15)
  Dado que existe un cliente con el Username "{u}"
  Cuando envío POST /parabank/services/bank/customers con el Username <username>
  Entonces la respuesta tiene código 409 y no se crea un cliente nuevo
  Ejemplos:
    | username             | variante                          |
    | "{u}"                | igual                             |
    | "{u}" en mayúsculas  | solo difiere en mayúsculas        |
    | "  {u}  "            | con espacios al inicio y al final |
```
**Origen:** HU (RN-04, RN-12, CA-15); Q20, Q22 (la API aplica RN-04 completa)

### REQ-16 · API: campo obligatorio faltante
**EARS:** Si falta un campo obligatorio en la petición a la API, entonces el sistema deberá responder `400` y no crear el cliente.
**Criterios de aceptación**
```gherkin
# language: es
Esquema del escenario: API · campo obligatorio faltante (CA-16)
  Cuando envío POST /parabank/services/bank/customers sin el campo <campo>
  Entonces la respuesta tiene código 400 y no se crea el cliente
  Ejemplos:
    | campo           |
    | firstName       |
    | lastName        |
    | address.street  |
    | address.city    |
    | address.state   |
    | address.zipCode |
    | ssn             |
    | username        |
    | password        |
```
**Origen:** HU (RN-12, CA-16; un caso por campo obligatorio de RN-01); Q20 · [SUPUESTO SE-5] nombres de campos de la API

### REQ-20 · API: sin mínimo de contraseña
**EARS:** Cuando se envía `POST /parabank/services/bank/customers` con una contraseña no vacía de menos de 4 caracteres y el resto de datos válidos, el sistema deberá crear el cliente y responder `201`.
**Criterios de aceptación**
```gherkin
# language: es
Escenario: API · contraseña corta aceptada (RN-12)
  Cuando envío POST /parabank/services/bank/customers con la contraseña "abc", un Username que no existe y el resto de datos válidos
  Entonces la respuesta tiene código 201
```
**Origen:** HU (RN-12: «En la API no aplica RN-08»); Q20, Q22

## Requisitos no funcionales
| ID | Requisito | Origen |
|---|---|---|
| NFR-1 | Seguridad: la contraseña no se vuelve a mostrar en el formulario tras un error (REQ-8) ni se devuelve en la respuesta de la API (REQ-14). | RN-07, RN-12, Q21 c |
| NFR-2 | Seguridad: caracteres especiales e intentos de inyección se tratan como texto (REQ-13). | RN-11, Q21 a |
| NFR-3 | Usabilidad: cada mensaje de error se muestra junto a su campo (elemento `#<campo>.errors`). | RN-07, Referencia para pruebas |
| NFR-4 | Datos: solo sintéticos (p. ej. SSN `000-00-0000`); _Username_ único por ejecución o BD restaurada antes; los valores de inyección son inofensivos y solo se usan en el ambiente de pruebas. | HU, política del proyecto |
| — | No definidos en la HU: rendimiento, accesibilidad, auditoría/logs y compatibilidad de navegadores. Performance del registro solo contra la réplica local (en el sitio público solo smoke y sin registro, `context/performance.md`). | — |

## Fuera de alcance
- Aceptación de términos y condiciones (el modal solo existe en los niveles de UI 2 y 3). (Q10)
- Rol administrador. (Q10)
- Recuperación de contraseña. (Q10)
- Enmascarado de la contraseña en pantalla. (Q21, opción b no elegida)
- Reglas de formato (SSN, Zip Code, Phone #) y longitudes máximas (REQ-18 verifica que no existan). (Q2, Q3)
- Unicidad del SSN. (Q9)
- Recorte de espacios en los campos de la API distintos del _Username_: indiferente. (Q20)
- El detalle del inicio y cierre de sesión (HU-02).

## Preguntas abiertas
Ninguna. P-06 / Q22 se resolvió con la opción a) (la API aplica RN-04 completa) y Q23 con la opción b).

## Supuestos
- [SUPUESTO SE-1] REQ-3: el panel lateral muestra First Name y Last Name ya recortados (consecuencia de RN-02, no dicha en un CA).
- [SUPUESTO SE-2] REQ-8: «conservan lo que ingresé» admite el valor ya recortado según RN-02 (la réplica lo vuelve a mostrar recortado).
- [SUPUESTO SE-3] REQ-11: solo se valida que el formulario no aparece; lo que se muestra en su lugar no está definido.
- [SUPUESTO SE-4] REQ-13: First Name representa a los campos de texto en el CA; los demás campos se cubren al diseñar casos.
- [SUPUESTO SE-5] `api.yaml`: cuerpo JSON con `firstName`, `lastName`, `address{street, city, state, zipCode}`, `phoneNumber`, `ssn`, `username`, `password` (observado en la réplica; la HU solo da los campos del formulario).
- [SUPUESTO SE-6] `api.yaml`: los errores responden `{"message": "..."}`; el `400` con "Missing required fields: <campos>." y el `409` con "This username already exists." (observado en la réplica).
- [SUPUESTO SE-7] `api.yaml`: la API es interna y exige la cabecera `X-Internal-Key`; sin ella responde `401` (observado en la réplica; la HU solo dice «API (interna)»).
- [SUPUESTO SE-8] `api.yaml`: el `201` devuelve el cliente (`id`, `firstName`, `lastName`, `address`, `phoneNumber`, `ssn`) sin `username` ni `password` (observado en la réplica).
- [SUPUESTO SE-9] `api.yaml`: el registro por API también crea la cuenta CHECKING con $515.50 (RN-05 habla de «al registrarse»; observado en la réplica).
- [SUPUESTO SE-10] `screens.md` / `wireframes.html`: título "Signing up is easy!" y texto introductorio de la página de registro, columnas de "Accounts Overview" y del detalle de cuenta, y ítems del menú "Account Services" distintos de "Accounts Overview" y "Log Out" (observados en la réplica; no están en la HU).
- [SUPUESTO SE-11] `screens.md` / `wireframes.html`: número de cuenta y datos mostrados son ficticios.
- [SUPUESTO SE-12] REQ-13: que otro cliente se registre sin errores después del caso SQL se toma como evidencia de que la BD no se alteró.
- [SUPUESTO SE-13] REQ-18: 255 caracteres como valor de prueba de «sin longitud máxima» (la HU no fija un valor).
