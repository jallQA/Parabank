# Prompt: réplica local de ParaBank (Register, Open Account, Transfer Funds)

Actúa como desarrollador full stack senior. Crea un proyecto llamado `parabank-replica` que reproduzca **en local** tres funcionalidades del banco de demostración ParaBank (https://parabank.parasoft.com/parabank): **Register**, **Open New Account** y **Transfer Funds**. El objetivo es tener un entorno propio para pruebas manuales y automatizadas (Selenium/Playwright/Postman). Por eso deben mantenerse las **mismas URLs, los mismos `name`/`id` de los campos del formulario y el mismo contrato HTTP** que el sitio original. El aspecto visual debe ser **muy parecido** al original, siguiendo la guía de diseño medida en la sección 5.8 (colores, tamaños, tipografías y contenedores). Todo se dibuja con CSS propio (degradados, bordes, formas) y un logo de texto. No descargues ni copies imágenes ni CSS de Parasoft. Muestra en la cabecera el texto "ParaBank (réplica local)".

Además, añade una **capa de dificultad configurable para testing de UI** (sección 5.9): modales, loaders, latencias y otros elementos que obligan a los tests a esperar y sincronizarse. Con el nivel 0 la réplica se comporta exactamente como el original.

Entrega todo el código completo, listo para `npm install && npm run dev`, sin dejar partes sin implementar.

---

## 1. Stack y arquitectura

- **Node.js 20+**, JavaScript (CommonJS o ESM, sé consistente).
- **Base de datos:** SQLite con `better-sqlite3` (síncrono y transaccional).
- **Servidor API:** Express, puerto `3000`, base path `/parabank/services/bank`.
- **Servidor web:** Express + EJS (renderizado en servidor) + jQuery en el cliente, puerto `8080`, base path `/parabank`.
- **Sesión web:** `express-session`, con la cookie llamada `JSESSIONID` (httpOnly, sameSite=lax).
- **Contraseñas:** `bcryptjs`.
- **Monorepo** con npm workspaces (`api`, `web`) y `concurrently` para `npm run dev`.

Flujo: el navegador solo habla con el servidor web. Las páginas hacen AJAX a `/parabank/services_proxy/bank/*`, y el servidor web reenvía esas llamadas a la API (`http://localhost:3000/parabank/services/bank/*`). La API añade un header interno `X-Internal-Key` (valor desde `.env`) y rechaza con 401 las peticiones que no lo traigan, excepto las de `NODE_ENV=development` desde Postman si `ALLOW_PUBLIC_API=true`.

```
Navegador ──► WEB :8080 (/parabank/*.htm, sesión)
                │  /parabank/services_proxy/bank/*  ──proxy──►  API :3000 (/parabank/services/bank/*)
                                                                    │
                                                                 SQLite (database/parabank.db)
```

## 2. Estructura de carpetas (obligatoria)

```
parabank-replica/
├── package.json            # workspaces + scripts: dev, db:init, db:reset, test
├── .env.example            # API_PORT=3000, WEB_PORT=8080, API_URL, DB_PATH=./database/parabank.db, SESSION_SECRET, INTERNAL_API_KEY, ALLOW_PUBLIC_API
├── README.md
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── init.js             # crea el .db desde schema.sql + seed.sql (--reset lo borra antes)
├── e2e/                    # Playwright: register/openAccount/transfer × uiLevel 0..3
├── api/
│   ├── package.json
│   ├── openapi.yaml
│   ├── src/
│   │   ├── server.js
│   │   ├── app.js
│   │   ├── db.js
│   │   ├── routes/{customers.js, accounts.js, transfer.js, auth.js, admin.js}
│   │   ├── services/{customerService.js, accountService.js, transferService.js}
│   │   ├── middlewares/{errorHandler.js, internalAuth.js}
│   │   └── utils/money.js
│   └── tests/{register.test.js, openAccount.test.js, transfer.test.js}
└── web/
    ├── package.json
    ├── src/
    │   ├── server.js
    │   ├── app.js
    │   ├── routes/pages.js
    │   ├── proxy.js
    │   ├── middlewares/requireAuth.js
    │   ├── validators/registerValidator.js
    │   └── apiClient.js
    ├── views/
    │   ├── layout.ejs
    │   ├── partials/{header.ejs, leftPanel.ejs, footer.ejs, loader.ejs, modal.ejs, toast.ejs, cookieBanner.ejs}
    │   └── {index, register, register-success, overview, openaccount, transfer, activity, admin, error}.ejs
    └── public/
        ├── css/{template.css, style.css, ui-challenge.css}   # layout · componentes · modales/loaders
        └── js/{jquery.min.js, ui.js}                         # ui.js: Loader, Modal, Toast, delays (window.UI)
```

## 3. Base de datos (SQLite)

Guarda el dinero en **céntimos (INTEGER)**. La API lo expone como número decimal con 2 decimales (`515.50`).

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE customers (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name    TEXT NOT NULL,
  last_name     TEXT NOT NULL,
  street        TEXT NOT NULL,
  city          TEXT NOT NULL,
  state         TEXT NOT NULL,
  zip_code      TEXT NOT NULL,
  phone_number  TEXT,
  ssn           TEXT NOT NULL,
  username      TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE accounts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id   INTEGER NOT NULL REFERENCES customers(id),
  type          TEXT NOT NULL CHECK (type IN ('CHECKING','SAVINGS','LOAN')),
  balance_cents INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE transactions (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id    INTEGER NOT NULL REFERENCES accounts(id),
  type          TEXT NOT NULL CHECK (type IN ('Credit','Debit')),
  date          TEXT NOT NULL,          -- ISO 8601
  amount_cents  INTEGER NOT NULL CHECK (amount_cents > 0),
  description   TEXT NOT NULL
);
CREATE TABLE ui_settings (          -- configuración de la capa de dificultad (sección 5.9)
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
CREATE INDEX idx_accounts_customer ON accounts(customer_id);
CREATE INDEX idx_tx_account ON transactions(account_id);
```

Ids parecidos al original: en `seed.sql` inserta en `sqlite_sequence` valores para que los clientes empiecen en `12212`, las cuentas en `12345` y las transacciones en `14476`.
Seed: cliente demo `john` / `demo` (John Smith, 1431 Main St, Beverly Hills, CA, 90210, 310-447-4121, 622-11-9999) con una cuenta CHECKING de 1000.00 y una SAVINGS de 500.00. El hash bcrypt se genera en `init.js`, no a mano.

## 4. API REST (`/parabank/services/bank`)

Responde siempre JSON (`application/json`), salvo `/transfer`, que responde `text/plain`. Los errores van como JSON `{ "message": "..." }` con 400/404/409/500. Usa transacciones de `better-sqlite3` (`db.transaction`) en toda operación que mueva saldo.

Modelos (iguales que en el OpenAPI original):
- `Customer`: `{ id, firstName, lastName, address: { street, city, state, zipCode }, phoneNumber, ssn }` (nunca devuelvas username ni password).
- `Account`: `{ id, customerId, type: "CHECKING"|"SAVINGS"|"LOAN", balance }`
- `Transaction`: `{ id, accountId, type: "Credit"|"Debit", date (epoch ms), amount, description }`

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/customers` | **Interno (registro).** Body JSON con los datos del cliente, `username` y `password`. Crea el cliente y su cuenta inicial. 201 + `Customer`. 409 `{"message":"This username already exists."}` |
| POST | `/login` | **Interno.** Body `{username, password}`. 200 + `Customer`, o 401 `{"message":"The username and password could not be verified."}` |
| GET | `/customers/{customerId}` | `Customer` o 404 |
| GET | `/customers/{customerId}/accounts` | `Account[]` ordenado por id |
| GET | `/accounts/{accountId}` | `Account` o 404 |
| GET | `/accounts/{accountId}/transactions` | `Transaction[]` |
| POST | `/createAccount?customerId={int}&newAccountType={0\|1\|2}&fromAccountId={int}` | Ver reglas. 200 + `Account` nuevo |
| POST | `/transfer?fromAccountId={int}&toAccountId={int}&amount={number}` | Ver reglas. 200 text/plain |
| POST | `/initializeDB` · `/cleanDB` | Resetear a seed / vaciar tablas (útil para tests) |

Publica `api/openapi.yaml` con este contrato y sírvelo con Swagger UI en `/parabank/api-docs`.

### Reglas de negocio (observadas en el original)

**Registro**
- Crea el cliente y una cuenta **CHECKING con saldo inicial 515.50**, sin transacción asociada (así se comporta el original).
- `username` único.

**Abrir cuenta** (`createAccount`)
- `newAccountType`: `0`=CHECKING, `1`=SAVINGS, `2`=LOAN (la UI solo ofrece 0 y 1).
- `fromAccountId` debe existir y pertenecer a `customerId` (si no, 400).
- Depósito mínimo fijo de **100.00**: resta 100.00 de la cuenta origen y crea la cuenta nueva con 100.00.
- Crea dos transacciones con la fecha del día: `Debit` 100.00 "Funds Transfer Sent" en la cuenta origen y `Credit` 100.00 "Funds Transfer Received" en la nueva.
- Si la cuenta origen tiene menos de 100.00 → 400 `{"message":"Insufficient funds"}` (decisión de la réplica; documéntalo en el README).

**Transferencia**
- `amount` > 0, máximo 2 decimales; las dos cuentas deben existir (si no, 400/404).
- Se permite origen = destino (el original lo permite): se registran ambas transacciones y el saldo neto no cambia.
- No se valida saldo insuficiente, igual que el original: el saldo puede quedar negativo. Haz que se pueda configurar con `ALLOW_OVERDRAFT=true` por defecto.
- Crea `Debit` "Funds Transfer Sent" en el origen y `Credit` "Funds Transfer Received" en el destino. Todo de forma atómica.
- Respuesta `text/plain`: `Successfully transferred $50.00 from account #20115 to account #20226`.

## 5. Servidor web (`/parabank`)

`/` redirige a `/parabank/index.htm`. Layout común: cabecera (logo de texto + menú About Us / Services / Products / Locations / Admin Page; esos enlaces pueden ir a una página "no implementado"), panel izquierdo y panel derecho (`#rightPanel`), y pie con enlaces.

**Panel izquierdo**
- Sin sesión: formulario "Customer Login" (`<form name="login" method="post" action="login.htm">` con `input name="username"`, `input name="password"` y un botón `Log In`), y los enlaces "Forgot login info?" (no implementado) y "Register" (`register.htm`).
- Con sesión: "Welcome {firstName} {lastName}" y "Account Services" con los enlaces `openaccount.htm`, `overview.htm`, `transfer.htm`, `billpay.htm`, `findtrans.htm`, `updateprofile.htm`, `requestloan.htm` y `logout.htm`. Los que no están en alcance muestran "Funcionalidad no incluida en la réplica".

### 5.1 Register — `GET/POST /parabank/register.htm`

Título "Signing up is easy!" y el texto "If you have an account with us you can sign-up for free instant online access. You will have to provide some personal information."

Formulario `<form id="customerForm" method="post" action="register.htm">` en una tabla con etiquetas a la izquierda y errores a la derecha (`<span id="customer.firstName.errors" class="error">`). Campos con estos `id` y `name` exactos:

| Etiqueta | name / id | Mensaje si falta |
|---|---|---|
| First Name: | `customer.firstName` | First name is required. |
| Last Name: | `customer.lastName` | Last name is required. |
| Address: | `customer.address.street` | Address is required. |
| City: | `customer.address.city` | City is required. |
| State: | `customer.address.state` | State is required. |
| Zip Code: | `customer.address.zipCode` | Zip Code is required. |
| Phone #: | `customer.phoneNumber` | (opcional) |
| SSN: | `customer.ssn` | Social Security Number is required. |
| Username: | `customer.username` | Username is required. |
| Password: (`type=password`) | `customer.password` | Password is required. |
| Confirm: (`type=password`) | `repeatedPassword` | Password confirmation is required. / Passwords did not match. |

Botón `<input type="submit" class="button" value="Register">`. El body es `application/x-www-form-urlencoded`.

- Con errores: vuelve a renderizar el formulario con status 200, los valores ya rellenados (excepto las contraseñas) y cada mensaje en su span. Un username duplicado muestra "This username already exists." en `customer.username.errors`.
- Con éxito: el web llama a `POST /customers` de la API, guarda en la sesión `{customerId, username, firstName, lastName}` y renderiza (status 200, en la misma URL `register.htm`) el `<title>` "ParaBank | Customer Created", `<h1 class="title">Welcome {username}</h1>` y `<p>Your account was created successfully. You are now logged in.</p>`.

### 5.2 Login / Logout (soporte mínimo)
- `POST /parabank/login.htm` → `POST /login` de la API. Si va bien, redirige a `overview.htm`. Si falla, renderiza "Error!" con "The username and password could not be verified." (si falta algún campo: "Please enter a username and password.").
- `GET /parabank/logout.htm` destruye la sesión y redirige a `index.htm`.
- `requireAuth`: las páginas privadas sin sesión renderizan "Error! An internal error has occurred and has been logged." (el original devuelve 500 en ese caso; replica el 500).

### 5.3 Accounts Overview — `GET /parabank/overview.htm` (soporte mínimo)
Tabla `#accountTable` (Account / Balance* / Available Amount) cargada por AJAX desde `services_proxy/bank/customers/{id}/accounts`, con fila Total. Cada cuenta enlaza a `activity.htm?id={accountId}`.

### 5.4 Open New Account — `GET /parabank/openaccount.htm`
El `customerId` se inyecta desde la sesión en el script de la página. Estructura:
- `<div id="openAccountForm">` con `<h1 class="title">Open New Account</h1>`, el texto "What type of Account would you like to open?", `<select id="type">` con `<option value="0">CHECKING</option><option value="1">SAVINGS</option>`, el texto "A minimum of $100.00 must be deposited into this account at time of opening. Please choose an existing account to transfer funds into the new account.", `<select id="fromAccountId">` (relleno por AJAX) y `<input type="button" class="button" value="Open New Account">`.
- `<div id="openAccountResult" style="display:none">`: "Account Opened!", "Congratulations, your account is now open.", "Your new account number: `<a id="newAccountId" href="">`".
- `<div id="openAccountError" style="display:none">`: "Error!", "An internal error has occurred and has been logged."

jQuery, tal como el original:
1. Al cargar: `GET services_proxy/bank/customers/{customerId}/accounts` (`dataType: json`) → rellena `#fromAccountId` con los ids.
2. Al hacer clic: `POST services_proxy/bank/createAccount?customerId={id}&newAccountType={#type}&fromAccountId={#fromAccountId}` con `contentType: 'application/json'` → oculta el form, muestra el resultado y pone `#newAccountId` con texto = `data.id` y href = `activity.htm?id={data.id}`. Si hay error, muestra `#openAccountError` y hace `console.error("Server returned " + status + ": " + data)`.

### 5.5 Transfer Funds — `GET /parabank/transfer.htm`
- `<div id="showForm">` con `<h1 class="title">Transfer Funds</h1>` y `<form id="transferForm">`: "Amount: $" `<input id="amount" type="text">`, con los errores `<span id="amount.errors" class="error">` "The amount cannot be empty." y "Please enter a valid amount." (ocultos), "From account #" `<select id="fromAccountId">`, "to account #" `<select id="toAccountId">` y `<input type="submit" class="button" value="Transfer">`.
- `<div id="showResult" style="display:none">`: "Transfer Complete!", "`<span id="amountResult">` has been transferred from account #`<span id="fromAccountIdResult">` to account #`<span id="toAccountIdResult">`.", "See Account Activity for more details."
- `<div id="showError" style="display:none">`: "Error!", "An internal error has occurred and has been logged."

jQuery:
1. Al cargar: `GET services_proxy/bank/customers/{customerId}/accounts` (timeout 30000) → rellena los dos selects y selecciona la primera opción en ambos.
2. Al enviar (`preventDefault`): valida en el cliente (vacío → "The amount cannot be empty."; no numérico o ≤ 0 → "Please enter a valid amount."). Si es válido: `POST services_proxy/bank/transfer?fromAccountId=..&toAccountId=..&amount=..` (`dataType: 'text'`, timeout 30000). Si va bien, oculta el form y muestra el resultado con `formatCurrency(amount)` → `$50.00`. Si falla, `showError(xhr)`, que usa `xhr.responseJSON.message`.

### 5.6 Activity — `GET /parabank/activity.htm?id={accountId}` (soporte mínimo)
Detalle de la cuenta (número, tipo, saldo) y tabla `#transactionTable` (Date, Transaction, Debit (-), Credit (+)) desde `services_proxy/bank/accounts/{id}/transactions`.

### 5.7 Proxy — `web/src/proxy.js`
- Ruta `ALL /parabank/services_proxy/bank/*` → reenvía método, query y body a `${API_URL}/parabank/services/bank/*`, añadiendo `X-Internal-Key` y `Accept: application/json`. Usa `fetch` nativo; no hace falta ninguna librería de proxy.
- Exige sesión (si no hay, 401).
- **Seguridad:** comprueba que `customerId` (en la ruta o en la query) coincide con el de la sesión, y que `fromAccountId` pertenece al cliente de la sesión en `/transfer` y `/createAccount`. Si no, responde 403 `{"message":"Forbidden"}`.
- Devuelve al navegador el mismo status, content-type y body que la API.

### 5.8 Guía de diseño visual (medida en el sitio original)

Mantén estos contenedores y clases, porque los tests dependen de ellos: `#mainPanel > #topPanel, #headerPanel, #bodyPanel (#leftPanel, #rightPanel), #footerPanel`, y las clases `.title`, `.button`, `.input`, `.error`, `.leftmenu`, `.caption`, `.copyright`, `.visit`. Reparte los estilos en `template.css` (layout) y `style.css` (componentes).

**Página**
- `body`: fondo blanco; fuente `Arial, Helvetica, sans-serif` 13px; color de texto `#5F7A77`.
- `#mainPanel`: ancho **876px**, centrado (en 1152px de ventana deja 138px a cada lado).

**Cabecera**
- `#topPanel`: alto **65px**, fondo blanco. A la izquierda, un mosaico decorativo de cuadrados naranjas (`#F7A83B`, `#E8850C` y `#FCE3B8`) hecho con CSS grid. Al centro, el logo de texto "ParaBank" en azul `#1F5F9C` y debajo el subtítulo "Experience the difference" en gris `#828282` 13px (`p.caption`).
- Franja azul a todo el ancho detrás de `#headerPanel`. Es un degradado vertical `#0B3F7A → #1D5FA0 → #0E4580`, con líneas horizontales finas (repeating-linear-gradient al 6 % de opacidad) y un borde inferior claro de 18px en `#A7C3DF`.
- `#headerPanel`: ancho 778px, alto **164px**, margen lateral 49px y padding `11px 0 0 42px`.
  - A la izquierda, una columna blanca de 164px con el menú `ul.leftmenu`: Solutions, About Us, Services, Products, Locations y Admin Page. Cada enlace mide 22px de alto, color `#305E5C`, padding-left 15px, viñeta cuadrada de 10px (`#E8850C` en el primero y `#F6C98A` en el resto) y separador punteado `1px dashed #9CC5C3`.
  - A la derecha, sobre el azul, un texto blanco 18px ("Welcome to Account Services" con sesión, "Experience the difference" sin sesión) y tres botones cuadrados naranjas de **42×45px** (`ul.button`: home, about, contact) con degradado `#F39A2E → #D9700A`, borde `#FFFFFF66` e iconos SVG inline sencillos.

**Cuerpo**
- `#bodyPanel`: ancho 778px, margen lateral 49px y padding `22px 0 0 42px`.
- `#leftPanel`: float left, ancho **164px**, borde derecho `1px solid #E1E1E1`.
  - Texto de bienvenida: `p.smallText` 10px, con "Welcome" en negrita.
  - `h2` "Account Services" o "Customer Login": 16px, negrita, `#3979AA`.
  - Enlaces del menú: 24px de alto, padding-left 12px, color `#5F7A77`, subrayados, con una viñeta cuadrada `#E8850C` de 6px.
  - Inputs del login: 140px, borde `1px solid #EC972D`.
- `#rightPanel`: float left, ancho 572px, padding `0 30px`, margen superior 28px.
  - `h1.title`: 18px, negrita, `#3979AA`, margen inferior 10px. Al lado del texto, una barra horizontal de 10px de alto en `#E6F4F4` que ocupa el resto del ancho (pseudo-elemento `::after`).
  - Etiquetas de formulario en negrita y color `#5F7A77`; tablas de formulario con `td` alineados a la derecha.
  - `input.input` y `input[type=text]`: unos 177×21px, borde gris inset de 2px (el estilo por defecto del navegador).
  - `select`: 140×18px, 12px, color `#285172`, borde `1px solid #EC972D`.
  - `input.button`: alto 19px, padding `0 15px 1px`, texto blanco 10px negrita en MAYÚSCULAS (`text-transform: uppercase`), fondo degradado `#F5A54A → #CA8125`, borde 1px transparente y sin border-radius.
  - `.error`: rojo `#FF0000` 13px, padding-bottom 10px.
- Enlaces generales: `#00258E` subrayados.

**Pie**
- `#footerPanel`: franja a todo el ancho de 37px en `#E6F2FC` con borde superior `1px solid #C5D9EC`. Contiene `ul` con los enlaces Home | About Us | Services | Products | Locations | Site Map | Contact Us en 13px, color `#2F5958`, padding `0 10px` y separadores "|".
- Debajo, una franja de 80px en `#C9D8E6` con `p.copyright` ("© ParaBank réplica local. Solo para pruebas.") y `p.visit` en 10px.

La página debe verse prácticamente igual que el original a 1152px de ancho. No hace falta que sea responsive.

### 5.9 Capa de dificultad para testing de UI

Objetivo: obligar a los tests (Selenium/Playwright/Cypress) a manejar esperas explícitas, overlays, modales, animaciones y estados asíncronos. Todo se controla con **niveles**, sin romper el contrato base:

| Nivel | Qué activa |
|---|---|
| `0` (por defecto) | Comportamiento idéntico al original. Ningún elemento extra. |
| `1` – Básico | Loaders, botones deshabilitados durante las peticiones, modal de confirmación en Transfer, modal de éxito en Open Account y toasts. |
| `2` – Intermedio | Todo lo del nivel 1 + latencia aleatoria, animaciones, banner de cookies bloqueante, modal de Términos en Register y opciones de los selects que llegan con retraso. |
| `3` – Avanzado | Todo lo del nivel 2 + errores intermitentes con botón "Reintentar", aviso de sesión por expirar, modal de confirmación dentro de un Web Component con Shadow DOM y toasts que desaparecen solos. |

**Configuración.** Hay tres fuentes, de menor a mayor prioridad:
1. `.env`: `UI_LEVEL`, `UI_DELAY_MIN_MS=300`, `UI_DELAY_MAX_MS=2500`, `UI_FAILURE_RATE=0.15`, `UI_SESSION_WARNING_SECONDS=120`.
2. La tabla `ui_settings`, editable desde **`/parabank/admin.htm`**. Es el "Admin Page" del menú: un formulario con el nivel y cada flag por separado, más un botón "Save Settings" y otro "Reset DB" que llama a `initializeDB`.
3. Parámetro de query `?uiLevel=N`, que se guarda en la sesión. Sirve para que cada test elija su nivel sin tocar la configuración global.

El layout inyecta `window.UI_CONFIG = {level, flags, delays}`, y `public/js/ui.js` expone `UI.loader.show()/hide()`, `UI.modal.open(id)/close(id)`, `UI.toast(msg, type)` y `UI.delay()`.

**Componentes.** Todos deben ser accesibles y usar ids estables, para que los tests tengan buenos selectores:

1. **Loader global** (`#loadingOverlay`): overlay semitransparente `rgba(255,255,255,.7)` que cubre `#rightPanel` y lleva un spinner CSS naranja `#E8850C` de 40px (`.spinner`, `role="status"`, `aria-live="polite"` y texto oculto "Loading..."). Tiene la clase `is-visible`. Aparece mientras haya peticiones AJAX pendientes (contador global en `$(document).ajaxSend/ajaxComplete`) y desaparece con un fade de 200ms. Mientras está visible, intercepta los clics.
2. **Estado de los selects**: mientras cargan las cuentas, `#fromAccountId` y `#toAccountId` están `disabled` y muestran una sola opción "Loading accounts...". En el nivel 2 o superior, las opciones se añaden de una en una cada 150ms.
3. **Botones en proceso**: al enviar, el botón queda `disabled`, con `aria-busy="true"`, y cambia su texto a "PROCESSING..." con un mini-spinner. Al terminar recupera su estado.
4. **Modal de confirmación de transferencia** (`#confirmTransferModal`, `role="dialog"`, `aria-modal="true"`, `aria-labelledby="confirmTransferTitle"`):
   - Título "Confirm Transfer" y el resumen "You are about to transfer `<span id="confirmAmount">` from account #`<span id="confirmFrom">` to account #`<span id="confirmTo">`."
   - Botones `#confirmTransferBtn` ("CONFIRM") y `#cancelTransferBtn` ("CANCEL"), más una X `#closeTransferModal`.
   - El fondo (`.modal-backdrop`) bloquea la página. Hacer clic fuera NO cierra el modal; ESC sí. El foco queda atrapado dentro del modal y vuelve al botón Transfer al cerrar.
   - La animación de entrada es fade + slide de 300ms. Los tests deben esperar la clase `is-open`.
   - Solo después de CONFIRM se llama a `/transfer`. CANCEL no hace ninguna petición.
   - En el nivel 3, este modal es un Web Component `<pb-confirm-dialog>` con Shadow DOM abierto, y los mismos ids viven dentro del shadow root.
5. **Modal de éxito en Open Account** (`#accountOpenedModal`): muestra "Account Opened!" y el número de cuenta nuevo (`#modalNewAccountId`), con los botones "VIEW ACTIVITY" (`#goToActivityBtn`) y "CLOSE" (`#closeAccountModal`). Al cerrarlo, se ve también el resultado inline original (`#openAccountResult`).
6. **Toasts** (`#toastContainer`, esquina superior derecha, `role="alert"`): "Transfer completed" en verde `#2E7D32`, errores en rojo `#C62828` e info en azul `#1F5F9C`. En niveles 1–2 tienen botón de cerrar (`.toast-close`). En el nivel 3 se cierran solos a los 4 s.
7. **Latencia aleatoria** (nivel ≥ 2): el proxy web espera `random(UI_DELAY_MIN_MS, UI_DELAY_MAX_MS)` antes de reenviar a la API. El render inicial de `#rightPanel` también tarda 300–800ms en aparecer (empieza con `visibility:hidden` y luego se muestra con fade).
8. **Banner de cookies** (nivel ≥ 2, `#cookieBanner`): barra fija abajo con fondo `#0B3F7A` y botones `#acceptCookies` / `#rejectCookies`. Hasta que se pulsa uno, un overlay transparente bloquea los clics del resto de la página. La elección se guarda en la cookie `pb_cookie_consent` y en la sesión.
9. **Modal de Términos en Register** (nivel ≥ 2):
   - Encima del botón Register aparece el checkbox `#acceptTerms` ("I agree to the Terms and Conditions"), con un enlace `#openTermsLink` que abre `#termsModal`.
   - El contenido del modal se desplaza (`#termsContent`) y el botón `#acceptTermsBtn` está deshabilitado hasta llegar al final del scroll.
   - Aceptar marca el checkbox. Sin el checkbox marcado, el servidor responde el error "You must accept the Terms and Conditions." en `<span id="acceptTerms.errors" class="error">`.
10. **Errores intermitentes** (nivel 3): el proxy devuelve 503 `{"message":"Service temporarily unavailable"}` con probabilidad `UI_FAILURE_RATE` en `createAccount` y `transfer`. La UI muestra `#retryBanner` con el botón `#retryBtn`, que repite la misma petición. Nunca se aplica la operación dos veces: el 503 se decide antes de llamar a la API.
11. **Aviso de sesión** (nivel 3): `UI_SESSION_WARNING_SECONDS` segundos después de cargar una página privada, se abre `#sessionWarningModal` ("Your session is about to expire") con una cuenta atrás de 30 s (`#sessionCountdown`) y los botones `#keepSessionBtn` (hace `GET /parabank/session/keepalive`) y `#logoutNowBtn`. Si llega a 0, se hace logout y redirige a `index.htm`.

**Reglas de la capa de dificultad**
- Los ids y `name` del contrato base no cambian en ningún nivel. Los elementos nuevos usan ids estables y también `data-testid` con el mismo valor.
- Los estilos de modales, toasts y loaders van en `ui-challenge.css` y usan la paleta de 5.8 (cabeceras de modal en `#3979AA`, botones `.button` naranjas y bordes `#EC972D`).
- Respeta `prefers-reduced-motion` desactivando las animaciones, excepto en el nivel 3.
- Documenta en el README, para cada nivel, qué elementos aparecen y qué espera conviene usar en Playwright/Selenium (por ejemplo, esperar a que `#loadingOverlay` no tenga `is-visible`, o a que `#confirmTransferModal` tenga `is-open`).

## 6. Calidad
- Validación del lado del servidor en la API (ids enteros, importes válidos) además de la del cliente.
- Logs de las peticiones con `morgan` en ambos servidores.
- Tests con Jest + Supertest en la API, contra una base de datos SQLite temporal (`:memory:` o un archivo tmp):
  - registro OK y username duplicado → 409;
  - createAccount: saldos 515.50 → 415.50 y 100.00, y las 2 transacciones creadas;
  - transfer 50: 415.50 → 365.50 y 100.00 → 150.00, más el texto de respuesta;
  - transfer con amount inválido → 400.
- Incluye en el README una colección de ejemplos `curl` para cada endpoint.
- Añade una carpeta `e2e/` con Playwright: un spec por funcionalidad (register, openAccount, transfer), parametrizado con `?uiLevel=0..3`, que demuestre las esperas correctas para el loader, los modales, el banner de cookies y el Shadow DOM. En el nivel 3, fija `UI_FAILURE_RATE=0` mediante `admin.htm` o la variable de entorno del test para que no fallen al azar.
- Rutas web adicionales: `GET/POST /parabank/admin.htm` (configuración de UI) y `GET /parabank/session/keepalive` (204).

## 7. README
Explica: requisitos, `npm install`, `npm run db:init`, `npm run dev`, las URLs (`http://localhost:8080/parabank/index.htm`, `http://localhost:3000/parabank/api-docs`), el usuario demo `john`/`demo`, la arquitectura, las decisiones tomadas (céntimos, sin control de sobregiro, 400 en createAccount con saldo < 100) cómo resetear la BD (`npm run db:reset` o `POST /initializeDB`) y una tabla de los niveles de dificultad (0–3) con sus elementos y las esperas recomendadas.

## 8. Referencia: peticiones capturadas del sitio original

```
# Register (form submit, sesión creada en la respuesta)
POST /parabank/register.htm
Content-Type: application/x-www-form-urlencoded
customer.firstName=Juan&customer.lastName=Prueba&customer.address.street=Av.+Demo+123&customer.address.city=Lima
&customer.address.state=LIM&customer.address.zipCode=15001&customer.phoneNumber=999000111&customer.ssn=000-00-0000
&customer.username=replica_683308&customer.password=***&repeatedPassword=***
→ 200 HTML "ParaBank | Customer Created" / "Welcome replica_683308" / "Your account was created successfully. You are now logged in."

# Open Account (página + AJAX)
GET  /parabank/openaccount.htm                                   → 200 HTML (sin sesión: 500 "An internal error has occurred...")
GET  /parabank/services_proxy/bank/customers/16874/accounts      → 200
     [{"id":20115,"customerId":16874,"type":"CHECKING","balance":515.50}]
POST /parabank/services_proxy/bank/createAccount?customerId=16874&newAccountType=1&fromAccountId=20115
     → 200 {"id":20226,"customerId":16874,"type":"SAVINGS","balance":100.00}
     Después: 20115 = 415.50; transacciones:
     {"id":24688,"accountId":20115,"type":"Debit","date":1797292800000,"amount":100.00,"description":"Funds Transfer Sent"}
     {"id":24799,"accountId":20226,"type":"Credit","date":1797292800000,"amount":100.00,"description":"Funds Transfer Received"}

# Transfer Funds (página + AJAX)
GET  /parabank/transfer.htm                                      → 200 HTML
GET  /parabank/services_proxy/bank/customers/16874/accounts      → 200 Account[]
POST /parabank/services_proxy/bank/transfer?fromAccountId=20115&toAccountId=20226&amount=50
     → 200 text/plain; UI: "$50.00 has been transferred from account #20115 to account #20226."
     Después: 20115 = 365.50, 20226 = 150.00; Debit/Credit de 50.00 con las mismas descripciones.

# Cliente
GET /parabank/services_proxy/bank/customers/16874
→ {"id":16874,"firstName":"Juan","lastName":"Prueba","address":{"street":"Av. Demo 123","city":"Lima","state":"LIM","zipCode":"15001"},"phoneNumber":"999000111","ssn":"000-00-0000"}
```

Al terminar, muestra el árbol de archivos generado y los comandos exactos para levantar el proyecto.
