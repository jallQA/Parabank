import path from 'path';
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';
import { environment } from './tests/support/environment';

// Filtro de tags: lo fija scripts/run.mjs (TAGS) para que bddgen genere solo esos escenarios.
const testDir = defineBddConfig({
  features: 'tests/features/**/*.feature',
  steps: ['tests/steps/**/*.ts', 'tests/fixtures/**/*.ts', 'tests/support/**/*.ts'],
  tags: process.env.TAGS || undefined,
});

// Resultados de Allure: carpeta común con móvil (ver ai-testing-framework/reportes/).
const allureResults = path.resolve(__dirname, '../reportes/allure-results/web');

type ModoVideo = 'on' | 'off' | 'retain-on-failure' | 'on-first-retry';
const MODOS_VIDEO: ModoVideo[] = ['on', 'off', 'retain-on-failure', 'on-first-retry'];
const modoVideo: ModoVideo = MODOS_VIDEO.includes(process.env.VIDEO as ModoVideo) ? (process.env.VIDEO as ModoVideo) : 'on';

export default defineConfig({
  testDir,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', {
      resultsDir: allureResults,
      // Solo pasos de negocio (Gherkin y acciones con su captura); oculta los internos de Playwright
      // (fixtures, "Navigate", "Screenshot"…). ALLURE_DETALLE=1 para verlos al depurar.
      detail: process.env.ALLURE_DETALLE === '1',
      environmentInfo: {
        canal: 'web',
        ambiente: environment.nombre,
        baseUrl: environment.baseUrl || '(sin configurar)',
        evidencia: process.env.EVIDENCIA || 'acciones',
        video: modoVideo,
        os: process.platform,
        node: process.version,
      },
    }],
    // JSON de Cucumber: insumo para registrar resultados en Jira (testplan.py result) o, si se retoma, en Xray.
    cucumberReporter('json', { outputFile: 'reports/cucumber.json', skipAttachments: true }),
  ],

  use: {
    baseURL: environment.baseUrl || undefined,
    // Para ver el navegador: npm test -- --headed
    headless: true,
    trace: 'on-first-retry',
    // Capturas: por acción y por paso las agrega el framework (EVIDENCIA, ver tests/support/evidencia.ts);
    // esta es la captura automática al fallar.
    screenshot: 'only-on-failure',
    // Video adjunto al reporte Allure. VIDEO = on (por defecto) | retain-on-failure | on-first-retry | off
    video: { mode: modoVideo, size: { width: 1280, height: 720 } },
    viewport: { width: 1280, height: 720 },
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // Habilitar si el plan de pruebas pide más navegadores:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
