// Configuración de Allure Report 3 para el reporte unificado (web + móvil + performance).
//
// Dos formas de generar el reporte:
//  - Carpeta (por defecto, npm run generar → allure-report/): liviano; se abre SERVIDO (npm run abrir).
//    Abrir su index.html con doble clic NO funciona: el navegador bloquea las lecturas de datos y adjuntos
//    (capturas y videos) cuando la página se abre como archivo local (file://).
//  - Archivo único (npm run generar:archivo → allure-report-archivo/index.html): todo incrustado (datos,
//    capturas y videos). Se abre con doble clic y se puede compartir o adjuntar (p. ej. en Jira). Pesa más.
import { defineConfig } from 'allure';

const archivoUnico = process.env.ALLURE_ARCHIVO_UNICO === '1';

export default defineConfig({
  name: 'ParaBank · AI Testing (web + móvil + performance)',
  output: archivoUnico ? './allure-report-archivo' : './allure-report',
  plugins: {
    awesome: {
      options: {
        singleFile: archivoUnico,
        groupBy: ['parentSuite', 'suite', 'subSuite'],
      },
    },
  },
});
