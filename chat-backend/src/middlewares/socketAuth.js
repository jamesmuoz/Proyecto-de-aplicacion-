// src/middlewares/socketAuth.js
// Valida el JWT en el momento del handshake WebSocket
require('dotenv').config();
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET;

function socketAuth(socket, next) {
  // El token llega en socket.handshake.auth.token
  // o en socket.handshake.query.token (compatibilidad)
  const token =
    socket.handshake.auth?.token ||
    socket.handshake.query?.token;

  if (!token) {
    return next(new Error('Token de autenticación requerido'));
  }

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      return next(new Error('Token inválido o expirado'));
    }
    // Adjuntar datos del usuario al socket para uso posterior
    socket.user = {
      id:       decoded.id,
      email:    decoded.email,
      username: decoded.email.split('@')[0], // usar parte del email como nombre
      role:     decoded.role,
      name:     decoded.name || decoded.email.split('@')[0]
    };
    next();
  });
}

module.exports = socketAuth;
