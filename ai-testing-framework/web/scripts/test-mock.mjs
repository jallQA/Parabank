#!/usr/bin/env node
// Ejecuta las pruebas web de una HU contra su mock temporal (.mock/<HU>/index.html).
// Levanta un servidor estático local (sin dependencias), ejecuta y lo apaga. Windows, Mac y Linux.
//
//   npm run test:mock -- HU-04
//   npm run test:mock -- HU-04 --tags "@TC-HU04-CA02-01"   (un caso)
//   npm run test:mock -- HU-04 --puerto 4180 --headed
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const hu = args.shift();
if (!hu || hu.startsWith('--')) { console.error('Indica la HU: npm run test:mock -- HU-04'); process.exit(2); }

let puerto = 4173;
let tags = `@${hu} and @web`;
const resto = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--puerto') puerto = Number(args[++i]);
  else if (args[i] === '--tags') tags = args[++i];
  else resto.push(args[i]);
}

const raiz = path.join(web, '.mock', hu);
if (!existsSync(path.join(raiz, 'index.html'))) {
  console.error(`No existe .mock/${hu}/index.html (el mock ya fue borrado o no se generó)`);
  process.exit(1);
}

const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const servidor = createServer(async (req, res) => {
  const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const archivo = path.join(raiz, ruta.endsWith('/') ? `${ruta}index.html` : ruta);
  if (!archivo.startsWith(raiz)) { res.writeHead(403).end(); return; }
  try {
    const cuerpo = await readFile(archivo);
    res.writeHead(200, { 'content-type': tipos[path.extname(archivo)] ?? 'application/octet-stream' }).end(cuerpo);
  } catch {
    res.writeHead(404).end('no encontrado');
  }
});

servidor.listen(puerto, () => {
  const baseUrl = `http://localhost:${puerto}`;
  console.log(`Mock de ${hu} en ${baseUrl} · tags: ${tags}`);
  const hijo = spawn(process.execPath, [path.join(web, 'scripts', 'run.mjs'), '--tags', tags, '--project=chromium', ...resto],
    { cwd: web, stdio: 'inherit', env: { ...process.env, BASE_URL: baseUrl } });
  hijo.on('exit', code => servidor.close(() => process.exit(code ?? 1)));
});
