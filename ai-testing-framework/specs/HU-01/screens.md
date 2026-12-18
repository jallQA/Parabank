# Pantallas y flujos (bosquejo) · HU-01

> Bosquejo de baja fidelidad para entender flujos y diseñar pruebas E2E. No es el diseño visual final (eso es de UX / Figma).
> Lo inferido lleva `[SUPUESTO]` (SE-10, SE-11 en `requirements.md`). Wireframe navegable: [wireframes.html](wireframes.html) (se abre con doble clic). Iteración 1 tras `review.md`.

## Flujo de pantallas
```mermaid
flowchart LR
  P1[P1 · Registro] -->|"Register" válido| P2[P2 · Bienvenida]
  P1 -->|errores de formulario| P1
  P1 -->|Username existente, resto válido| P1
  P2 -->|"Accounts Overview"| P3[P3 · Accounts Overview]
  P3 -->|clic en la cuenta| P4[P4 · Detalle de cuenta]
  P2 -->|"Log Out"| L[Login · HU-02]
  L -->|credenciales del registro · CA-09| P3
  S[Cliente con sesión iniciada] -->|abre register.htm| P1x[P1 · página sin formulario]
```

## P1 · Registro (`/parabank/register.htm`)
**REQ:** REQ-1 a REQ-8, REQ-10, REQ-11, REQ-13, REQ-17, REQ-18, REQ-19 · **Entrada desde:** enlace "Register" del panel de login · **Sale a:** P2

Estado A · errores de formulario (ejemplo: Password vacío y Confirm con valor; el mensaje de Username **no** aparece aunque el Username exista, REQ-7):
```
+--------------------------------------------------------------+
| Signing up is easy!                              [SE-10]     |
| If you have an account with us you can sign-up for free ...  |
|                                                              |
|   First Name: [Ana_____________]                             |
|    Last Name: [Pérez___________]                             |
|      Address: [Calle Ficticia 1]                             |
|         City: [Lima____________]                             |
|        State: [LIM_____________]                             |
|     Zip Code: [00000___________]                             |
|      Phone #: [________________]   (opcional)                |
|          SSN: [000-00-0000_____]                             |
|                                                              |
|     Username: [ana_prueba_001__]                             |
|     Password: [________________]  ! Password is required.    |
|      Confirm: [________________]  ! Passwords did not match. |
|                                                              |
|               [ Register ]                                   |
+--------------------------------------------------------------+
```
Estado B · Username existente con el resto del formulario válido (REQ-6):
```
+--------------------------------------------------------------+
|     Username: [ana_prueba_001__]  ! This username already    |
|                                     exists.                  |
|     Password: [________________]                             |
|      Confirm: [________________]                             |
+--------------------------------------------------------------+
```
Con sesión iniciada (REQ-11): la página no muestra el formulario.

| Elemento | Tipo | Regla / validación | REQ |
|---|---|---|---|
| First Name, Last Name, Address, City, State, Zip Code | texto | Obligatorio; solo espacios = vacío; se recorta; texto libre sin longitud máxima | REQ-2, REQ-3, REQ-18 |
| Phone # | texto | Opcional; texto libre | REQ-17, REQ-18 |
| SSN | texto | Obligatorio; texto libre; puede repetirse entre clientes | REQ-2, REQ-10, REQ-18 |
| Username | texto | Obligatorio; único sin distinguir mayúsculas ni espacios alrededor; se valida solo si el resto es válido | REQ-2, REQ-6, REQ-7 |
| Password | contraseña | Obligatoria; mínimo 4 caracteres sin espacios alrededor; se guarda tal cual; vacía tras un error | REQ-2, REQ-5, REQ-8, REQ-19 |
| Confirm | contraseña | Obligatoria; idéntica a Password; vacía tras un error | REQ-2, REQ-4, REQ-8, REQ-19 |
| Register | botón | Envía el formulario | REQ-1 |
| Mensajes | texto junto al campo (`#<campo>.errors`) | Los de formulario, todos a la vez; el de Username solo si el resto es válido; textos conservados | REQ-2, REQ-7, REQ-8 |
| Campos de texto | texto | HTML / SQL se guardan y muestran como texto literal | REQ-13 |

**Mensajes:** "First name is required." · "Last name is required." · "Address is required." · "City is required." · "State is required." · "Zip Code is required." · "Social Security Number is required." · "Username is required." · "Password is required." · "Password confirmation is required." (REQ-2) · "Passwords did not match." (REQ-4; también con una contraseña vacía y la otra llena, REQ-19) · mensaje de contraseña corta en `#customer.password.errors` = texto del sistema, se fija tras la primera ejecución (REQ-5, Q15) · "This username already exists." (REQ-6)

## P2 · Bienvenida (tras el registro)
**REQ:** REQ-1, REQ-3, REQ-12, REQ-13 · **Entrada desde:** P1 · **Sale a:** P3, Login (HU-02)
```
+------------------------------+-------------------------------------------+
| Welcome Ana Pérez            | Welcome ana_prueba_001                    |
|                              |                                           |
| Account Services             | Your account was created successfully.    |
|  - Accounts Overview         | You are now logged in.                    |
|  - ...            [SE-10]    |                                           |
|  - Log Out                   |                                           |
+------------------------------+-------------------------------------------+
```
| Elemento | Tipo | Regla / validación | REQ |
|---|---|---|---|
| Título | texto | "Welcome {Username}" | REQ-1 |
| Mensaje | texto | "Your account was created successfully. You are now logged in." | REQ-1 |
| Panel lateral | texto | "Welcome {First Name} {Last Name}" (valores recortados [SE-1]; HTML como texto literal, sin diálogos) | REQ-1, REQ-3, REQ-13 |
| Menú | enlaces | "Account Services" en lugar del formulario de login; "Log Out" lleva al login (CA-09) | REQ-1, REQ-12 |

## P3 · Accounts Overview
**REQ:** REQ-9, REQ-12 · **Entrada desde:** P2 o login (HU-02) · **Sale a:** P4
```
+----------------------------------------------------------+
| Accounts Overview                                        |
|  Account       | Balance*   | Available Amount  [SE-10]  |
|  13344 [SE-11] | $515.50    | $515.50                    |
|  Total         | $515.50    |                            |
+----------------------------------------------------------+
```
| Elemento | Tipo | Regla / validación | REQ |
|---|---|---|---|
| Fila de cuenta | tabla | Una única cuenta; Balance $515.50; Available Amount $515.50 | REQ-9, REQ-12 |
| Total | texto | $515.50 | REQ-9 |

## P4 · Detalle de cuenta
**REQ:** REQ-9 · **Entrada desde:** P3 · **Sale a:** -
```
+----------------------------------------------------------+
| Account Details                                 [SE-10]  |
|  Account Number: 13344 [SE-11]                           |
|  Account Type:   CHECKING                                |
|  Balance: $515.50   Available: $515.50          [SE-10]  |
|                                                          |
| Account Activity                                         |
|  No transactions found.                                  |
+----------------------------------------------------------+
```
| Elemento | Tipo | Regla / validación | REQ |
|---|---|---|---|
| Account Type | texto | "CHECKING" | REQ-9 |
| Actividad | texto | "No transactions found." | REQ-9 |

## Matriz pantalla × requisito
| Pantalla | REQ |
|---|---|
| P1 · Registro | REQ-1, REQ-2, REQ-3, REQ-4, REQ-5, REQ-6, REQ-7, REQ-8, REQ-10, REQ-11, REQ-13, REQ-17, REQ-18, REQ-19 |
| P2 · Bienvenida | REQ-1, REQ-3, REQ-12, REQ-13 |
| P3 · Accounts Overview | REQ-9, REQ-12 |
| P4 · Detalle de cuenta | REQ-9 |
| (sin pantalla: API) | REQ-14, REQ-15, REQ-16, REQ-20 (y REQ-6 en la API) — ver `api.yaml` |

## Figma (opcional)
Enlace al diseño de alta fidelidad si UX lo provee: _[pendiente]_
