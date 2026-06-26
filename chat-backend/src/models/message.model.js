// src/models/message.model.js
const { pool } = require('../config/db');

class MessageModel {

  // Guardar un nuevo mensaje en la BD
  static async save({ user_id, username, text }) {
    const { rows } = await pool.query(
      `INSERT INTO messages (user_id, username, text)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, username, text, created_at`,
      [user_id, username, text]
    );
    return rows[0];
  }

  // Obtener los últimos N mensajes (por defecto 10)
  static async getLast(limit = 10) {
    const { rows } = await pool.query(
      `SELECT id, user_id, username, text, created_at
       FROM messages
       ORDER BY created_at DESC
       LIMIT $1`,
      [limit]
    );
    // Invertir para mostrar del más antiguo al más reciente
    return rows.reverse();
  }

  // Verificar mensajes guardados (endpoint de verificación)
  static async getAll() {
    const { rows } = await pool.query(
      `SELECT id, user_id, username, text, created_at
       FROM messages
       ORDER BY created_at ASC`
    );
    return rows;
  }
}

module.exports = MessageModel;
