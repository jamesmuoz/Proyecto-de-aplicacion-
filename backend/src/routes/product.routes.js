// src/routes/product.routes.js
const { Router } = require('express');
const { getAll, getById, create, update, remove } = require('../controllers/product.controller');
const authJWT       = require('../middlewares/authJWT');
const authorizeRole = require('../middlewares/authorizeRole');

const router = Router();

// ── Rutas AUTENTICADAS (cualquier rol) ────────────────────────────
// GET /products       – Listar todos los productos
router.get('/',    authJWT, getAll);

// GET /products/:id   – Obtener un producto por ID
router.get('/:id', authJWT, getById);

// ── Rutas PROTEGIDAS (solo admin) ─────────────────────────────────
// POST /products      – Crear producto
router.post('/',     authJWT, authorizeRole('admin'), create);

// PUT /products/:id   – Actualizar producto (completo)
router.put('/:id',   authJWT, authorizeRole('admin'), update);

// PATCH /products/:id – Actualización parcial
router.patch('/:id', authJWT, authorizeRole('admin'), update);

// DELETE /products/:id – Eliminar producto
router.delete('/:id', authJWT, authorizeRole('admin'), remove);

module.exports = router;
