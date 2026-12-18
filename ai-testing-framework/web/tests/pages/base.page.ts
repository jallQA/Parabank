import { Locator, Page } from '@playwright/test';
import { requerirBaseUrl } from '../support/environment';
import { accion } from '../support/evidencia';

/**
 * Base de los Page Objects. Toda interacción pasa por estos helpers para que cada acción quede como
 * sub-paso en Allure con su captura (ver support/evidencia.ts). No uses locator.click()/fill() directos
 * en las páginas: usa clic/escribir/seleccionar/marcar.
 */
export class BasePage {
  constructor(protected readonly page: Page) {}

  /** Navega a una ruta relativa a BASE_URL, p. ej. `/index.htm`. */
  async ir(ruta: string) {
    await accion(this.page, `Navegar a ${ruta}`, () => this.page.goto(`${requerirBaseUrl()}${ruta}`));
  }

  protected async clic(elemento: Locator, descripcion: string) {
    await accion(this.page, `Clic en ${descripcion}`, () => elemento.click());
  }

  /** `sensible: true` oculta el valor en el nombre del paso (contraseñas, PIN…). */
  protected async escribir(elemento: Locator, texto: string, descripcion: string, opciones: { sensible?: boolean } = {}) {
    const valor = opciones.sensible ? '••••' : `"${texto}"`;
    await accion(this.page, `Escribir ${valor} en ${descripcion}`, () => elemento.fill(texto));
  }

  protected async seleccionar(elemento: Locator, opcion: string, descripcion: string) {
    await accion(this.page, `Seleccionar "${opcion}" en ${descripcion}`, () => elemento.selectOption(opcion).then(() => undefined));
  }

  protected async marcar(elemento: Locator, descripcion: string, valor = true) {
    await accion(this.page, `${valor ? 'Marcar' : 'Desmarcar'} ${descripcion}`, () => elemento.setChecked(valor));
  }
}
