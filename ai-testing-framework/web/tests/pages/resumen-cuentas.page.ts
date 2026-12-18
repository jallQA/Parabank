import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * "Accounts Overview" (/overview.htm, replica-web/web/views/overview.ejs). La tabla #accountTable se llena
 * por AJAX: una fila por cuenta (con enlace al detalle) y una fila "Total". Reutilizable por HU-03/HU-04.
 */
export class ResumenCuentasPage extends BasePage {
  constructor(page: Page) { super(page); }

  // ---------- Localizadores ----------
  private titulo() { return this.page.getByRole('heading', { name: 'Accounts Overview' }); }
  private filas() { return this.page.locator('#accountTable tbody tr'); }
  private filasCuenta() { return this.filas().filter({ has: this.page.locator('a') }); }
  private filaTotal() { return this.filas().filter({ hasText: 'Total' }); }

  // ---------- Acciones ----------
  async abrirPrimeraCuenta() {
    await this.clic(this.filasCuenta().first().getByRole('link'), 'el número de la cuenta listada');
  }

  // ---------- Validaciones ----------
  async validarVisible() {
    await expect(this.page).toHaveURL(/\/overview\.htm/);
    await expect(this.titulo()).toBeVisible();
  }

  async validarUnicaCuenta(balance: string, disponible: string, total: string) {
    await this.validarVisible();
    await expect(this.filasCuenta()).toHaveCount(1);
    const celdas = this.filasCuenta().first().locator('td');
    await expect(celdas.nth(1)).toHaveText(balance);
    await expect(celdas.nth(2)).toHaveText(disponible);
    await expect(this.filaTotal().locator('td').nth(1)).toHaveText(total);
  }
}
