// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  if (err.name === 'CastError' && err.path === '_id') {
    return res.status(400).json({ message: 'Invalid ID' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Invalid input' });
  }

  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
    return res.status(status).json({ message: 'Internal server error' });
  }

  res.status(status).json({ message: err.type === 'entity.parse.failed' ? 'Invalid JSON' : err.message });
}

module.exports = errorHandler;
