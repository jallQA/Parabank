import { expect, TestInfo } from '@playwright/test';
import { DataTable } from 'playwright-bdd';
import { Given, When, Then } from '../fixtures/fixture';
import { RegistroFlow } from '../flows/registro.flow';
import { ClientesClient } from '../api/clients/clientes.client';
import {
  CAMPOS_REGISTRO, CampoRegistro, ContextoPrueba, DATOS_REGISTRO_VALIDOS, DatosRegistro, esCampoRegistro, valorCelda,
} from '../support/contexto';
import { environment } from '../support/environment';

// Flujo `registro` (HU-01) · pasos de pantalla. Los textos de ParaBank van tal cual (inglés).
// `{ts}` en los datos se reemplaza por un sufijo único del escenario (ContextoPrueba).

function campo(nombre: string): CampoRegistro {
  if (!esCampoRegistro(nombre)) throw new Error(`Campo de registro desconocido: "${nombre}". Válidos: ${CAMPOS_REGISTRO.join(', ')}`);
  return nombre;
}

/** Comprueba por la API interna (réplica) si existe un cliente con esas credenciales (qa-strategy.md §4). */
async function loginApi(clientesClient: ClientesClient, contexto: ContextoPrueba, $testInfo: TestInfo, usuario: string, clave: string) {
  const u = contexto.resolver(usuario);
  const r = await clientesClient.iniciarSesion(u, clave);
  await $testInfo.attach(`POST /login (${u}) → ${r.status()}`, {
    body: JSON.stringify({ request: { username: u, password: '••••' }, status: r.status(), body: await r.text() }, null, 2),
    contentType: 'application/json',
  });
  return r.status();
}

// ---------- Precondiciones ----------
Given('que estoy en la página de registro sin sesión iniciada', async ({ registroPage, panelLateralPage }) => {
  await registroPage.abrir();
  await panelLateralPage.validarLoginVisible();
});

Given('que me registré con el Username {string} y la contraseña {string}', async ({ registroFlow, contexto }, usuario: string, clave: string) => {
  await registroFlow.registrarCliente(RegistroFlow.datosValidos(contexto.resolver(usuario), clave));
});

Given('que me registré con el Username {string} y la contraseña {string} y cerré sesión', async ({ registroFlow, contexto }, usuario: string, clave: string) => {
  await registroFlow.registrarYCerrarSesion(RegistroFlow.datosValidos(contexto.resolver(usuario), clave));
});

Given('que existe un cliente con el Username {string} y la contraseña {string} creado por la pantalla de registro', async ({ registroFlow, contexto }, usuario: string, clave: string) => {
  await registroFlow.registrarYCerrarSesion(RegistroFlow.datosValidos(contexto.resolver(usuario), clave));
});

// ---------- Acciones ----------
When('me registro con datos válidos y:', async ({ registroPage, contexto }, tabla: DataTable) => {
  const cambios: Partial<DatosRegistro> = {};
  for (const [nombre, valor] of Object.entries(tabla.rowsHash())) {
    cambios[campo(nombre)] = contexto.resolver(valorCelda(valor));
  }
  const datos: DatosRegistro = { ...DATOS_REGISTRO_VALIDOS, ...cambios };
  contexto.ultimoRegistro = datos;
  await registroPage.completar(datos);
  await registroPage.enviar();
});

When('presiono "Register" sin completar ningún campo', async ({ registroPage, contexto }) => {
  contexto.ultimoRegistro = Object.fromEntries(CAMPOS_REGISTRO.map((c) => [c, ''])) as DatosRegistro;
  await registroPage.enviar();
});

When('abro la página de registro', async ({ registroPage }) => {
  await registroPage.abrir();
});

When('cierro sesión con "Log Out"', async ({ panelLateralPage }) => {
  await panelLateralPage.cerrarSesion();
});

When('inicio sesión con el Username {string} y la contraseña {string}', async ({ panelLateralPage, contexto }, usuario: string, clave: string) => {
  await panelLateralPage.iniciarSesion(contexto.resolver(usuario), clave);
});

When('abro "Accounts Overview"', async ({ panelLateralPage }) => {
  await panelLateralPage.abrirResumenCuentas();
});

When('abro la cuenta listada', async ({ resumenCuentasPage }) => {
  await resumenCuentasPage.abrirPrimeraCuenta();
});

// ---------- Validaciones: formulario y resultado ----------
Then('veo el título {string}', async ({ registroPage, contexto }, texto: string) => {
  await registroPage.validarTitulo(contexto.resolver(texto));
});

Then('veo el mensaje {string}', async ({ registroPage }, texto: string) => {
  await registroPage.validarMensaje(texto);
});

Then('veo el mensaje de error {string} junto a {string}', async ({ registroPage }, texto: string, nombre: string) => {
  await registroPage.validarError(campo(nombre), texto);
});

Then('veo solo el mensaje de error {string} junto a {string}', async ({ registroPage }, texto: string, nombre: string) => {
  await registroPage.validarSoloError(campo(nombre), texto);
});

Then('veo cada mensaje de error junto a su campo:', async ({ registroPage }, tabla: DataTable) => {
  for (const [nombre, texto] of Object.entries(tabla.rowsHash())) {
    await registroPage.validarError(campo(nombre), texto);
  }
});

Then('veo un mensaje de error no vacío junto a {string}', async ({ registroPage }, nombre: string) => {
  await registroPage.validarErrorNoVacio(campo(nombre));
});

Then('no veo mensajes de error junto a {string}', async ({ registroPage }, nombre: string) => {
  await registroPage.validarSinError(campo(nombre));
});

Then('no veo el mensaje {string}', async ({ registroPage }, texto: string) => {
  await registroPage.validarMensajeAusente(texto);
});

Then('sigo en la página de registro', async ({ registroPage }) => {
  await registroPage.validarEnRegistro();
});

Then('no aparece el título de bienvenida', async ({ registroPage }) => {
  // SUPUESTO de verificación sin Username o sin Password (qa-strategy.md §4): vale el resultado observable.
  await registroPage.validarEnRegistro();
  await registroPage.validarSinTituloBienvenida();
});

Then('los campos de texto conservan lo ingresado y las contraseñas aparecen vacías', async ({ registroPage, contexto }) => {
  if (!contexto.ultimoRegistro) throw new Error('No hay un registro enviado en este escenario.');
  await registroPage.validarConservaDatos(contexto.ultimoRegistro);
});

Then('no se muestra el formulario de registro', async ({ registroPage }) => {
  // SE-3: solo se valida que el formulario no aparece; lo que se muestra en su lugar no está definido.
  await registroPage.validarFormularioAusente();
});

Then('no se abre ningún diálogo del navegador', async ({ dialogos }) => {
  expect(dialogos, 'diálogos del navegador abiertos durante el escenario').toEqual([]);
});

// ---------- Validaciones: panel lateral y sesión ----------
Then('el panel lateral muestra {string}', async ({ panelLateralPage }, texto: string) => {
  await panelLateralPage.validarBienvenida(texto);
});

Then('el panel lateral muestra el menú {string}', async ({ panelLateralPage }, nombre: string) => {
  await panelLateralPage.validarMenu(nombre);
});

Then('el panel lateral no muestra el formulario de login', async ({ panelLateralPage }) => {
  await panelLateralPage.validarLoginAusente();
});

Then('el panel lateral muestra el formulario de login', async ({ panelLateralPage }) => {
  // No se inició sesión: el panel sigue con "Customer Login" y sin "Account Services".
  await panelLateralPage.validarLoginVisible();
  await panelLateralPage.validarMenuServiciosAusente();
});

// ---------- Validaciones: cuentas ----------
Then('ingreso a "Accounts Overview"', async ({ resumenCuentasPage }) => {
  await resumenCuentasPage.validarVisible();
});

Then('veo una única cuenta con Balance {string}, Available Amount {string} y Total {string}', async ({ resumenCuentasPage }, balance: string, disponible: string, total: string) => {
  await resumenCuentasPage.validarUnicaCuenta(balance, disponible, total);
});

Then('el tipo de cuenta es {string}', async ({ actividadCuentaPage }, tipo: string) => {
  await actividadCuentaPage.validarTipo(tipo);
});

Then('la actividad muestra {string}', async ({ actividadCuentaPage }, texto: string) => {
  await actividadCuentaPage.validarSinMovimientos(texto);
});

// ---------- Comprobación de creación del cliente (qa-strategy.md §4) ----------
Then('el login por API con el Username {string} y la contraseña {string} responde {int}', async ({ clientesClient, contexto, $testInfo }, usuario: string, clave: string, codigo: number) => {
  expect(await loginApi(clientesClient, contexto, $testInfo, usuario, clave)).toBe(codigo);
});

/**
 * Réplica (dev): login por API → 200. Sitio público (qa, sin API): cierro sesión, inicio sesión por pantalla
 * e ingreso a "Accounts Overview".
 */
Then('el cliente {string} con la contraseña {string} quedó creado', async ({ clientesClient, contexto, $testInfo, panelLateralPage, resumenCuentasPage }, usuario: string, clave: string) => {
  if (environment.nombre === 'qa') {
    await panelLateralPage.cerrarSesion();
    await panelLateralPage.iniciarSesion(contexto.resolver(usuario), clave);
    await resumenCuentasPage.validarVisible();
    return;
  }
  expect(await loginApi(clientesClient, contexto, $testInfo, usuario, clave)).toBe(200);
});

/**
 * Réplica (dev): login por API → 401. Sitio público (qa, sin API): intento iniciar sesión por pantalla; ParaBank
 * responde con la página "Error!" ("The username and password could not be verified.") y el panel sigue sin sesión.
 * Se valida el rechazo en positivo (no la ausencia de "Accounts Overview"), para no evaluar antes de que termine la navegación.
 */
Then('el cliente {string} con la contraseña {string} no quedó creado', async ({ clientesClient, contexto, $testInfo, panelLateralPage, errorPage }, usuario: string, clave: string) => {
  if (environment.nombre === 'qa') {
    await panelLateralPage.iniciarSesion(contexto.resolver(usuario), clave);
    await errorPage.validarError('The username and password could not be verified.');
    await panelLateralPage.validarLoginVisible();
    return;
  }
  expect(await loginApi(clientesClient, contexto, $testInfo, usuario, clave)).toBe(401);
});
