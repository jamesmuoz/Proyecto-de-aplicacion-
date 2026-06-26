// src/routes/auth.routes.js
const { Router } = require('express');
const { signup, login } = require('../controllers/auth.controller');

const router = Router();

// POST /auth/signup – Registro de nuevo usuario
router.post('/signup', signup);

// POST /auth/login  – Login y emisión de JWT
router.post('/login', login);

module.exports = router;
