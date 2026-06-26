// src/routes/message.routes.js
const { Router } = require('express');
const { getAllMessages, getLastMessages } = require('../controllers/message.controller');
const authJWT = require('../middlewares/authJWT');
const router  = Router();

// Protegidas con JWT para verificar persistencia
router.get('/',     authJWT, getAllMessages);
router.get('/last', authJWT, getLastMessages);

module.exports = router;
