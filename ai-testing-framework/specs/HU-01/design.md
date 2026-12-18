# Diseño · HU-01

> Registro de cliente en la banca digital · Jira APQ-11 · Requisitos: `requirements.md` (REQ-1 a REQ-20). Iteración 1 tras `review.md`.

## Visión general
El registro tiene dos entradas que comparten la misma regla de creación de cliente:
1. **Pantalla** `GET/POST /parabank/register.htm` (servidor web): `GET` muestra el formulario solo sin sesión (REQ-11). `POST` valida el formulario (RN-01, RN-02, RN-03, RN-08) y, si no hay errores, pide a la API que cree el cliente. Si la API responde `409`, la pantalla muestra "This username already exists."; si responde `201`, inicia la sesión y muestra la bienvenida.
2. **API interna** `POST /parabank/services/bank/customers`: valida los campos obligatorios (`400`) y la unicidad del _Username_ según **RN-04 completa**, sin distinguir mayúsculas ni espacios alrededor (`409`). Crea el cliente y su cuenta CHECKING con $515.50 (`201`), sin devolver la contraseña. No exige el mínimo de contraseña (REQ-20).

La unicidad del _Username_ vive en un solo lugar, la API, y vale para ambos canales (Q22). Así REQ-6 (pantalla) y REQ-15 (API) se cumplen con la misma regla.

## Componentes e interfaces
**Componentes funcionales** (para el campo Components de Jira; hoy van como etiquetas provisionales `comp-…` en APQ-11):

| Componente | Responsabilidad | REQ |
|---|---|---|
| `Registro` | Formulario de registro, validaciones de pantalla, mensajes, conservación de datos, bloqueo con sesión iniciada, bienvenida e inicio de sesión automático | REQ-1 a REQ-8, REQ-10, REQ-11, REQ-13, REQ-17 a REQ-19 |
| `Cuentas` | Creación automática de la cuenta CHECKING inicial ($515.50, sin movimientos) y su visualización en "Accounts Overview" | REQ-9, REQ-12 |
| `API Clientes` | `POST /parabank/services/bank/customers` (201 / 400 / 409), unicidad del Username según RN-04, sin contraseña en la respuesta | REQ-6, REQ-14, REQ-15, REQ-16, REQ-20 |

**Interfaces**
| Interfaz | Tipo | Entrada | Salida | REQ |
|---|---|---|---|---|
| `GET /parabank/register.htm` | Página | sesión (cookie) | Formulario (sin sesión) · página sin formulario (con sesión) | REQ-11 |
| `POST /parabank/register.htm` | Formulario | `customer.firstName`, `customer.lastName`, `customer.address.street`, `customer.address.city`, `customer.address.state`, `customer.address.zipCode`, `customer.phoneNumber`, `customer.ssn`, `customer.username`, `customer.password`, `repeatedPassword` | Bienvenida + sesión, o formulario con errores en `#<campo>.errors` | REQ-1 a REQ-8, REQ-10, REQ-13, REQ-17 a REQ-19 |
| `POST /parabank/services/bank/customers` | API REST (JSON) | ver `api.yaml` | `201` cliente · `400` · `409` | REQ-6, REQ-14 a REQ-16, REQ-20 |
| "Accounts Overview" / detalle de cuenta | Páginas (HU-03 las reutiliza) | sesión | Cuenta CHECKING $515.50, "No transactions found." | REQ-9, REQ-12 |

## Modelo de datos
| Entidad | Campo | Regla | REQ |
|---|---|---|---|
| Cliente | First Name, Last Name, Address, City, State, Zip Code | Obligatorios; se recortan (pantalla); texto libre sin longitud máxima | REQ-2, REQ-3, REQ-18 |
| Cliente | Phone # | Opcional; texto libre | REQ-17, REQ-18 |
| Cliente | SSN | Obligatorio; texto libre; **no único** | REQ-2, REQ-10, REQ-18 |
| Cliente | Username | Obligatorio; único sin distinguir mayúsculas ni espacios alrededor, en pantalla y API | REQ-6, REQ-15 |
| Cliente | Password | Obligatoria; mínimo 4 caracteres sin espacios alrededor **solo en la pantalla**; se guarda tal cual; nunca se devuelve | REQ-4, REQ-5, REQ-14, REQ-19, REQ-20 |
| Cuenta | tipo, saldo, movimientos | CHECKING, $515.50, sin movimientos; una sola al registrarse | REQ-9 |

Datos de prueba: sintéticos (SSN `000-00-0000`), _Username_ único por ejecución (p. ej. sufijo con marca de tiempo) o BD restaurada (**Reset DB**) antes de la ejecución.

## Flujos (principal, alterno, error)
**Principal (REQ-1, REQ-9):** visitante sin sesión → `GET` registro → completa datos válidos → "Register" → servidor valida formulario → API valida unicidad y crea cliente y cuenta CHECKING $515.50 → se inicia la sesión → "Welcome {Username}" + "Your account was created successfully. You are now logged in." → panel "Welcome {First Name} {Last Name}" + "Account Services".

**Alternos**
- A1 · Phone # vacío → igual que el principal (REQ-17).
- A2 · SSN ya usado por otro cliente → igual que el principal (REQ-10).
- A3 · Espacios alrededor de los datos → se recortan y el registro sigue (REQ-3).
- A4 · Texto libre o muy largo en los campos → se acepta (REQ-18).
- A5 · Caracteres especiales o inyección en campos de texto → se guardan y muestran como texto literal (REQ-13).
- A6 · Cliente con sesión iniciada abre registro (`GET`) → página sin formulario (REQ-11).
- A7 · Registro por API → `201` sin contraseña (REQ-14); contraseña corta aceptada (REQ-20).

**Error (orden de validación, REQ-7)**
1. Validación de formulario (en un solo paso, todos los mensajes a la vez): obligatorios / solo espacios (REQ-2), Password = Confirm (REQ-4), una contraseña vacía y la otra llena (REQ-19), mínimo de contraseña (REQ-5).
2. Solo si (1) no tiene errores: unicidad del _Username_ en la API (REQ-6).
3. En cualquier error: se vuelve a mostrar el formulario con los textos conservados y las contraseñas vacías (REQ-8); no se crea cliente ni se inicia sesión.

```mermaid
flowchart TD
  G[GET register.htm] --> S{¿Sesión iniciada?}
  S -- sí --> X[Página sin formulario · REQ-11]
  S -- no --> F[Formulario]
  F --> A[POST register.htm]
  A --> B{¿Errores de formulario?<br/>REQ-2, REQ-4, REQ-5, REQ-19}
  B -- sí --> E[Formulario con esos mensajes<br/>sin mensaje de Username · REQ-7<br/>textos conservados, contraseñas vacías · REQ-8]
  B -- no --> C{API: ¿Username existe?<br/>RN-04 completa · REQ-6}
  C -- sí, 409 --> U["This username already exists." · REQ-6/REQ-8]
  C -- no, 201 --> D[Cliente + CHECKING $515.50 · REQ-9]
  D --> W[Sesión iniciada + Welcome · REQ-1]
```

## Manejo de errores
| Condición | Respuesta | Dónde | REQ |
|---|---|---|---|
| Obligatorio vacío o solo espacios | Mensaje de RN-01 junto al campo | Pantalla | REQ-2 |
| Password ≠ Confirm (ambos con valor) | "Passwords did not match." junto a Confirm | Pantalla | REQ-4 |
| Password vacío y Confirm con valor | "Password is required." + "Passwords did not match." junto a Confirm | Pantalla | REQ-19 |
| Confirm vacío y Password con valor | "Password confirmation is required." + "Passwords did not match.", ambos junto a Confirm | Pantalla | REQ-19 |
| Password < 4 caracteres (sin espacios alrededor) | Mensaje en `#customer.password.errors` (texto del sistema, se fija tras la primera ejecución) | Pantalla | REQ-5 |
| Username existente (formulario sin otros errores) | "This username already exists." junto a Username | Pantalla (vía API `409`) | REQ-6, REQ-7 |
| Campo obligatorio faltante | `400` | API | REQ-16 |
| Username existente según RN-04 | `409` | API | REQ-15 |
| Falta la cabecera interna | `401` [SUPUESTO SE-7] | API | — |

## Seguridad / NFR
- La contraseña no se repinta en el formulario tras un error (REQ-8) ni viaja en la respuesta de la API (REQ-14).
- Entradas con HTML o SQL se guardan y se muestran escapadas, como texto (REQ-13).
- La API es interna: en la réplica exige `X-Internal-Key` [SUPUESTO SE-7]. La credencial no se versiona ni se imprime.
- Rendimiento, accesibilidad, auditoría/logs y compatibilidad: sin requisitos en la HU. Registro bajo carga solo contra la réplica local.

## Riesgos y decisiones
| Decisión | Alternativas | Razón |
|---|---|---|
| Saldo inicial $515.50 como regla de negocio (REQ-9) | Dato de la demo, sin validar monto (respuesta original del PO a Q8) | Decisión del equipo (17/12/2026); si la demo cambia el monto, CA-02 falla y se revisa la regla |
| Unicidad del Username se valida después del formulario (REQ-7) | Mostrar todos los mensajes a la vez | Q18 (b): no contradice RN-07 |
| La API aplica RN-04 completa (REQ-6, REQ-15) | La API compara el Username exacto y la pantalla valida por su cuenta | Q22 (a): una sola regla de unicidad para ambos canales; evita duplicados «Juan»/«juan» |
| La API no exige el mínimo de contraseña (REQ-20) | Aplicar RN-08 en la API | Q20 (b) y Q22: RN-12 excluye RN-08 |
| Recorte de espacios en la API (salvo Username) indiferente | Exigir o prohibir el recorte | Q20 (aclaración del 17/12/2026) |
| Con sesión iniciada no se muestra el formulario (REQ-11) | Redirigir a "Accounts Overview" o mostrar mensaje | Q19 (b) |
| Dos mensajes junto a Confirm cuando una contraseña está vacía (REQ-19) | Solo el mensaje de obligatorio | Q6 (b), Q23 (b) |
| Seguridad limitada a inyección y contraseña en la API (REQ-13, REQ-14) | Incluir enmascarado | Q21 (a + c) |
| CA-09 como una sola verificación (REQ-12) | Repetir casos de login | El inicio de sesión es de HU-02 |

**Riesgos**
| ID | Riesgo | Mitigación |
|---|---|---|
| R-1 | Sitio público compartido: el _Username_ puede existir o la BD reiniciarse entre pasos | _Username_ único por ejecución; REQ-9 y REQ-12 en una misma sesión o contra la réplica |
| R-2 | Clientes «Juan»/«juan» ya creados antes del cambio de RN-04 en la API pueden coexistir en la BD | Restaurar la BD (Reset DB) antes de ejecutar; Usernames únicos por ejecución |
| R-3 | Si el monto inicial de la demo cambia, REQ-9 falla sin defecto de código | Revisar la regla con el PO antes de reportar |

**Observaciones de la réplica** (lectura de código de `replica-web/`, sin ejecutar; base de la redacción de la HU, nivel de UI 0). Son candidatos a defecto para la primera ejecución, no requisitos:
| Observación | REQ afectado | Situación |
|---|---|---|
| El validador de la pantalla no tiene largo mínimo de contraseña | REQ-5 | Candidato a defecto |
| La API busca el Username con comparación exacta (distingue mayúsculas) | REQ-6, REQ-15 | Candidato a defecto (Q22: RN-04 completa) |
| `GET /register.htm` muestra el formulario aunque haya sesión iniciada | REQ-11 | Candidato a defecto |
| El validador no muestra "Passwords did not match." si Password o Confirm está vacío | REQ-19 | Candidato a defecto (Q6, Q23) |
| La API recorta los espacios de los campos de texto y responde `400` a un campo con solo espacios | — | Indiferente (Q20); el recorte del Username es coherente con REQ-15 |
| La pantalla vuelve a mostrar los textos recortados tras un error | REQ-8 | Coincide (SE-2) |
| El flujo valida el formulario antes de consultar el Username | REQ-7 | Coincide |
| La respuesta `201` no incluye `username` ni `password` | REQ-14 | Coincide |
