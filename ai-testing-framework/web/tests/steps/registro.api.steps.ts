import { expect, TestInfo } from '@playwright/test';
import { Given, When, Then } from '../fixtures/fixture';
import { ClientesClient, cuerpoRegistroValido, omitirCampo } from '../api/clients/clientes.client';
import { RegistroCliente } from '../api/types/clientes.types';
import { ContextoPrueba } from '../support/contexto';
import { environment } from '../support/environment';

// Flujo `registro` (HU-01) · API interna POST /parabank/services/bank/customers (specs/HU-01/api.yaml).
// Sin navegador (salvo precondiciones por pantalla); request y response se adjuntan a Allure (contraseña oculta).

async function enviarRegistro(clientesClient: ClientesClient, contexto: ContextoPrueba, $testInfo: TestInfo, cuerpo: RegistroCliente) {
  const r = await clientesClient.crearCliente(cuerpo);
  const texto = await r.text();
  let json: unknown = null;
  try { json = texto ? JSON.parse(texto) : null; } catch { json = texto; }
  contexto.respuesta = { status: r.status(), json };
  const visible = { ...cuerpo, ...(cuerpo.password !== undefined ? { password: '••••' } : {}) };
  await $testInfo.attach(`POST /customers → ${r.status()}`, {
    body: JSON.stringify({ request: visible, status: r.status(), response: json }, null, 2),
    contentType: 'application/json',
  });
}

function respuesta(contexto: ContextoPrueba) {
  if (!contexto.respuesta) throw new Error('No se envió ninguna petición a la API en este escenario.');
  return contexto.respuesta;
}

// ---------- Precondiciones ----------
Given('que la API interna de la réplica está disponible', async () => {
  expect(environment.apiBaseUrl, 'variable API_BASE_URL (réplica: http://localhost:3000/parabank/services/bank)').not.toBe('');
  expect(environment.internalApiKey !== '', 'variable INTERNAL_API_KEY (cabecera X-Internal-Key)').toBe(true);
});

Given('que existe un cliente con el Username {string} y la contraseña {string} creado por API', async ({ clientesClient, contexto, $testInfo }, usuario: string, clave: string) => {
  await enviarRegistro(clientesClient, contexto, $testInfo, cuerpoRegistroValido(contexto.resolver(usuario), clave));
  expect(respuesta(contexto).status, 'precondición: cliente previo creado por API').toBe(201);
  contexto.respuesta = undefined;
});

// ---------- Acciones ----------
When('envío el registro por API con el Username {string} y la contraseña {string}', async ({ clientesClient, contexto, $testInfo }, usuario: string, clave: string) => {
  await enviarRegistro(clientesClient, contexto, $testInfo, cuerpoRegistroValido(contexto.resolver(usuario), clave));
});

When('envío el registro por API sin el campo {string}, con el Username {string} y la contraseña {string}', async ({ clientesClient, contexto, $testInfo }, campoOmitido: string, usuario: string, clave: string) => {
  const cuerpo = omitirCampo(cuerpoRegistroValido(contexto.resolver(usuario), clave), campoOmitido);
  await enviarRegistro(clientesClient, contexto, $testInfo, cuerpo);
});

// ---------- Validaciones ----------
Then('la respuesta tiene código {int}', async ({ contexto }, codigo: number) => {
  expect(respuesta(contexto).status).toBe(codigo);
});

/** Esquema Customer de api.yaml: id entero, textos y address{street, city, state, zipCode}. */
Then('la respuesta cumple el esquema Customer del contrato', async ({ contexto }) => {
  const c = respuesta(contexto).json as Record<string, unknown>;
  expect(c).toEqual(expect.objectContaining({
    id: expect.any(Number),
    firstName: expect.any(String),
    lastName: expect.any(String),
    phoneNumber: expect.any(String),
    ssn: expect.any(String),
    address: expect.objectContaining({
      street: expect.any(String),
      city: expect.any(String),
      state: expect.any(String),
      zipCode: expect.any(String),
    }),
  }));
  expect(Number.isInteger(c.id), 'id es entero').toBe(true);
});

Then('la respuesta no incluye la contraseña ni el Username', async ({ contexto }) => {
  const c = respuesta(contexto).json as Record<string, unknown>;
  expect(c).not.toHaveProperty('password');
  expect(c).not.toHaveProperty('username');
});

Then('el código 400 es el resultado observable de que no se creó el cliente', async ({ contexto, $testInfo }) => {
  // SUPUESTO de verificación (qa-strategy.md §4): sin Username o sin Password no se puede comprobar por login.
  $testInfo.annotations.push({ type: 'SUPUESTO', description: 'Sin Username o sin Password: vale el 400 como resultado observable (§4).' });
  expect(respuesta(contexto).status).toBe(400);
});
