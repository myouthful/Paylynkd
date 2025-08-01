const express = require("express");
const { initiateMandateController } = require("../controllers/monoPaymentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/initiate-mandate", protect, initiateMandateController);

module.exports = router;
