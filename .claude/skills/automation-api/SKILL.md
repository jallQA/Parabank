---
name: automation-api
description: Automatiza casos de prueba de API/servicio con Playwright (APIRequestContext) + playwright-bdd en el framework base, con clientes por recurso y validación de contrato contra api.yaml. Úsala cuando automation.md marca un caso con nivel API.
---
<!-- GENERADO por ai-testing-framework/tools/sync_agents.py - editar ai-testing-framework/skills/, ai-testing-framework/agents/ o ai-testing-framework/context/ y regenerar con: node ai-testing-framework/aiqe.mjs sync_agents -->

# Skill · Automatización de API (Playwright request + BDD)

Lee `ai-testing-framework/context/automation.md`. Insumos: `ai-testing-framework/testcases/<ID>/cases.json`, `ai-testing-framework/testcases/<ID>/automation.md` (solo casos `Automatizar` con nivel API), `ai-testing-framework/specs/<ID>/api.yaml` (rutas, métodos, campos, códigos de error).

## Pasos
1. **Capa API** (en `ai-testing-framework/web/` ya existen `tests/api/base.client.ts` y `apiBaseUrl` en `environment.ts`; no los dupliques). Referencia del patrón:
   - `tests/api/base.client.ts`:
     ```ts
     import { APIRequestContext, APIResponse } from '@playwright/test';
     export class BaseClient {
       constructor(protected readonly request: APIRequestContext, protected readonly baseUrl: string) {}
       protected get(path: string, opts = {}): Promise<APIResponse> { return this.request.get(`${this.baseUrl}${path}`, opts); }
       protected post(path: string, data: unknown, opts = {}): Promise<APIResponse> { return this.request.post(`${this.baseUrl}${path}`, { data, ...opts }); }
       // put/patch/delete con el mismo patrón
     }
     ```
   - `apiBaseUrl` ya es opcional en `tests/support/environment.ts`; si un escenario @api lo necesita y está vacío, pide al QA la variable `API_BASE_URL`. **No edites los `.env*`**: dile al QA qué variables debe agregar en `.env.dev` / `.env.qa`. ParaBank expone servicios REST bajo `/parabank/services/bank` (confírmalo con `browser_network_requests` y con `ai-testing-framework/specs/<ID>/api.yaml`; `replica-web/api/openapi.yaml` describe la réplica).
2. **Cliente por recurso** `tests/api/clients/<recurso>.client.ts` que extiende `BaseClient`, con un método por operación de `api.yaml` (`crearX`, `obtenerX`…) que devuelve el `APIResponse`. Tipos de request/response en `tests/api/types/<recurso>.types.ts`, tomados de los `schemas` de `api.yaml`.
3. **Fixture**: registra `<recurso>Client: async ({ request }, use) => use(new <Recurso>Client(request, environment.apiBaseUrl))`. Usa la fixture `request` (no `page`) para que no se abra navegador.
4. **Evidencia**: la captura de pantalla por paso ya excluye `@api` (`AfterStep({ tags: 'not @api' })`); en tus steps adjunta request/response con `$testInfo.attach` (JSON).
5. **Feature** `tests/features/<flujo>/<funcionalidad>.api.feature` y **steps** `tests/steps/<flujo>.api.steps.ts` (si existen, agrega/reutiliza), con `@<flujo> @api` en la línea `Feature` y `@<HU> @TC-…` + `@smoke`/`@regresion` en cada escenario. Actualiza `ai-testing-framework/web/flujos.md`. Guarda la respuesta en una variable del step file o en una fixture de contexto.
6. **Aserciones**: código HTTP exacto, campos y tipos del esquema, mensajes de error del contrato, y que no se expongan datos sensibles. Casos de límites/partición como `Scenario Outline` con `Examples` desde `data`.
7. **Verifica** (en `ai-testing-framework/web/`): `npm run verificar`. Ejecuta `npm run test:tags -- "@<HU> and @api"` solo si el QA lo autoriza.
