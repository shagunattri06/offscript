// User routes for syncing saved bag and wishlist
const express = require('express');
const { getState, updateState } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/state', protect, getState);  // GET /api/user/state
router.put('/state', protect, updateState); // PUT /api/user/state

module.exports = router;
