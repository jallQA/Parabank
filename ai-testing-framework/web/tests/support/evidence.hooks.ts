import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixture';
import { capturar, modoEvidencia } from './evidencia';

const { AfterStep } = createBdd(test);

// Escenarios web: captura (pantalla completa) al final de cada paso Gherkin, salvo en modo "fallos".
// Las capturas por acción las agrega BasePage. Los @api adjuntan request/response en sus steps (sin navegador).
AfterStep({ tags: 'not @api' }, async ({ page, $step }) => {
    if (modoEvidencia === 'fallos') return;
    await capturar(page, `Estado final · ${$step.title}`, true);
});
