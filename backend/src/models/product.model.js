// src/models/product.model.js
const { pool } = require('../config/db');

class ProductModel {

  static async getAll() {
    const { rows } = await pool.query(
      `SELECT p.id, p.name, p.price, p.description,
              p.in_stock, p.created_at, p.updated_at,
              p.created_by, u.name AS creator_name,
              u.email AS creator_email
       FROM products p
       LEFT JOIN users u ON p.created_by = u.id
       ORDER BY p.id ASC`
    );
    return rows;
  }

  static async getById(id) {
    const { rows } = await pool.query(
      `SELECT p.id, p.name, p.price, p.description,
              p.in_stock, p.created_at, p.updated_at,
              p.created_by, u.name AS creator_name,
              u.email AS creator_email
       FROM products p
       LEFT JOIN users u ON p.created_by = u.id
       WHERE p.id = $1`,
      [id]
    );
    return rows[0] || null;
  }

  static async create({ name, price, description, created_by, creator_name }) {
    const { rows } = await pool.query(
      `INSERT INTO products (name, price, description, created_by, creator_name)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, price, description || null, created_by || null, creator_name || null]
    );
    return rows[0];
  }

  static async update(id, { name, price, description, in_stock }) {
    const { rows } = await pool.query(
      `UPDATE products
       SET name        = COALESCE($1, name),
           price       = COALESCE($2, price),
           description = COALESCE($3, description),
           in_stock    = COALESCE($4, in_stock)
       WHERE id = $5
       RETURNING *`,
      [name, price, description, in_stock, id]
    );
    return rows[0] || null;
  }

  static async delete(id) {
    const { rows } = await pool.query(
      'DELETE FROM products WHERE id = $1 RETURNING *', [id]
    );
    return rows[0] || null;
  }

  static async countByUser(userId) {
    const { rows } = await pool.query(
      'SELECT COUNT(*) AS total FROM products WHERE created_by = $1',
      [userId]
    );
    return parseInt(rows[0].total);
  }
}

module.exports = ProductModel;