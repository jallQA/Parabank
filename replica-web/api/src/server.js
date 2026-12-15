'use strict';
const config = require('./config');
const { createDb } = require('./db');
const { createApp, BASE_PATH } = require('./app');

const db = createDb(config.dbPath);
const app = createApp({ db, config });

const server = app.listen(config.port, () => {
  console.log(`[api] ParaBank (réplica local) API en http://localhost:${config.port}${BASE_PATH}`);
  console.log(`[api] Swagger UI: http://localhost:${config.port}/parabank/api-docs`);
  if (config.nodeEnv === 'development' && config.allowPublicApi) {
    console.log('[api] ALLOW_PUBLIC_API=true: se aceptan peticiones sin X-Internal-Key');
  }
});

function shutdown(signal) {
  console.log(`[api] ${signal} recibido, cerrando...`);
  server.close(() => {
    db.close();
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 3000).unref();
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
