// Debe declararse con 4 parámetros para que Express lo reconozca
module.exports = function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;
  const message = err.message || "Error interno del servidor";

  // Log simple para el laboratorio
  // En producción se recomienda un logger (winston, pino, etc.)
  console.error("[Error]", { status, message, stack: err.stack });

  res.status(status).json({
    error: true,
    message,
  });
};
