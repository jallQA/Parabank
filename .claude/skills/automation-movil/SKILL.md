---
name: automation-movil
description: Automatiza casos de prueba de la app móvil (Android .apk / iOS .app) con Appium + Cucumber + TestNG en ai-testing-framework/movil, con Screen Objects por pantalla y flujos compartidos con web. Úsala cuando automation.md marca un caso con nivel UI móvil. Hoy el framework móvil es un esqueleto sin app.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Automatización móvil (Appium + Cucumber + TestNG)

Lee `ai-testing-framework/context/automation-movil.md` (estado, versiones y estructura) y las convenciones comunes de `ai-testing-framework/context/automation.md`. Insumos: `ai-testing-framework/testcases/<ID>/cases.json`, `ai-testing-framework/testcases/<ID>/automation.md` (solo casos `Automatizar` con nivel UI móvil), `ai-testing-framework/specs/<ID>/screens.md` si existe.

## Antes de empezar
- **¿Hay app?** Pregunta al QA si existe la `.apk`/`.app` en `ai-testing-framework/movil/apps/` y un servidor Appium con el driver de la plataforma. Si no: **detente**, deja los casos como "pendiente app móvil" en `automation-impl.md` y no escribas steps que no puedan ejecutarse. Puedes, si el QA lo pide, redactar solo la característica con `@pendiente`.
- iOS solo se ejecuta en macOS con Xcode; Android en Windows, Mac o Linux.

## Pasos (con app disponible)
1. **Identifica el flujo** (mismos nombres que web: `registro`, `autenticacion`, `cuentas`, `transferencias`) y revisa lo existente en `src/test/java/pe/parabank/movil/` y `src/test/resources/features/`. Reutiliza steps con el mismo texto (Cucumber falla si un paso está definido dos veces).
2. **Screen Object** `screens/<Pantalla>Screen.java` que extiende `BaseScreen`: secciones `// Localizadores` (privados, `By`/`AppiumBy`), `// Acciones`, `// Validaciones`. Las acciones usan **solo** `tocar(loc, "descripción")` y `escribir(loc, texto, "descripción"[, sensible])` de `BaseScreen`, para que cada una quede en Allure con su captura (el video del escenario lo graban los hooks). Localizadores por accessibility id o id de recurso, obtenidos inspeccionando la app (Appium Inspector o, cuando se habilite, `appium-mcp`). No inventes localizadores: si no puedes inspeccionar, marca `// TODO: confirmar localizador`.
3. **Flow** `flows/<Flujo>Flow.java` (si el caso recorre varias pantallas): acciones de negocio sin localizadores.
4. **Característica** `src/test/resources/features/<flujo>/<funcionalidad>.feature` en español (`# language: es`), con `@<flujo> @movil` en la línea de `Característica` y `@<HU> @TC-…` + `@smoke`/`@regresion` en cada escenario. Data sintética desde `cases.json`.
5. **Steps** `steps/<Flujo>Steps.java` (anotaciones `io.cucumber.java.es.Dado/Cuando/Entonces`): solo orquestan flows/screens.
6. **Verifica** en `ai-testing-framework/movil/`: `mvn -q test-compile`. Ejecuta `mvn test -Dcucumber.filter.tags="@<HU> and @movil"` **solo si el QA lo autoriza** (requiere dispositivo/emulador y Appium en marcha).
7. **Actualiza** `ai-testing-framework/web/flujos.md` (columna móvil) y `ai-testing-framework/testcases/<ID>/automation-impl.md`.

## Reglas
- No agregues `allure-testng` (duplicaría resultados) ni cambies versiones del `pom.xml` sin pedido del QA.
- Nada de `Thread.sleep`: usa las esperas de `BaseScreen`.
- Nunca leas, imprimas ni edites `movil.properties` ni `.env*`; si falta una variable (`APP_PATH`, `PLATFORM`, `DEVICE_NAME`, `APPIUM_URL`), pídesela al QA.
