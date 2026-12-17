---
applyTo: "ai-testing-framework/**"
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Stack y convenciones

- Idioma de artefactos: **español**. Gherkin en español (`# language: es`: `Característica`, `Escenario`, `Dado/Cuando/Entonces`), como los CA de las HU en Jira. Textos de ParaBank en inglés, tal cual en pantalla.
- Formato: Markdown para todo artefacto; JSON solo para estado (`history/*/meta.json`) y casos (`cases.json`).
- Ejecución: **desde la raíz del repositorio**, en Windows, Mac o Linux. Tools Python con `node ai-testing-framework/aiqe.mjs <herramienta>` (busca `python3`, `python` o `py -3`).
- Requisitos: Python ≥ 3.9 (tools: solo librería estándar), Node ≥ 22.18 (web y reporte; Appium 4 y appium-mcp piden Node 24 LTS reciente), JDK 17+ y Maven 3.9+ (móvil).
- Automatización: web/API con Playwright 1.66 + playwright-bdd 9 + TypeScript 7 (`ai-testing-framework/web/`); móvil con Appium java-client 11 + Cucumber-JVM 7.34 + TestNG 7.12 (`ai-testing-framework/movil/`, esqueleto); performance con k6 v2.4+ en TypeScript (`ai-testing-framework/performance/`, solo carga contra la réplica local); reporte Allure Report 3 (`ai-testing-framework/reportes/`) con captura por acción y video.
- Criterios de aceptación: Gherkin. Requisitos de la spec: notación **EARS**.
- Red: solo para Jira Cloud / Xray Cloud (`fetch_hu`, `push_hu`, `testplan`, `testcases publish`) y para los ambientes de ParaBank al ejecutar pruebas autorizadas.
- Credenciales: `ai-testing-framework/.env` (nunca versionado, nunca impreso ni pegado en chats). Plantilla en `ai-testing-framework/.env.example`. Las del framework web (`web/.env.*`) y móvil (`movil/movil.properties`) tampoco se versionan.
- IDs: el nombre de archivo de la HU (sin extensión) es el ID y siempre es **HU-XX** (`ai-testing-framework/backlog/HU-04.md` → `HU-04`). En Jira (proyecto APQ) el título sigue la convención «Parabank: HU-XX · Texto» y la clave (APQ-301) se resuelve con `jira_hu` (HU-01 = APQ-11, HU-02 = APQ-299, HU-03 = APQ-300, HU-04 = APQ-301). Casos: `TC-HUxx-CAyy-nn`.
- Datos: solo sintéticos o anonimizados.
