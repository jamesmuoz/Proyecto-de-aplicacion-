// src/middlewares/authJWT.js
require('dotenv').config();
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET;

function authJWT(req, res, next) {
  const authHeader = req.headers['authorization'];

  // El header debe tener el formato: Bearer <token>
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Token de autenticación requerido'
    });
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      // 403: token recibido pero inválido o expirado
      return res.status(403).json({
        error: 'Token inválido o expirado'
      });
    }
    // Adjuntar payload decodificado al request
    req.user = decoded;
    next();
  });
}

module.exports = authJWT;
