// src/config/db.js
require('dotenv').config();
const { Pool } = require('pg');
const fs   = require('fs');
const path = require('path');

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT) || 5433,
  user:     process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  max: 10,
  idleTimeoutMillis:       30000,
  connectionTimeoutMillis: 2000,
});

pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Error conectando a PostgreSQL:', err.message);
    process.exit(1);
  }
  console.log('✅ Conexión a PostgreSQL establecida');
  release();
});

// Inicializar tabla messages si no existe
async function initChatDatabase() {
  const sqlPath = path.join(__dirname, '../../sql/chat.sql');
  const sql     = fs.readFileSync(sqlPath, 'utf8');
  await pool.query(sql);
  console.log('✅ Tabla messages verificada/creada');
}

module.exports = { pool, initChatDatabase };
