# Performance (ParaBank) · k6

Pruebas de performance de los flujos críticos con **k6 v2.4.0+** (TypeScript nativo). Reporte: **dashboard web de k6** (HTML por ejecución) y **Allure** (cada umbral es una prueba aprobada o fallida, junto a web y móvil).

**Estado (17/12/2026): solo infraestructura.** Los escenarios (`config/`, `lib/`, `escenarios/`) los genera la skill `performance-k6` cuando las HU estén refinadas en Jira, siguiendo la especificación de `../context/performance.md` (validada ese día con un smoke en verde contra una réplica aislada).

> Carga, estrés, picos y resistencia **solo contra la réplica local** (`replica-web/`, nivel de UI 0). El sitio público de Parasoft es compartido: ahí solo `smoke` y sin registro de clientes (el framework lo bloquea).

## Estructura
```
scripts/run.mjs          ejecución (Windows/Mac/Linux) → dashboard HTML + resultados de Allure
scripts/verificar.mjs    valida escenarios × perfiles y protecciones sin generar carga (sin escenarios: no hay nada que verificar)
package.json · tsconfig.json · .env.example
config/ · lib/ · escenarios/   (se generan con la skill performance-k6)
resultados/              una carpeta por ejecución: dashboard.html, resumen.txt, resumen.json (no se versiona)
```

## Requisitos
- **k6 v2.4.0 o superior** en el PATH (Windows: `winget install k6 --source winget` o `choco install k6`; Mac: `brew install k6`), o su ruta en `K6_BIN` (ver `.env.example`).
- Node ≥ 20 y, para autocompletado en el editor, `npm install` (instala `@types/k6` y TypeScript).
- Réplica levantada (`cd replica-web && npm run dev`) con el nivel de UI en 0. El `setup` de los escenarios restaura la BD de la réplica.

## Uso (cuando existan los escenarios; dentro de esta carpeta o con `npm --prefix ai-testing-framework/performance run …`)
```
npm run verificar                                    tipos + k6 inspect de todo, sin carga
npm run smoke                                        recorrido mixto, 1 usuario 30 s (línea base)
npm run carga | estres | picos | resistencia         recorrido mixto con ese perfil (solo réplica)
npm run escenario -- transferencias --perfil carga   un escenario concreto
npm run smoke -- --ambiente qa                       smoke contra el sitio público (sin registro)
npm run smoke -- --en-vivo                           dashboard en vivo en http://localhost:5665
npm run reporte                                      Allure unificado (web + móvil + performance)
```
Código de salida: 0 = umbrales cumplidos · 99 = algún umbral no se cumplió · 2 = sin escenarios o parámetros inválidos.

## Línea base de referencia (no es un objetivo)
17/12/2026, smoke en una réplica local aislada (1 usuario, 30 s, 49 peticiones, scripts de la especificación): p(95) sesión 70,6 ms · cuentas 12,9 ms · transferencias 21,1 ms · registro 64,1 ms · p(99) global 102,5 ms · 0 % errores. Umbrales y perfiles propuestos: SUPUESTO a validar (ver `../context/performance.md`).
