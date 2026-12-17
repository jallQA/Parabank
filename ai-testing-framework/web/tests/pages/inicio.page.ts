import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Página de inicio de ParaBank (formulario "Customer Login" del panel izquierdo). */
export class InicioPage extends BasePage {
  constructor(page: Page) { super(page); }

  // ---------- Localizadores ----------
  private tituloLogin() { return this.page.getByRole('heading', { name: 'Customer Login' }); }
  private botonIngresar() { return this.page.getByRole('button', { name: 'Log In' }); }
  // Los campos del formulario no tienen <label> asociado: se ubican por su atributo name.
  private campoUsuario() { return this.page.locator('input[name="username"]'); }

  // ---------- Navegación ----------
  async abrir() { await this.ir('/index.htm'); }

  // ---------- Acciones ----------
  async escribirUsuario(usuario: string) {
    await this.clic(this.campoUsuario(), 'el campo Username');
    await this.escribir(this.campoUsuario(), usuario, 'el campo Username');
  }

  // ---------- Validaciones ----------
  async validarFormularioLoginVisible() {
    await expect(this.tituloLogin()).toBeVisible();
    await expect(this.botonIngresar()).toBeVisible();
  }

  async validarUsuarioEscrito(usuario: string) {
    await expect(this.campoUsuario()).toHaveValue(usuario);
  }
}
