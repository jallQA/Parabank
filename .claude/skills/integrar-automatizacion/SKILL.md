---
name: integrar-automatizacion
description: Revisa el PR de la automatización (scripts Playwright) e integra en la rama de integración (nunca en main) siguiendo el estándar de ramas; la promoción a PROD/main queda a aprobación humana. Simulación por defecto. Úsala tras terminar y confirmar la automatización.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Integración de automatización (PR)

Revisa e integra la automatización **después** de que `automatizar-casos` (y el subagente `qa-healer` si hubo fallos) terminó y el QA la confirmó. No modifica el código de las pruebas: lo revisa, lo integra en una rama y prepara el PR.

Contexto: `ai-testing-framework/context/automation.md` (sección **Integración y ramas (git) — estándar de configuración**), `ai-testing-framework/testcases/<ID>/automation-impl.md`, `ai-testing-framework/testcases/<ID>/healing.md` si existe.

## Procedimiento
1. **Precondición**: la automatización está terminada y confirmada por el QA. Verifica que exista `ai-testing-framework/testcases/<ID>/automation-impl.md`, que las verificaciones (`tsc`, `bddgen`) y la ejecución autorizada hayan pasado y, si intervino `qa-healer`, que `healing.md` no tenga pendientes bloqueantes. Si hay **defectos abiertos** o casos "pendiente app real", dilo y pregunta al QA si se integra igual o se espera. No decidas tú.
2. **Repositorio**: las ramas y el PR son de **este** repositorio. Confirma con `git status` que el árbol está limpio salvo los cambios de `ai-testing-framework/web/` y/o `ai-testing-framework/movil/` de esta ronda. Nunca toques `.env*`, `movil.properties`, `node_modules`, `target/` ni apps.
3. **Revisa el PR (code review de la automatización)** antes de integrar. Delega la revisión en el **subagente `automation-integrator`** (contexto independiente; criterios C-1 a C-9 en `ai-testing-framework/agents/automation-integrator.md`) para que el autor de la automatización no se auto-apruebe. La revisión se hace contra el estándar: POM y organización **por flujo** (no por HU), reutilización antes de crear, tags correctos (`@<flujo>`, `@<HU>`, `@TC-…`, `@smoke`/`@regresion`), español, sin localizadores inventados, sin `waitForTimeout` ni `networkidle`, sin secretos ni rutas/datos personales, y verificaciones ejecutadas con su resultado real. Emite **APPROVED** o **CHANGES_REQUESTED** con la lista de hallazgos. Si es CHANGES_REQUESTED, **no integres**: devuelve a la skill `automatizar-casos` (código) o al subagente `qa-healer` (roturas).
4. **Plan de integración (simulación, por defecto)**: muestra al QA la rama de integración destino, la rama de trabajo `automation/<ID>`, los archivos a incluir (solo `ai-testing-framework/web/` y `ai-testing-framework/movil/`, nunca `.env*`/`movil.properties`/`node_modules`/`.features-gen/`/`target/`), el mensaje de commit y el PR propuesto (título y cuerpo). **No ejecutes git todavía.**
5. **Solo con confirmación explícita del QA en esta conversación** aplica el estándar de `ai-testing-framework/context/automation.md`:
   - Crea o usa la rama de integración (desde `main` si no existe). **Nunca** `main` como destino de trabajo.
   - Crea la rama de trabajo `automation/<ID>` desde la rama de integración.
   - Commitea los archivos de `ai-testing-framework/web/` y `ai-testing-framework/movil/` con Conventional Commits en español (`test(automation): <ID> …`), `push` y abre el PR con `gh pr create --base <rama-integración>`. Si no hay remoto o `gh` (hoy `gh` no está instalado: ver **Datos de configuración del repositorio** en `ai-testing-framework/context/automation.md`), deja la rama y el commit listos e indica la URL de comparación para abrir el PR.
6. **Nunca mergees ni integres en `main`.** El merge del PR a la rama de integración lo hace el QA, o el agente solo con confirmación explícita. La **promoción a `main`/PROD (pase a PROD) es decisión humana** y queda fuera del alcance hasta esa aprobación.
7. **Registra** `ai-testing-framework/testcases/<ID>/integration.md`: veredicto de la revisión y hallazgos, repositorio, rama de integración, rama de trabajo, número/URL del PR, casos (TC) y flujos incluidos, verificaciones ejecutadas con su resultado, y estado final **"en integración — pendiente aprobación del pase a PROD"**.

## Reglas
- **Nunca** integrar, commitear ni mergear en `main`: `main` es PROD y solo se promueve con aprobación humana explícita del pase a PROD.
- Simulación por defecto: crear ramas, commit, push, PR o merge solo con confirmación explícita del QA en la conversación.
- No modifiques el código de las pruebas ni `cases.json`/`automation.md`/la spec: si la revisión pide cambios, devuélvelo a `automatizar-casos`/`qa-healer`.
- Nunca leas, imprimas, commitees ni edites `.env*` ni secretos (ni de este repo ni del framework).
- Los commits y el cuerpo del PR terminan con las líneas de atribución configuradas para el repositorio.
