---
load: manual
---

# Performance (k6) · especificación para generar los scripts

Estado (17/12/2026): `ai-testing-framework/performance/` tiene solo la infraestructura (`scripts/run.mjs`, `scripts/verificar.mjs`, `package.json`, `tsconfig.json`). Los archivos de `config/`, `lib/` y `escenarios/` **los genera la skill `performance-k6`** cuando las HU estén refinadas en Jira. Esta especificación conserva lo validado el 17/12/2026 (smoke en verde contra una réplica aislada) para regenerarlos igual.

## Decisiones del equipo
- **k6 v2.4.0+** (TypeScript nativo). Reporte: **dashboard web de k6 + Allure** (sin Grafana).
- Umbrales y perfiles: **SUPUESTO a validar** (no hay objetivos de tiempo de respuesta ni de concurrencia en el caso).
- Carga, estrés, picos y resistencia **solo contra la réplica local**; el sitio público solo `smoke` y **sin registro de clientes**.

## Estructura a generar
```
config/ambientes.ts      dev = http://localhost:8080/parabank (reiniciarBd: true, todos los perfiles, permiteRegistro: true)
                         qa  = https://parabank.parasoft.com/parabank (reiniciarBd: false, solo smoke, permiteRegistro: false)
                         PERF_AMBIENTE (def. dev), BASE_URL (opcional), PERF_USUARIO/PERF_CLAVE (def. john/demo, dato demo público)
config/perfiles.ts       PERF_PERFIL (def. smoke): smoke = constant-vus 1 · 30s | carga = 0→10 (1m), 10 (5m), →0 (1m) |
                         estres = 10/25/50 (2m c/u) →0 | picos = 0→50 (20s), 50 (1m), →0 (20s) | resistencia = 10 · 30m
                         pausa de lectura 1–3 s entre acciones                                  (todo SUPUESTO)
config/umbrales.ts       globales: http_req_failed rate<0.01 · checks rate>0.99 · http_req_duration p(99)<2000
                         por flujo: http_req_duration{flujo:X} p(95) — autenticacion 800 · cuentas 1000 · transferencias 1000 ·
                         registro 1500 ms; checks{flujo:X} rate>0.99                             (todo SUPUESTO)
lib/cliente-parabank.ts  operaciones HTTP con checks y tags {flujo, hu, operacion} + "name" fijo por endpoint
lib/flujos.ts            una función por HU (una iteración = lo que hace un cliente)
lib/datos.ts             pausa, monto aleatorio 1.00–10.00 (2 decimales), cliente sintético con usuario único por VU/iteración
lib/escenario.ts         crearEscenario(nombre, flujos, {usaRegistro}) → {options, setup, handleSummary} + protecciones
lib/resumen.ts           handleSummary: tabla ✔/✘ en consola + archivos para run.mjs (ver «Contrato»)
escenarios/<flujo>.ts    autenticacion · cuentas · transferencias · registro · recorrido-cliente (mezcla SUPUESTO 40/30/20/10)
```

## Cómo se habla con ParaBank (mismas URLs en la réplica y en el sitio público)
Nivel de usuario HTTP, como el navegador; cookie `JSESSIONID` por usuario virtual (k6 la maneja solo). **No** usar la API interna `:3000` (exige `X-Internal-Key`).
| Operación (flujo · HU) | Petición | Verificación |
|---|---|---|
| Iniciar sesión (autenticacion · HU-02) | `POST /login.htm` form `username`, `password` (redirige a overview) | 200 y cuerpo con "Accounts Overview"; `customerId` con `/customerId\s*=\s*(\d+)/` (alternativa `/customers\/(\d+)\/accounts/`) |
| Cerrar sesión (autenticacion) | `GET /logout.htm` | 200 |
| Registro (registro · HU-01) | `GET /register.htm` y `POST /register.htm` form `customer.firstName`, `customer.lastName`, `customer.address.street|city|state|zipCode`, `customer.phoneNumber`, `customer.ssn`, `customer.username`, `customer.password`, `repeatedPassword` | 200 y "Your account was created successfully" (deja la sesión iniciada) |
| Listar cuentas (cuentas · HU-03 / transferencias · HU-04) | `GET /services_proxy/bank/customers/{id}/accounts` (Accept JSON) | 200 y arreglo no vacío |
| Abrir cuenta (cuentas · HU-03) | `POST /services_proxy/bank/createAccount?customerId=&newAccountType=1&fromAccountId=` (0 CHECKING · 1 SAVINGS) | 200 y JSON con `id` numérico |
| Transferir (transferencias · HU-04) | `POST /services_proxy/bank/transfer?fromAccountId=&toAccountId=&amount=` | 200 y texto "Successfully transferred" |
| Restaurar BD (solo réplica, en `setup`) | `POST /admin.htm` form `action=reset` | 200 y "Database initialized" |
- El login siempre se etiqueta `flujo: autenticacion` (aunque ocurra dentro de otro flujo) para no sumar su tiempo al de cuentas o transferencias.
- El proxy exige sesión y que `fromAccountId` / `accountId` sean del cliente (si no: 401/403). La réplica debe estar en **nivel de UI 0** (niveles 2–3 agregan latencia y 503 aleatorios).

## Protecciones obligatorias (no se desactivan)
- En `crearEscenario`: si el perfil no está en `perfilesPermitidos` del ambiente → `throw` (código 107); si el escenario registra clientes y el ambiente no lo permite → `throw`.
- `scripts/run.mjs` rechaza `--ambiente qa` con un perfil distinto de `smoke` antes de llamar a k6.
- `setup()`: restaura la BD solo si `reiniciarBd`; comprueba que el usuario de prueba inicia sesión.

## Contrato con `scripts/run.mjs` y `scripts/verificar.mjs`
- Cada `escenarios/<nombre>.ts` exporta `options`, `setup`, `handleSummary` y `default`. `verificar.mjs` hace `k6 inspect -e PERF_PERFIL=… -e PERF_AMBIENTE=…` de cada escenario × perfil y espera que `qa` rechace carga y registro.
- `run.mjs` pasa `PERF_PERFIL`, `PERF_AMBIENTE`, `PERF_SALIDA` (carpeta relativa `resultados/<fecha>-<escenario>-<perfil>-<ambiente>`) por variables de entorno (`--include-system-env-vars`) y activa el dashboard (`K6_WEB_DASHBOARD_EXPORT=<salida>/dashboard.html`).
- `handleSummary` debe devolver `stdout` (tabla) y, si existe `PERF_SALIDA`, los archivos `<PERF_SALIDA>/resumen.txt` y `<PERF_SALIDA>/resumen.json` con esta forma:
  `{ "meta": {"escenario","perfil","ambiente"}, "duracionMs", "peticiones", "metricas": { "<métrica con tag>": { "type", "values": {...}, "thresholds": { "<expr>": {"ok": bool} } } } }`
  (solo métricas con umbrales). Con eso `run.mjs` crea un resultado de Allure por umbral (feature = flujo, story = HU) y un «Resumen» con el dashboard adjunto.

## Particularidades de k6 v2.4 (comprobadas)
- Imports entre archivos TS con extensión `.ts` (`import { x } from '../lib/flujos.ts'`).
- `k6 inspect` no recibe las variables del sistema: usar `-e`. `k6 run` las recibe con `--include-system-env-vars`.
- Definir `handleSummary` reemplaza el resumen de consola: generar uno propio.
- El dashboard no se exporta si la prueba dura muy poco (< ~30 s): por eso smoke dura 30 s.
- Las salidas InfluxDB y Prometheus están deprecadas (se eliminan en v3); si algún día se quiere Grafana, usar la salida `opentelemetry`.

## Reglas
- `npm run verificar` (sin carga) siempre; cualquier ejecución con carga, **solo con autorización del QA**. Solo datos sintéticos.
- Umbrales y perfiles nuevos se marcan SUPUESTO hasta validarlos con una línea base (smoke + carga en la réplica) y acordarlos con el equipo; el valor acordado se registra en la estrategia de QA de la HU.
- Resultados para Jira: estado de cada umbral en Allure y en `resumen.json`; el campo Resultado del caso se registra con `node ai-testing-framework/aiqe.mjs testplan result <ID> <caso> exitoso|fallido` (simulación primero).
