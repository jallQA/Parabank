import { expect, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { CAMPOS_REGISTRO, CAMPOS_TEXTO, CampoRegistro, DatosRegistro } from '../support/contexto';

/**
 * Atributo id de cada campo del formulario de registro (replica-web/web/views/register.ejs).
 * Los mensajes de error se pintan en <span id="<id>.errors" class="error">.
 */
const ID_CAMPO: Record<CampoRegistro, string> = {
  'First Name': 'customer.firstName',
  'Last Name': 'customer.lastName',
  'Address': 'customer.address.street',
  'City': 'customer.address.city',
  'State': 'customer.address.state',
  'Zip Code': 'customer.address.zipCode',
  'Phone #': 'customer.phoneNumber',
  'SSN': 'customer.ssn',
  'Username': 'customer.username',
  'Password': 'customer.password',
  'Confirm': 'repeatedPassword',
};

const escaparRegex = (texto: string) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Página "Signing up is easy!" (/register.htm) y su resultado ("Welcome {Username}"). */
export class RegistroPage extends BasePage {
  constructor(page: Page) { super(page); }

  // ---------- Localizadores ----------
  // Los <input> no tienen <label> asociado (la etiqueta es un <b> en otra celda de la tabla) y su id lleva
  // puntos (customer.firstName): se ubican por atributo id dentro del formulario #customerForm.
  private formulario() { return this.page.locator('#customerForm'); }
  private campo(campo: CampoRegistro) { return this.formulario().locator(`[id="${ID_CAMPO[campo]}"]`); }
  private errorDe(campo: CampoRegistro) { return this.page.locator(`[id="${ID_CAMPO[campo]}.errors"]`); }
  private botonRegister() { return this.formulario().getByRole('button', { name: 'Register' }); }
  private panelDerecho() { return this.page.locator('#rightPanel'); }
  private titulo() { return this.panelDerecho().getByRole('heading', { level: 1 }); }

  // ---------- Navegación ----------
  async abrir() { await this.ir('/register.htm'); }

  // ---------- Acciones ----------
  /** Escribe los 11 campos en orden; las contraseñas no se muestran en la evidencia. */
  async completar(datos: DatosRegistro) {
    for (const c of CAMPOS_REGISTRO) {
      const sensible = c === 'Password' || c === 'Confirm';
      await this.escribir(this.campo(c), datos[c], `el campo ${c}`, { sensible });
    }
  }

  async enviar() { await this.clic(this.botonRegister(), 'el botón "Register"'); }

  // ---------- Validaciones ----------
  async validarTitulo(texto: string) { await expect(this.titulo()).toHaveText(texto); }

  async validarMensaje(texto: string) {
    await expect(this.panelDerecho().getByText(texto, { exact: true })).toBeVisible();
  }

  async validarSinTituloBienvenida() { await expect(this.titulo()).not.toHaveText(/^Welcome/); }

  async validarEnRegistro() {
    await expect(this.page).toHaveURL(/\/register\.htm/);
    await expect(this.formulario()).toBeVisible();
  }

  async validarFormularioAusente() {
    await expect(this.page).toHaveURL(/\/register\.htm/);
    await expect(this.formulario()).toHaveCount(0);
  }

  /** El mensaje aparece junto al campo (puede haber otros mensajes en el mismo elemento). */
  async validarError(campo: CampoRegistro, texto: string) { await expect(this.errorDe(campo)).toContainText(texto); }

  /** Junto al campo aparece exactamente ese mensaje y ningún otro. */
  async validarSoloError(campo: CampoRegistro, texto: string) { await expect(this.errorDe(campo)).toHaveText(texto); }

  async validarSinError(campo: CampoRegistro) { await expect(this.errorDe(campo)).toHaveCount(0); }

  /** Mensaje no vacío junto al campo (oráculo del mínimo de contraseña mientras no se fije el texto, R-5/QA-15). */
  async validarErrorNoVacio(campo: CampoRegistro) { await expect(this.errorDe(campo)).toHaveText(/\S/); }

  async validarMensajeAusente(texto: string) {
    await this.validarEnRegistro();
    await expect(this.formulario().getByText(texto)).toHaveCount(0);
  }

  /**
   * REQ-8: los 9 campos de texto conservan lo ingresado (se admite el valor recortado, SE-2) y
   * Password y Confirm aparecen vacíos (NFR-1).
   */
  async validarConservaDatos(enviados: DatosRegistro) {
    for (const c of CAMPOS_TEXTO) {
      const esperado = new RegExp(`^\\s*${escaparRegex(enviados[c].trim())}\\s*$`);
      await expect(this.campo(c), `el campo ${c} conserva lo ingresado`).toHaveValue(esperado);
    }
    await expect(this.campo('Password')).toHaveValue('');
    await expect(this.campo('Confirm')).toHaveValue('');
  }
}
