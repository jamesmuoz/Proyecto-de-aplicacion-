// src/middlewares/authorizeRole.js
// Uso: authorizeRole('admin') o authorizeRole('admin', 'cliente')

function authorizeRole(...allowedRoles) {
  return (req, res, next) => {
    // req.user es inyectado por authJWT previamente
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Acceso denegado. Se requiere rol: ${allowedRoles.join(' o ')}`
      });
    }
    next();
  };
}

module.exports = authorizeRole;
