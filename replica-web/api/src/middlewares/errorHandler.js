'use strict';

/** Error con status HTTP; el mensaje se devuelve al cliente como { message }. */
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function notFound(req, res) {
  res.status(404).json({ message: `Not found: ${req.method} ${req.path}` });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Malformed JSON body.' });
  }
  if (err && err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
    return res.status(409).json({ message: 'This username already exists.' });
  }
  console.error('[api] Error no controlado:', err);
  return res.status(500).json({ message: 'An internal error has occurred and has been logged.' });
}

module.exports = { HttpError, notFound, errorHandler };
