// src/app.js
require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const http       = require('http');
const { Server } = require('socket.io');

const { initChatDatabase } = require('./config/db');
const authRoutes            = require('./routes/auth.routes');
const messageRoutes         = require('./routes/message.routes');
const initChatSocket        = require('./socket/chat.socket');

const app    = express();
const server = http.createServer(app);
const PORT   = process.env.PORT || 3001;

// ── Middlewares globales ──────────────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json());

// ── Socket.IO integrado al servidor HTTP ─────────────────────────
const io = new Server(server, {
  cors: {
    origin:  '*',
    methods: ['GET', 'POST']
  }
});

// Inicializar el módulo de chat con Socket.IO
initChatSocket(io);

// ── Rutas REST ────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'EcoHome Store Chat Backend funcionando',
    version: '2.0.0'
  });
});

app.use('/auth',     authRoutes);
app.use('/messages', messageRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.path} no encontrada` });
});

// ── Inicio del servidor ───────────────────────────────────────────
async function startServer() {
  await initChatDatabase();
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor EcoHome Chat corriendo en http://localhost:${PORT}`);
    console.log(`🔌 WebSocket disponible en ws://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Error al iniciar:', err);
  process.exit(1);
});