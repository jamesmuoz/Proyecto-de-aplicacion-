// src/routes/user.routes.js
const { Router } = require('express');
const { getMyStats, getAllStats } = require('../controllers/user.controller');
const authJWT       = require('../middlewares/authJWT');
const authorizeRole = require('../middlewares/authorizeRole');

const router = Router();

router.get('/me/stats', authJWT, getMyStats);
router.get('/stats', authJWT, authorizeRole('admin'), getAllStats);

module.exports = router;