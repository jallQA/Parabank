# Casos de prueba · HU-01

> Generado por `node ai-testing-framework/aiqe.mjs testcases markdown HU-01` desde `cases.json`. No editar a mano.

## Resumen

**Total:** 76 · new: 76

| Técnica | Casos |
|---|---|
| BVA | 3 |
| DT | 11 |
| EP | 58 |
| ST | 4 |

## Técnica por requisito

| REQ | Técnica | Justificación |
|---|---|---|
| REQ-1 | EP | Una clase válida: todos los campos válidos y Username nuevo. |
| REQ-2 | EP | techniques ep-table: 1 clase válida + 16 inválidas (vacío y solo espacios en los 8 campos de texto obligatorios); CA-05 combina todas. Filas Password/Confirm por tabla de decisión. |
| REQ-3 | EP | Clases con y sin espacios alrededor en texto (se recortan) y en contraseña (se guarda tal cual). |
| REQ-4 | DT | Tabla de decisión de contraseñas de la estrategia (filas 5 y 7); «distinta» incluye solo espacios alrededor. |
| REQ-5 | BVA | techniques bva --min 4: valores 3, 4 y 5 (los del máximo no aplican: no hay longitud máxima, Q3). EP para espacios a ambos lados, a un lado e internos (Q16). DT filas 3, 5 y 6. |
| REQ-6 | EP | Clases de Username existente: igual, solo mayúsculas, con espacios; precondición por API con p1 e intento con p2. |
| REQ-7 | DT | Username existe × tipo de error de formulario (RN-01, RN-03, RN-08); la fila «sin error» es CA-07. |
| REQ-8 | EP | Verificación agregada a un caso por causa de error: CA-04 (obligatorio), CA-06 (contraseñas distintas), CA-10 (contraseña corta), CA-11 (Username repetido con otro error) y CA-07-01, que revisa los 9 campos uno por uno tras el error de Username existente (fusionado con el antiguo CA08-01). |
| REQ-9 | EP | Clase única: registro recién hecho. |
| REQ-10 | EP | Clase válida «SSN ya usado». |
| REQ-11 | ST | techniques states --switch 1 sobre SinSesión/ConSesión: registro → abrir registro, login → abrir registro (sin formulario) y logout → vuelve la opción "Register" (refinamiento con el QA). |
| REQ-12 | ST | Ruta registro → logout → login (1-switch). |
| REQ-13 | EP | Clases HTML, SQL y Unicode en First Name y Username (visibles) y un valor por clase repartido en los demás campos (verificados por GET /customers/{id}); la clase SQL de First Name va junto con la comprobación de BD intacta (CA17-09). |
| REQ-14 | EP | Clase válida por API, con validación del esquema de api.yaml. |
| REQ-15 | EP | Mismas clases que REQ-6, por API; en 2 de las 3 el cliente previo se crea por pantalla (cruce pantalla → API, R-2) y en CA-07 por API (cruce API → pantalla). |
| REQ-16 | EP | Una clase inválida por cada uno de los 9 campos obligatorios de la API. |
| REQ-17 | EP | Clase válida «vacío» del campo opcional Phone #. |
| REQ-18 | EP | Clases válidas atípicas (letras en SSN y Zip, texto en Phone, 255 caracteres); sin BVA porque no hay máximo. |
| REQ-19 | DT | Tabla de decisión de contraseñas (filas 2, 3 y 4). |
| REQ-20 | EP | Clase «contraseña corta no vacía» por API: un representante (3 caracteres). |

## Trazabilidad REQ → casos

| REQ | Casos |
|---|---|
| REQ-1 | TC-HU01-CA01-01 |
| REQ-2 | TC-HU01-CA04-01, TC-HU01-CA04-02, TC-HU01-CA04-03, TC-HU01-CA04-04, TC-HU01-CA04-05, TC-HU01-CA04-06, TC-HU01-CA04-07, TC-HU01-CA04-08, TC-HU01-CA04-09, TC-HU01-CA04-10, TC-HU01-CA04-11, TC-HU01-CA04-12, TC-HU01-CA04-13, TC-HU01-CA04-14, TC-HU01-CA04-15, TC-HU01-CA04-16, TC-HU01-CA04-17, TC-HU01-CA04-18, TC-HU01-CA05-01 |
| REQ-3 | TC-HU01-CA04-18, TC-HU01-CA06-02, TC-HU01-RN02-05, TC-HU01-RN02-06, TC-HU01-RN02-07 |
| REQ-4 | TC-HU01-CA06-01, TC-HU01-CA06-02, TC-HU01-CA10-10 |
| REQ-5 | TC-HU01-CA10-01, TC-HU01-CA10-02, TC-HU01-CA10-03, TC-HU01-CA10-04, TC-HU01-CA10-05, TC-HU01-CA10-06, TC-HU01-CA10-07, TC-HU01-CA10-08, TC-HU01-CA10-09, TC-HU01-CA10-10 |
| REQ-6 | TC-HU01-CA07-01, TC-HU01-CA07-02, TC-HU01-CA07-03 |
| REQ-7 | TC-HU01-CA11-01, TC-HU01-CA11-02, TC-HU01-CA11-03 |
| REQ-8 | TC-HU01-CA04-01, TC-HU01-CA06-01, TC-HU01-CA10-01, TC-HU01-CA07-01, TC-HU01-CA11-01 |
| REQ-9 | TC-HU01-CA02-01 |
| REQ-10 | TC-HU01-CA12-01 |
| REQ-11 | TC-HU01-CA13-01, TC-HU01-CA13-02, TC-HU01-CA13-03 |
| REQ-12 | TC-HU01-CA09-01 |
| REQ-13 | TC-HU01-CA17-01, TC-HU01-CA17-03, TC-HU01-CA17-04, TC-HU01-CA17-05, TC-HU01-CA17-06, TC-HU01-CA17-07, TC-HU01-CA17-08, TC-HU01-CA17-09 |
| REQ-14 | TC-HU01-CA14-01 |
| REQ-15 | TC-HU01-CA15-01, TC-HU01-CA15-02, TC-HU01-CA15-03 |
| REQ-16 | TC-HU01-CA16-01, TC-HU01-CA16-02, TC-HU01-CA16-03, TC-HU01-CA16-04, TC-HU01-CA16-05, TC-HU01-CA16-06, TC-HU01-CA16-07, TC-HU01-CA16-08, TC-HU01-CA16-09 |
| REQ-17 | TC-HU01-CA03-01 |
| REQ-18 | TC-HU01-RN02-01, TC-HU01-RN02-02, TC-HU01-RN02-03, TC-HU01-RN02-04 |
| REQ-19 | TC-HU01-CA04-19, TC-HU01-CA04-20, TC-HU01-CA10-09 |
| REQ-20 | TC-HU01-RN12-01 |

## Índice

| ID | Título | REQ | Técnica | Prioridad | Decisión |
|---|---|---|---|---|---|
| [TC-HU01-CA01-01](#tc-hu01-ca01-01) | Registro exitoso con todos los campos válidos inicia la sesión | REQ-1 | EP | High | new |
| [TC-HU01-CA03-01](#tc-hu01-ca03-01) | Registro exitoso con Phone # vacío | REQ-17 | EP | Medium | new |
| [TC-HU01-CA04-01](#tc-hu01-ca04-01) | First Name vacío muestra "First name is required." | REQ-2, REQ-8 | EP | High | new |
| [TC-HU01-CA04-02](#tc-hu01-ca04-02) | First Name solo espacios muestra "First name is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-03](#tc-hu01-ca04-03) | Last Name vacío muestra "Last name is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-04](#tc-hu01-ca04-04) | Last Name solo espacios muestra "Last name is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-05](#tc-hu01-ca04-05) | Address vacío muestra "Address is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-06](#tc-hu01-ca04-06) | Address solo espacios muestra "Address is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-07](#tc-hu01-ca04-07) | City vacío muestra "City is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-08](#tc-hu01-ca04-08) | City solo espacios muestra "City is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-09](#tc-hu01-ca04-09) | State vacío muestra "State is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-10](#tc-hu01-ca04-10) | State solo espacios muestra "State is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-11](#tc-hu01-ca04-11) | Zip Code vacío muestra "Zip Code is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-12](#tc-hu01-ca04-12) | Zip Code solo espacios muestra "Zip Code is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-13](#tc-hu01-ca04-13) | SSN vacío muestra "Social Security Number is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-14](#tc-hu01-ca04-14) | SSN solo espacios muestra "Social Security Number is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-15](#tc-hu01-ca04-15) | Username vacío muestra "Username is required." | REQ-2 | EP | High | new |
| [TC-HU01-CA04-16](#tc-hu01-ca04-16) | Username solo espacios muestra "Username is required." | REQ-2 | EP | Medium | new |
| [TC-HU01-CA04-17](#tc-hu01-ca04-17) | Password y Confirm vacíos muestran solo sus mensajes de obligatorio (fila 1) | REQ-2 | DT | High | new |
| [TC-HU01-CA04-18](#tc-hu01-ca04-18) | Password y Confirm con solo espacios cuentan como vacíos (fila 1, RN-02) | REQ-2, REQ-3 | DT | Medium | new |
| [TC-HU01-CA04-19](#tc-hu01-ca04-19) | Password vacío con Confirm completado muestra dos mensajes (fila 2) | REQ-19 | DT | High | new |
| [TC-HU01-CA04-20](#tc-hu01-ca04-20) | Confirm vacío con Password completado muestra dos mensajes (fila 4) | REQ-19 | DT | High | new |
| [TC-HU01-CA05-01](#tc-hu01-ca05-01) | Formulario vacío muestra a la vez los 10 mensajes de obligatorio | REQ-2 | EP | High | new |
| [TC-HU01-CA06-01](#tc-hu01-ca06-01) | Contraseñas distintas muestran "Passwords did not match." (fila 7) | REQ-4, REQ-8 | DT | High | new |
| [TC-HU01-CA06-02](#tc-hu01-ca06-02) | Contraseñas que solo difieren en espacios alrededor son distintas (fila 7, RN-02) | REQ-4, REQ-3 | DT | Medium | new |
| [TC-HU01-CA10-01](#tc-hu01-ca10-01) | Contraseña "abc" se rechaza: 3 caracteres, justo debajo del mínimo | REQ-5, REQ-8 | BVA | High | new |
| [TC-HU01-CA10-02](#tc-hu01-ca10-02) | Contraseña "abcd" se acepta: 4 caracteres, el mínimo | REQ-5 | BVA | High | new |
| [TC-HU01-CA10-03](#tc-hu01-ca10-03) | Contraseña "abcde" se acepta: 5 caracteres, justo sobre el mínimo | REQ-5 | BVA | High | new |
| [TC-HU01-CA10-04](#tc-hu01-ca10-04) | Contraseña " abc " se rechaza: 3 caracteres sin los espacios de ambos lados | REQ-5 | EP | Medium | new |
| [TC-HU01-CA10-05](#tc-hu01-ca10-05) | Contraseña " abcd " se acepta: 4 caracteres sin los espacios de ambos lados | REQ-5 | EP | Medium | new |
| [TC-HU01-CA10-06](#tc-hu01-ca10-06) | Contraseña " abc" se rechaza: espacio a un solo lado, 3 caracteres sin él | REQ-5 | EP | Medium | new |
| [TC-HU01-CA10-07](#tc-hu01-ca10-07) | Contraseña "abcd " se acepta: espacio a un solo lado, 4 caracteres sin él | REQ-5 | EP | Medium | new |
| [TC-HU01-CA10-08](#tc-hu01-ca10-08) | Contraseña "ab c" se acepta: el espacio interno cuenta y suma 4 caracteres, Q16 | REQ-5 | EP | Medium | new |
| [TC-HU01-CA10-09](#tc-hu01-ca10-09) | Contraseña corta con Confirm vacío muestra tres mensajes (fila 3) | REQ-5, REQ-19 | DT | Medium | new |
| [TC-HU01-CA10-10](#tc-hu01-ca10-10) | Contraseña corta y distinta de Confirm muestra ambos mensajes (fila 5) | REQ-5, REQ-4 | DT | Medium | new |
| [TC-HU01-RN02-01](#tc-hu01-rn02-01) | SSN con letras se acepta | REQ-18 | EP | Medium | new |
| [TC-HU01-RN02-02](#tc-hu01-rn02-02) | Zip Code con letras se acepta | REQ-18 | EP | Medium | new |
| [TC-HU01-RN02-03](#tc-hu01-rn02-03) | Phone # con texto se acepta | REQ-18 | EP | Medium | new |
| [TC-HU01-RN02-04](#tc-hu01-rn02-04) | First Name de 255 caracteres se acepta (SE-13) | REQ-18 | EP | Low | new |
| [TC-HU01-RN02-05](#tc-hu01-rn02-05) | Se quitan los espacios alrededor de First Name y Last Name | REQ-3 | EP | Medium | new |
| [TC-HU01-RN02-06](#tc-hu01-rn02-06) | La contraseña se guarda tal cual, con sus espacios | REQ-3 | EP | Medium | new |
| [TC-HU01-RN02-07](#tc-hu01-rn02-07) | La contraseña sin sus espacios no permite ingresar | REQ-3 | EP | Low | new |
| [TC-HU01-CA07-01](#tc-hu01-ca07-01) | Username ya registrado (igual) muestra "This username already exists." y conserva los 9 campos de texto con las contraseñas vacías | REQ-6, REQ-8 | EP | High | new |
| [TC-HU01-CA07-02](#tc-hu01-ca07-02) | Username ya registrado (solo difiere en mayúsculas) muestra "This username already exists." | REQ-6 | EP | High | new |
| [TC-HU01-CA07-03](#tc-hu01-ca07-03) | Username ya registrado (con espacios al inicio y al final) muestra "This username already exists." | REQ-6 | EP | Medium | new |
| [TC-HU01-CA11-01](#tc-hu01-ca11-01) | Username repetido con Confirm distinto (RN-03): no aparece el mensaje de Username | REQ-7, REQ-8 | DT | High | new |
| [TC-HU01-CA11-02](#tc-hu01-ca11-02) | Username repetido con First Name vacío (RN-01): no aparece el mensaje de Username | REQ-7 | DT | Medium | new |
| [TC-HU01-CA11-03](#tc-hu01-ca11-03) | Username repetido con contraseña corta (RN-08): no aparece el mensaje de Username | REQ-7 | DT | Medium | new |
| [TC-HU01-CA02-01](#tc-hu01-ca02-01) | La cuenta inicial es una única CHECKING con $515.50 y sin movimientos | REQ-9 | EP | High | new |
| [TC-HU01-CA12-01](#tc-hu01-ca12-01) | Registro exitoso con un SSN que ya usa otro cliente | REQ-10 | EP | Medium | new |
| [TC-HU01-CA13-01](#tc-hu01-ca13-01) | Tras registrarme, la página de registro no muestra el formulario (SinSesión → ConSesión) | REQ-11 | ST | High | new |
| [TC-HU01-CA13-02](#tc-hu01-ca13-02) | Con sesión iniciada por login, la página de registro no muestra el formulario | REQ-11 | ST | Medium | new |
| [TC-HU01-CA13-03](#tc-hu01-ca13-03) | Después de cerrar sesión, vuelve a mostrarse la opción "Register" (ConSesión → SinSesión) | REQ-11 | ST | Medium | new |
| [TC-HU01-CA09-01](#tc-hu01-ca09-01) | Las credenciales del registro permiten ingresar después de cerrar sesión | REQ-12 | ST | High | new |
| [TC-HU01-CA17-01](#tc-hu01-ca17-01) | First Name con inyección HTML se guarda y muestra como texto | REQ-13 | EP | High | new |
| [TC-HU01-CA17-03](#tc-hu01-ca17-03) | First Name con caracteres especiales se guarda y muestra como texto | REQ-13 | EP | Medium | new |
| [TC-HU01-CA17-04](#tc-hu01-ca17-04) | Username con inyección HTML se guarda y muestra como texto | REQ-13 | EP | Medium | new |
| [TC-HU01-CA17-05](#tc-hu01-ca17-05) | Username con inyección SQL se guarda y muestra como texto | REQ-13 | EP | Medium | new |
| [TC-HU01-CA17-06](#tc-hu01-ca17-06) | Username con caracteres especiales se guarda y muestra como texto | REQ-13 | EP | Low | new |
| [TC-HU01-CA17-07](#tc-hu01-ca17-07) | Last Name, Address y City con HTML, SQL y Unicode se guardan como texto literal | REQ-13 | EP | Medium | new |
| [TC-HU01-CA17-08](#tc-hu01-ca17-08) | State, Zip Code, SSN y Phone # con HTML, SQL y Unicode se guardan como texto literal | REQ-13 | EP | Medium | new |
| [TC-HU01-CA17-09](#tc-hu01-ca17-09) | First Name con inyección SQL se guarda y muestra como texto y no altera la base de datos | REQ-13 | EP | High | new |
| [TC-HU01-CA14-01](#tc-hu01-ca14-01) | API: registro exitoso responde 201 sin devolver la contraseña | REQ-14 | EP | High | new |
| [TC-HU01-CA15-01](#tc-hu01-ca15-01) | API: Username existente (igual) responde 409 | REQ-15 | EP | High | new |
| [TC-HU01-CA15-02](#tc-hu01-ca15-02) | API: Username existente (solo difiere en mayúsculas) responde 409 | REQ-15 | EP | High | new |
| [TC-HU01-CA15-03](#tc-hu01-ca15-03) | API: Username existente (con espacios al inicio y al final) responde 409 | REQ-15 | EP | Medium | new |
| [TC-HU01-CA16-01](#tc-hu01-ca16-01) | API: falta firstName responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-CA16-02](#tc-hu01-ca16-02) | API: falta lastName responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-CA16-03](#tc-hu01-ca16-03) | API: falta address.street responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-CA16-04](#tc-hu01-ca16-04) | API: falta address.city responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-CA16-05](#tc-hu01-ca16-05) | API: falta address.state responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-CA16-06](#tc-hu01-ca16-06) | API: falta address.zipCode responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-CA16-07](#tc-hu01-ca16-07) | API: falta ssn responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-CA16-08](#tc-hu01-ca16-08) | API: falta username responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-CA16-09](#tc-hu01-ca16-09) | API: falta password responde 400 | REQ-16 | EP | Medium | new |
| [TC-HU01-RN12-01](#tc-hu01-rn12-01) | API: contraseña de 3 caracteres se acepta porque la API no exige mínimo | REQ-20 | EP | Medium | new |

## Detalle

### TC-HU01-CA01-01

**Registro exitoso con todos los campos válidos inicia la sesión**

- **REQ:** REQ-1 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo todos los campos con datos válidos y un Username que no existe, con Password y Confirm iguales, y presiono "Register"
  Entonces veo el título "Welcome hu01_ca01_01_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
  Y el panel lateral muestra "Welcome Ana Prueba" y el menú "Account Services" en lugar del formulario de login
  Y el login por API con "hu01_ca01_01_{ts}" / "Clave123" responde 200 (réplica)
  Y (sitio público) cierro sesión, inicio sesión (HU-02) con "hu01_ca01_01_{ts}" / "Clave123" e ingreso a "Accounts Overview"
```

| Dato | Valor |
|---|---|
| ambiente | réplica y sitio público (@smoke) |
| username | hu01_ca01_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA03-01

**Registro exitoso con Phone # vacío**

- **REQ:** REQ-17 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo todos los campos obligatorios con datos válidos, dejo Phone # vacío y presiono "Register"
  Entonces veo el título "Welcome hu01_ca03_01_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca03_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone |  |
| ssn | 000-00-0000 |

### TC-HU01-CA04-01

**First Name vacío muestra "First name is required."**

- **REQ:** REQ-2, REQ-8 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo First Name vacío, completo correctamente el resto y presiono "Register"
  Entonces veo "First name is required." junto a First Name
  Y sigo en la página de registro
  Y los campos de texto conservan lo ingresado (admite el valor recortado, SE-2) y Password y Confirm aparecen vacíos
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_01_{ts}" / "Clave123" responde 401: no se creó el cliente (réplica)
  Y (sitio público) intento iniciar sesión (HU-02) con "hu01_ca04_01_{ts}" / "Clave123" y no ingreso a "Accounts Overview": no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica y sitio público (@smoke) |
| username | hu01_ca04_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName |  |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-02

**First Name solo espacios muestra "First name is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo First Name solo espacios, completo correctamente el resto y presiono "Register"
  Entonces veo "First name is required." junto a First Name
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_02_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_02_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName |     |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-03

**Last Name vacío muestra "Last name is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo Last Name vacío, completo correctamente el resto y presiono "Register"
  Entonces veo "Last name is required." junto a Last Name
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_03_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_03_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName |  |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-04

**Last Name solo espacios muestra "Last name is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo Last Name solo espacios, completo correctamente el resto y presiono "Register"
  Entonces veo "Last name is required." junto a Last Name
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_04_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_04_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName |     |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-05

**Address vacío muestra "Address is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo Address vacío, completo correctamente el resto y presiono "Register"
  Entonces veo "Address is required." junto a Address
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_05_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_05_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address |  |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-06

**Address solo espacios muestra "Address is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo Address solo espacios, completo correctamente el resto y presiono "Register"
  Entonces veo "Address is required." junto a Address
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_06_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_06_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address |     |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-07

**City vacío muestra "City is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo City vacío, completo correctamente el resto y presiono "Register"
  Entonces veo "City is required." junto a City
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_07_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_07_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city |  |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-08

**City solo espacios muestra "City is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo City solo espacios, completo correctamente el resto y presiono "Register"
  Entonces veo "City is required." junto a City
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_08_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_08_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city |     |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-09

**State vacío muestra "State is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo State vacío, completo correctamente el resto y presiono "Register"
  Entonces veo "State is required." junto a State
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_09_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_09_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state |  |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-10

**State solo espacios muestra "State is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo State solo espacios, completo correctamente el resto y presiono "Register"
  Entonces veo "State is required." junto a State
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_10_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_10_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state |     |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-11

**Zip Code vacío muestra "Zip Code is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo Zip Code vacío, completo correctamente el resto y presiono "Register"
  Entonces veo "Zip Code is required." junto a Zip Code
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_11_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_11_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode |  |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-12

**Zip Code solo espacios muestra "Zip Code is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo Zip Code solo espacios, completo correctamente el resto y presiono "Register"
  Entonces veo "Zip Code is required." junto a Zip Code
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_12_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_12_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode |     |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-13

**SSN vacío muestra "Social Security Number is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo SSN vacío, completo correctamente el resto y presiono "Register"
  Entonces veo "Social Security Number is required." junto a SSN
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_13_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_13_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn |  |

### TC-HU01-CA04-14

**SSN solo espacios muestra "Social Security Number is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo SSN solo espacios, completo correctamente el resto y presiono "Register"
  Entonces veo "Social Security Number is required." junto a SSN
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_14_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_14_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn |     |

### TC-HU01-CA04-15

**Username vacío muestra "Username is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo Username vacío, completo correctamente el resto y presiono "Register"
  Entonces veo "Username is required." junto a Username
  Y sigo en la página de registro y no aparece "Welcome" (SUPUESTO de verificación sin Username o sin Password, §4 de la estrategia)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username |  |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-16

**Username solo espacios muestra "Username is required."**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando dejo Username solo espacios, completo correctamente el resto y presiono "Register"
  Entonces veo "Username is required." junto a Username
  Y sigo en la página de registro y no aparece "Welcome" (SUPUESTO de verificación sin Username o sin Password, §4 de la estrategia)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username |     |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-17

**Password y Confirm vacíos muestran solo sus mensajes de obligatorio (fila 1)**

- **REQ:** REQ-2 · **Técnica:** DT · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo el resto con datos válidos, dejo Password y Confirm vacíos y presiono "Register"
  Entonces veo "Password is required." junto a Password
  Y veo "Password confirmation is required." junto a Confirm
  Y no veo "Passwords did not match." ni el mensaje de contraseña corta
  Y sigo en la página de registro y no aparece "Welcome" (SUPUESTO de verificación sin Username o sin Password, §4 de la estrategia)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_17_{ts} |
| password |  |
| confirm |  |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-18

**Password y Confirm con solo espacios cuentan como vacíos (fila 1, RN-02)**

- **REQ:** REQ-2, REQ-3 · **Técnica:** DT · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo el resto con datos válidos, escribo solo espacios en Password y en Confirm y presiono "Register"
  Entonces veo "Password is required." junto a Password
  Y veo "Password confirmation is required." junto a Confirm
  Y no veo "Passwords did not match." ni el mensaje de contraseña corta (Q24)
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_18_{ts}" / "    " responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_18_{ts} |
| password |      |
| confirm |      |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-19

**Password vacío con Confirm completado muestra dos mensajes (fila 2)**

- **REQ:** REQ-19 · **Técnica:** DT · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo el resto con datos válidos, dejo Password vacío, escribo un valor en Confirm y presiono "Register"
  Entonces veo solo "Password is required." junto a Password (sin mensaje de contraseña corta, Q24)
  Y veo "Passwords did not match." junto a Confirm
  Y no veo "Password confirmation is required."
  Y sigo en la página de registro y no aparece "Welcome" (SUPUESTO de verificación sin Username o sin Password, §4 de la estrategia)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_19_{ts} |
| password |  |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA04-20

**Confirm vacío con Password completado muestra dos mensajes (fila 4)**

- **REQ:** REQ-19 · **Técnica:** DT · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo el resto con datos válidos, escribo una contraseña válida en Password, dejo Confirm vacío y presiono "Register"
  Entonces veo "Password confirmation is required." y "Passwords did not match." junto a Confirm
  Y no veo mensajes junto a Password
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca04_20_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca04_20_{ts} |
| password | Clave123 |
| confirm |  |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA05-01

**Formulario vacío muestra a la vez los 10 mensajes de obligatorio**

- **REQ:** REQ-2 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando presiono "Register" sin completar ningún campo
  Entonces veo a la vez, cada uno junto a su campo: "First name is required.", "Last name is required.", "Address is required.", "City is required.", "State is required.", "Zip Code is required.", "Social Security Number is required.", "Username is required.", "Password is required." y "Password confirmation is required."
  Y no veo "Passwords did not match."
  Y sigo en la página de registro y no aparece "Welcome" (SUPUESTO de verificación sin Username o sin Password, §4 de la estrategia)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| todos_los_campos | (vacíos) |

### TC-HU01-CA06-01

**Contraseñas distintas muestran "Passwords did not match." (fila 7)**

- **REQ:** REQ-4, REQ-8 · **Técnica:** DT · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo todos los campos con datos válidos, escribo en Confirm un valor distinto de Password y presiono "Register"
  Entonces veo "Passwords did not match." junto a Confirm
  Y no veo mensajes junto a Password
  Y los campos de texto conservan lo ingresado (admite el valor recortado, SE-2) y Password y Confirm aparecen vacíos
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca06_01_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca06_01_{ts} |
| password | Clave123 |
| confirm | Clave124 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA06-02

**Contraseñas que solo difieren en espacios alrededor son distintas (fila 7, RN-02)**

- **REQ:** REQ-4, REQ-3 · **Técnica:** DT · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo todos los campos con datos válidos, escribo Password " abcd " y Confirm "abcd" y presiono "Register"
  Entonces veo "Passwords did not match." junto a Confirm
  Y no veo mensajes junto a Password (" abcd " tiene 4 caracteres sin espacios alrededor)
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca06_02_{ts}" / " abcd " responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca06_02_{ts} |
| password |  abcd  |
| confirm | abcd |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-01

**Contraseña "abc" se rechaza: 3 caracteres, justo debajo del mínimo**

- **REQ:** REQ-5, REQ-8 · **Técnica:** BVA · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a "abc" y presiono "Register"
  Entonces veo un mensaje no vacío en `#customer.password.errors` (el texto literal se fija en QA-15, Q15)
  Y no veo "Password is required.", "Password confirmation is required." ni "Passwords did not match." (fila 6)
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca10_01_{ts}" / "abc" responde 401: no se creó el cliente
  Y los campos de texto conservan lo ingresado (admite el valor recortado, SE-2) y Password y Confirm aparecen vacíos
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_01_{ts} |
| password | abc |
| confirm | abc |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-02

**Contraseña "abcd" se acepta: 4 caracteres, el mínimo**

- **REQ:** REQ-5 · **Técnica:** BVA · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a "abcd" y presiono "Register"
  Entonces veo el título "Welcome hu01_ca10_02_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_02_{ts} |
| password | abcd |
| confirm | abcd |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-03

**Contraseña "abcde" se acepta: 5 caracteres, justo sobre el mínimo**

- **REQ:** REQ-5 · **Técnica:** BVA · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a "abcde" y presiono "Register"
  Entonces veo el título "Welcome hu01_ca10_03_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_03_{ts} |
| password | abcde |
| confirm | abcde |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-04

**Contraseña " abc " se rechaza: 3 caracteres sin los espacios de ambos lados**

- **REQ:** REQ-5 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a " abc " y presiono "Register"
  Entonces veo un mensaje no vacío en `#customer.password.errors` (el texto literal se fija en QA-15, Q15)
  Y no veo "Password is required.", "Password confirmation is required." ni "Passwords did not match." (fila 6)
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca10_04_{ts}" / " abc " responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_04_{ts} |
| password |  abc  |
| confirm |  abc  |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-05

**Contraseña " abcd " se acepta: 4 caracteres sin los espacios de ambos lados**

- **REQ:** REQ-5 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a " abcd " y presiono "Register"
  Entonces veo el título "Welcome hu01_ca10_05_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_05_{ts} |
| password |  abcd  |
| confirm |  abcd  |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-06

**Contraseña " abc" se rechaza: espacio a un solo lado, 3 caracteres sin él**

- **REQ:** REQ-5 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a " abc" y presiono "Register"
  Entonces veo un mensaje no vacío en `#customer.password.errors` (el texto literal se fija en QA-15, Q15)
  Y no veo "Password is required.", "Password confirmation is required." ni "Passwords did not match." (fila 6)
  Y sigo en la página de registro
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca10_06_{ts}" / " abc" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_06_{ts} |
| password |  abc |
| confirm |  abc |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-07

**Contraseña "abcd " se acepta: espacio a un solo lado, 4 caracteres sin él**

- **REQ:** REQ-5 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a "abcd " y presiono "Register"
  Entonces veo el título "Welcome hu01_ca10_07_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_07_{ts} |
| password | abcd  |
| confirm | abcd  |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-08

**Contraseña "ab c" se acepta: el espacio interno cuenta y suma 4 caracteres, Q16**

- **REQ:** REQ-5 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Password y Confirm iguales a "ab c" y presiono "Register"
  Entonces veo el título "Welcome hu01_ca10_08_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_08_{ts} |
| password | ab c |
| confirm | ab c |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-09

**Contraseña corta con Confirm vacío muestra tres mensajes (fila 3)**

- **REQ:** REQ-5, REQ-19 · **Técnica:** DT · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo el resto con datos válidos, escribo "abc" en Password, dejo Confirm vacío y presiono "Register"
  Entonces veo un mensaje no vacío en `#customer.password.errors` (el texto literal se fija en QA-15, Q15)
  Y veo "Password confirmation is required." y "Passwords did not match." junto a Confirm
  Y no veo "Password is required."
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca10_09_{ts}" / "abc" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_09_{ts} |
| password | abc |
| confirm |  |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA10-10

**Contraseña corta y distinta de Confirm muestra ambos mensajes (fila 5)**

- **REQ:** REQ-5, REQ-4 · **Técnica:** DT · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo el resto con datos válidos, escribo "abc" en Password y "abd" en Confirm y presiono "Register"
  Entonces veo un mensaje no vacío en `#customer.password.errors` (el texto literal se fija en QA-15, Q15)
  Y veo "Passwords did not match." junto a Confirm
  Y no veo "Password is required." ni "Password confirmation is required."
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca10_10_{ts}" / "abc" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca10_10_{ts} |
| password | abc |
| confirm | abd |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-RN02-01

**SSN con letras se acepta**

- **REQ:** REQ-18 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con SSN igual a "texto-libre" y presiono "Register"
  Entonces veo el título "Welcome hu01_rn02_01_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_rn02_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | texto-libre |

### TC-HU01-RN02-02

**Zip Code con letras se acepta**

- **REQ:** REQ-18 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Zip Code igual a "ABC" y presiono "Register"
  Entonces veo el título "Welcome hu01_rn02_02_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_rn02_02_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | ABC |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-RN02-03

**Phone # con texto se acepta**

- **REQ:** REQ-18 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con Phone # igual a "n/a" y presiono "Register"
  Entonces veo el título "Welcome hu01_rn02_03_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_rn02_03_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | n/a |
| ssn | 000-00-0000 |

### TC-HU01-RN02-04

**First Name de 255 caracteres se acepta (SE-13)**

- **REQ:** REQ-18 · **Técnica:** EP · **Prioridad:** Low
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando completo los datos válidos con First Name igual a "255 × A" y presiono "Register"
  Entonces veo el título "Welcome hu01_rn02_04_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_rn02_04_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-RN02-05

**Se quitan los espacios alrededor de First Name y Last Name**

- **REQ:** REQ-3 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con First Name "  Ana  ", Last Name " Pérez " y el resto de datos válidos
  Entonces el panel lateral muestra "Welcome Ana Pérez"
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_rn02_05_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName |   Ana   |
| lastName |  Pérez  |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-RN02-06

**La contraseña se guarda tal cual, con sus espacios**

- **REQ:** REQ-3 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado me registré con Username "hu01_rn02_06_{ts}" y Password " Clave 1 " y cerré sesión
  Cuando inicio sesión (HU-02) con "hu01_rn02_06_{ts}" y la contraseña " Clave 1 "
  Entonces ingreso a "Accounts Overview"
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_rn02_06_{ts} |
| password |  Clave 1  |
| confirm |  Clave 1  |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-RN02-07

**La contraseña sin sus espacios no permite ingresar**

- **REQ:** REQ-3 · **Técnica:** EP · **Prioridad:** Low
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado me registré con Username "hu01_rn02_07_{ts}" y Password " Clave 1 " y cerré sesión
  Cuando inicio sesión (HU-02) con "hu01_rn02_07_{ts}" y la contraseña "Clave 1" (sin los espacios)
  Entonces no ingreso a "Accounts Overview" (el mensaje de error es de HU-02)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_rn02_07_{ts} |
| password |  Clave 1  |
| confirm |  Clave 1  |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA07-01

**Username ya registrado (igual) muestra "This username already exists." y conserva los 9 campos de texto con las contraseñas vacías**

- **REQ:** REQ-6, REQ-8 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe un cliente con el Username "hu01_ca07_01_{ts}" y la contraseña "Previa123" (creado por API)
  Y estoy en la página de registro sin sesión iniciada
  Cuando me registro con el Username "hu01_ca07_01_{ts}", la contraseña "Intento456", espacios alrededor en Address, City y Phone # y el resto de datos válidos
  Entonces veo "This username already exists." junto a Username
  Y el panel lateral sigue mostrando el formulario de login (no se inició sesión)
  Y First Name, Last Name, Address, City, State, Zip Code, Phone #, SSN y Username conservan lo ingresado, uno por uno (Address, City y Phone # pueden verse recortados, SE-2)
  Y Password y Confirm aparecen vacíos
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca07_01_{ts}" / "Intento456" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca07_01_{ts} |
| password | Intento456 |
| confirm | Intento456 |
| firstName | Ana |
| lastName | Prueba |
| address |  Calle Ficticia 123  |
| city |   Lima   |
| state | LIM |
| zipCode | 00000 |
| phone |  999000111  |
| ssn | 000-00-0000 |
| username_previo | hu01_ca07_01_{ts} |
| password_previo | Previa123 |

### TC-HU01-CA07-02

**Username ya registrado (solo difiere en mayúsculas) muestra "This username already exists."**

- **REQ:** REQ-6 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe un cliente con el Username "hu01_ca07_02_{ts}" y la contraseña "Previa123" (creado por API)
  Y estoy en la página de registro sin sesión iniciada
  Cuando me registro con el Username "HU01_CA07_02_{ts}", la contraseña "Intento456" y el resto de datos válidos
  Entonces veo "This username already exists." junto a Username
  Y el panel lateral sigue mostrando el formulario de login (no se inició sesión)
  Y el login por API (`POST /parabank/services/bank/login`) con "HU01_CA07_02_{ts}" / "Intento456" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | HU01_CA07_02_{ts} |
| password | Intento456 |
| confirm | Intento456 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca07_02_{ts} |
| password_previo | Previa123 |

### TC-HU01-CA07-03

**Username ya registrado (con espacios al inicio y al final) muestra "This username already exists."**

- **REQ:** REQ-6 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe un cliente con el Username "hu01_ca07_03_{ts}" y la contraseña "Previa123" (creado por API)
  Y estoy en la página de registro sin sesión iniciada
  Cuando me registro con el Username "  hu01_ca07_03_{ts}  ", la contraseña "Intento456" y el resto de datos válidos
  Entonces veo "This username already exists." junto a Username
  Y el panel lateral sigue mostrando el formulario de login (no se inició sesión)
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca07_03_{ts}" / "Intento456" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username |   hu01_ca07_03_{ts}   |
| password | Intento456 |
| confirm | Intento456 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca07_03_{ts} |
| password_previo | Previa123 |

### TC-HU01-CA11-01

**Username repetido con Confirm distinto (RN-03): no aparece el mensaje de Username**

- **REQ:** REQ-7, REQ-8 · **Técnica:** DT · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe un cliente con el Username "hu01_ca11_01_{ts}" y la contraseña "Previa123" (creado por API)
  Y estoy en la página de registro sin sesión iniciada
  Cuando me registro con ese Username, confirm distinto y el resto de datos válidos
  Entonces veo "Passwords did not match." junto a Confirm
  Y no veo "This username already exists."
  Y el panel lateral sigue mostrando el formulario de login (no se inició sesión)
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca11_01_{ts}" / "Intento456" responde 401: no se creó el cliente
  Y los campos de texto conservan lo ingresado (admite el valor recortado, SE-2) y Password y Confirm aparecen vacíos
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca11_01_{ts} |
| password | Intento456 |
| confirm | Intento457 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca11_01_{ts} |
| password_previo | Previa123 |

### TC-HU01-CA11-02

**Username repetido con First Name vacío (RN-01): no aparece el mensaje de Username**

- **REQ:** REQ-7 · **Técnica:** DT · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe un cliente con el Username "hu01_ca11_02_{ts}" y la contraseña "Previa123" (creado por API)
  Y estoy en la página de registro sin sesión iniciada
  Cuando me registro con ese Username, first name vacío y el resto de datos válidos
  Entonces veo "First name is required." junto a First Name
  Y no veo "This username already exists."
  Y el panel lateral sigue mostrando el formulario de login (no se inició sesión)
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca11_02_{ts}" / "Intento456" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca11_02_{ts} |
| password | Intento456 |
| confirm | Intento456 |
| firstName |  |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca11_02_{ts} |
| password_previo | Previa123 |

### TC-HU01-CA11-03

**Username repetido con contraseña corta (RN-08): no aparece el mensaje de Username**

- **REQ:** REQ-7 · **Técnica:** DT · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe un cliente con el Username "hu01_ca11_03_{ts}" y la contraseña "Previa123" (creado por API)
  Y estoy en la página de registro sin sesión iniciada
  Cuando me registro con ese Username, contraseña corta y el resto de datos válidos
  Entonces veo un mensaje no vacío en `#customer.password.errors` (el texto literal se fija en QA-15, Q15)
  Y no veo "This username already exists."
  Y el panel lateral sigue mostrando el formulario de login (no se inició sesión)
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca11_03_{ts}" / "abc" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca11_03_{ts} |
| password | abc |
| confirm | abc |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca11_03_{ts} |
| password_previo | Previa123 |

### TC-HU01-CA02-01

**La cuenta inicial es una única CHECKING con $515.50 y sin movimientos**

- **REQ:** REQ-9 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** cuentas

```gherkin
  Dado acabo de registrarme con el Username "hu01_ca02_01_{ts}"
  Cuando abro "Accounts Overview" y luego la cuenta listada
  Entonces veo una única cuenta con Balance $515.50, Available Amount $515.50 y Total $515.50
  Y en el detalle, Account Type es "CHECKING" y la actividad muestra "No transactions found."
```

| Dato | Valor |
|---|---|
| ambiente | réplica y sitio público (@smoke) |
| username | hu01_ca02_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA12-01

**Registro exitoso con un SSN que ya usa otro cliente**

- **REQ:** REQ-10 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe un cliente con el Username "hu01_ca12_01_{ts}_a", la contraseña "Previa123" y el SSN "000-00-0000" (creado por API)
  Y estoy en la página de registro sin sesión iniciada
  Cuando me registro con ese mismo SSN, el Username "hu01_ca12_01_{ts}" y el resto de datos válidos
  Entonces veo el título "Welcome hu01_ca12_01_{ts}" y el mensaje "Your account was created successfully. You are now logged in."
  Y el login por API con "hu01_ca12_01_{ts}_a" / "Previa123" responde 200: el cliente previo sigue existiendo
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca12_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca12_01_{ts}_a |
| password_previo | Previa123 |
| ssn_previo | 000-00-0000 |

### TC-HU01-CA13-01

**Tras registrarme, la página de registro no muestra el formulario (SinSesión → ConSesión)**

- **REQ:** REQ-11 · **Técnica:** ST · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado acabo de registrarme con el Username "hu01_ca13_01_{ts}" (sesión iniciada)
  Cuando abro la página de registro (`/parabank/register.htm`)
  Entonces no se muestra el formulario de registro (lo que se muestra en su lugar no se valida, SE-3)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca13_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA13-02

**Con sesión iniciada por login, la página de registro no muestra el formulario**

- **REQ:** REQ-11 · **Técnica:** ST · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe el cliente "hu01_ca13_02_{ts}" / "Clave123" (creado por API) e inicié sesión con él (HU-02)
  Cuando abro la página de registro
  Entonces no se muestra el formulario de registro
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca13_02_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA13-03

**Después de cerrar sesión, vuelve a mostrarse la opción "Register" (ConSesión → SinSesión)**

- **REQ:** REQ-11 · **Técnica:** ST · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro

```gherkin
  Dado existe el cliente "hu01_ca13_03_{ts}" / "Clave123" (creado por API)
  Y inicié sesión con él (HU-02)
  Cuando cierro sesión con "Log Out"
  Entonces el panel lateral vuelve a mostrar el formulario de login con la opción "Register"
  Y ya no se muestra el menú "Account Services"
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca13_03_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA09-01

**Las credenciales del registro permiten ingresar después de cerrar sesión**

- **REQ:** REQ-12 · **Técnica:** ST · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro, cuentas

```gherkin
  Dado me registré con "hu01_ca09_01_{ts}" / "Clave123" y cerré sesión
  Cuando inicio sesión (HU-02) con esas credenciales
  Entonces ingreso a "Accounts Overview" y veo mi cuenta CHECKING
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca09_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA17-01

**First Name con inyección HTML se guarda y muestra como texto**

- **REQ:** REQ-13 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro, seguridad

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con First Name "<script>alert(1)</script>" y el resto de datos válidos
  Entonces el registro es exitoso
  Y el panel lateral muestra "Welcome <script>alert(1)</script> Prueba" con el texto literal
  Y no se abre ningún diálogo del navegador
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca17_01_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | <script>alert(1)</script> |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA17-03

**First Name con caracteres especiales se guarda y muestra como texto**

- **REQ:** REQ-13 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro, seguridad

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con First Name "Ñandú Ç-Ü" y el resto de datos válidos
  Entonces el registro es exitoso
  Y el panel lateral muestra "Welcome Ñandú Ç-Ü Prueba" con el texto literal
  Y no se abre ningún diálogo del navegador
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca17_03_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ñandú Ç-Ü |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA17-04

**Username con inyección HTML se guarda y muestra como texto**

- **REQ:** REQ-13 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro, seguridad

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con Username "<i>hu01_ca17_04_{ts}</i>" y el resto de datos válidos
  Entonces el registro es exitoso
  Y veo el título "Welcome <i>hu01_ca17_04_{ts}</i>" con el texto literal
  Y no se abre ningún diálogo del navegador
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | <i>hu01_ca17_04_{ts}</i> |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA17-05

**Username con inyección SQL se guarda y muestra como texto**

- **REQ:** REQ-13 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro, seguridad

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con Username "hu01_ca17_05_{ts}'--" y el resto de datos válidos
  Entonces el registro es exitoso
  Y veo el título "Welcome hu01_ca17_05_{ts}'--" con el texto literal
  Y no se abre ningún diálogo del navegador
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca17_05_{ts}'-- |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA17-06

**Username con caracteres especiales se guarda y muestra como texto**

- **REQ:** REQ-13 · **Técnica:** EP · **Prioridad:** Low
- **Decisión:** new
- **Etiquetas:** registro, seguridad

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con Username "hu01_ñandú_ca17_06_{ts}" y el resto de datos válidos
  Entonces el registro es exitoso
  Y veo el título "Welcome hu01_ñandú_ca17_06_{ts}" con el texto literal
  Y no se abre ningún diálogo del navegador
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ñandú_ca17_06_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA17-07

**Last Name, Address y City con HTML, SQL y Unicode se guardan como texto literal**

- **REQ:** REQ-13 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro, seguridad

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con los valores de prueba en Last Name, Address y City y el resto de datos válidos
  Entonces el registro es exitoso y no se abre ningún diálogo del navegador
  Y el panel lateral muestra "Welcome Ana <b>Prueba</b>" con el texto literal (sin negrita)
  Y tomo el id del cliente de la respuesta 200 del login por API con "hu01_ca17_07_{ts}" / "Clave123"
  Y `GET /parabank/services/bank/customers/{id}` (endpoint de la réplica, no descrito en `api.yaml`) devuelve esos campos con el texto literal enviado (recortado según RN-02)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca17_07_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | <b>Prueba</b> |
| address | Calle 1'; DELETE FROM accounts;-- |
| city | São Ñuñoa |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA17-08

**State, Zip Code, SSN y Phone # con HTML, SQL y Unicode se guardan como texto literal**

- **REQ:** REQ-13 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** registro, seguridad

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con los valores de prueba en State, Zip Code, SSN y Phone # y el resto de datos válidos
  Entonces el registro es exitoso y no se abre ningún diálogo del navegador
  Y tomo el id del cliente de la respuesta 200 del login por API con "hu01_ca17_08_{ts}" / "Clave123"
  Y `GET /parabank/services/bank/customers/{id}` (endpoint de la réplica, no descrito en `api.yaml`) devuelve esos campos con el texto literal enviado (recortado según RN-02)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca17_08_{ts} |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | <img src=x onerror=alert(1)> |
| zipCode | 0' OR '1'='1 |
| phone | <u>999</u> |
| ssn | 000-ÑÇ-0000 |

### TC-HU01-CA17-09

**First Name con inyección SQL se guarda y muestra como texto y no altera la base de datos**

- **REQ:** REQ-13 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** registro, seguridad

```gherkin
  Dado estoy en la página de registro (`/parabank/register.htm`) sin sesión iniciada
  Cuando me registro con First Name "Robert'); DROP TABLE users;--", el Username "hu01_ca17_09_{ts}_a" y el resto de datos válidos
  Y cierro sesión con "Log Out"
  Y registro otro cliente con el Username "hu01_ca17_09_{ts}_b" y datos válidos
  Entonces tras el primer registro, el panel lateral muestra "Welcome Robert'); DROP TABLE users;-- Prueba" con el texto literal y no se abre ningún diálogo del navegador
  Y tras el segundo registro, veo el título "Welcome hu01_ca17_09_{ts}_b" y el mensaje "Your account was created successfully. You are now logged in."
  Y el login por API con "hu01_ca17_09_{ts}_a" / "Clave123" responde 200 (el primer cliente sigue existiendo, SE-12)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca17_09_{ts}_b |
| password | Clave123 |
| confirm | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca17_09_{ts}_a |
| password_previo | Clave123 |
| firstName_previo | Robert'); DROP TABLE users;-- |

### TC-HU01-CA14-01

**API: registro exitoso responde 201 sin devolver la contraseña**

- **REQ:** REQ-14 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** api-clientes, seguridad

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers con datos válidos y el Username "hu01_ca14_01_{ts}" (cuerpo JSON con firstName, lastName, address{street, city, state, zipCode}, phoneNumber, ssn, username y password (SE-5) y cabecera interna (SE-7))
  Entonces la respuesta tiene código 201
  Y la respuesta cumple el esquema Customer de `api.yaml`
  Y la respuesta no incluye password (ni username, SE-8)
  Y el login por API con "hu01_ca14_01_{ts}" / "Clave123" responde 200
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca14_01_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |

### TC-HU01-CA15-01

**API: Username existente (igual) responde 409**

- **REQ:** REQ-15 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado existe un cliente con el Username "hu01_ca15_01_{ts}" y la contraseña "Previa123" (creado por API)
  Cuando envío POST /parabank/services/bank/customers con el Username "hu01_ca15_01_{ts}", la contraseña "Intento456" y el resto de datos válidos
  Entonces la respuesta tiene código 409
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca15_01_{ts}" / "Intento456" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca15_01_{ts} |
| password | Intento456 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca15_01_{ts} |
| password_previo | Previa123 |
| previo_creado_por | API |

### TC-HU01-CA15-02

**API: Username existente (solo difiere en mayúsculas) responde 409**

- **REQ:** REQ-15 · **Técnica:** EP · **Prioridad:** High
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado existe un cliente con el Username "hu01_ca15_02_{ts}" y la contraseña "Previa123" (creado por la pantalla de registro, después cerré sesión: cruce pantalla → API, R-2)
  Cuando envío POST /parabank/services/bank/customers con el Username "HU01_CA15_02_{ts}", la contraseña "Intento456" y el resto de datos válidos
  Entonces la respuesta tiene código 409
  Y el login por API (`POST /parabank/services/bank/login`) con "HU01_CA15_02_{ts}" / "Intento456" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | HU01_CA15_02_{ts} |
| password | Intento456 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca15_02_{ts} |
| password_previo | Previa123 |
| previo_creado_por | pantalla |

### TC-HU01-CA15-03

**API: Username existente (con espacios al inicio y al final) responde 409**

- **REQ:** REQ-15 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado existe un cliente con el Username "hu01_ca15_03_{ts}" y la contraseña "Previa123" (creado por la pantalla de registro, después cerré sesión: cruce pantalla → API, R-2)
  Cuando envío POST /parabank/services/bank/customers con el Username "  hu01_ca15_03_{ts}  ", la contraseña "Intento456" y el resto de datos válidos
  Entonces la respuesta tiene código 409
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca15_03_{ts}" / "Intento456" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username |   hu01_ca15_03_{ts}   |
| password | Intento456 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| username_previo | hu01_ca15_03_{ts} |
| password_previo | Previa123 |
| previo_creado_por | pantalla |

### TC-HU01-CA16-01

**API: falta firstName responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo firstName y el resto válido
  Entonces la respuesta tiene código 400
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca16_01_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_01_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | firstName |

### TC-HU01-CA16-02

**API: falta lastName responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo lastName y el resto válido
  Entonces la respuesta tiene código 400
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca16_02_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_02_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | lastName |

### TC-HU01-CA16-03

**API: falta address.street responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo address.street y el resto válido
  Entonces la respuesta tiene código 400
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca16_03_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_03_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | address.street |

### TC-HU01-CA16-04

**API: falta address.city responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo address.city y el resto válido
  Entonces la respuesta tiene código 400
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca16_04_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_04_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | address.city |

### TC-HU01-CA16-05

**API: falta address.state responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo address.state y el resto válido
  Entonces la respuesta tiene código 400
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca16_05_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_05_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | address.state |

### TC-HU01-CA16-06

**API: falta address.zipCode responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo address.zipCode y el resto válido
  Entonces la respuesta tiene código 400
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca16_06_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_06_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | address.zipCode |

### TC-HU01-CA16-07

**API: falta ssn responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo ssn y el resto válido
  Entonces la respuesta tiene código 400
  Y el login por API (`POST /parabank/services/bank/login`) con "hu01_ca16_07_{ts}" / "Clave123" responde 401: no se creó el cliente
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_07_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | ssn |

### TC-HU01-CA16-08

**API: falta username responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo username y el resto válido
  Entonces la respuesta tiene código 400
  Y no se creó el cliente: el 400 es el resultado observable (SUPUESTO de verificación, §4)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_08_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | username |

### TC-HU01-CA16-09

**API: falta password responde 400**

- **REQ:** REQ-16 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers sin el campo password y el resto válido
  Entonces la respuesta tiene código 400
  Y no se creó el cliente: el 400 es el resultado observable (SUPUESTO de verificación, §4)
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_ca16_09_{ts} |
| password | Clave123 |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
| campo_omitido | password |

### TC-HU01-RN12-01

**API: contraseña de 3 caracteres se acepta porque la API no exige mínimo**

- **REQ:** REQ-20 · **Técnica:** EP · **Prioridad:** Medium
- **Decisión:** new
- **Etiquetas:** api-clientes

```gherkin
  Dado la API interna de la réplica está disponible
  Cuando envío POST /parabank/services/bank/customers con la contraseña "abc", el Username "hu01_rn12_01_{ts}" y el resto válido
  Entonces la respuesta tiene código 201
  Y el login por API con "hu01_rn12_01_{ts}" / "abc" responde 200
```

| Dato | Valor |
|---|---|
| ambiente | réplica |
| username | hu01_rn12_01_{ts} |
| password | abc |
| firstName | Ana |
| lastName | Prueba |
| address | Calle Ficticia 123 |
| city | Lima |
| state | LIM |
| zipCode | 00000 |
| phone | 999000111 |
| ssn | 000-00-0000 |
