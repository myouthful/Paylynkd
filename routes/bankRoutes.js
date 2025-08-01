// routes/bankRoutes.js
const express = require('express');
const router = express.Router();
const { fetchBanks } = require('../controllers/bankController');
const { protect } = require('../middleware/authMiddleware');

// Only authenticated users can fetch bank list
router.get('/banks', protect, fetchBanks);

module.exports = router;
