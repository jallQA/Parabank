import dotenv from 'dotenv';
import path from 'path';

// dev = réplica local de ParaBank · qa = sitio público de pruebas de Parasoft
export type NombreAmbiente = 'dev' | 'qa';

const raiz = path.resolve(__dirname, '../..');
const nombreAmbiente = (process.env.ENV as NombreAmbiente) || 'dev';

dotenv.config({ path: path.resolve(raiz, `.env.${nombreAmbiente}`), quiet: true });
dotenv.config({ path: path.resolve(raiz, '.env'), override: false, quiet: true });

const sinBarraFinal = (v?: string) => (v ?? '').trim().replace(/\/+$/, '');

export const environment = {
    nombre: nombreAmbiente,
    // Ej.: http://localhost:8080/parabank (réplica) o https://parabank.parasoft.com/parabank (público).
    // Puede estar vacío al solo verificar (tsc, bddgen, --list, MCP); se exige al navegar (requerirBaseUrl).
    baseUrl: sinBarraFinal(process.env.BASE_URL),
    // Opcional: solo lo usan los escenarios @api (skill automation-api).
    // Réplica: http://localhost:3000/parabank/services/bank
    apiBaseUrl: sinBarraFinal(process.env.API_BASE_URL),
    // Clave de la cabecera X-Internal-Key de la API interna de la réplica (SE-7). Nunca se imprime ni se versiona.
    internalApiKey: (process.env.INTERNAL_API_KEY ?? '').trim(),
};

/** BASE_URL del ambiente; falla con un mensaje claro si no está configurada. */
export function requerirBaseUrl(): string {
    if (!environment.baseUrl) {
        throw new Error(
            `Falta la variable de entorno "BASE_URL" para el ambiente "${nombreAmbiente}". ` +
            `Crea ai-testing-framework/web/.env.${nombreAmbiente} a partir de .env.example (o usa --env qa).`
        );
    }
    return environment.baseUrl;
}
