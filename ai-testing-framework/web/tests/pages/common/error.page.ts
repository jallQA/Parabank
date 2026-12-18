import { expect, Page } from '@playwright/test';
import { BasePage } from '../base.page';

/**
 * Página de error de ParaBank (replica-web/web/views/error.ejs; igual en el sitio público):
 * en el panel derecho, <h1 class="title">Error!</h1> y <p class="error">mensaje</p>.
 * La muestra, por ejemplo, un login rechazado desde "Customer Login". La reutilizará el flujo `autenticacion` (HU-02).
 */
export class ErrorPage extends BasePage {
  constructor(page: Page) { super(page); }

  // ---------- Localizadores ----------
  private panel() { return this.page.locator('#rightPanel'); }
  private titulo() { return this.panel().getByRole('heading', { name: 'Error!' }); }
  // El mensaje no tiene rol ni etiqueta propia: se ubica por la clase "error" que le da ParaBank.
  private mensaje() { return this.panel().locator('p.error'); }

  // ---------- Validaciones ----------
  /** Título "Error!" y el mensaje literal, p. ej. "The username and password could not be verified." */
  async validarError(texto: string) {
    await expect(this.titulo()).toBeVisible();
    await expect(this.mensaje()).toHaveText(texto);
  }
}
