import { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseClient } from '../base.client';
import { RegistroCliente } from '../types/clientes.types';
import { DATOS_REGISTRO_VALIDOS } from '../../support/contexto';

/**
 * Cliente del recurso clientes de la API interna de ParaBank (réplica: /parabank/services/bank).
 * Todas las operaciones exigen la cabecera X-Internal-Key (SE-7), que se toma de INTERNAL_API_KEY.
 */
export class ClientesClient extends BaseClient {
  constructor(request: APIRequestContext, baseUrl: string, private readonly claveInterna: string) {
    super(request, baseUrl);
  }

  private cabeceras() {
    if (!this.baseUrl) {
      throw new Error('Falta la variable de entorno "API_BASE_URL" (réplica: http://localhost:3000/parabank/services/bank) en web/.env.<ambiente>.');
    }
    if (!this.claveInterna) {
      throw new Error('Falta la variable de entorno "INTERNAL_API_KEY" (cabecera X-Internal-Key de la réplica) en web/.env.<ambiente>.');
    }
    return { 'X-Internal-Key': this.claveInterna };
  }

  /** POST /customers (registro). */
  crearCliente(cuerpo: RegistroCliente): Promise<APIResponse> {
    return this.post('/customers', cuerpo, { headers: this.cabeceras() });
  }

  /** POST /login (interno): 200 con el cliente o 401. Se usa para comprobar si un cliente existe (qa-strategy.md §4). */
  iniciarSesion(username: string, password: string): Promise<APIResponse> {
    return this.post('/login', { username, password }, { headers: this.cabeceras() });
  }

  /** GET /customers/{id}. */
  obtenerCliente(id: number): Promise<APIResponse> {
    return this.get(`/customers/${id}`, { headers: this.cabeceras() });
  }
}

/** Cuerpo de registro válido (datos sintéticos) con Username y contraseña dados. */
export function cuerpoRegistroValido(username: string, password: string): RegistroCliente {
  const d = DATOS_REGISTRO_VALIDOS;
  return {
    firstName: d['First Name'],
    lastName: d['Last Name'],
    address: { street: d['Address'], city: d['City'], state: d['State'], zipCode: d['Zip Code'] },
    phoneNumber: d['Phone #'],
    ssn: d['SSN'],
    username,
    password,
  };
}

/** Quita un campo del cuerpo; admite rutas anidadas como `address.street` (CA-16). */
export function omitirCampo(cuerpo: RegistroCliente, campo: string): RegistroCliente {
  const copia: RegistroCliente = { ...cuerpo, address: { ...cuerpo.address } };
  const [raiz, hijo] = campo.split('.');
  if (hijo) {
    if (raiz !== 'address') throw new Error(`Campo anidado no soportado: ${campo}`);
    delete (copia.address as Record<string, unknown>)[hijo];
  } else {
    delete (copia as Record<string, unknown>)[raiz];
  }
  return copia;
}
