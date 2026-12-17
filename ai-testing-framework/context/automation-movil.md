---
load: manual
---

# Framework de automatización móvil (esqueleto)

Estado: **esqueleto sin app**. La estructura compila y se ejecuta (`mvn test` → 0 escenarios), pero aún no existe la app de ParaBank (`.apk`/`.app`). Los casos móviles quedan "pendiente app móvil" hasta tenerla.

- **Ruta**: `ai-testing-framework/movil/` (Java + Maven). Comandos dentro de esa carpeta, o desde la raíz con `mvn -f ai-testing-framework/movil/pom.xml …`.
- **Stack y versiones** (verificadas el 17/12/2026):
  | Pieza | Versión | Por qué |
  |---|---|---|
  | Appium `java-client` | 11.1.0 | Última estable (12.0.0 es beta); usa Selenium 4.50–5.0 |
  | `selenium-support` | 4.55.0 | Esperas explícitas (`WebDriverWait`); java-client 11 ya no lo trae |
  | Cucumber-JVM (`cucumber-java`, `cucumber-testng`) | 7.34.9 | **Última línea con integración TestNG no deprecada**: en Cucumber 8.x `AbstractTestNGCucumberTests` y `@CucumberOptions` están marcados para eliminación (recomienda JUnit Platform, sin TestNG) |
  | TestNG | 7.12.0 | Última |
  | Allure (`allure-cucumber7-jvm`) | 3.2.0 | Adaptador de Cucumber 7; no se agrega `allure-testng` (duplicaría resultados) |
  | `maven-surefire-plugin` | 3.5.6 | Última que ejecuta suites `testng.xml` (3.6+ corre TestNG sobre JUnit Platform sin suites) |
  | JDK | 17+ | Mínimo del stack (bytecode 61) |
  | Servidor Appium | 4.1.0 (npm `appium`) | Requiere Node ^24.15 · drivers `uiautomator2` 10.x (Android) y `xcuitest` 13.x (iOS, solo macOS + Xcode) |
- **Estructura**:
  | Capa | Carpeta (en `src/test/`) | Equivalente web |
  |---|---|---|
  | Características | `resources/features/<flujo>/*.feature` (`@<flujo> @movil`) | `tests/features/` |
  | Steps | `java/pe/parabank/movil/steps/<Flujo>Steps.java` | `tests/steps/` |
  | Flows | `java/pe/parabank/movil/flows/` (extienden `BaseFlow`) | `tests/flows/` |
  | Screens | `java/pe/parabank/movil/screens/<Pantalla>Screen.java` (extienden `BaseScreen`) | `tests/pages/` |
  | Driver | `java/pe/parabank/movil/drivers/DriverFactory.java` (Android/iOS por `PLATFORM`) | fixture `page` |
  | Hooks | `java/pe/parabank/movil/hooks/Hooks.java` (driver por escenario `@movil`, captura por paso) | `support/evidence.hooks.ts` |
  | Runner | `java/pe/parabank/movil/runners/CucumberTestNgRunner.java` + `testng.xml` | `playwright.config.ts` |
  | Config | `support/Config.java` ← variable de entorno > `-D` > `movil.properties` (plantilla `movil.properties.example`) | `.env.dev` |
- **Ejecución**: `mvn test` (excluye `@pendiente`), `mvn test -Dcucumber.filter.tags="@HU-04 and @movil"`, `mvn -q test-compile` (solo verificar). Resultados Allure en `ai-testing-framework/reportes/allure-results/movil/`; JSON de Cucumber en `target/cucumber.json`.
- **Evidencia en Allure** (igual que web): `support/Evidencia.java` convierte cada acción de `BaseScreen` (`tocar`, `escribir`) en sub-paso con captura; `Hooks` adjunta la captura final de cada paso y el **video** del escenario (grabación de Appium: `adb screenrecord` en Android, máx. 30 min; en iOS requiere `ffmpeg` en el Mac). Variables `EVIDENCIA` y `VIDEO` en `movil.properties` o entorno. API de adjuntos de Allure Java 3.x: `Allure.attachment(...)` (ya no existe `addAttachment`).
- **Localizadores**: accessibility id (`AppiumBy.accessibilityId`) e id de recurso; XPath solo si no hay alternativa. Mismas reglas que web: nada de esperas fijas (`Thread.sleep`).
- **Apps**: en `ai-testing-framework/movil/apps/` (no se versionan). Ruta en `APP_PATH`.
- **MCP (futuro)**: `appium-mcp` 3.1.0 (requiere Node ≥ 24.22.1). Se agrega en `MCP_SERVERS` de `ai-testing-framework/tools/sync_agents.py` y se regenera `.mcp.json`.
- **Nunca** leas, imprimas ni edites `movil.properties` ni `.env*`: si falta una variable, pídesela al QA indicando el nombre.
