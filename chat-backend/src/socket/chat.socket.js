// src/socket/chat.socket.js
// Toda la lógica del chat en tiempo real: autenticación, broadcast y persistencia
const socketAuth   = require('../middlewares/socketAuth');
const MessageModel = require('../models/message.model');

function initChatSocket(io) {

  // ── Middleware: valida JWT en cada conexión ──────────────────────
  io.use(socketAuth);

  // ── Evento de conexión ───────────────────────────────────────────
  io.on('connection', async (socket) => {
    const user = socket.user;
    console.log(`✅ Usuario conectado: ${user.name} (${user.email}) | socket: ${socket.id}`);

    // 1. Enviar historial de los últimos 10 mensajes al usuario que se conecta
    try {
      const history = await MessageModel.getLast(10);
      socket.emit('messages', history);
      console.log(`📜 Historial enviado a ${user.name}: ${history.length} mensajes`);
    } catch (err) {
      console.error('Error al cargar historial:', err.message);
    }

    // 2. Notificar a todos que un usuario se conectó
    socket.broadcast.emit('user-connected', {
      message: `${user.name} se unió al chat`,
      username: user.name,
      timestamp: new Date().toISOString()
    });

    // 3. Recibir nuevo mensaje del cliente
    socket.on('new-message', async (data) => {
      try {
        const text = (data?.text || '').trim();

        // Validar que el mensaje no esté vacío
        if (!text) return;

        // Guardar en PostgreSQL ANTES de reenviar
        const savedMessage = await MessageModel.save({
          user_id:  user.id,
          username: user.name,
          text
        });

        console.log(`💬 Mensaje de ${user.name}: "${text}" → guardado en BD (id: ${savedMessage.id})`);

        // Reenviar a TODOS los clientes conectados (broadcast)
        io.emit('new-message', {
          id:         savedMessage.id,
          user_id:    savedMessage.user_id,
          username:   savedMessage.username,
          text:       savedMessage.text,
          created_at: savedMessage.created_at
        });

      } catch (err) {
        console.error('Error al guardar/enviar mensaje:', err.message);
        // Notificar al cliente que hubo un error
        socket.emit('error-message', { error: 'No se pudo enviar el mensaje' });
      }
    });

    // 4. Evento de desconexión
    socket.on('disconnect', (reason) => {
      console.log(`❌ Usuario desconectado: ${user.name} | Razón: ${reason}`);
      // Notificar a los demás usuarios
      socket.broadcast.emit('user-disconnected', {
        message: `${user.name} salió del chat`,
        username: user.name,
        timestamp: new Date().toISOString()
      });
    });
  });
}

module.exports = initChatSocket;
