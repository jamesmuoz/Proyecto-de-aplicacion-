// src/models/user.model.js
const { pool } = require('../config/db');
const bcrypt   = require('bcrypt');

const SALT_ROUNDS = 10; // Costo de hashing (recomendado: 10-12)

class UserModel {

  // Crear nuevo usuario (signup)
  static async create({ name, email, password, role = 'cliente' }) {
    // Nunca almacenar contraseñas en texto plano
    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at`,
      [name, email, password_hash, role]
    );
    return rows[0]; // No retornar el hash en la respuesta
  }

  // Buscar usuario por email
  static async findByEmail(email) {
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email]
    );
    return rows[0] || null;
  }

  // Verificar contraseña ingresada contra el hash almacenado
  static async verifyPassword(plainPassword, passwordHash) {
    return bcrypt.compare(plainPassword, passwordHash);
  }
}

module.exports = UserModel;
