# ParaBank (réplica local)

Réplica local de tres funcionalidades del banco de demostración ParaBank — **Register**, **Open New Account** y **Transfer Funds** — para pruebas manuales y automatizadas (Selenium, Playwright, Postman).

Mantiene **las mismas URLs, los mismos `name`/`id` de los formularios y el mismo contrato HTTP** que el sitio original, con un aspecto visual muy parecido (CSS propio, sin imágenes ni hojas de estilo de Parasoft). Añade una **capa de dificultad configurable (niveles 0–3)** para entrenar esperas y sincronización en tests de UI; con el nivel 0 se comporta exactamente como el original.

> Solo datos sintéticos. No introduzcas datos reales de clientes.

---

## 1. Requisitos

- Node.js **20 o superior** (probado con Node 24) y npm 9+.
- Para los tests e2e: el navegador Chromium de Playwright (`npm run e2e:install`).

## 2. Puesta en marcha

```bash
cd replica-web
npm install                 # instala api/ y web/ (workspaces) y copia jQuery a web/public/js
cp .env.example .env        # opcional: sin .env se usan valores por defecto de desarrollo
npm run db:init             # crea database/parabank.db con los datos semilla (opcional: la API lo hace sola)
npm run dev                 # levanta API :3000 y WEB :8080 (con recarga automática)
```

| Qué | URL |
|---|---|
| Sitio web | http://localhost:8080/parabank/index.htm |
| Swagger UI (OpenAPI) | http://localhost:3000/parabank/api-docs |
| Admin Page (niveles de UI y Reset DB) | http://localhost:8080/parabank/admin.htm |

**Usuario demo:** `john` / `demo` (John Smith, cliente `12212`, cuentas `12345` CHECKING 1000.00 y `12346` SAVINGS 500.00).

### Scripts

| Script | Qué hace |
|---|---|
| `npm run dev` | API + web con `node --watch` (via `concurrently`) |
| `npm start` | API + web sin recarga |
| `npm run db:init` | Crea la BD si no existe (no toca una BD con datos) |
| `npm run db:reset` | **Borra el archivo** `.db` y lo vuelve a crear (con los servidores parados) |
| `npm run db:seed` | **Restaura los datos iniciales sin borrar el archivo** (funciona con los servidores levantados) |
| `npm run db:clean` | Vacía clientes, cuentas y transacciones (sin john) |
| `npm test` | Tests de la API (Jest + Supertest, BD en memoria) |
| `npm run e2e:install` | Descarga Chromium para Playwright |
| `npm run test:e2e` | Tests e2e de Playwright (levanta los servidores si no están arriba) |

---

## 3. Arquitectura

```
Navegador ──► WEB :8080 (/parabank/*.htm, sesión JSESSIONID)
                │  /parabank/services_proxy/bank/*  ──proxy──►  API :3000 (/parabank/services/bank/*)
                                                                    │
                                                                 SQLite (database/parabank.db)
```

- **API** (`api/`): Express + `better-sqlite3`. Toda operación que mueve saldo va dentro de `db.transaction`. Exige el header `X-Internal-Key` (lo añade el proxy web); con `NODE_ENV=development` y `ALLOW_PUBLIC_API=true` acepta peticiones sin él (Postman, curl).
- **Web** (`web/`): Express + EJS + jQuery. La sesión (`express-session`, cookie `JSESSIONID`, httpOnly, sameSite=lax) guarda `{customerId, username, firstName, lastName}`.
- **Proxy** (`web/src/proxy.js`): reenvía método, query y body con `fetch` nativo y devuelve el mismo status, content-type y body. Exige sesión (401) y comprueba que el `customerId` de la ruta o de la query sea el de la sesión y que `fromAccountId` (y el `accountId` de `/accounts/{id}`) pertenezca al cliente; si no, `403 {"message":"Forbidden"}`.

### Estructura

```
replica-web/
├── package.json            # workspaces + scripts
├── .env.example
├── database/
│   ├── schema.sql          # tablas customers, accounts, transactions, ui_settings
│   ├── seed.sql            # john/demo + secuencias de ids (12212 / 12345 / 14476)
│   ├── seed.js             # ★ restauración/limpieza de datos (módulo + CLI)
│   └── init.js             # crea el .db (--reset lo borra antes)
├── e2e/                    # Playwright: register / openAccount / transfer × uiLevel 0..3
├── api/
│   ├── openapi.yaml
│   ├── src/{server,app,config,db}.js
│   ├── src/routes/{customers,accounts,transfer,auth,admin}.js
│   ├── src/services/{customerService,accountService,transferService}.js
│   ├── src/middlewares/{errorHandler,internalAuth}.js
│   ├── src/utils/{money,dates}.js
│   └── tests/{register,openAccount,transfer,seed}.test.js
└── web/
    ├── src/{server,app,config,proxy,apiClient,uiSettings}.js
    ├── src/routes/pages.js · src/middlewares/requireAuth.js · src/validators/registerValidator.js
    ├── views/layout.ejs · views/partials/* · views/{index,register,...}.ejs
    └── public/css/{template,style,ui-challenge}.css · public/js/{jquery.min,ui}.js
```

---

## 4. Restaurar y limpiar los datos

El estado inicial de la BD se define en un solo sitio: `database/schema.sql` + `database/seed.sql`, aplicados por **`database/seed.js`**. Ese módulo lo usan todas las vías de reseteo, así que todas dejan exactamente los mismos datos:

| Vía | Cuándo usarla | Efecto |
|---|---|---|
| `npm run db:seed` | En cualquier momento, incluso con la API levantada | Vacía tablas, reinicia ids y recarga `seed.sql` en una transacción. Borra también `ui_settings` (usa `node database/seed.js --keep-ui` para conservarla). |
| `POST /parabank/services/bank/initializeDB` | Desde Postman o desde un test | Igual que `db:seed`, pero **conserva** `ui_settings` (añade `?uiSettings=true` para borrarla). |
| Botón **Reset DB** de `admin.htm` | Desde el navegador | Llama a `initializeDB`. |
| `npm run db:clean` / `POST /cleanDB` / botón **Clean DB** | Para empezar sin ningún cliente | Vacía clientes, cuentas y transacciones; el próximo cliente vuelve a ser `12212`. |
| `npm run db:reset` | Si el archivo se corrompe o cambia el esquema | Borra `parabank.db` (+ `-wal`/`-shm`) y lo recrea. Requiere los servidores parados. |

Tras restaurar: cliente `12212` (john), cuentas `12345` (1000.00) y `12346` (500.00), sin transacciones; los siguientes ids son cliente `12213`, cuenta `12347` y transacción `14476`.

Además, si la API arranca con una BD nueva o vacía (nunca sembrada), la siembra automáticamente. Los tests de Jest usan una BD `:memory:` sembrada con el mismo módulo, y el `globalSetup` de Playwright pulsa **Reset DB** antes de la suite.

---

## 5. Decisiones de la réplica

- **Dinero en céntimos** (`INTEGER`) en la BD; la API lo expone como número con 2 decimales (`515.50`).
- **Registro:** crea el cliente y una cuenta CHECKING con **515.50**, sin transacción asociada (como el original).
- **Abrir cuenta:** depósito fijo de 100.00 desde `fromAccountId`, con `Debit` "Funds Transfer Sent" y `Credit` "Funds Transfer Received" fechadas a medianoche UTC del día. Si el origen tiene menos de 100.00 → **400 `{"message":"Insufficient funds"}`** (decisión propia: el original no lo documenta).
- **Transferencia:** sin control de sobregiro por defecto (`ALLOW_OVERDRAFT=true`, como el original: el saldo puede quedar negativo). Con `ALLOW_OVERDRAFT=false` responde 400 `Insufficient funds`. Se permite origen = destino.
- **Páginas privadas sin sesión:** responden **500** "An internal error has occurred and has been logged." (como el original).
- **Fuera de alcance:** Bill Pay, Find Transactions, Update Contact Info, Request Loan, About, Services, etc. muestran "Funcionalidad no incluida en la réplica".
- **Endurecimiento extra del proxy:** además de lo pedido, `GET /accounts/{id}` y `/accounts/{id}/transactions` solo se sirven si la cuenta es del cliente de la sesión, y el proxy solo expone las rutas que usan las páginas (no `/customers` POST, `/login`, `/initializeDB`...).

---

## 6. Capa de dificultad para testing de UI

### Configuración (de menor a mayor prioridad)

1. `.env`: `UI_LEVEL`, `UI_DELAY_MIN_MS=300`, `UI_DELAY_MAX_MS=2500`, `UI_FAILURE_RATE=0.15`, `UI_SESSION_WARNING_SECONDS=120`.
2. Tabla `ui_settings`, editable en **`/parabank/admin.htm`**: nivel, cada flag por separado (Auto / On / Off) y los valores numéricos.
3. **`?uiLevel=N`** en cualquier página: se guarda en la sesión (`?uiLevel=default` la borra). Cada test elige su nivel sin tocar la configuración global.

Con **nivel 0 todas las flags están apagadas** aunque haya overrides: ni CSS ni elementos extra. El layout inyecta `window.UI_CONFIG = {level, flags, delays}` y `public/js/ui.js` expone `UI.loader.show()/hide()`, `UI.modal.open(id)/close(id)`, `UI.toast(msg, type)` y `UI.delay()`.

Todos los elementos nuevos tienen un `id` estable y un `data-testid` con el mismo valor. Los ids y `name` del contrato base no cambian en ningún nivel.

### Niveles, elementos y esperas recomendadas

| Nivel | Elementos | Espera recomendada (Playwright · Selenium) |
|---|---|---|
| **0** | Ninguno: idéntico al original | Esperar a que los selects tengan opciones: `expect(page.locator('#fromAccountId option')).toHaveCount(n)` · `wait.until(d -> new Select(el).getOptions().size() >= n)` |
| **1** Básico | `#loadingOverlay` (clase `is-visible` mientras haya AJAX pendiente); botones `disabled` + `aria-busy="true"` + "PROCESSING..."; selects `disabled` con "Loading accounts..."; `#confirmTransferModal` (CONFIRM/CANCEL/X, ESC cierra, clic fuera no); `#accountOpenedModal`; toasts en `#toastContainer` con `.toast-close` | `expect(overlay).not.toHaveClass(/is-visible/)` · `invisibilityOfElementLocated(By.cssSelector("#loadingOverlay.is-visible"))`<br>`expect(select).toBeEnabled()` · `elementToBeClickable(By.id("fromAccountId"))`<br>`expect(modal).toHaveClass(/is-open/)` · `attributeContains(By.id("confirmTransferModal"), "class", "is-open")` |
| **2** Intermedio | Todo lo anterior + latencia aleatoria en el proxy (`UI_DELAY_MIN_MS`..`UI_DELAY_MAX_MS`); `#rightPanel` aparece tras 300–800 ms (`visibility:hidden` → fade); animaciones; `#cookieBanner` + `#cookieOverlay` bloquean los clics hasta `#acceptCookies`/`#rejectCookies` (cookie `pb_cookie_consent`); `#termsModal` en Register: `#acceptTermsBtn` se habilita al llegar al final de `#termsContent` y marca `#acceptTerms` (sin él: "You must accept the Terms and Conditions." en `acceptTerms.errors`); opciones de los selects de una en una cada 150 ms | `expect(page.locator('#rightPanel')).toBeVisible()` · `visibilityOfElementLocated(By.id("rightPanel"))`<br>Aceptar cookies y esperar `expect(banner).toHaveCount(0)` · `invisibilityOfElementLocated(By.id("cookieOverlay"))`<br>Hacer scroll en `#termsContent` y esperar `expect(btn).toBeEnabled()`<br>Subir los timeouts de `expect` a ~15 s |
| **3** Avanzado | Todo lo anterior + 503 `{"message":"Service temporarily unavailable"}` con probabilidad `UI_FAILURE_RATE` en `createAccount` y `transfer` → `#retryBanner` + `#retryBtn` (repite la misma petición; el 503 se decide antes de llamar a la API, nunca se aplica dos veces); `#sessionWarningModal` a los `UI_SESSION_WARNING_SECONDS` s con cuenta atrás `#sessionCountdown` (30 s), `#keepSessionBtn` (`GET /parabank/session/keepalive` → 204) y `#logoutNowBtn`; el modal de confirmación vive en `<pb-confirm-dialog>` (**Shadow DOM abierto**, mismos ids); toasts sin botón que se cierran a los 4 s; animaciones aunque haya `prefers-reduced-motion` | Playwright atraviesa el shadow root abierto: `page.locator('#confirmTransferBtn')` funciona igual · Selenium 4: `driver.findElement(By.cssSelector("pb-confirm-dialog")).getShadowRoot().findElement(By.cssSelector("#confirmTransferBtn"))`<br>Si aparece `#retryBanner`, pulsar `#retryBtn` y volver a esperar el resultado<br>Para tests deterministas: `failureRate = 0` en `admin.htm` (o `UI_FAILURE_RATE=0`) |

`prefers-reduced-motion: reduce` desactiva las animaciones en los niveles 1 y 2.

---

## 7. Tests

### API (Jest + Supertest)

```bash
npm test
```

BD SQLite en memoria sembrada con `database/seed.js`. Cubre: registro OK y username duplicado → 409; `createAccount` (515.50 → 415.50 y 100.00, con sus 2 transacciones); transfer 50 (415.50 → 365.50 y 100.00 → 150.00, más el texto de respuesta); amount inválido → 400; seguridad `X-Internal-Key`; y la restauración (`/initializeDB`, `/cleanDB`, ids iniciales).

### E2E (Playwright)

```bash
npm run e2e:install
npm run test:e2e
```

Un spec por funcionalidad (`register`, `openAccount`, `transfer`) parametrizado con `?uiLevel=0..3`. Muestran las esperas del loader, los modales, el banner de cookies, el modal de términos, el Shadow DOM y el botón Reintentar (el 503 se simula con `page.route`). El `globalSetup` restaura la BD y fija `failureRate=0` en `admin.htm` para que el nivel 3 no falle al azar. Reporte HTML en `playwright-report/`.

---

## 8. Ejemplos `curl`

```bash
API=http://localhost:3000/parabank/services/bank
KEY="X-Internal-Key: dev-internal-key"     # el valor de INTERNAL_API_KEY de tu .env

# Registro (interno) → 201 Customer · 409 si el username existe
curl -s -X POST "$API/customers" -H "$KEY" -H "Content-Type: application/json" -d '{
  "firstName":"Juan","lastName":"Prueba",
  "address":{"street":"Av. Demo 123","city":"Lima","state":"LIM","zipCode":"15001"},
  "phoneNumber":"999000111","ssn":"000-00-0000","username":"juan_prueba","password":"Secreto123"}'

# Login (interno) → 200 Customer · 401
curl -s -X POST "$API/login" -H "$KEY" -H "Content-Type: application/json" -d '{"username":"john","password":"demo"}'

# Cliente y sus cuentas
curl -s "$API/customers/12212" -H "$KEY"
curl -s "$API/customers/12212/accounts" -H "$KEY"

# Cuenta y transacciones
curl -s "$API/accounts/12345" -H "$KEY"
curl -s "$API/accounts/12345/transactions" -H "$KEY"

# Abrir cuenta SAVINGS (newAccountType: 0 CHECKING, 1 SAVINGS, 2 LOAN)
curl -s -X POST "$API/createAccount?customerId=12212&newAccountType=1&fromAccountId=12345" -H "$KEY"

# Transferir 50 → text/plain "Successfully transferred $50.00 from account #12345 to account #12346"
curl -s -X POST "$API/transfer?fromAccountId=12345&toAccountId=12346&amount=50" -H "$KEY"

# Restaurar los datos semilla / vaciar la BD
curl -s -X POST "$API/initializeDB" -H "$KEY"
curl -s -X POST "$API/initializeDB?uiSettings=true" -H "$KEY"
curl -s -X POST "$API/cleanDB" -H "$KEY"

# Configuración de la capa de UI
curl -s "$API/uiSettings" -H "$KEY"
curl -s -X PUT "$API/uiSettings" -H "$KEY" -H "Content-Type: application/json" -d '{"settings":{"level":"2","failureRate":"0"}}'
```

Con `NODE_ENV=development` y `ALLOW_PUBLIC_API=true` en `.env` se puede omitir el header `X-Internal-Key`.

A través del servidor web (con la cookie de sesión de un login previo):

```bash
WEB=http://localhost:8080/parabank
curl -s -c jar.txt -X POST "$WEB/login.htm" -d "username=john&password=demo" -o /dev/null
curl -s -b jar.txt "$WEB/services_proxy/bank/customers/12212/accounts"
curl -s -b jar.txt -X POST "$WEB/services_proxy/bank/transfer?fromAccountId=12345&toAccountId=12346&amount=10"
```
