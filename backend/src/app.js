// src/app.js
require('dotenv').config();
const express = require('express');
const { initDatabase } = require('./config/db');
const authRoutes    = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const userRoutes = require('./routes/user.routes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares globales ──────────────────────────────────────────
app.use(require('cors')({ origin: '*' }));
app.use(require('cors')({ origin: '*' }));
app.use(express.json());

// ── Ruta de salud ─────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'EcoHome Store Backend funcionando correctamente',
    version: '1.0.0-beta'
  });
});

// ── Rutas de la API ───────────────────────────────────────────────
app.use('/auth',     authRoutes);
app.use('/products', productRoutes);
app.use('/users', userRoutes);

// ── Manejo de rutas no encontradas ────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.path} no encontrada` });
});

// ── Inicio del servidor ───────────────────────────────────────────
async function startServer() {
  await initDatabase(); // Crea tablas si no existen
  app.listen(PORT, () => {
    console.log(`🚀 Servidor EcoHome Store corriendo en http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Error al iniciar el servidor:', err);
  process.exit(1);
});
