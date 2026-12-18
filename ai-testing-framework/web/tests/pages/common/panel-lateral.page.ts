import { expect, Page } from '@playwright/test';
import { BasePage } from '../base.page';

/**
 * Panel izquierdo común a todas las páginas (replica-web/web/views/partials/leftPanel.ejs):
 * sin sesión muestra "Customer Login" (+ enlace "Register"); con sesión, "Welcome …" y "Account Services".
 * Lo reutilizará el flujo `autenticacion` (HU-02).
 */
export class PanelLateralPage extends BasePage {
  constructor(page: Page) { super(page); }

  // ---------- Localizadores ----------
  private panel() { return this.page.locator('#leftPanel'); }
  private bienvenida() { return this.panel().locator('p.smallText'); }
  private tituloServicios() { return this.panel().getByRole('heading', { name: 'Account Services' }); }
  private tituloLogin() { return this.panel().getByRole('heading', { name: 'Customer Login' }); }
  // Los campos de login no tienen <label> asociado: se ubican por su atributo name.
  private campoUsuario() { return this.panel().locator('input[name="username"]'); }
  private campoClave() { return this.panel().locator('input[name="password"]'); }
  private botonLogIn() { return this.panel().getByRole('button', { name: 'Log In' }); }
  private enlaceRegister() { return this.panel().getByRole('link', { name: 'Register', exact: true }); }
  private enlaceLogOut() { return this.panel().getByRole('link', { name: 'Log Out' }); }
  private enlaceResumenCuentas() { return this.panel().getByRole('link', { name: 'Accounts Overview' }); }

  // ---------- Acciones ----------
  async iniciarSesion(usuario: string, clave: string) {
    await this.escribir(this.campoUsuario(), usuario, 'el campo Username del panel "Customer Login"');
    await this.escribir(this.campoClave(), clave, 'el campo Password del panel "Customer Login"', { sensible: true });
    await this.clic(this.botonLogIn(), 'el botón "Log In"');
  }

  async cerrarSesion() { await this.clic(this.enlaceLogOut(), 'el enlace "Log Out"'); }

  async abrirResumenCuentas() { await this.clic(this.enlaceResumenCuentas(), 'el enlace "Accounts Overview"'); }

  // ---------- Validaciones ----------
  /** Texto literal de la bienvenida, p. ej. "Welcome Ana Prueba". */
  async validarBienvenida(texto: string) { await expect(this.bienvenida()).toHaveText(texto); }

  async validarMenu(nombre: string) { await expect(this.panel().getByRole('heading', { name: nombre })).toBeVisible(); }

  async validarMenuServiciosAusente() { await expect(this.tituloServicios()).toHaveCount(0); }

  /** Formulario "Customer Login" con su opción "Register": no hay sesión iniciada. */
  async validarLoginVisible() {
    await expect(this.tituloLogin()).toBeVisible();
    await expect(this.botonLogIn()).toBeVisible();
    await expect(this.enlaceRegister()).toBeVisible();
  }

  async validarLoginAusente() { await expect(this.tituloLogin()).toHaveCount(0); }
}
