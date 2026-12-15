'use strict';
const config = require('./config');
const { createApp } = require('./app');

const app = createApp();

const server = app.listen(config.port, () => {
  console.log(`[web] ParaBank (réplica local) en http://localhost:${config.port}/parabank/index.htm`);
  console.log(`[web] API: ${config.apiUrl} · nivel de UI por defecto (.env): ${config.ui.level}`);
});

function shutdown(signal) {
  console.log(`[web] ${signal} recibido, cerrando...`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 3000).unref();
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
