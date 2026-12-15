'use strict';
const { request } = require('@playwright/test');

/**
 * Antes de la suite:
 *  1. Restaura la BD a los datos semilla (botón "Reset DB" de admin.htm → POST /initializeDB).
 *  2. Fija UI_FAILURE_RATE=0 y retrasa el aviso de sesión en ui_settings, para que el nivel 3
 *     no falle al azar. El nivel de cada test se elige con ?uiLevel=N (sesión).
 */
module.exports = async (config) => {
  const baseURL = config.projects[0].use.baseURL;
  const ctx = await request.newContext({ baseURL });
  try {
    const reset = await ctx.post('/parabank/admin.htm', { form: { action: 'reset' } });
    if (!reset.ok()) throw new Error(`Reset DB falló: ${reset.status()}`);
    const save = await ctx.post('/parabank/admin.htm', {
      form: { action: 'save', failureRate: '0', sessionWarningSeconds: '600' },
    });
    if (!save.ok()) throw new Error(`Guardar configuración de UI falló: ${save.status()}`);
  } finally {
    await ctx.dispose();
  }
};
