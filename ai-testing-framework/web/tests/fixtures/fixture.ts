import { test as base, createBdd } from 'playwright-bdd';
import { InicioPage } from '../pages/inicio.page';
import { RegistroPage } from '../pages/registro.page';
import { PanelLateralPage } from '../pages/common/panel-lateral.page';
import { ErrorPage } from '../pages/common/error.page';
import { ResumenCuentasPage } from '../pages/resumen-cuentas.page';
import { ActividadCuentaPage } from '../pages/actividad-cuenta.page';
import { RegistroFlow } from '../flows/registro.flow';
import { ClientesClient } from '../api/clients/clientes.client';
import { ContextoPrueba } from '../support/contexto';
import { environment } from '../support/environment';

// Registra aquí, por secciones, cada Page Object, flujo y cliente de API nuevo (camelCase).
type MisFixtures = {
  // ---------- Pages ----------
  inicioPage: InicioPage;
  registroPage: RegistroPage;
  panelLateralPage: PanelLateralPage;
  errorPage: ErrorPage;
  resumenCuentasPage: ResumenCuentasPage;
  actividadCuentaPage: ActividadCuentaPage;
  // ---------- Flows ----------
  registroFlow: RegistroFlow;
  // ---------- API clients ----------
  clientesClient: ClientesClient;
  // ---------- Soporte ----------
  // (la evidencia para Allure vive en support/evidencia.ts y support/evidence.hooks.ts)
  contexto: ContextoPrueba;
  /** Mensajes de diálogos del navegador (alert/confirm/prompt) abiertos durante el escenario (REQ-13). */
  dialogos: string[];
};

export const test = base.extend<MisFixtures>({
  // ---------- Pages ----------
  inicioPage: async ({ page }, use) => { await use(new InicioPage(page)); },
  // registroPage depende de `dialogos` para vigilar los diálogos desde la primera acción en la página.
  registroPage: async ({ page, dialogos }, use) => { void dialogos; await use(new RegistroPage(page)); },
  panelLateralPage: async ({ page }, use) => { await use(new PanelLateralPage(page)); },
  errorPage: async ({ page }, use) => { await use(new ErrorPage(page)); },
  resumenCuentasPage: async ({ page }, use) => { await use(new ResumenCuentasPage(page)); },
  actividadCuentaPage: async ({ page }, use) => { await use(new ActividadCuentaPage(page)); },
  // ---------- Flows ----------
  registroFlow: async ({ page, dialogos }, use) => { void dialogos; await use(new RegistroFlow(page)); },
  // ---------- API clients ----------
  clientesClient: async ({ request }, use) => {
    await use(new ClientesClient(request, environment.apiBaseUrl, environment.internalApiKey));
  },
  // ---------- Soporte ----------
  contexto: async ({}, use, testInfo) => { await use(new ContextoPrueba(testInfo.workerIndex)); },
  dialogos: async ({ page }, use) => {
    const mensajes: string[] = [];
    page.on('dialog', (dialogo) => {
      mensajes.push(`${dialogo.type()}: ${dialogo.message()}`);
      dialogo.dismiss().catch(() => undefined);
    });
    await use(mensajes);
  },
});

export const { Given, When, Then } = createBdd(test);
