// src/controllers/auth.controller.js
require('dotenv').config();
const jwt       = require('jsonwebtoken');
const UserModel = require('../models/user.model');

const SECRET     = process.env.JWT_SECRET;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

// POST /auth/signup
async function signup(req, res) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        error: 'Los campos name, email y password son obligatorios'
      });
    }
    const newUser = await UserModel.create({ name, email, password, role });
    return res.status(201).json({
      message: 'Usuario registrado exitosamente',
      user: newUser
    });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    console.error('Error signup:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

// POST /auth/login
async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email y password son requeridos' });
    }
    const user = await UserModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const valid = await UserModel.verifyPassword(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    // Incluir name en el payload para mostrarlo en el chat
    const payload = {
      id:    user.id,
      email: user.email,
      name:  user.name,
      role:  user.role
    };
    const token = jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
    return res.status(200).json({
      message: 'Login exitoso',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('Error login:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

module.exports = { signup, login };
