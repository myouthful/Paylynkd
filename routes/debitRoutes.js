const express = require('express');
const router = express.Router();
const { debitUserController } = require('../controllers/debitcontroller');

// POST /api/mono/debit/
router.post('/debit', debitUserController);

module.exports = router;
