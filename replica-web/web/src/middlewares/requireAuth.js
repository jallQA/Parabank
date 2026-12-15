'use strict';

/**
 * Páginas privadas: sin sesión, el original responde 500 con
 * "Error! An internal error has occurred and has been logged."
 */
function requireAuth(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.page('error', {
    title: 'ParaBank | Error',
    message: 'An internal error has occurred and has been logged.',
  }, 500);
}

module.exports = requireAuth;
