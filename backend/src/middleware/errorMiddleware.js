export function errorMiddleware(err, req, res, next) {
  const status = err.status || err.statusCode || (err.name === 'MulterError' || err.name === 'CastError' ? 400 : 500);
  console.error(`Request failed: ${req.method} ${req.originalUrl} (${err.name || 'Error'})`);
  const message = status >= 500 ? 'Unexpected server error' : (err.message || 'Invalid request');
  res.status(status).json({ message });
}
