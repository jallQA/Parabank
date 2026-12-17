import { Page, test } from '@playwright/test';

/**
 * Evidencia para Allure (variable de entorno EVIDENCIA):
 *  - acciones (por defecto): captura tras cada acción (navegar, clic, escribir, seleccionar…) como sub-paso
 *                            del paso Gherkin, y otra al final de cada paso.
 *  - pasos:                  solo una captura al final de cada paso Gherkin.
 *  - fallos:                 solo la captura automática de Playwright cuando la prueba falla.
 * El video se controla aparte con VIDEO (ver playwright.config.ts).
 */
export type ModoEvidencia = 'acciones' | 'pasos' | 'fallos';

const MODOS: ModoEvidencia[] = ['acciones', 'pasos', 'fallos'];
export const modoEvidencia: ModoEvidencia = MODOS.includes(process.env.EVIDENCIA as ModoEvidencia)
    ? (process.env.EVIDENCIA as ModoEvidencia)
    : 'acciones';

/** Adjunta una captura de la página a la prueba (o al paso en curso). Nunca hace fallar la prueba. */
export async function capturar(page: Page, titulo: string, pantallaCompleta = false) {
    try {
        const png = await page.screenshot({ fullPage: pantallaCompleta });
        await test.info().attach(titulo, { body: png, contentType: 'image/png' });
    } catch (error) {
        await test.info().attach(`${titulo} (sin captura)`, {
            body: `No se pudo capturar la evidencia: ${(error as Error).message}`,
            contentType: 'text/plain',
        });
    }
}

/**
 * Ejecuta una acción de negocio como sub-paso de Allure y, en modo "acciones", adjunta la captura
 * del estado resultante. La descripción no debe incluir datos sensibles (contraseñas).
 */
export async function accion<T>(page: Page, descripcion: string, fn: () => Promise<T>): Promise<T> {
    return test.step(descripcion, async () => {
        const resultado = await fn();
        if (modoEvidencia === 'acciones') await capturar(page, descripcion);
        return resultado;
    });
}
