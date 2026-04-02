/**
 * Global error handler middleware.
 * Prevents the server from crashing on unhandled errors.
 */
const errorHandler = (err, req, res, _next) => {
  console.error('❌ Error:', err.message);
  console.error(err.stack);

  // Sequelize Validation Error
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const messages = err.errors.map((e) => e.message);
    return res.status(400).json({ message: messages.join(', ') });
  }

  // JWT Errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    message: err.message || 'Erro interno do servidor.',
  });
};

module.exports = errorHandler;
