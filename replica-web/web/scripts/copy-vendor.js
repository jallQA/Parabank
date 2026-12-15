'use strict';
/**
 * Copia jQuery (paquete npm, licencia MIT) a public/js/jquery.min.js.
 * Se ejecuta en postinstall. Si falla, el servidor web sirve igualmente el archivo
 * directamente desde node_modules (ver src/app.js).
 */
const fs = require('fs');
const path = require('path');

try {
  const src = require.resolve('jquery/dist/jquery.min.js');
  const dest = path.join(__dirname, '..', 'public', 'js', 'jquery.min.js');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  console.log(`[web] jQuery copiado a ${path.relative(process.cwd(), dest)}`);
} catch (err) {
  console.warn(`[web] No se pudo copiar jQuery (${err.message}); se servirá desde node_modules.`);
}
