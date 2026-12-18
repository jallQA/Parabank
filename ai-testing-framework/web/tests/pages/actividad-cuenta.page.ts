import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** "Account Details" / "Account Activity" (/activity.htm?id=…, replica-web/web/views/activity.ejs). */
export class ActividadCuentaPage extends BasePage {
  constructor(page: Page) { super(page); }

  // ---------- Localizadores ----------
  private tipoCuenta() { return this.page.locator('#accountType'); }
  private sinMovimientos() { return this.page.locator('#noTransactions'); }

  // ---------- Validaciones ----------
  async validarTipo(tipo: string) {
    await expect(this.page).toHaveURL(/\/activity\.htm/);
    await expect(this.tipoCuenta()).toHaveText(tipo);
  }

  async validarSinMovimientos(texto: string) {
    await expect(this.sinMovimientos()).toBeVisible();
    await expect(this.sinMovimientos()).toHaveText(texto);
  }
}
