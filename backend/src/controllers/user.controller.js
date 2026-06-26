// src/controllers/user.controller.js
const { pool } = require('../config/db');
const ProductModel = require('../models/product.model');

async function getMyStats(req, res) {
  try {
    const userId = req.user.id;
    const { rows } = await pool.query(
      'SELECT id, name, email, role FROM users WHERE id = $1',
      [userId]
    );
    if (!rows[0]) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    const user = rows[0];
    const productCount = await ProductModel.countByUser(userId);
    return res.status(200).json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      stats: {
        product_count: productCount,
        display: `${user.name} (${productCount})`
      }
    });
  } catch (err) {
    console.error('Error getMyStats:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function getAllStats(req, res) {
  try {
    const { rows } = await pool.query(
      `SELECT u.id, u.name, u.email, u.role,
              COUNT(p.id) AS product_count
       FROM users u
       LEFT JOIN products p ON p.created_by = u.id
       GROUP BY u.id, u.name, u.email, u.role
       ORDER BY product_count DESC`
    );
    const stats = rows.map(r => ({
      id:            r.id,
      name:          r.name,
      email:         r.email,
      role:          r.role,
      product_count: parseInt(r.product_count),
      display:       `${r.name} (${r.product_count})`
    }));
    return res.status(200).json(stats);
  } catch (err) {
    console.error('Error getAllStats:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

module.exports = { getMyStats, getAllStats };
