# Automatización móvil (ParaBank) · esqueleto

Appium (java-client 11.1.0) + Cucumber-JVM 7.34.9 + TestNG 7.12.0 en Java 17+/Maven, reporte Allure (`allure-cucumber7-jvm` 3.2.0). **Aún no hay app**: la estructura compila y ejecuta (0 escenarios); el escenario de ejemplo lleva `@pendiente`. Detalle, versiones y por qué: `../context/automation-movil.md`.

## Estructura
```
pom.xml · testng.xml                      Dependencias y suite TestNG
movil.properties.example                  Plantilla de configuración (copiar a movil.properties, no se versiona)
apps/                                     .apk / .app locales (no se versionan)
src/test/java/pe/parabank/movil/
  runners/CucumberTestNgRunner.java       Cucumber sobre TestNG
  drivers/DriverFactory.java              Android (UiAutomator2) / iOS (XCUITest) según PLATFORM
  hooks/Hooks.java                        Driver por escenario @movil y captura por paso
  screens/BaseScreen.java                 Screen Objects (equivalente a pages/ en web)
  flows/BaseFlow.java                     Acciones de negocio (mismos flujos que web)
  steps/                                  Steps por flujo
  support/Config.java                     Variables: entorno > -D > movil.properties
src/test/resources/features/<flujo>/      Características Gherkin (español)
```

## Uso
```
mvn -q test-compile                                   # verificar que compila
mvn test                                              # todo excepto @pendiente
mvn test -Dcucumber.filter.tags="@HU-04 and @movil"   # una HU
```
Para ejecutar de verdad (cuando exista la app): servidor Appium 4 (`npm i -g appium` con Node ≥ 24.15; `appium driver install uiautomator2` o `xcuitest`), emulador/dispositivo y `movil.properties` con `APP_PATH`, `PLATFORM`, `DEVICE_NAME`. iOS solo en macOS con Xcode.

Evidencia (igual que web): captura por acción (`tocar`, `escribir` de `BaseScreen`) y por paso, y video del escenario (`EVIDENCIA`, `VIDEO` en `movil.properties`). Sin app aún no se ha ejecutado: solo está verificado que compila.

Reporte: los resultados van a `../reportes/allure-results/movil/`; `npm --prefix ../reportes run ver` genera y abre el reporte unificado.
