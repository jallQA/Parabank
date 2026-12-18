# ai-testing-framework · agentes de QA para ParaBank

Framework de agentes de IA para QA, adaptado a ParaBank a partir de **AGENTQE / AIQE** (material del curso, rama `Skills-AGENTQE`, commit `f691c8b`). Cubre el ciclo completo de una HU: análisis → spec → estrategia → casos → automatización (web, API y, a futuro, móvil) → reporte → publicación en Jira. Funciona con **Claude Code** y **GitHub Copilot**, en **Windows, Mac y Linux**, y se usa **desde la raíz del repositorio**.

| Parte | Carpeta | Stack | Estado |
|---|---|---|---|
| Agentes (skills, subagentes, contexto) | `skills/`, `agents/`, `context/`, `templates/` | Markdown → generados para Claude Code y Copilot | Listo |
| Herramientas (historial, compuertas, técnicas, Jira) | `tools/` + `aiqe.mjs` | Python ≥ 3.9 (solo librería estándar) | Listo |
| Automatización web y API | `web/` | Playwright 1.66 + playwright-bdd 9 (Cucumber) + TypeScript 7 + POM | Listo (sin casos de HU aún) |
| Automatización móvil | `movil/` | Appium java-client 11.1 + Cucumber-JVM 7.34.9 + TestNG 7.12 (Java 17+, Maven) | Esqueleto (sin app) |
| Performance | `performance/` | k6 v2.4+ (TypeScript) + dashboard de k6 | Infraestructura lista; escenarios pendientes (los genera la skill `performance-k6` tras refinar las HU) |
| Reporte | `reportes/` | Allure Report 3 (unifica web, móvil y performance; captura por acción y video) | Listo |
| Jira Cloud (Plan de Pruebas) | `tools/testplan.py` | REST de Jira | Activo (requiere `.env`) |
| Xray Cloud | `tools/testcases.py publish` | API de Xray | **En pausa** (conexión mantenida) |

## 1. Requisitos
| Herramienta | Versión | Para qué |
|---|---|---|
| Python | ≥ 3.9 | Tools del framework |
| Node.js | ≥ 22.18 (recomendado: última 24 LTS) | Web, reporte, lanzador `aiqe.mjs`, MCP de Playwright. Appium 4 pide Node ≥ 24.15 y appium-mcp ≥ 24.22.1 |
| JDK + Maven | 17+ y 3.9+ | Solo móvil |
| k6 | ≥ 2.4.0 | Solo performance (`winget install k6 --source winget` · `brew install k6`) |
| Git, VS Code | — | Repositorio y Copilot |

En Windows, `python3` puede abrir la tienda de Microsoft: no importa, `aiqe.mjs` busca `python`, `py -3` o `python3` por su cuenta.

## 2. Puesta en marcha (una vez, desde la raíz del repo)
```
node ai-testing-framework/aiqe.mjs test                        # pruebas de las tools
node ai-testing-framework/aiqe.mjs sync_agents                 # genera .claude/, .github/, .mcp.json, .vscode/mcp.json

npm --prefix ai-testing-framework/web install                  # web
npx --prefix ai-testing-framework/web playwright install chromium
npm --prefix ai-testing-framework/reportes install             # Allure (generar: npm --prefix ai-testing-framework/reportes run ver)
mvn -q -f ai-testing-framework/movil/pom.xml test-compile      # móvil (opcional)
npm --prefix ai-testing-framework/performance install          # performance (tipos para el editor)
npm --prefix ai-testing-framework/performance run verificar    # valida escenarios sin generar carga (hoy: aún no hay)
```
Ambientes web: copia `web/.env.example` como `web/.env.dev` (réplica local) y/o `web/.env.qa` (sitio público). Verificación: `npm --prefix ai-testing-framework/web run test:framework -- --env qa`.

**MCP de Playwright**: declarado en `.mcp.json` (Claude Code) y `.vscode/mcp.json` (Copilot). En Claude Code reinicia la sesión y apruébalo en `/mcp` (`playwright-test`); en VS Code acepta iniciar el servidor. Requiere el `npm install` de `web/`.

## 3. Credenciales (Jira Cloud / Xray Cloud)
Copia `ai-testing-framework/.env.example` como `ai-testing-framework/.env` y completa (nunca lo subas ni lo pegues en un chat):
- **Jira Cloud**: `JIRA_BASE_URL=https://<sitio>.atlassian.net`, `JIRA_AUTH=basic`, `JIRA_EMAIL`, `JIRA_API_TOKEN` (token en <https://id.atlassian.com/manage-profile/security/api-tokens>).
- **Plan de Pruebas**: `JIRA_PROJECT`, tipos de issue, estados y el campo `Resultado` con los nombres **exactos** de tu Jira.
- **Xray Cloud** (en pausa): `XRAY_CLIENT_ID`, `XRAY_CLIENT_SECRET` (Jira → Apps → Xray → Settings → API Keys).

Probar la conexión y la configuración (solo lectura; no imprime token, email ni URL):
```
node ai-testing-framework/aiqe.mjs verificar_jira              # autenticación, proyecto, tipos, estados y campo Resultado
node ai-testing-framework/aiqe.mjs fetch_hu <CLAVE>            # → ai-testing-framework/backlog/<CLAVE>.md
```

## 4. Flujo de trabajo
```
Jira «Parabank: HU-XX · …» ──fetch_hu HU-XX──► backlog/HU-XX.md   (única fuente: APQ-11, APQ-299, APQ-300, APQ-301)
        │
        ▼  skill orquestar-qa (o cada skill por separado)
analizar-hu → redactar-spec → spec-reviewer 👤 → estrategia-qa → qa-reviewer 👤 → disenar-casos → qa-reviewer
→ refinar-casos 👤 → estrategia-automatizacion 👤 → automatizar-casos (web/API/móvil) · performance-k6 → qa-healer
→ integrar-automatizacion + automation-integrator (revisa el PR; rama qa/automation, nunca main) → publicar-testplan (Jira) · publicar-xray (en pausa)
```
👤 = aprobación humana: `node ai-testing-framework/aiqe.mjs history approve <ID> <spec|qa-plan|test-cases> --by "Nombre"`. Una aprobación **caduca** si cambia la HU o el artefacto aprobado.

Cómo pedirlo:
- **Claude Code** (abierto en la raíz): *"Importa las HU"*, *"Analiza la HU HU-04"*, *"Orquesta la HU HU-04"*, *"Automatiza los casos web de HU-04"*.
- **Copilot** (modo Agent): `/traer-hu`, `/mapa-jira`, `/analizar-hu`, `/generar-spec`, `/revisar-spec`, `/estrategia-qa`, `/revisar-qa`, `/disenar-casos`, `/refinar-casos`, `/automatizacion`, `/automatizar-web`, `/automatizar-api`, `/automatizar-movil`, `/performance`, `/autocorregir-scripts`, `/integrar-automatizacion`, `/publicar-testplan`, `/publicar-xray`, `/flujo-completo`.

Herramientas (todas con `node ai-testing-framework/aiqe.mjs <herramienta>`):
```
jira_hu listar | clave HU-04             mapa HU-XX ↔ clave de Jira por el título (solo lectura)
history lookup|save|ask|answer|questions|gate|approve|approvals|list
techniques bva|ep-table|states|pairwise  cálculo exacto de técnicas (sin tokens)
testcases validate|markdown|catalog|publish   (publish = Xray, en pausa)
testplan catalog|publish|result|status   Plan de Pruebas en Jira (simulación; --apply con confirmación)
fetch_hu HU-04|APQ-301 · push_hu HU-04   Jira Cloud (el ID siempre es HU-XX; la clave se resuelve por el título)
verificar_jira                           conexión y configuración de Jira (solo lectura)
sync_agents                              regenera la configuración de los agentes
test                                     pruebas de las tools
```

## 5. Trazabilidad
| Elemento | Dónde | Enlace con el siguiente |
|---|---|---|
| HU (RN, CA, P) | Jira «Parabank: HU-XX · …» → `backlog/HU-XX.md` | ID HU-XX; clave de Jira en `**Fuente:**` (`jira_hu listar`) |
| Análisis, preguntas, aprobaciones | `history/<ID>/` | hash de la HU y de cada artefacto |
| Spec, estrategia | `specs/<ID>/` | `REQ-n` |
| Casos | `testcases/<ID>/cases.json` | `TC-HUxx-CAyy-nn` + `req` |
| Automatización | `web/tests/features/<flujo>/`, `movil/src/test/resources/features/<flujo>/` | tags `@HU-xx @TC-… @<flujo>`; mapa en `web/flujos.md` |
| Performance | `performance/` (escenario por flujo) | tags k6 `{flujo, hu}` → umbrales por HU en Allure |
| Resultados | Allure (`reportes/`; `npm run ver` servido o `npm run generar:archivo` para un HTML único compartible: capturas por acción, video, umbrales y dashboard de k6), `cucumber.json` → campo Resultado en Jira | tags `@TC-…` |

`backlog/`, `history/`, `specs/` y `testcases/` **se versionan** (datos sintéticos = evidencia del proyecto).

## 6. Personalizar
| Quiero cambiar… | Edito | Luego |
|---|---|---|
| Cómo trabaja una etapa | `skills/<etapa>/SKILL.md` (`## Procedimiento`, `## Reglas`) | `sync_agents` |
| Un revisor o el healer | `agents/<nombre>.md` | `sync_agents` |
| Criterios de HU / estándares QA | `context/hu-quality-criteria.md`, `context/qa-standards.md` | — |
| Dominio, flujos, glosario | `context/product.md` | `sync_agents` |
| Reglas de automatización | `context/automation.md`, `context/automation-movil.md`, skills `automation-*` | `sync_agents` |
| Performance (especificación, umbrales, perfiles) | `context/performance.md` y skill `performance-k6` (generan `performance/config/`, `lib/`, `escenarios/`) | `sync_agents` |
| Formato de salidas | `templates/` | — |
| Etapas, compuertas, caducidad | `tools/history.py` (`STAGES`, `gate`, `approve`) y `context/workflow.md` | `sync_agents` |
| Prompts de Copilot, guía generada, servidores MCP | `PROMPTS`, `GUIDE`, `MCP_SERVERS` en `tools/sync_agents.py` | `sync_agents` |

Cuidados: las líneas `**Veredicto:** APPROVED|CHANGES_REQUESTED` de los revisores las lee `history approve` (no cambies ese texto); si renombras archivos de salida, actualiza `tools/history.py` y `tools/testcases.py`.

## 7. Solución de problemas
| Síntoma | Solución |
|---|---|
| `No se encontró Python ≥ 3.9` | Instala Python 3 y reabre la terminal |
| `Faltan variables en .env` | Completa `ai-testing-framework/.env` (ver `.env.example`) |
| `HTTP 401` / `403` / `404` en Jira | Token o email incorrecto / sin permisos / clave inexistente |
| `Falta la variable de entorno "BASE_URL"` | Crea `web/.env.dev` o `web/.env.qa`, o usa `--env qa` |
| El MCP de Playwright no aparece | `npm install` en `web/`, `sync_agents`, reinicia Claude Code y aprueba en `/mcp` |
| `bddgen`: paso faltante o duplicado | Revisa `web/tests/steps/`; nunca edites `.features-gen/` |
| Copilot no muestra prompts | `sync_agents` y recarga VS Code (modo Agent) |
| `npm warn EBADENGINE` con Appium | Actualiza Node a la última 24 LTS |
| Allure: no cargan videos ni capturas | Se abrió `allure-report/index.html` con doble clic (el navegador bloquea las lecturas desde `file://`). Usa `npm run abrir` (servido) o genera el archivo único con `npm run generar:archivo` (se abre con doble clic) |
| `verificar_jira`: «JIRA_STATUS_INACTIVO no existe» | En el Jira del equipo el estado equivalente es «En Espera»: `JIRA_STATUS_INACTIVO=En Espera` |
| `verificar_jira`: `Faltan variables … JIRA_BASE_URL` | Completa `JIRA_BASE_URL` (y `JIRA_PROJECT`) en `ai-testing-framework/.env` |
| Performance: «no está permitido en el ambiente qa» | Correcto: el sitio público solo admite smoke; usa la réplica |
| Performance: no se genera `dashboard.html` | La ejecución fue muy corta (< ~30 s) |

## 8. Seguridad
- No se versionan: `ai-testing-framework/.env`, `web/.env.*`, `movil/movil.properties`, `performance/.env`, apps móviles, `node_modules/`, resultados y reportes.
- Performance: nunca carga contra el sitio público (solo smoke, sin registro); el framework lo bloquea.
- Los agentes nunca leen, imprimen ni editan esos archivos; si falta una variable, la piden por nombre.
- Solo datos sintéticos. Si un token se expone, revócalo y crea otro.
