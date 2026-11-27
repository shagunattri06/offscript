// ROUTES = which URL runs which controller function
const express = require('express');
const { signup, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/signup', signup);     // POST /api/auth/signup
router.post('/login', login);       // POST /api/auth/login
router.get('/me', protect, getMe);  // GET /api/auth/me

module.exports = router;
