// src/config/db.js
require('dotenv').config();
const { Pool } = require('pg');
const fs       = require('fs');
const path     = require('path');

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT) || 5432,
  user:     process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  // Pool: máximo 10 conexiones concurrentes
  max: 10,
  idleTimeoutMillis:    30000,
  connectionTimeoutMillis: 2000,
});

// Verificar conexión al iniciar
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Error al conectar a PostgreSQL:', err.message);
    process.exit(1);
  }
  console.log('✅ Conexión a PostgreSQL establecida correctamente');
  release();
});

// Inicializar tablas ejecutando el script SQL
async function initDatabase() {
  const sqlPath = path.join(__dirname, '../../sql/init.sql');
  const sql     = fs.readFileSync(sqlPath, 'utf8');
  await pool.query(sql);
  console.log("✅ Tablas verificadas/creadas correctamente");
}

module.exports = { pool, initDatabase };
