import { Page } from '@playwright/test';
import { BaseFlow } from './base.flow';
import { RegistroPage } from '../pages/registro.page';
import { PanelLateralPage } from '../pages/common/panel-lateral.page';
import { DATOS_REGISTRO_VALIDOS, DatosRegistro } from '../support/contexto';

/** Flujo de negocio `registro` (HU-01): registrar un cliente por pantalla y cerrar su sesión. */
export class RegistroFlow extends BaseFlow {
  private readonly registro: RegistroPage;
  private readonly panel: PanelLateralPage;

  constructor(page: Page) {
    super(page);
    this.registro = new RegistroPage(page);
    this.panel = new PanelLateralPage(page);
  }

  /** Datos válidos por defecto con Username y contraseña dados (Password = Confirm). */
  static datosValidos(username: string, clave: string, cambios: Partial<DatosRegistro> = {}): DatosRegistro {
    return { ...DATOS_REGISTRO_VALIDOS, Username: username, Password: clave, Confirm: clave, ...cambios };
  }

  /** Abre la página de registro, completa el formulario y presiona "Register". */
  async registrar(datos: DatosRegistro) {
    await this.registro.abrir();
    await this.registro.completar(datos);
    await this.registro.enviar();
  }

  /** Registro exitoso (precondición): confirma la bienvenida "Welcome {Username}". */
  async registrarCliente(datos: DatosRegistro) {
    await this.registrar(datos);
    await this.registro.validarTitulo(`Welcome ${datos.Username.trim()}`);
  }

  async registrarYCerrarSesion(datos: DatosRegistro) {
    await this.registrarCliente(datos);
    await this.panel.cerrarSesion();
    await this.panel.validarLoginVisible();
  }
}
