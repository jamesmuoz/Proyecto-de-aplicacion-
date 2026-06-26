// src/controllers/message.controller.js
const MessageModel = require('../models/message.model');

// GET /messages – Ver todos los mensajes guardados (verificación de persistencia)
async function getAllMessages(req, res) {
  try {
    const messages = await MessageModel.getAll();
    return res.status(200).json({
      total: messages.length,
      messages
    });
  } catch (err) {
    console.error('Error getAllMessages:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

// GET /messages/last – Ver últimos 10 mensajes
async function getLastMessages(req, res) {
  try {
    const limit    = parseInt(req.query.limit) || 10;
    const messages = await MessageModel.getLast(limit);
    return res.status(200).json({
      total: messages.length,
      messages
    });
  } catch (err) {
    console.error('Error getLastMessages:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

module.exports = { getAllMessages, getLastMessages };
