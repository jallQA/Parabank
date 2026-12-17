import { test as base, createBdd } from 'playwright-bdd';
import { InicioPage } from '../pages/inicio.page';

// Registra aquí, por secciones, cada Page Object, flujo y cliente de API nuevo (camelCase).
type MisFixtures = {
  // ---------- Pages ----------
  inicioPage: InicioPage;
  // ---------- Flows ----------
  // ---------- API clients ----------
  // ---------- Soporte ----------
  // (la evidencia para Allure vive en support/evidencia.ts y support/evidence.hooks.ts)
};

export const test = base.extend<MisFixtures>({
  // ---------- Pages ----------
  inicioPage: async ({ page }, use) => { await use(new InicioPage(page)); },
  // ---------- Flows ----------
  // autenticacionFlow: async ({ page }, use) => { await use(new AutenticacionFlow(page)); },
  // ---------- API clients ----------
  // cuentasClient: async ({ request }, use) => { await use(new CuentasClient(request, environment.apiBaseUrl)); },
});

export const { Given, When, Then } = createBdd(test);
