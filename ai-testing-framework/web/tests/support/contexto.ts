/**
 * Contexto por escenario: sufijo único para los datos ({ts}), último formulario de registro enviado y
 * última respuesta de la API. Solo datos sintéticos (NFR-4): nunca datos reales de clientes.
 */

/** Campos del formulario de registro, con el texto de su etiqueta en pantalla (sin los dos puntos). */
export type CampoRegistro =
  | 'First Name' | 'Last Name' | 'Address' | 'City' | 'State' | 'Zip Code'
  | 'Phone #' | 'SSN' | 'Username' | 'Password' | 'Confirm';

export type DatosRegistro = Record<CampoRegistro, string>;

export const CAMPOS_REGISTRO: CampoRegistro[] = [
  'First Name', 'Last Name', 'Address', 'City', 'State', 'Zip Code',
  'Phone #', 'SSN', 'Username', 'Password', 'Confirm',
];

/** Campos de texto que el formulario debe conservar tras un error (REQ-8). */
export const CAMPOS_TEXTO: CampoRegistro[] = CAMPOS_REGISTRO.filter((c) => c !== 'Password' && c !== 'Confirm');

/** Datos válidos por defecto (testcases/HU-01/cases.json): ficticios, SSN 000-00-0000. */
export const DATOS_REGISTRO_VALIDOS: DatosRegistro = {
  'First Name': 'Ana',
  'Last Name': 'Prueba',
  'Address': 'Calle Ficticia 123',
  'City': 'Lima',
  'State': 'LIM',
  'Zip Code': '00000',
  'Phone #': '999000111',
  'SSN': '000-00-0000',
  'Username': '',
  'Password': 'Clave123',
  'Confirm': 'Clave123',
};

export function esCampoRegistro(valor: string): valor is CampoRegistro {
  return (CAMPOS_REGISTRO as string[]).includes(valor);
}

/**
 * Valor de una celda de tabla Gherkin. Cucumber recorta los espacios de las celdas, así que:
 *  - `(vacío)` → cadena vacía;
 *  - `"  texto  "` (entre comillas) → el texto con sus espacios.
 */
export function valorCelda(celda: string): string {
  const v = celda.trim();
  if (v === '(vacío)') return '';
  if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) return v.slice(1, -1);
  return v;
}

export interface RespuestaApi {
  status: number;
  json: unknown;
}

export class ContextoPrueba {
  /** Sufijo único por escenario (tiempo + worker + aleatorio) para Username sin colisiones. */
  readonly ts: string;
  ultimoRegistro?: DatosRegistro;
  respuesta?: RespuestaApi;

  constructor(workerIndex: number) {
    this.ts = `${Date.now().toString(36)}${workerIndex}${Math.random().toString(36).slice(2, 6)}`;
  }

  /** Reemplaza `{ts}` por el sufijo del escenario. */
  resolver(texto: string): string {
    return texto.split('{ts}').join(this.ts);
  }
}
