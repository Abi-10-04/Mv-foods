const express = require("express");
const router = express.Router();

const { auth } = require("../middleware/auth"); 
const razorpayController = require("../controllers/razorpay.controller");

router.post("/create-order", auth, razorpayController.createOrder);
router.post("/create", auth, razorpayController.createRazorpayOrder);
router.post("/verify", auth, razorpayController.verifyRazorpayPayment);

// Razorpay Webhook (NO AUTH)
router.post(
  "/webhook",
  express.json({ verify: (req, res, buf) => (req.rawBody = buf) }),
  razorpayController.razorpayWebhook
);

module.exports = router;
