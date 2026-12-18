// Tipos del recurso clientes, tomados de specs/HU-01/api.yaml (schemas Address, CustomerRegistration, Customer, Error).

export interface Direccion {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

/** Cuerpo de POST /customers (CustomerRegistration). Los campos son opcionales para poder omitirlos (CA-16). */
export interface RegistroCliente {
  firstName?: string;
  lastName?: string;
  address?: Partial<Direccion>;
  phoneNumber?: string;
  ssn?: string;
  username?: string;
  password?: string;
}

/** Respuesta 201 (Customer): nunca incluye username ni password (RN-12, SE-8). */
export interface Cliente {
  id: number;
  firstName: string;
  lastName: string;
  address: Direccion;
  phoneNumber: string;
  ssn: string;
}

export interface ErrorApi {
  message: string;
}
